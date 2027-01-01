import dns from 'node:dns/promises';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { Request, Response } from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const TRACKER_DOMAINS = [
  'doubleclick.net',
  'googletagmanager.com',
  'google-analytics.com',
  'connect.facebook.net',
  'ads.twitter.com',
  'scorecardresearch.com',
  'taboola.com',
  'outbrain.com',
];

const MAX_RESPONSE_BYTES = 1_500_000;
const FETCH_TIMEOUT_MS = 6000;

interface SearchResultItem {
  title: string;
  url: string;
  snippet: string;
  source: string;
}

function isPublicIp(ip: string): boolean {
  const family = net.isIP(ip);
  if (family === 4) {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
      return false;
    }
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return false;
    if (a === 100 && b >= 64 && b <= 127) return false; // CGNAT
    if (a === 169 && b === 254) return false; // link-local / metadata
    if (a === 172 && b >= 16 && b <= 31) return false; // private
    if (a === 192 && b === 168) return false; // private
    if (a === 192 && b === 0) return false;
    if (a >= 224) return false; // multicast / reserved
    return true;
  }
  if (family === 6) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return false;
    if (lower.startsWith('fc') || lower.startsWith('fd')) return false; // unique local
    if (lower.startsWith('fe80') || lower.startsWith('ff')) return false; // link-local / multicast
    if (lower.startsWith('::ffff:')) {
      return isPublicIp(lower.slice('::ffff:'.length));
    }
    return true;
  }
  return false;
}

async function assertSafePublicUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Invalid URL format');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only http and https URLs are allowed');
  }
  if (parsed.username || parsed.password) {
    throw new Error('Embedded credentials in URLs are not allowed');
  }
  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.localhost')
  ) {
    throw new Error('Target host is not allowed');
  }
  if (net.isIP(host)) {
    if (!isPublicIp(host)) {
      throw new Error('Target IP address is not publicly routable');
    }
    return parsed;
  }
  const records = await dns.lookup(host, { all: true });
  if (!records.length || records.some((r) => !isPublicIp(r.address))) {
    throw new Error('Target host resolves to a restricted address');
  }
  return parsed;
}

async function readTextWithLimit(response: globalThis.Response, maxBytes: number): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) {
    return (await response.text()).slice(0, maxBytes);
  }
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        break;
      }
      chunks.push(value);
    }
  }
  const merged = new Uint8Array(total > maxBytes ? maxBytes : total);
  let offset = 0;
  for (const chunk of chunks) {
    if (offset >= merged.byteLength) break;
    const slice = chunk.subarray(0, merged.byteLength - offset);
    merged.set(slice, offset);
    offset += slice.byteLength;
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(merged);
}

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) ? String.fromCharCode(n) : '';
    });
}

