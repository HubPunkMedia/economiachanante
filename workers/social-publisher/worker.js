const RSS_URL = 'https://economiachanante.com/rss.xml';
const COMICS_URL = 'https://economiachanante.com/comics.json';
const GRAPH = 'https://graph.facebook.com/v27.0';
const MAX_AGE_MS = 36 * 60 * 60 * 1000;

function decode(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();
}

function tag(block, name) {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
}

export function parseItems(xml) {
  const items = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const block = m[1];
    const link = tag(block, 'link');
    const enc = block.match(/<enclosure[^>]*url="([^"]+)"/);
    items.push({
      title: tag(block, 'title'),
      description: tag(block, 'description'),
      link,
      guid: tag(block, 'guid') || link,
      pubDate: new Date(tag(block, 'pubDate')),
      image: enc ? decode(enc[1]) : '',
      category: tag(block, 'category'),
    });
  }
  return items;
}

async function graph(env, path, body) {
  const res = await fetch(`${GRAPH}/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) {
    throw new Error(`graph ${res.status}: ${JSON.stringify(json).slice(0, 200)}`);
  }
  return json;
}

async function postToFacebook(env, item) {
  const message = `${item.title}\n\n${item.description}`;
  const json = await graph(env, `${env.FB_PAGE_ID}/feed`, {
    message,
    link: item.link,
    access_token: env.FB_PAGE_TOKEN,
  });
  if (!json.id) throw new Error('graph: no post id');
  return json.id;
}

function hashtag(category) {
  return category
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '');
}

async function postToInstagram(env, item) {
  const token = env.IG_TOKEN || env.FB_PAGE_TOKEN;
  const caption = `${item.title}\n\n${item.description}\n\nLee el articulo completo en economiachanante.com (enlace en la bio). #EconomiaChanante #${hashtag(item.category)}`;
  const container = await graph(env, `${env.IG_USER_ID}/media`, {
    image_url: item.image,
    caption,
    access_token: token,
  });
  for (let i = 0; i < 3; i++) {
    const res = await fetch(`${GRAPH}/${container.id}?fields=status_code&access_token=${token}`);
    const json = await res.json().catch(() => ({}));
    if (json.status_code === 'ERROR') throw new Error(`instagram container: ${JSON.stringify(json).slice(0, 200)}`);
    if (json.status_code !== 'IN_PROGRESS') break;
    await new Promise((r) => setTimeout(r, 1500));
  }
  const published = await graph(env, `${env.IG_USER_ID}/media_publish`, {
    creation_id: container.id,
    access_token: token,
  });
  if (!published.id) throw new Error('instagram: no post id');
  return published.id;
}

async function postComicToFacebook(env, strip) {
  const ids = [];
  for (const url of strip.images) {
    const photo = await graph(env, `${env.FB_PAGE_ID}/photos`, {
      url,
      published: false,
      access_token: env.FB_PAGE_TOKEN,
    });
    if (!photo.id) throw new Error('graph: no photo id');
    ids.push(photo.id);
  }
  const json = await graph(env, `${env.FB_PAGE_ID}/feed`, {
    message: `${strip.caption}\n\nSátira · no es consejo financiero.\n\n${strip.link}`,
    attached_media: ids.map((id) => ({ media_fbid: id })),
    access_token: env.FB_PAGE_TOKEN,
  });
  if (!json.id) throw new Error('graph: no post id');
  return json.id;
}

async function waitContainer(token, id) {
  for (let i = 0; i < 6; i++) {
    const res = await fetch(`${GRAPH}/${id}?fields=status_code&access_token=${token}`);
    const json = await res.json().catch(() => ({}));
    if (json.status_code === 'ERROR') throw new Error(`instagram container: ${JSON.stringify(json).slice(0, 200)}`);
    if (json.status_code !== 'IN_PROGRESS') return;
    await new Promise((r) => setTimeout(r, 1500));
  }
}

async function postComicToInstagram(env, strip) {
  const token = env.IG_TOKEN || env.FB_PAGE_TOKEN;
  const caption = `${strip.caption}\n\nSátira · no es consejo financiero.\n\n${strip.link}\n\n${strip.tags.map((t) => `#${t}`).join(' ')}`;
  const children = [];
  for (const url of strip.images) {
    const item = await graph(env, `${env.IG_USER_ID}/media`, {
      image_url: url,
      is_carousel_item: true,
      access_token: token,
    });
    if (!item.id) throw new Error('instagram: no item id');
    children.push(item.id);
  }
  const parent = await graph(env, `${env.IG_USER_ID}/media`, {
    media_type: 'CAROUSEL',
    children,
    caption,
    access_token: token,
  });
  await waitContainer(token, parent.id);
  const published = await graph(env, `${env.IG_USER_ID}/media_publish`, {
    creation_id: parent.id,
    access_token: token,
  });
  if (!published.id) throw new Error('instagram: no post id');
  return published.id;
}

async function runComics(env, mode, igOn, now, report) {
  const res = await fetch(COMICS_URL);
  if (!res.ok) {
    report.errors.push({ step: 'comics', error: `HTTP ${res.status}` });
    return;
  }
  const strips = (await res.json()).strips || [];
  if (mode === 'run' && !(await env.SOCIAL_KV.get('comics:initialized'))) {
    mode = 'seed';
  }
  for (const strip of strips) {
    if (!strip.id || !Array.isArray(strip.images) || strip.images.length !== 3) {
      report.errors.push({ step: 'comics-parse', id: strip.id, error: 'invalid strip' });
      continue;
    }
    if (now - Date.parse(`${strip.date}T00:00:00Z`) > MAX_AGE_MS) {
      report.skippedOld++;
      continue;
    }
    const fbKey = `comic:posted:${strip.id}`;
    const igKey = `ig:comic:posted:${strip.id}`;
    if (mode === 'seed') {
      await env.SOCIAL_KV.put(fbKey, 'seeded');
      if (igOn) await env.SOCIAL_KV.put(igKey, 'seeded');
      report.seeded.push(strip.id);
      continue;
    }
    const fbDone = Boolean(await env.SOCIAL_KV.get(fbKey));
    const igDone = !igOn || Boolean(await env.SOCIAL_KV.get(igKey));
    if (fbDone && igDone) {
      report.duplicates++;
      continue;
    }
    if (mode === 'dry') {
      if (!fbDone) report.posted.push(`dry:${strip.id}`);
      if (!igDone) report.igPosted.push(`dry:${strip.id}`);
      continue;
    }
    if (!fbDone) {
      try {
        const id = await postComicToFacebook(env, strip);
        await env.SOCIAL_KV.put(fbKey, id);
        report.posted.push(strip.id);
      } catch (err) {
        report.errors.push({ step: 'comic-facebook', id: strip.id, error: String(err.message || err) });
      }
    }
    if (igOn && !igDone) {
      try {
        const id = await postComicToInstagram(env, strip);
        await env.SOCIAL_KV.put(igKey, id);
        report.igPosted.push(strip.id);
      } catch (err) {
        report.errors.push({ step: 'comic-instagram', id: strip.id, error: String(err.message || err) });
      }
    }
  }
  if (mode === 'seed') await env.SOCIAL_KV.put('comics:initialized', String(now));
}

export async function run(env, mode = 'run') {
  const report = {
    mode,
    checked: 0,
    posted: [],
    igPosted: [],
    seeded: [],
    skippedOld: 0,
    igNoImage: 0,
    duplicates: 0,
    errors: [],
  };
  if (mode === 'run' && (!env.FB_PAGE_ID || !env.FB_PAGE_TOKEN)) {
    report.errors.push({ step: 'config', error: 'FB_PAGE_ID / FB_PAGE_TOKEN missing' });
    return report;
  }
  const igOn = Boolean(env.IG_USER_ID && (env.IG_TOKEN || env.FB_PAGE_TOKEN));
  const res = await fetch(RSS_URL);
  if (!res.ok) {
    report.errors.push({ step: 'rss', error: `HTTP ${res.status}` });
    return report;
  }
  const items = parseItems(await res.text());
  report.checked = items.length;

  // Primera pasada: marcar todo lo existente como publicado sin publicar nada,
  // para no soltar de golpe el historico del feed en las redes.
  if (mode === 'run' && !(await env.SOCIAL_KV.get('initialized'))) {
    mode = 'seed';
    report.mode = 'auto-seed';
  }

  const now = Date.now();
  for (const item of items) {
    if (!item.guid || Number.isNaN(item.pubDate.valueOf())) {
      report.errors.push({ step: 'parse', guid: item.guid, error: 'invalid item' });
      continue;
    }
    if (now - item.pubDate.valueOf() > MAX_AGE_MS) {
      report.skippedOld++;
      continue;
    }
    const fbKey = `posted:${item.guid}`;
    const igKey = `ig:posted:${item.guid}`;
    if (mode === 'seed') {
      await env.SOCIAL_KV.put(fbKey, 'seeded');
      if (igOn) await env.SOCIAL_KV.put(igKey, 'seeded');
      report.seeded.push(item.guid);
      continue;
    }
    const fbDone = Boolean(await env.SOCIAL_KV.get(fbKey));
    const igDone = !igOn || Boolean(await env.SOCIAL_KV.get(igKey));
    if (fbDone && igDone) {
      report.duplicates++;
      continue;
    }
    if (mode === 'dry') {
      if (!fbDone) report.posted.push(`dry:${item.guid}`);
      if (!igDone && item.image) report.igPosted.push(`dry:${item.guid}`);
      continue;
    }
    if (!fbDone) {
      try {
        const id = await postToFacebook(env, item);
        await env.SOCIAL_KV.put(fbKey, id);
        report.posted.push(item.guid);
      } catch (err) {
        report.errors.push({ step: 'facebook', guid: item.guid, error: String(err.message || err) });
      }
    }
    if (igOn && !igDone) {
      if (!item.image) {
        await env.SOCIAL_KV.put(igKey, 'no-image');
        report.igNoImage++;
        continue;
      }
      try {
        const id = await postToInstagram(env, item);
        await env.SOCIAL_KV.put(igKey, id);
        report.igPosted.push(item.guid);
      } catch (err) {
        report.errors.push({ step: 'instagram', guid: item.guid, error: String(err.message || err) });
      }
    }
  }
  if (mode === 'seed') await env.SOCIAL_KV.put('initialized', String(now));
  await runComics(env, mode, igOn, now, report);
  return report;
}

export default {
  async fetch(request, env) {
    const secret = request.headers.get('x-social-secret');
    if (!env.SOCIAL_SECRET || secret !== env.SOCIAL_SECRET) {
      return new Response('forbidden', { status: 403 });
    }
    const mode = new URL(request.url).searchParams.get('mode') || 'dry';
    if (!['dry', 'run', 'seed'].includes(mode)) {
      return new Response('bad mode', { status: 400 });
    }
    return Response.json(await run(env, mode));
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(run(env, 'run'));
  },
};