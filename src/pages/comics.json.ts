import type { APIRoute } from 'astro';
import { allDaily, comicArchivePath } from '../lib/daily';

const SITE = 'https://economiachanante.com';

// Feed para el publicador social: tiras recientes de El Payaso.
export const GET: APIRoute = async () => {
  const entries = (await allDaily()).slice(0, 3);
  const strips = entries.map((e) => {
    const date = e.data.date.toISOString().slice(0, 10);
    return {
      id: `${date}:comic`,
      date,
      images: e.data.comic.es.map((p) => SITE + p),
      caption: 'La viñeta de hoy del Payaso',
      link: `${SITE}${comicArchivePath()}`,
      tags: ['EconomiaChanante', 'ElPayaso'],
    };
  });
  return new Response(JSON.stringify({ strips }), {
    headers: { 'Content-Type': 'application/json' },
  });
};