function stripTags(html: string): string {
  const spaced = html
    .replace(/<\/?(p|div|br|li|h[1-6]|tr|td|th|section|article|header|footer|blockquote)[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '');
  return decodeEntities(spaced)
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:!?%)\]])/g, '$1')
    .replace(/([(\[])\s+/g, '$1')
    .trim();
}

function extractReadablePage(finalUrl: string, html: string, strictEtp: boolean) {
  let trackersBlocked = 0;
  if (strictEtp) {
    const scriptMatches = html.matchAll(/<script[^>]+src=["']([^"']+)["']/gi);
    for (const m of scriptMatches) {
      const src = (m[1] || '').toLowerCase();
      if (TRACKER_DOMAINS.some((d) => src.includes(d))) {
        trackersBlocked += 1;
      }
    }
  }

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? stripTags(titleMatch[1]) : new URL(finalUrl).hostname;

  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const summary = descMatch ? decodeEntities(descMatch[1]).trim() : '';

  const cleaned = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ');

  const paragraphs: string[] = [];
  for (const m of cleaned.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = stripTags(m[1]);
    if (text.length >= 28) {
      paragraphs.push(text);
    }
    if (paragraphs.length >= 30) break;
  }

  const headings: string[] = [];
  for (const m of cleaned.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)) {
    const text = stripTags(m[1]);
    if (text && text.length >= 2 && text.length <= 120 && !headings.includes(text)) {
      headings.push(text);
    }
    if (headings.length >= 10) break;
  }

  const links: { text: string; url: string }[] = [];
  const seen = new Set<string>();
  for (const m of cleaned.matchAll(/<a[^>]+href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const rawHref = decodeEntities((m[1] || '').trim());
    if (!rawHref || rawHref.startsWith('javascript:') || rawHref.startsWith('mailto:') || rawHref.startsWith('data:')) {
      continue;
    }
    let resolved: string;
    try {
      const u = new URL(rawHref, finalUrl);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') continue;
      resolved = u.toString();
    } catch {
      continue;
    }
    const label = stripTags(m[2]);
    if (!label || label.length < 2 || label.length > 72 || seen.has(resolved)) continue;
    seen.add(resolved);
    links.push({ text: label, url: resolved });
    if (links.length >= 18) break;
  }

  const hostname = new URL(finalUrl).hostname;
  const fullText = paragraphs.join(' ');
  const wordCount = fullText.trim() ? fullText.trim().split(/\s+/).length : 0;
  const readTimeMin = Math.max(1, Math.round(wordCount / 200));

  const cleanSummary =
    summary && paragraphs[0] && summary.toLowerCase() === paragraphs[0].toLowerCase()
      ? ''
      : summary;

  return {
    url: finalUrl,
    title: title || hostname,
    hostname,
    tlsSecure: finalUrl.startsWith('https://'),
    trackersBlocked,
    summary: cleanSummary,
    headings,
    paragraphs: paragraphs.length > 0 ? paragraphs : summary ? [summary] : [],
    links,
    wordCount,
    readTimeMin,
  };
}

async function fetchDuckDuckGoResults(query: string): Promise<SearchResultItem[]> {
  const endpoint = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=0`;
  const resp = await fetch(endpoint, {
    headers: { 'User-Agent': 'DzFox/0.9.0 (UniSysDz)' },
    signal: AbortSignal.timeout(5000),
  });
  if (!resp.ok) return [];
  const data = (await resp.json()) as {
    Heading?: string;
    AbstractText?: string;
    AbstractURL?: string;
    RelatedTopics?: Array<{
      Text?: string;
      FirstURL?: string;
      Result?: string;
      Topics?: Array<{ Text?: string; FirstURL?: string; Result?: string }>;
    }>;
  };

  const results: SearchResultItem[] = [];
  if (data.AbstractURL && (data.AbstractText || data.Heading)) {
    results.push({
      title: data.Heading || query,
      url: data.AbstractURL,
      snippet: data.AbstractText || `Instant answer for ${query}`,
      source: 'DuckDuckGo',
    });
  }
  const cleanDdgTitle = (topic: { Text?: string; FirstURL?: string; Result?: string }, fallback: string) => {
    if (topic.Result) {
      const anchor = topic.Result.match(/<a[^>]*>([\s\S]*?)<\/a>/i);
      if (anchor) {
        const cleaned = stripTags(anchor[1]);
        if (cleaned) return cleaned;
      }
    }
    if (topic.Text && topic.Text.includes(' - ')) {
      return topic.Text.split(' - ')[0].trim();
    }
    if (topic.FirstURL) {
      try {
        const seg = decodeURIComponent(new URL(topic.FirstURL).pathname.split('/').filter(Boolean).pop() || '');
        if (seg) return seg.replace(/_/g, ' ');
      } catch {
        // ignore invalid URL
      }
    }
    return fallback.slice(0, 64);
  };

  const normalizeDdgUrl = (rawUrl: string): string => {
    try {
      const u = new URL(rawUrl);
      if (u.hostname.replace(/^www\./, '') === 'duckduckgo.com' && u.pathname.length > 1 && !u.search) {
        const slug = u.pathname.slice(1).replace(/^c\//, '');
        if (slug && !slug.includes('/')) {
          return `https://en.wikipedia.org/wiki/${slug}`;
        }
      }
    } catch {
      // keep rawUrl if unparseable
    }
    return rawUrl;
  };

  for (const topic of data.RelatedTopics || []) {
    if (topic.FirstURL && topic.Text) {
      results.push({
        title: cleanDdgTitle(topic, topic.Text),
        url: normalizeDdgUrl(topic.FirstURL),
        snippet: topic.Text,
        source: 'DuckDuckGo',
      });
    } else if (Array.isArray(topic.Topics)) {
      for (const sub of topic.Topics) {
        if (sub.FirstURL && sub.Text) {
          results.push({
            title: cleanDdgTitle(sub, sub.Text),
            url: normalizeDdgUrl(sub.FirstURL),
            snippet: sub.Text,
            source: 'DuckDuckGo',
          });
        }
      }
    }
    if (results.length >= 6) break;
  }
  return results;
}

