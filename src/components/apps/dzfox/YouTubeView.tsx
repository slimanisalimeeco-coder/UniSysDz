import React, { useEffect, useMemo, useState } from 'react';
import { Loader2, Play, Search } from 'lucide-react';
import { Language } from '../../../types/os';

export interface YouTubeVideoItem {
  id: string;
  title: string;
  channel: string;
  duration: string;
  views: string;
  published: string;
  thumbnail: string;
}

interface YouTubeViewProps {
  url: string;
  lang: Language;
  darkMode?: boolean;
  onNavigate: (url: string) => void;
  onTitleUpdate?: (title: string) => void;
}

const VALID_VIDEO_ID = /^[a-zA-Z0-9_-]{11}$/;

const CATEGORIES = [
  { id: 'algeria 4k', labelEn: 'Algeria', labelAr: 'الجزائر' },
  { id: 'technology news', labelEn: 'Technology', labelAr: 'تكنولوجيا' },
  { id: 'rust programming', labelEn: 'Rust Lang', labelAr: 'لغة Rust' },
  { id: 'football highlights', labelEn: 'Football', labelAr: 'كرة القدم' },
  { id: 'world news live', labelEn: 'News', labelAr: 'أخبار' },
  { id: 'science documentary', labelEn: 'Science', labelAr: 'علوم' },
  { id: 'lofi music', labelEn: 'Music', labelAr: 'موسيقى' },
];

export function isYouTubeUrl(rawUrl: string): boolean {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase().replace(/^(www|m|music)\./, '');
    return host === 'youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com';
  } catch {
    return false;
  }
}

function parseYouTubeRoute(rawUrl: string): {
  mode: 'watch' | 'search' | 'home';
  videoId: string | null;
  query: string;
} {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase().replace(/^(www|m|music)\./, '');

    if (host === 'youtu.be') {
      const candidate = parsed.pathname.split('/').filter(Boolean)[0] || '';
      if (VALID_VIDEO_ID.test(candidate)) {
        return { mode: 'watch', videoId: candidate, query: '' };
      }
    }

    if (parsed.pathname === '/watch') {
      const v = parsed.searchParams.get('v') || '';
      if (VALID_VIDEO_ID.test(v)) {
        return { mode: 'watch', videoId: v, query: '' };
      }
    }

    const shortOrEmbed = parsed.pathname.match(/^\/(?:shorts|embed|live)\/([a-zA-Z0-9_-]{11})/);
    if (shortOrEmbed && VALID_VIDEO_ID.test(shortOrEmbed[1])) {
      return { mode: 'watch', videoId: shortOrEmbed[1], query: '' };
    }

    if (parsed.pathname === '/results') {
      const q = (parsed.searchParams.get('search_query') || '').trim();
      return { mode: 'search', videoId: null, query: q };
    }

    return { mode: 'home', videoId: null, query: '' };
  } catch {
    return { mode: 'home', videoId: null, query: '' };
  }
}

