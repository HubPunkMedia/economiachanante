import { UI } from '../ui';

export interface MarketQuote {
  label: string;
  symbol: string;
  slug: string;
  price: number;
  changePct: number;
  currency: string;
  time: number;
}

export interface MarketGroup {
  title: string;
  quotes: MarketQuote[];
}

export type TickerKind = 'index' | 'metal' | 'crypto' | 'stock';

export interface Ticker {
  symbol: string;
  label: string;
  slug: string;
  kind: TickerKind;
}

export const TICKERS: Ticker[] = [
  { symbol: '^IBEX', label: 'IBEX 35', slug: 'ibex-35', kind: 'index' },
  { symbol: '^STOXX50E', label: 'Euro STOXX 50', slug: 'euro-stoxx-50', kind: 'index' },
  { symbol: '^GSPC', label: 'S&P 500', slug: 'sp-500', kind: 'index' },
  { symbol: '^IXIC', label: 'NASDAQ', slug: 'nasdaq', kind: 'index' },
  { symbol: '^DJI', label: 'Dow Jones', slug: 'dow-jones', kind: 'index' },
  { symbol: '^N225', label: 'Nikkei 225', slug: 'nikkei-225', kind: 'index' },
  { symbol: '^FTSE', label: 'FTSE 100', slug: 'ftse-100', kind: 'index' },
  { symbol: 'GC=F', label: 'Oro', slug: 'oro', kind: 'metal' },
  { symbol: 'SI=F', label: 'Plata', slug: 'plata', kind: 'metal' },
  { symbol: 'BTC-USD', label: 'Bitcoin', slug: 'bitcoin', kind: 'crypto' },
  { symbol: 'ETH-USD', label: 'Ethereum', slug: 'ethereum', kind: 'crypto' },
  { symbol: 'SOL-USD', label: 'Solana', slug: 'solana', kind: 'crypto' },
  { symbol: 'XRP-USD', label: 'XRP', slug: 'xrp', kind: 'crypto' },
  { symbol: 'AAPL', label: 'Apple', slug: 'apple', kind: 'stock' },
  { symbol: 'MSFT', label: 'Microsoft', slug: 'microsoft', kind: 'stock' },
  { symbol: 'GOOGL', label: 'Alphabet', slug: 'alphabet', kind: 'stock' },
  { symbol: 'AMZN', label: 'Amazon', slug: 'amazon', kind: 'stock' },
  { symbol: 'NVDA', label: 'Nvidia', slug: 'nvidia', kind: 'stock' },
  { symbol: 'META', label: 'Meta', slug: 'meta', kind: 'stock' },
  { symbol: 'TSLA', label: 'Tesla', slug: 'tesla', kind: 'stock' },
];

const GROUP_DEFS: { title: string; slugs: string[] }[] = [
  {
    title: UI.marketBoard.indices,
    slugs: ['ibex-35', 'euro-stoxx-50', 'sp-500', 'nasdaq', 'dow-jones', 'nikkei-225', 'ftse-100'],
  },
  {
    title: UI.marketBoard.metalsCrypto,
    slugs: ['oro', 'plata', 'bitcoin', 'ethereum', 'solana', 'xrp'],
  },
  {
    title: UI.marketBoard.megacaps,
    slugs: ['apple', 'microsoft', 'alphabet', 'amazon', 'nvidia', 'meta', 'tesla'],
  },
];

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)';
const TIMEOUT = 8000;

