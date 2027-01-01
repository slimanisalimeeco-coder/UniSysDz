import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Globe, Loader2, Play, Search, ShieldCheck } from 'lucide-react';
import { Language } from '../../../types/os';
import { SearchResultItem } from './types';

export type SocialPlatformId =
  | 'tiktok'
  | 'instagram'
  | 'x'
  | 'reddit'
  | 'threads'
  | 'pinterest'
  | 'snapchat';

interface TikTokVideoItem {
  id: string;
  desc: string;
  author: string;
  cover: string;
  plays: number;
  likes: number;
}

interface SocialMeta {
  id: SocialPlatformId;
  name: string;
  accent: string;
  homeUrl: string;
  placeholderEn: string;
  placeholderAr: string;
  searchPrefix: string;
  suggestedTopics: string[];
  embedHintEn: string;
  embedHintAr: string;
}

export const SOCIAL_PLATFORM_META: Record<SocialPlatformId, SocialMeta> = {
  tiktok: {
    id: 'tiktok',
    name: 'TikTok',
    accent: 'from-rose-500 via-pink-500 to-cyan-400',
    homeUrl: 'https://www.tiktok.com/',
    placeholderEn: 'Paste TikTok video URL or search topic / creator...',
    placeholderAr: 'الصق رابط فيديو تيك توك أو ابحث عن موضوع أو صانع محتوى...',
    searchPrefix: 'tiktok',
    suggestedTopics: ['Algeria', 'Tech', 'Football', 'Cooking', 'Comedy'],
    embedHintEn: 'Direct video playback works for any tiktok.com/@user/video/ID link.',
    embedHintAr: 'يمكنك تشغيل أي رابط فيديو تيك توك مباشرة داخل DzFox.',
  },
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    accent: 'from-amber-500 via-pink-500 to-purple-600',
    homeUrl: 'https://www.instagram.com/',
    placeholderEn: 'Paste Instagram post/reel URL or search account / topic...',
    placeholderAr: 'الصق رابط منشور أو ريل إنستغرام أو ابحث عن حساب أو موضوع...',
    searchPrefix: 'instagram',
    suggestedTopics: ['NASA', 'Algeria', 'Photography', 'Design', 'Travel'],
    embedHintEn: 'Direct embeds work for any instagram.com/p/CODE or /reel/CODE link.',
    embedHintAr: 'يمكنك فتح أي منشور أو ريل إنستغرام عام مباشرة داخل DzFox.',
  },
  x: {
    id: 'x',
    name: 'X (Twitter)',
    accent: 'from-slate-700 to-slate-900',
    homeUrl: 'https://x.com/',
    placeholderEn: 'Paste X/Twitter post URL or search news / topic...',
    placeholderAr: 'الصق رابط منشور X/تويتر أو ابحث عن أخبار أو موضوع...',
    searchPrefix: 'twitter x',
    suggestedTopics: ['Breaking News', 'AI', 'Rust', 'Algeria', 'Sports'],
    embedHintEn: 'Direct embeds work for any x.com/user/status/ID link.',
    embedHintAr: 'يمكنك عرض أي منشور عام من X/تويتر مباشرة داخل DzFox.',
  },
  reddit: {
    id: 'reddit',
    name: 'Reddit',
    accent: 'from-orange-500 to-red-600',
    homeUrl: 'https://www.reddit.com/',
    placeholderEn: 'Search subreddit, discussion, or topic on Reddit...',
    placeholderAr: 'ابحث في مجتمعات Reddit أو النقاشات...',
    searchPrefix: 'reddit',
    suggestedTopics: ['r/rust', 'r/algeria', 'r/technology', 'r/linux', 'r/worldnews'],
    embedHintEn: 'Reddit restricts direct server previews; live web discussions stay browsable right here.',
    embedHintAr: 'يقيّد Reddit الفتح المباشر؛ يمكنك تصفح النقاشات والنتائج الحية هنا مباشرة.',
  },
  threads: {
    id: 'threads',
    name: 'Threads',
    accent: 'from-zinc-700 to-zinc-950',
    homeUrl: 'https://www.threads.net/',
    placeholderEn: 'Search Threads creators, news, or topics...',
    placeholderAr: 'ابحث في Threads عن الحسابات أو المواضيع...',
    searchPrefix: 'threads meta',
    suggestedTopics: ['Tech', 'Creators', 'News', 'Design', 'Sports'],
    embedHintEn: 'Threads requires sign-in for full feeds; live public discovery runs inside DzFox.',
    embedHintAr: 'يتطلب Threads تسجيل الدخول للخلاصة الكاملة؛ البحث العام يعمل هنا داخل DzFox.',
  },
  pinterest: {
    id: 'pinterest',
    name: 'Pinterest',
    accent: 'from-red-600 to-rose-700',
    homeUrl: 'https://www.pinterest.com/',
    placeholderEn: 'Search Pinterest ideas, design, decor, or recipes...',
    placeholderAr: 'ابحث في Pinterest عن أفكار، تصميم، ديكور أو وصفات...',
    searchPrefix: 'pinterest ideas',
    suggestedTopics: ['UI Design', 'Architecture', 'Wallpapers', 'Minimal Decor', 'Recipes'],
    embedHintEn: 'Browse real public Pinterest ideas and links inside DzFox.',
    embedHintAr: 'تصفّح أفكار وروابط Pinterest العامة داخل DzFox.',
  },
  snapchat: {
    id: 'snapchat',
    name: 'Snapchat',
    accent: 'from-yellow-400 to-amber-500',
    homeUrl: 'https://www.snapchat.com/',
    placeholderEn: 'Search Snapchat creators, Spotlight, or stories...',
    placeholderAr: 'ابحث في Snapchat عن صناع المحتوى أو القصص...',
    searchPrefix: 'snapchat spotlight',
    suggestedTopics: ['Spotlight', 'Creators', 'Travel', 'Tech', 'Music'],
    embedHintEn: 'Private snaps stay protected; search public Snapchat Spotlight & stories here.',
    embedHintAr: 'الرسائل الخاصة محمية؛ ابحث عن القصص العامة وSpotlight هنا.',
  },
};