export const YouTubeView: React.FC<YouTubeViewProps> = ({
  url,
  lang,
  darkMode = false,
  onNavigate,
  onTitleUpdate,
}) => {
  const isAr = lang === 'ar';
  const route = useMemo(() => parseYouTubeRoute(url), [url]);
  const [searchInput, setSearchInput] = useState(route.query);
  const [activeQuery, setActiveQuery] = useState(route.query || 'algeria 4k');
  const [videos, setVideos] = useState<YouTubeVideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (route.mode === 'search' && route.query) {
      setSearchInput(route.query);
      setActiveQuery(route.query);
    } else if (route.mode === 'home') {
      setSearchInput('');
    }
  }, [route.mode, route.query]);

  const onTitleUpdateRef = React.useRef(onTitleUpdate);
  onTitleUpdateRef.current = onTitleUpdate;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    const q = route.mode === 'search' && route.query ? route.query : activeQuery;

    const load = async () => {
      try {
        const resp = await fetch(`/api/dzfox/youtube?q=${encodeURIComponent(q)}`);
        const data = (await resp.json()) as { videos?: YouTubeVideoItem[]; error?: string };
        if (!resp.ok || data.error) {
          throw new Error(data.error || 'Failed to load YouTube videos');
        }
        const safeVideos = (data.videos || []).filter((v) => VALID_VIDEO_ID.test(v.id));
        if (!cancelled) {
          setVideos(safeVideos);
          if (route.mode === 'watch' && route.videoId) {
            const current = safeVideos.find((v) => v.id === route.videoId);
            onTitleUpdateRef.current?.(current ? `${current.title} - YouTube` : 'YouTube');
          } else if (route.mode === 'search' && route.query) {
            onTitleUpdateRef.current?.(`${route.query} - YouTube`);
          } else {
            onTitleUpdateRef.current?.('YouTube');
          }
        }
      } catch {
        if (!cancelled) {
          setError(
            isAr
              ? 'تعذر جلب فيديوهات يوتيوب حالياً. حاول مرة أخرى.'
              : 'Unable to load YouTube videos right now. Please try again.'
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [route.mode, route.query, route.videoId, activeQuery, isAr]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (!q) {
      onNavigate('https://www.youtube.com/');
      return;
    }
    setActiveQuery(q);
    onNavigate(`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`);
  };

  const activeVideo =
    route.mode === 'watch' && route.videoId
      ? videos.find((v) => v.id === route.videoId) || null
      : null;

  const surface = darkMode
    ? 'bg-[#0f0f0f] text-zinc-100'
    : 'bg-white text-zinc-900';
  const cardSub = darkMode ? 'text-zinc-400' : 'text-zinc-600';
  const borderCol = darkMode ? 'border-zinc-800' : 'border-zinc-200';

  return (
    <div className={`w-full h-full flex flex-col overflow-hidden ${surface}`}>
      {/* Compact YouTube Header */}
      <div className={`flex items-center gap-3 px-4 py-2.5 border-b shrink-0 ${borderCol}`}>
        <button
          type="button"
          onClick={() => onNavigate('https://www.youtube.com/')}
          className="flex items-center gap-1.5 font-bold text-sm tracking-tight shrink-0 cursor-pointer"
        >
          <span className="inline-flex items-center justify-center w-6 h-4 rounded bg-red-600 text-white">
            <Play className="w-2.5 h-2.5 fill-current" />
          </span>
          <span>YouTube</span>
        </button>

        <form onSubmit={submitSearch} className="flex-1 max-w-lg mx-auto flex items-center">
          <div
            className={`flex items-center flex-1 rounded-full border overflow-hidden ${
              darkMode
                ? 'bg-zinc-900 border-zinc-700 focus-within:border-blue-500'
                : 'bg-zinc-50 border-zinc-300 focus-within:border-blue-500'
            }`}
          >
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={isAr ? 'ابحث في يوتيوب...' : 'Search YouTube...'}
              className="flex-1 px-3.5 py-1.5 text-xs bg-transparent focus:outline-none min-w-0"
            />
            <button
              type="submit"
              aria-label="Search"
              className={`px-3.5 py-1.5 border-l cursor-pointer ${
                darkMode
                  ? 'border-zinc-700 bg-zinc-800 hover:bg-zinc-700'
                  : 'border-zinc-300 bg-zinc-100 hover:bg-zinc-200'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>

      {/* Category Chips */}
      {route.mode !== 'watch' && (
        <div className={`flex items-center gap-2 px-4 py-2 border-b overflow-x-auto shrink-0 ${borderCol}`}>
          {CATEGORIES.map((cat) => {
            const active = activeQuery.toLowerCase() === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveQuery(cat.id);
                  setSearchInput(isAr ? cat.labelAr : cat.labelEn);
                  onNavigate(`https://www.youtube.com/results?search_query=${encodeURIComponent(cat.id)}`);
                }}
                className={`px-3 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? darkMode
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-zinc-900 text-white'
                    : darkMode
                    ? 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                    : 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
                }`}
              >
                {isAr ? cat.labelAr : cat.labelEn}
              </button>
            );
          })}
        </div>
      )}

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4">
        {route.mode === 'watch' && route.videoId ? (
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 space-y-3">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black">
                <iframe
                  key={route.videoId}
                  src={`https://www.youtube-nocookie.com/embed/${route.videoId}?rel=0&autoplay=1`}
                  title={activeVideo?.title || 'YouTube Video Player'}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full border-0"
                />
              </div>
              {activeVideo && (
                <div className="space-y-1">
                  <h2 className="text-base font-semibold leading-snug">{activeVideo.title}</h2>
                  <div className={`text-xs flex flex-wrap gap-2 ${cardSub}`}>
                    <span className="font-medium">{activeVideo.channel}</span>
                    {activeVideo.views && <span>· {activeVideo.views}</span>}
                    {activeVideo.published && <span>· {activeVideo.published}</span>}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold opacity-80">
                {isAr ? 'فيديوهات مقترحة' : 'Up next'}
              </div>
              {videos
                .filter((v) => v.id !== route.videoId)
                .slice(0, 8)
                .map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onNavigate(`https://www.youtube.com/watch?v=${v.id}`)}
                    className={`w-full flex gap-2.5 text-left rounded-lg p-1 transition-colors cursor-pointer ${
                      darkMode ? 'hover:bg-zinc-900' : 'hover:bg-zinc-100'
                    }`}
                  >
                    <div className="relative w-32 aspect-video rounded-md overflow-hidden bg-zinc-800 shrink-0">
                      <img
                        src={v.thumbnail}
                        alt={v.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      {v.duration && (
                        <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/85 text-white text-[9px] font-mono tabular-nums">
                          {v.duration}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="text-[11px] font-semibold line-clamp-2 leading-tight">
                        {v.title}
                      </div>
                      <div className={`text-[10px] truncate ${cardSub}`}>{v.channel}</div>
                      {v.views && (
                        <div className={`text-[10px] truncate ${cardSub}`}>{v.views}</div>
                      )}
                    </div>
                  </button>
                ))}
            </div>
          </div>
        ) : loading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-2 text-xs opacity-70">
            <Loader2 className="w-5 h-5 animate-spin text-red-600" />
            <span>{isAr ? 'جارٍ تحميل فيديوهات يوتيوب...' : 'Loading YouTube videos...'}</span>
          </div>
        ) : error ? (
          <div className="max-w-md mx-auto mt-12 p-5 rounded-xl border border-red-500/30 text-center space-y-2 text-xs">
            <div className="font-semibold text-red-600 dark:text-red-400">{error}</div>
            <button
              type="button"
              onClick={() => onNavigate(`https://www.youtube.com/results?search_query=${encodeURIComponent(activeQuery)}`)}
              className="px-3 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700 font-medium cursor-pointer"
            >
              {isAr ? 'إعادة المحاولة' : 'Retry'}
            </button>
          </div>
        ) : videos.length === 0 ? (
          <div className="max-w-md mx-auto mt-12 text-center text-xs opacity-70">
            {isAr ? 'لم يتم العثور على فيديوهات مطابقة.' : 'No matching YouTube videos found.'}
          </div>
        ) : (
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {videos.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => onNavigate(`https://www.youtube.com/watch?v=${v.id}`)}
                className="group text-left space-y-2 cursor-pointer"
              >
                <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-zinc-800">
                  <img
                    src={v.thumbnail}
                    alt={v.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                  {v.duration && (
                    <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/85 text-white text-[10px] font-mono tabular-nums">
                      {v.duration}
                    </span>
                  )}
                </div>
                <div className="space-y-0.5 px-0.5">
                  <div className="text-xs font-semibold line-clamp-2 leading-snug group-hover:text-red-600 dark:group-hover:text-red-400">
                    {v.title}
                  </div>
                  <div className={`text-[11px] truncate ${cardSub}`}>{v.channel}</div>
                  <div className={`text-[10px] truncate ${cardSub}`}>
                    {[v.views, v.published].filter(Boolean).join(' · ')}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