async function quote(t: Ticker): Promise<MarketQuote | null> {
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(t.symbol)}?range=1d&interval=1d`,
      { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(TIMEOUT) },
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
      label: t.label,
      symbol: t.symbol,
      slug: t.slug,
      price: meta.regularMarketPrice,
      changePct: meta.regularMarketChangePercent,
      currency: meta.currency ?? '',
      time: meta.regularMarketTime ?? 0,
    };
  } catch {
    return null;
  }
}

export async function marketBoard(): Promise<{ groups: MarketGroup[]; asOf: number } | null> {
  const groups = await Promise.all(
    GROUP_DEFS.map(async (g) => ({
      title: g.title,
      quotes: (
        await Promise.all(
          g.slugs.map((s) => quote(TICKERS.find((t) => t.slug === s)!)),
        )
      ).filter((q): q is MarketQuote => q !== null),
    })),
  );
  const live = groups.filter((g) => g.quotes.length > 0);
  if (live.length === 0) return null;
  return { groups: live, asOf: Math.max(...live.flatMap((g) => g.quotes.map((q) => q.time))) };
}

export interface Session {
  t: number;
  close: number;
  changePct: number | null;
}

export interface TickerDetail {
  ticker: Ticker;
  price: number;
  changePct: number;
  currency: string;
  time: number;
  name: string;
  exchange: string;
  high52: number | null;
  low52: number | null;
  marketCap: number | null;
  points: { t: number; close: number }[];
  sessions: Session[];
  perf: { week: number | null; month: number | null; year: number | null };
}

let crumbPromise: Promise<{ cookie: string; crumb: string } | null> | null = null;

function yahooCrumb() {
  crumbPromise ??= (async () => {
    try {
      const c = await fetch('https://fc.yahoo.com', {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(TIMEOUT),
        redirect: 'manual',
      });
      const cookie = c.headers
        .getSetCookie()
        .map((s) => s.split(';')[0])
        .join('; ');
      if (!cookie) return null;
      const r = await fetch('https://query1.finance.yahoo.com/v1/test/getcrumb', {
        headers: { 'User-Agent': UA, Cookie: cookie },
        signal: AbortSignal.timeout(TIMEOUT),
      });
      if (!r.ok) return null;
      const crumb = (await r.text()).trim();
      if (!crumb || crumb.length > 40 || crumb.includes('<')) return null;
      return { cookie, crumb };
    } catch {
      return null;
    }
  })();
  return crumbPromise;
}

async function stockCap(symbol: string): Promise<number | null> {
  const auth = await yahooCrumb();
  if (!auth) return null;
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(symbol)}?modules=price&crumb=${encodeURIComponent(auth.crumb)}`,
      {
        headers: { 'User-Agent': UA, Cookie: auth.cookie },
        signal: AbortSignal.timeout(TIMEOUT),
      },
    );
    if (!res.ok) return null;
    const cap = (await res.json()).quoteSummary?.result?.[0]?.price?.marketCap?.raw;
    return typeof cap === 'number' ? cap : null;
  } catch {
    return null;
  }
}

const COINGECKO_IDS: Record<string, string> = {
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  solana: 'solana',
  xrp: 'ripple',
};

async function cryptoCap(slug: string): Promise<number | null> {
  const id = COINGECKO_IDS[slug];
  if (!id) return null;
  try {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd&include_market_cap=true`,
      { signal: AbortSignal.timeout(TIMEOUT) },
    );
    if (!res.ok) return null;
    const cap = (await res.json())[id]?.usd_market_cap;
    return typeof cap === 'number' ? cap : null;
  } catch {
    return null;
  }
}

const pct = (from: number | undefined, to: number) =>
  typeof from === 'number' && from > 0 ? ((to - from) / from) * 100 : null;

export async function fetchTickerDetail(slug: string): Promise<TickerDetail | null> {
  const ticker = TICKERS.find((t) => t.slug === slug);
  if (!ticker) return null;
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker.symbol)}?range=1y&interval=1d`,
      { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(TIMEOUT) },
    );
    if (!res.ok) return null;
    const result = (await res.json()).chart?.result?.[0];
    const meta = result?.meta;
    const closes: (number | null)[] = result?.indicators?.quote?.[0]?.close ?? [];
    const stamps: number[] = result?.timestamp ?? [];
    if (typeof meta?.regularMarketPrice !== 'number') return null;
    const points = stamps
      .map((t, i) => ({ t, close: closes[i] }))
      .filter((p): p is { t: number; close: number } => typeof p.close === 'number');
    if (points.length < 2) return null;
    const last = points[points.length - 1].close;
    const sessions: Session[] = points
      .slice(-13)
      .map((p, i, arr) => ({
        t: p.t,
        close: p.close,
        changePct: i === 0 ? null : pct(arr[i - 1].close, p.close),
      }))
      .slice(1)
      .reverse();
    const marketCap =
      ticker.kind === 'stock'
        ? await stockCap(ticker.symbol)
        : ticker.kind === 'crypto'
          ? await cryptoCap(ticker.slug)
          : null;
    return {
      ticker,
      price: meta.regularMarketPrice,
      changePct: meta.regularMarketChangePercent ?? 0,
      currency: meta.currency ?? '',
      time: meta.regularMarketTime ?? 0,
      name: meta.longName ?? meta.shortName ?? ticker.label,
      exchange: meta.fullExchangeName ?? meta.exchangeName ?? '',
      high52: typeof meta.fiftyTwoWeekHigh === 'number' ? meta.fiftyTwoWeekHigh : null,
      low52: typeof meta.fiftyTwoWeekLow === 'number' ? meta.fiftyTwoWeekLow : null,
      marketCap,
      points,
      sessions,
      perf: {
        week: pct(points[points.length - 6]?.close, last),
        month: pct(points[points.length - 22]?.close, last),
        year: pct(points[0].close, last),
      },
    };
  } catch {
    return null;
  }
}