export function getSocialPlatform(rawUrl: string): SocialPlatformId | null {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase().replace(/^(www|m|vm|old|mobile)\./, '');
    if (host === 'tiktok.com') return 'tiktok';
    if (host === 'instagram.com') return 'instagram';
    if (host === 'x.com' || host === 'twitter.com') return 'x';
    if (host === 'reddit.com') return 'reddit';
    if (host === 'threads.net') return 'threads';
    if (host === 'pinterest.com') return 'pinterest';
    if (host === 'snapchat.com') return 'snapchat';
    return null;
  } catch {
    return null;
  }
}

const VALID_TIKTOK_ID = /^\d{15,22}$/;
const VALID_IG_CODE = /^[a-zA-Z0-9_-]{5,20}$/;
const VALID_TWEET_ID = /^\d{10,22}$/;

function parseEmbed(platform: SocialPlatformId, rawUrl: string): { src: string; aspect: string; label: string } | null {
  try {
    const u = new URL(rawUrl);
    if (platform === 'tiktok') {
      const m = u.pathname.match(/\/video\/(\d{15,22})/);
      if (m && VALID_TIKTOK_ID.test(m[1])) {
        return {
          src: `https://www.tiktok.com/embed/v2/${m[1]}`,
          aspect: 'max-w-[360px] h-[640px]',
          label: `TikTok Video #${m[1]}`,
        };
      }
    }
    if (platform === 'instagram') {
      const m = u.pathname.match(/\/(?:p|reel|tv)\/([a-zA-Z0-9_-]{5,20})/);
      if (m && VALID_IG_CODE.test(m[1])) {
        return {
          src: `https://www.instagram.com/p/${m[1]}/embed/`,
          aspect: 'max-w-[440px] h-[600px]',
          label: `Instagram Post ${m[1]}`,
        };
      }
    }
    if (platform === 'x') {
      const m = u.pathname.match(/\/status\/(\d{10,22})/);
      if (m && VALID_TWEET_ID.test(m[1])) {
        return {
          src: `https://platform.twitter.com/embed/Tweet.html?id=${m[1]}&dnt=true`,
          aspect: 'max-w-[540px] h-[520px]',
          label: `Post #${m[1]}`,
        };
      }
    }
  } catch {
    return null;
  }
  return null;
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

interface SocialViewProps {
  url: string;
  platform: SocialPlatformId;
  lang: Language;
  darkMode?: boolean;
  onNavigate: (url: string) => void;
  onTitleUpdate?: (title: string) => void;
}

export const SocialView: React.FC<SocialViewProps> = ({
  url,
  platform,
  lang,
  darkMode = false,
  onNavigate,
  onTitleUpdate,
}) => {
  const isAr = lang === 'ar';
  const meta = SOCIAL_PLATFORM_META[platform];
  const embed = useMemo(() => parseEmbed(platform, url), [platform, url]);

  const [input, setInput] = useState('');
  const [topic, setTopic] = useState(meta.suggestedTopics[0]);
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [tiktokVideos, setTiktokVideos] = useState<TikTokVideoItem[]>([]);
  const [loading, setLoading] = useState(true);

  const onTitleUpdateRef = useRef(onTitleUpdate);
  onTitleUpdateRef.current = onTitleUpdate;

  useEffect(() => {
    setTopic(meta.suggestedTopics[0]);
    setInput('');
    onTitleUpdateRef.current?.(embed ? `${meta.name} — ${embed.label}` : meta.name);
  }, [platform, meta.name, meta.suggestedTopics, embed]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    const load = async () => {
      try {
        if (platform === 'tiktok') {
          const ttResp = await fetch('/api/dzfox/tiktok');
          if (ttResp.ok) {
            const ttData = (await ttResp.json()) as { videos?: TikTokVideoItem[] };
            if (!cancelled) {
              setTiktokVideos((ttData.videos || []).filter((v) => VALID_TIKTOK_ID.test(v.id)));
            }
          }
        }
        const searchQ = `${meta.searchPrefix} ${topic}`;
        const resp = await fetch(`/api/dzfox/search?q=${encodeURIComponent(searchQ)}&engine=google`);
        if (resp.ok) {
          const data = (await resp.json()) as { results?: SearchResultItem[] };
          if (!cancelled) setResults(data.results || []);
        }
      } catch {
        // leave empty gracefully
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [platform, meta.searchPrefix, topic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      onNavigate(trimmed);
      return;
    }
    setTopic(trimmed);
  };

  const surface = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900';
  const subtle = darkMode ? 'text-slate-400' : 'text-slate-600';
  const borderCol = darkMode ? 'border-slate-800' : 'border-slate-200';
  const cardBg = darkMode ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200';

  return (
    <div className={`w-full h-full flex flex-col overflow-hidden ${surface}`}>
      {/* Platform Header */}
      <div className={`border-b shrink-0 ${borderCol}`}>
        <div className={`h-1 w-full bg-gradient-to-r ${meta.accent}`} />
        <div className="flex flex-wrap items-center gap-3 px-4 py-2.5">
          <button
            type="button"
            onClick={() => onNavigate(meta.homeUrl)}
            className="flex items-center gap-2 font-bold text-sm tracking-tight shrink-0 cursor-pointer"
          >
            <span className={`w-6 h-6 rounded-lg bg-gradient-to-br ${meta.accent} flex items-center justify-center text-white text-[11px]`}>
              {meta.name.slice(0, 1)}
            </span>
            <span>{meta.name}</span>
          </button>

          <form onSubmit={handleSubmit} className="flex-1 min-w-[200px] max-w-xl flex items-center gap-1.5">
            <div className={`flex items-center flex-1 rounded-full border px-3 py-1 text-xs ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'}`}>
              <Search className="w-3.5 h-3.5 opacity-50 shrink-0 mr-1.5" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isAr ? meta.placeholderAr : meta.placeholderEn}
                className="flex-1 bg-transparent focus:outline-none min-w-0"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-1 rounded-full bg-orange-600 text-white text-xs font-medium hover:bg-orange-700 shrink-0 cursor-pointer"
            >
              {isAr ? 'فتح' : 'Go'}
            </button>
          </form>

          <div className={`text-[10px] flex items-center gap-1 ${subtle} shrink-0`}>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>{isAr ? 'معزول وآمن' : 'Isolated preview'}</span>
          </div>
        </div>

        {/* Topic Chips */}
        <div className="flex items-center gap-1.5 px-4 pb-2 overflow-x-auto">
          {meta.suggestedTopics.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTopic(t);
                setInput(t);
              }}
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium whitespace-nowrap border cursor-pointer ${
                topic === t
                  ? 'bg-orange-500 text-white border-orange-500'
                  : darkMode
                  ? 'border-slate-700 text-slate-300 hover:border-orange-500'
                  : 'border-slate-200 text-slate-700 hover:border-orange-500'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        <div className={`max-w-4xl mx-auto px-3 py-2 rounded-lg border text-[11px] flex items-center gap-2 ${cardBg} ${subtle}`}>
          <Globe className="w-3.5 h-3.5 text-orange-500 shrink-0" />
          <span>{isAr ? meta.embedHintAr : meta.embedHintEn}</span>
        </div>

        {/* Direct Official Embed Player (TikTok video, Instagram post/reel, X tweet) */}
        {embed && (
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-2">
            <div className={`w-full ${embed.aspect} rounded-xl overflow-hidden border ${borderCol} bg-black/5`}>
              <iframe
                key={embed.src}
                src={embed.src}
                title={embed.label}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}

        {/* Live TikTok Trending Video Feed */}
        {platform === 'tiktok' && tiktokVideos.length > 0 && (
          <div className="max-w-4xl mx-auto space-y-3">
            <div className="text-xs font-semibold flex items-center gap-1.5">
              <Play className="w-3.5 h-3.5 text-rose-500 fill-current" />
              <span>{isAr ? 'فيديو تيك توك مباشر (يعمل داخل DzFox)' : 'Live TikTok Video (Plays Inside DzFox)'}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {tiktokVideos.slice(0, 4).map((v) => (
                <div key={v.id} className={`rounded-xl border overflow-hidden ${cardBg}`}>
                  <div className="w-full h-[540px] bg-black/10">
                    <iframe
                      src={`https://www.tiktok.com/embed/v2/${v.id}`}
                      title={v.desc || `TikTok @${v.author}`}
                      allow="autoplay; encrypted-media; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="w-full h-full border-0"
                    />
                  </div>
                  <div className="p-3 space-y-1 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigate(`https://www.tiktok.com/@${v.author}/video/${v.id}`)}
                        className="font-semibold text-orange-600 dark:text-orange-400 hover:underline cursor-pointer"
                      >
                        @{v.author}
                      </button>
                      <span className={`font-mono text-[10px] ${subtle}`}>
                        {v.plays > 0 ? `${formatCount(v.plays)} views` : ''}
                        {v.likes > 0 ? ` · ${formatCount(v.likes)} likes` : ''}
                      </span>
                    </div>
                    {v.desc && <p className={`line-clamp-2 leading-relaxed ${subtle}`}>{v.desc}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Web Discovery for the Platform */}
        <div className="max-w-4xl mx-auto space-y-2.5">
          <div className="text-xs font-semibold flex items-center justify-between">
            <span>
              {isAr
                ? `نتائج وروابط ${meta.name} المباشرة لـ "${topic}"`
                : `Live ${meta.name} web results for “${topic}”`}
            </span>
            {loading && <Loader2 className="w-3.5 h-3.5 animate-spin text-orange-500" />}
          </div>
          {!loading && results.length === 0 ? (
            <div className={`p-4 rounded-xl border text-xs ${cardBg} ${subtle}`}>
              {isAr
                ? 'لا توجد نتائج حالياً. جرّب كلمة بحث أخرى أو الصق رابطاً مباشراً.'
                : 'No live results found yet. Try another keyword or paste a direct post/video URL.'}
            </div>
          ) : (
            <div className={`divide-y border rounded-xl overflow-hidden ${borderCol} ${darkMode ? 'divide-slate-800' : 'divide-slate-200'}`}>
              {results.map((hit) => (
                <button
                  key={hit.url}
                  type="button"
                  onClick={() => onNavigate(hit.url)}
                  className={`w-full p-3 text-left transition-colors cursor-pointer block ${darkMode ? 'hover:bg-slate-900' : 'hover:bg-slate-50'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline">
                      {hit.title}
                    </span>
                    <ExternalLink className="w-3 h-3 opacity-40 shrink-0 mt-0.5" />
                  </div>
                  <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 truncate mt-0.5">
                    {hit.url}
                  </div>
                  <p className={`text-[11px] mt-1 line-clamp-2 leading-relaxed ${subtle}`}>
                    {hit.snippet}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