async function fetchWikipediaResults(query: string): Promise<SearchResultItem[]> {
  const endpoint = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&utf8=1&format=json&srlimit=6`;
  const resp = await fetch(endpoint, {
    headers: { 'User-Agent': 'DzFox/0.9.0 (UniSysDz)' },
    signal: AbortSignal.timeout(5000),
  });
  if (!resp.ok) return [];
  const data = (await resp.json()) as {
    query?: { search?: Array<{ title: string; snippet: string }> };
  };
  return (data.query?.search || []).map((item) => ({
    title: item.title,
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`,
    snippet: stripTags(item.snippet || ''),
    source: 'Wikipedia',
  }));
}

function decodeBingRedirectUrl(rawHref: string): string {
  const unescaped = decodeEntities(rawHref);
  const match = unescaped.match(/[?&]u=a1([^&]+)/);
  if (match) {
    try {
      const b64 = match[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
      const decoded = Buffer.from(padded, 'base64').toString('utf8');
      if (decoded.startsWith('http://') || decoded.startsWith('https://')) {
        return decoded;
      }
    } catch {
      // fall through
    }
  }
  return unescaped;
}

const ENGINE_LABELS: Record<string, string> = {
  google: 'Google',
  bing: 'Bing',
  ddg: 'DuckDuckGo',
  brave: 'Brave Search',
  yahoo: 'Yahoo',
  yandex: 'Yandex',
  ecosia: 'Ecosia',
  startpage: 'Startpage',
  qwant: 'Qwant',
  wiki: 'Wikipedia',
};

async function fetchRealWebResults(query: string, engineLabel: string): Promise<SearchResultItem[]> {
  const endpoint = `https://www.bing.com/search?q=${encodeURIComponent(query)}&setlang=en`;
  const resp = await fetch(endpoint, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (X11; Linux x86_64; rv:134.0) Gecko/20100101 Firefox/134.0',
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9,ar;q=0.7',
    },
    signal: AbortSignal.timeout(6000),
  });
  if (!resp.ok) return [];
  const html = await readTextWithLimit(resp, 1_500_000);

  const results: SearchResultItem[] = [];
  const blocks = html.split('<li class="b_algo"').slice(1, 14);
  for (const block of blocks) {
    const anchor = block.match(/<h2[^>]*>[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
    if (!anchor) continue;
    const targetUrl = decodeBingRedirectUrl(anchor[1]);
    if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) continue;
    try {
      const host = new URL(targetUrl).hostname.toLowerCase();
      if (host === 'www.bing.com' || host === 'bing.com') continue;
    } catch {
      continue;
    }
    const title = stripTags(anchor[2]);
    if (!title) continue;
    const pMatch =
      block.match(/<p[^>]*>([\s\S]*?)<\/p>/i) ||
      block.match(/<div class="b_caption"[^>]*>([\s\S]*?)<\/div>/i);
    const snippet = pMatch ? stripTags(pMatch[1]).slice(0, 260) : '';
    results.push({
      title,
      url: targetUrl,
      snippet: snippet || targetUrl,
      source: engineLabel,
    });
    if (results.length >= 10) break;
  }
  return results;
}

const app = express();
app.disable('x-powered-by');

