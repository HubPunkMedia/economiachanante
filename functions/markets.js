// Cloudflare Pages Function: proxy de Yahoo Finance para la pizarra en vivo.
// Mismo origen (economiachanante.com/markets), sin CORS y sin servicio extra.
const TICKERS = [
  ['^IBEX', 'IBEX 35', 'ibex-35'],
  ['^STOXX50E', 'Euro STOXX 50', 'euro-stoxx-50'],
  ['^GSPC', 'S&P 500', 'sp-500'],
  ['^IXIC', 'NASDAQ', 'nasdaq'],
  ['^DJI', 'Dow Jones', 'dow-jones'],
  ['^N225', 'Nikkei 225', 'nikkei-225'],
  ['^FTSE', 'FTSE 100', 'ftse-100'],
  ['GC=F', 'Oro', 'oro'],
  ['SI=F', 'Plata', 'plata'],
  ['BTC-USD', 'Bitcoin', 'bitcoin'],
  ['ETH-USD', 'Ethereum', 'ethereum'],
  ['SOL-USD', 'Solana', 'solana'],
  ['XRP-USD', 'XRP', 'xrp'],
  ['AAPL', 'Apple', 'apple'],
  ['MSFT', 'Microsoft', 'microsoft'],
  ['GOOGL', 'Alphabet', 'alphabet'],
  ['AMZN', 'Amazon', 'amazon'],
  ['NVDA', 'Nvidia', 'nvidia'],
  ['META', 'Meta', 'meta'],
  ['TSLA', 'Tesla', 'tesla'],
];

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)';
const TTL = 60_000;
const STALE_LIMIT = 15 * 60_000;
const CACHE_KEY = 'https://economiachanante.com/__markets-quotes';

let local = null;
let inflight = null;

async function quote([symbol, label, slug]) {
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1d&interval=1d`,
      { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) return null;
    const meta = (await res.json()).chart?.result?.[0]?.meta;
    if (
      typeof meta?.regularMarketPrice !== 'number' ||
      typeof meta?.regularMarketChangePercent !== 'number'
    ) {
      return null;
    }
    return {
      label,
      symbol,
      slug,
      price: meta.regularMarketPrice,
      changePct: meta.regularMarketChangePercent,
      currency: meta.currency ?? '',
      time: meta.regularMarketTime ?? 0,
    };
  } catch {
    return null;
  }
}

async function refresh() {
  const quotes = (await Promise.all(TICKERS.map(quote))).filter(Boolean);
  if (quotes.length === 0) throw new Error('upstream');
  local = { at: Date.now(), quotes };
  await caches.default.put(
    CACHE_KEY,
    Response.json(local, { headers: { 'cache-control': 'public, max-age=3600' } }),
  );
  return local;
}

async function shared() {
  const hit = await caches.default.match(CACHE_KEY);
  return hit ? hit.json() : null;
}

export async function onRequestGet() {
  const now = Date.now();
  if (!local || now - local.at > TTL) {
    const s = await shared().catch(() => null);
    if (s && now - s.at <= TTL) {
      local = s;
    } else {
      inflight ??= refresh()
        .catch(() => null)
        .finally(() => {
          inflight = null;
        });
      await inflight;
      if (!local) {
        const s2 = await shared().catch(() => null);
        if (s2) local = s2;
      }
    }
  }
  if (!local || now - local.at > STALE_LIMIT) {
    return Response.json(
      { error: 'sin datos de mercado' },
      { status: 503, headers: { 'cache-control': 'no-store' } },
    );
  }
  return Response.json(
    {
      asOf: Math.max(...local.quotes.map((q) => q.time)),
      fetchedAt: local.at,
      quotes: local.quotes,
    },
    { headers: { 'cache-control': 'no-store' } },
  );
}