app.get('/api/dzfox/search', async (req: Request, res: Response) => {
  const rawQ = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const engine = typeof req.query.engine === 'string' ? req.query.engine.toLowerCase() : 'google';
  const engineLabel = ENGINE_LABELS[engine] || 'Web';

  if (!rawQ || rawQ.length > 200) {
    res.status(400).json({ error: 'Query must be between 1 and 200 characters.', results: [] });
    return;
  }

  try {
    const merged: SearchResultItem[] = [];
    const seenUrls = new Set<string>();
    const addUnique = (items: SearchResultItem[]) => {
      for (const item of items) {
        if (!item.url.startsWith('http://') && !item.url.startsWith('https://')) continue;
        if (seenUrls.has(item.url)) continue;
        seenUrls.add(item.url);
        merged.push(item);
      }
    };

    if (engine === 'wiki') {
      const wikiItems = await fetchWikipediaResults(rawQ);
      addUnique(wikiItems);
    } else {
      // Live real websites first (no Wikipedia filler unless requested or empty!)
      const webItems = await fetchRealWebResults(rawQ, engineLabel);
      addUnique(webItems);

      if (merged.length === 0) {
        const [ddgRes, wikiRes] = await Promise.allSettled([
          fetchDuckDuckGoResults(rawQ),
          fetchWikipediaResults(rawQ),
        ]);
        if (ddgRes.status === 'fulfilled') addUnique(ddgRes.value);
        if (wikiRes.status === 'fulfilled') addUnique(wikiRes.value);
      }
    }

    res.json({
      query: rawQ,
      engine,
      results: merged.slice(0, 12),
    });
  } catch {
    res.status(502).json({ query: rawQ, engine, results: [] });
  }
});

interface YouTubeVideoItem {
  id: string;
  title: string;
  channel: string;
  duration: string;
  views: string;
  published: string;
  thumbnail: string;
}

const VALID_YT_ID = /^[a-zA-Z0-9_-]{11}$/;

async function fetchYouTubeSearch(query: string): Promise<YouTubeVideoItem[]> {
  const endpoint = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const resp = await fetch(endpoint, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (X11; Linux x86_64; rv:134.0) Gecko/20100101 Firefox/134.0',
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9,ar;q=0.7',
      Cookie: 'CONSENT=YES+cb.20210328-17-p0.en+FX+667',
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Upgrade-Insecure-Requests': '1',
    },
    signal: AbortSignal.timeout(7000),
  });
  if (!resp.ok) return [];
  const html = await readTextWithLimit(resp, 2_500_000);
  const match = html.match(/var ytInitialData = (\{[\s\S]*?\});<\/script>/);
  if (!match) return [];

  const parsed = JSON.parse(match[1]) as unknown;
  const videos: YouTubeVideoItem[] = [];
  const seen = new Set<string>();

  const walk = (node: unknown) => {
    if (!node || typeof node !== 'object' || videos.length >= 18) return;
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }
    const obj = node as Record<string, unknown>;
    const vr = obj.videoRenderer as Record<string, unknown> | undefined;
    if (vr && typeof vr.videoId === 'string' && VALID_YT_ID.test(vr.videoId) && !seen.has(vr.videoId)) {
      seen.add(vr.videoId);
      const titleObj = vr.title as { runs?: Array<{ text?: string }>; simpleText?: string } | undefined;
      const title =
        titleObj?.runs?.map((r) => r.text || '').join('').trim() ||
        titleObj?.simpleText ||
        'YouTube Video';
      const ownerObj = vr.ownerText as { runs?: Array<{ text?: string }> } | undefined;
      const channel = ownerObj?.runs?.map((r) => r.text || '').join('').trim() || '';
      const lenObj = vr.lengthText as { simpleText?: string } | undefined;
      const viewObj = vr.shortViewCountText as { simpleText?: string; runs?: Array<{ text?: string }> } | undefined;
      const views = viewObj?.simpleText || viewObj?.runs?.map((r) => r.text || '').join('') || '';
      const pubObj = vr.publishedTimeText as { simpleText?: string } | undefined;

      videos.push({
        id: vr.videoId,
        title,
        channel,
        duration: lenObj?.simpleText || '',
        views,
        published: pubObj?.simpleText || '',
        thumbnail: `https://i.ytimg.com/vi/${vr.videoId}/hqdefault.jpg`,
      });
    }
    for (const key of Object.keys(obj)) {
      walk(obj[key]);
    }
  };

  walk(parsed);
  return videos;
}

app.get('/api/dzfox/youtube', async (req: Request, res: Response) => {
  const rawQ = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const query = rawQ && rawQ.length <= 160 ? rawQ : 'algeria 4k';
  try {
    const videos = await fetchYouTubeSearch(query);
    res.json({ query, videos });
  } catch {
    res.status(502).json({ error: 'Unable to fetch YouTube results.', videos: [] });
  }
});

interface TikTokVideoItem {
  id: string;
  desc: string;
  author: string;
  cover: string;
  plays: number;
  likes: number;
}

const VALID_TIKTOK_ID = /^\d{15,22}$/;

app.get('/api/dzfox/tiktok', async (_req: Request, res: Response) => {
  try {
    const resp = await fetch('https://www.tiktok.com/', {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (X11; Linux x86_64; rv:134.0) Gecko/20100101 Firefox/134.0',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9,ar;q=0.7',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Upgrade-Insecure-Requests': '1',
      },
      signal: AbortSignal.timeout(7000),
    });
    if (!resp.ok) {
      res.status(502).json({ error: 'Unable to reach TikTok.', videos: [] });
      return;
    }
    const html = await readTextWithLimit(resp, 2_000_000);
    const match = html.match(/<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/);
    const videos: TikTokVideoItem[] = [];
    const seen = new Set<string>();

    if (match) {
      const parsed = JSON.parse(match[1]) as unknown;
      const walk = (node: unknown) => {
        if (!node || typeof node !== 'object' || videos.length >= 12) return;
        if (Array.isArray(node)) {
          for (const item of node) walk(item);
          return;
        }
        const obj = node as Record<string, unknown>;
        const rawId = typeof obj.id === 'string' || typeof obj.id === 'number' ? String(obj.id) : '';
        if (
          rawId &&
          VALID_TIKTOK_ID.test(rawId) &&
          !seen.has(rawId) &&
          typeof obj.desc === 'string' &&
          obj.author &&
          typeof obj.author === 'object' &&
          obj.video &&
          typeof obj.video === 'object'
        ) {
          seen.add(rawId);
          const authorObj = obj.author as { uniqueId?: string; nickname?: string };
          const videoObj = obj.video as { cover?: string; originCover?: string };
          const statsObj = (obj.stats || {}) as { playCount?: number; diggCount?: number };
          const coverCandidate = videoObj.cover || videoObj.originCover || '';
          videos.push({
            id: rawId,
            desc: obj.desc.slice(0, 180),
            author: authorObj.uniqueId || authorObj.nickname || 'tiktok',
            cover: coverCandidate.startsWith('https://') ? coverCandidate : '',
            plays: typeof statsObj.playCount === 'number' ? statsObj.playCount : 0,
            likes: typeof statsObj.diggCount === 'number' ? statsObj.diggCount : 0,
          });
          return;
        }
        for (const key of Object.keys(obj)) {
          walk(obj[key]);
        }
      };
      walk(parsed);
    }

    res.json({ videos });
  } catch {
    res.status(502).json({ error: 'Unable to fetch TikTok feed.', videos: [] });
  }
});

app.get('/api/dzfox/page', async (req: Request, res: Response) => {
  const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
  const strictEtp = req.query.etp !== '0';

  if (!rawUrl || rawUrl.length > 1000) {
    res.status(400).json({ error: 'A valid http/https URL is required.' });
    return;
  }

  try {
    let currentUrl = await assertSafePublicUrl(rawUrl);
    let response: globalThis.Response | null = null;

    for (let hops = 0; hops < 3; hops++) {
      const candidate = await fetch(currentUrl.toString(), {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': 'DzFox/0.9.0 (UniSysDz; Rust; rv:134.0)',
          Accept: 'text/html,application/xhtml+xml,text/plain;q=0.9',
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });

      if (candidate.status >= 300 && candidate.status < 400) {
        const location = candidate.headers.get('location');
        if (!location) {
          response = candidate;
          break;
        }
        const nextUrl = new URL(location, currentUrl).toString();
        currentUrl = await assertSafePublicUrl(nextUrl);
        continue;
      }

      response = candidate;
      break;
    }

    if (!response) {
      res.status(502).json({ error: 'Could not reach target page.' });
      return;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/') && !contentType.includes('xml') && !contentType.includes('json')) {
      res.json({
        url: currentUrl.toString(),
        title: currentUrl.hostname,
        hostname: currentUrl.hostname,
        tlsSecure: currentUrl.protocol === 'https:',
        trackersBlocked: 0,
        summary: `Remote content type (${contentType || 'binary'}) cannot be rendered inline in Reader preview.`,
        paragraphs: [],
        links: [],
      });
      return;
    }

    const html = await readTextWithLimit(response, MAX_RESPONSE_BYTES);
    res.json(extractReadablePage(currentUrl.toString(), html, strictEtp));
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to fetch page.';
    res.status(400).json({ error: message });
  }
});

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getSocialSsrKind(rawUrl: string): 'facebook' | 'linkedin' | 'telegram' | null {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase().replace(/^(www|m|mbasic|web)\./, '');
    if (host === 'facebook.com' || host === 'fb.com') return 'facebook';
    if (host === 'linkedin.com') return 'linkedin';
    if (host === 't.me' || host === 'telegram.me') return 'telegram';
    return null;
  } catch {
    return null;
  }
}

function normalizeSocialProxyUrl(rawUrl: string): string {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    if (host === 't.me' || host === 'telegram.me') {
      const parts = u.pathname.split('/').filter(Boolean);
      if (parts.length === 1 && /^[a-zA-Z0-9_]{3,64}$/.test(parts[0])) {
        return `https://t.me/s/${parts[0]}`;
      }
    }
  } catch {
    // keep rawUrl
  }
  return rawUrl;
}

function buildProxiedHtml(finalUrl: string, rawHtml: string, strictEtp: boolean, darkReader: boolean): string {
  let trackersBlocked = 0;
  let html = rawHtml;
  const socialKind = getSocialSsrKind(finalUrl);
  const stripAllScripts = socialKind !== null;

  // Strip crashing client scripts on Facebook, LinkedIn & Telegram so their real SSR HTML & CSS render cleanly inside the isolated iframe
  if (stripAllScripts) {
    html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    html = html.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '');
  } else if (strictEtp) {
    // Remove known third-party tracker scripts when ETP is enabled
    html = html.replace(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>[\s\S]*?<\/script>/gi, (full, src: string) => {
      const lower = (src || '').toLowerCase();
      if (TRACKER_DOMAINS.some((d) => lower.includes(d))) {
        trackersBlocked += 1;
        return '';
      }
      return full;
    });
  }

  // Strip meta frame-busting CSP / refresh tags
  html = html.replace(/<meta[^>]+http-equiv=["'](content-security-policy|x-frame-options|refresh)["'][^>]*>/gi, '');

  // Strip target="_blank" so links never escape DzFox
  html = html.replace(/\s+target=["']_blank["']/gi, '');

  const baseTag = `<base href="${escapeAttr(finalUrl)}">`;
  const darkReaderStyle = darkReader
    ? `<style id="dzfox-dark-reader">html { filter: invert(0.9) hue-rotate(180deg); background: #0f172a; } img, video, picture, svg { filter: invert(1) hue-rotate(180deg); }</style>`
    : '';
  const bannerColor =
    socialKind === 'facebook' ? '#1877f2' : socialKind === 'linkedin' ? '#0a66c2' : '#229ed9';
  const socialNoticeStyle = socialKind
    ? `<style id="dzfox-social-note">#dzfox-proxy-banner{position:sticky;top:0;z-index:999999;background:${bannerColor};color:#fff;font:12px/1.4 system-ui,sans-serif;padding:7px 14px;display:flex;justify-content:space-between;align-items:center;gap:12px;}body{margin-top:0!important;}</style>`
    : '';

  const bridgeData = JSON.stringify({
    url: finalUrl,
    trackersBlocked,
    socialKind,
  }).replace(/</g, '\\u003c');

  const interceptorScript = `<script>
(function () {
  var meta = ${bridgeData};
  function notify(type, payload) {
    try { window.parent.postMessage(Object.assign({ type: type }, payload), '*'); } catch (e) {}
  }
  notify('dzfox:loaded', { url: meta.url, title: document.title || '', trackersBlocked: meta.trackersBlocked });
  document.addEventListener('DOMContentLoaded', function () {
    notify('dzfox:loaded', { url: meta.url, title: document.title || '', trackersBlocked: meta.trackersBlocked });
  });
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var raw = a.getAttribute('href') || '';
    if (!raw || raw.charAt(0) === '#' || /^javascript:/i.test(raw) || /^mailto:/i.test(raw)) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      var resolved = new URL(raw, meta.url).toString();
      if (resolved.indexOf('http://') === 0 || resolved.indexOf('https://') === 0) {
        notify('dzfox:navigate', { url: resolved });
      }
    } catch (err) {}
  }, true);
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || !form.tagName || form.tagName.toLowerCase() !== 'form') return;
    e.preventDefault();
    e.stopPropagation();
    try {
      var action = form.getAttribute('action') || meta.url;
      var target = new URL(action, meta.url);
      var fd = new FormData(form);
      var params = new URLSearchParams();
      fd.forEach(function (v, k) { if (typeof v === 'string') params.append(k, v); });
      if ((form.getAttribute('method') || 'get').toLowerCase() === 'get') {
        target.search = params.toString();
        notify('dzfox:navigate', { url: target.toString() });
      }
    } catch (err) {}
  }, true);
})();
</script>`;

  const injection = `${baseTag}${darkReaderStyle}${socialNoticeStyle}${interceptorScript}`;
  let out = html;
  if (/<head[^>]*>/i.test(out)) {
    out = out.replace(/<head([^>]*)>/i, `<head$1>${injection}`);
  } else {
    out = `<!doctype html><html><head>${injection}</head><body>${out}</body></html>`;
  }
  if (socialKind) {
    const label =
      socialKind === 'facebook'
        ? 'Facebook public preview inside DzFox · Sign-in credentials are never submitted through this preview proxy.'
        : socialKind === 'linkedin'
        ? 'LinkedIn public preview inside DzFox · Sign-in credentials are never submitted through this preview proxy.'
        : 'Telegram public channel feed inside DzFox (read-only preview).';
    const banner = `<div id="dzfox-proxy-banner"><span>${label}</span></div>`;
    out = /<body[^>]*>/i.test(out)
      ? out.replace(/<body([^>]*)>/i, `<body$1>${banner}`)
      : `${banner}${out}`;
  }
  return out;
}

app.get('/api/dzfox/proxy', async (req: Request, res: Response) => {
  const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
  const strictEtp = req.query.etp !== '0';
  const darkReader = req.query.dark === '1';

  if (!rawUrl || rawUrl.length > 1000) {
    res.status(400).type('html').send('<p style="font-family:sans-serif;padding:24px;">Invalid URL.</p>');
    return;
  }

  try {
    let currentUrl = await assertSafePublicUrl(normalizeSocialProxyUrl(rawUrl));
    let response: globalThis.Response | null = null;

    for (let hops = 0; hops < 3; hops++) {
      const candidate = await fetch(currentUrl.toString(), {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64; rv:134.0) Gecko/20100101 Firefox/134.0',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9,ar;q=0.7,fr;q=0.6',
          'Sec-Fetch-Dest': 'document',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'none',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1',
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });

      if (candidate.status >= 300 && candidate.status < 400) {
        const location = candidate.headers.get('location');
        if (!location) {
          response = candidate;
          break;
        }
        const nextUrl = new URL(location, currentUrl).toString();
        currentUrl = await assertSafePublicUrl(nextUrl);
        continue;
      }

      response = candidate;
      break;
    }

    if (!response) {
      res.status(502).type('html').send('<p style="font-family:sans-serif;padding:24px;">Unable to reach remote website.</p>');
      return;
    }

    const contentType = response.headers.get('content-type') || 'text/html';
    const rawHtml = await readTextWithLimit(response, 2_000_000);

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    if (contentType.includes('text/html') || contentType.includes('application/xhtml')) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.send(buildProxiedHtml(currentUrl.toString(), rawHtml, strictEtp, darkReader));
    } else {
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.send(rawHtml);
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to load website.';
    const safeMsg = escapeAttr(msg);
    res.status(400).type('html').send(`<p style="font-family:sans-serif;padding:24px;color:#334155;">Could not load page: ${safeMsg}</p>`);
  }
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UniSysDz server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
