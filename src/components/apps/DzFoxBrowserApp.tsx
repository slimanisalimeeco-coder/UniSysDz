import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Camera,
  Code2,
  Copy,
  Download,
  EyeOff,
  Flame,
  History,
  Home,
  Layers,
  Loader2,
  Lock,
  Menu,
  PanelLeft,
  Pin,
  Plus,
  Puzzle,
  RotateCcw,
  RotateCw,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Language } from '../../types/os';
import { AboutPages } from './dzfox/AboutPages';
import { getSocialPlatform, SocialView } from './dzfox/SocialView';
import { isYouTubeUrl, YouTubeView } from './dzfox/YouTubeView';
import {
  AboutConfigFlag,
  ContainerId,
  CONTAINERS,
  DownloadEntry,
  FoxBookmark,
  FoxExtension,
  FoxTab,
  HistoryEntry,
  INITIAL_ABOUT_CONFIG,
  INITIAL_BOOKMARKS,
  INITIAL_EXTENSIONS,
  KNOWN_PAGES,
  LivePageData,
  ReadingListItem,
  SEARCH_ENGINES,
  SearchResultItem,
} from './dzfox/types';

interface DzFoxBrowserAppProps {
  lang: Language;
}

const RUST_SOURCE_SUMMARY = [
  { file: 'apps/dz-fox/Cargo.toml', desc: 'tokio, reqwest (rustls-tls), scraper, clap, serde' },
  { file: 'apps/dz-fox/src/main.rs', desc: 'CLI entry (--url, --private, --reader, --headless)' },
  { file: 'apps/dz-fox/src/engine.rs', desc: 'TLS fetch, ETP tracker blocker, Reader Mode DOM parser' },
  { file: 'apps/dz-fox/src/tabs.rs', desc: 'TabManager with isolated history stacks & private tabs' },
  { file: 'apps/dz-fox/src/features.rs', desc: 'Containers, WebExtensions, about:config feature flags' },
  { file: 'apps/dz-fox/src/bookmarks.rs', desc: 'Bookmarks & search engine registry' },
];

type ReaderTheme = 'auto' | 'light' | 'sepia' | 'dark';

export const DzFoxBrowserApp: React.FC<DzFoxBrowserAppProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  const [tabs, setTabs] = useState<FoxTab[]>([
    {
      id: 1,
      title: 'DzFox Start',
      url: 'about:home',
      history: ['about:home'],
      historyIndex: 0,
      private: false,
      pinned: false,
      muted: false,
      container: 'default',
      readerMode: false,
      trackersBlocked: 0,
      memoryMb: 68,
    },
  ]);
  const [closedTabs, setClosedTabs] = useState<FoxTab[]>([]);
  const [nextTabId, setNextTabId] = useState(2);
  const [activeTabId, setActiveTabId] = useState(1);

  const [addressInput, setAddressInput] = useState('about:home');
  const [homeQuery, setHomeQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<FoxBookmark[]>(INITIAL_BOOKMARKS);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [downloads, setDownloads] = useState<DownloadEntry[]>([]);
  const [readingList, setReadingList] = useState<ReadingListItem[]>([]);
  const [extensions, setExtensions] = useState<FoxExtension[]>(INITIAL_EXTENSIONS);
  const [configFlags, setConfigFlags] = useState<AboutConfigFlag[]>(INITIAL_ABOUT_CONFIG);

  const [searchEngine, setSearchEngine] = useState('google');
  const [zoomPercent, setZoomPercent] = useState(100);
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>('auto');
  const [readerFontSize, setReaderFontSize] = useState(15);
  const [readerSerif, setReaderSerif] = useState(true);

  const [findOpen, setFindOpen] = useState(false);
  const [findQuery, setFindQuery] = useState('');

  const [showShieldPanel, setShowShieldPanel] = useState(false);
  const [showMenuPanel, setShowMenuPanel] = useState(false);
  const [showContainerMenu, setShowContainerMenu] = useState(false);
  const [showRustPanel, setShowRustPanel] = useState(false);
  const [totalBlocked, setTotalBlocked] = useState(7);

  // Live search & page fetching state
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [pageLoading, setPageLoading] = useState(false);
  const [livePage, setLivePage] = useState<LivePageData | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);
  const [iframeLoading, setIframeLoading] = useState(false);
  const navigateRef = useRef<(raw: string) => void>(() => {});
  const activeTabRef = useRef<FoxTab>(tabs[0]);

  const getFlag = (key: string) =>
    configFlags.find((f) => f.key === key)?.value ?? false;

  const strictEtp =
    getFlag('privacy.trackingprotection.enabled') &&
    (extensions.find((e) => e.id === 'ublock')?.enabled ?? true);
  const httpsOnly = getFlag('dom.security.https_only_mode');
  const verticalTabs =
    getFlag('browser.tabs.vertical') ||
    (extensions.find((e) => e.id === 'tree-tabs')?.enabled ?? false);
  const showBookmarksBar = getFlag('browser.toolbars.bookmarks.visibility');
  const readerEnabled = getFlag('reader.parse-on-load.enabled');
  const darkReaderEnabled = extensions.find((e) => e.id === 'dark-reader')?.enabled ?? false;

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const closeAllPopovers = () => {
    setShowShieldPanel(false);
    setShowMenuPanel(false);
    setShowContainerMenu(false);
    setShowRustPanel(false);
  };

  const resolveKnownPage = (rawUrl: string) => {
    if (rawUrl.startsWith('about:') || rawUrl.startsWith('search:')) return null;
    try {
      const host = new URL(rawUrl).hostname.toLowerCase().replace(/^www\./, '');
      return (
        KNOWN_PAGES.find((p) => {
          const knownHost = new URL(p.url).hostname.toLowerCase().replace(/^www\./, '');
          return host === knownHost;
        }) || null
      );
    } catch {
      return null;
    }
  };

  const knownPage = useMemo(() => resolveKnownPage(activeTab.url), [activeTab.url]);
  const isBookmarked = bookmarks.some((b) => b.url === activeTab.url);
  const isSavedInPocket = readingList.some((r) => r.url === activeTab.url);
  const isAboutPage =
    activeTab.url.startsWith('about:') && activeTab.url !== 'about:home';

  const recordHistory = (title: string, url: string, isPrivate: boolean) => {
    if (isPrivate || url.startsWith('about:') || url.startsWith('search:')) return;
    setHistory((prev) => [
      {
        id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title,
        url,
        visitedAt: new Date().toTimeString().slice(0, 5),
      },
      ...prev.filter((item) => item.url !== url),
    ].slice(0, 80));
  };

  // Live search effect
  useEffect(() => {
    if (!activeTab.url.startsWith('search:')) {
      setSearchLoading(false);
      setSearchError(null);
      return;
    }
    const query = activeTab.url.slice(7).trim();
    if (!query) {
      setSearchResults([]);
      return;
    }
    let cancelled = false;
    setSearchLoading(true);
    setSearchError(null);

    const localMatches: SearchResultItem[] = KNOWN_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.summaryEn.toLowerCase().includes(query.toLowerCase()) ||
        p.url.toLowerCase().includes(query.toLowerCase())
    ).map((p) => ({
      title: p.title,
      url: p.url,
      snippet: isAr ? p.summaryAr : p.summaryEn,
      source: 'DzFox Index',
    }));

    const run = async () => {
      try {
        const resp = await fetch(
          `/api/dzfox/search?q=${encodeURIComponent(query)}&engine=${encodeURIComponent(searchEngine)}`
        );
        if (!resp.ok) throw new Error('Search API unavailable');
        const data = (await resp.json()) as { results?: SearchResultItem[] };
        const merged = [...localMatches, ...(data.results || [])];
        const seen = new Set<string>();
        const unique = merged.filter((item) => {
          if (seen.has(item.url)) return false;
          seen.add(item.url);
          return true;
        });
        if (!cancelled) setSearchResults(unique);
      } catch {
        if (searchEngine === 'wiki') {
          try {
            const wikiResp = await fetch(
              `https://en.wikipedia.org/w/api.php?action=opensearch&origin=*&search=${encodeURIComponent(query)}&limit=6&format=json`
            );
            if (!wikiResp.ok) throw new Error('Fallback failed');
            const tuple = (await wikiResp.json()) as [string, string[], string[], string[]];
            const wikiItems: SearchResultItem[] = (tuple[1] || []).map((title, i) => ({
              title,
              url: tuple[3]?.[i] || `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
              snippet: tuple[2]?.[i] || `Wikipedia article for ${title}.`,
              source: 'Wikipedia',
            }));
            if (!cancelled) setSearchResults([...localMatches, ...wikiItems]);
          } catch {
            if (!cancelled) {
              setSearchResults(localMatches);
              if (localMatches.length === 0) {
                setSearchError(
                  isAr
                    ? 'تعذر الاتصال بويكيبيديا حالياً.'
                    : 'Unable to reach Wikipedia right now.'
                );
              }
            }
          }
        } else if (!cancelled) {
          setSearchResults(localMatches);
          if (localMatches.length === 0) {
            setSearchError(
              isAr
                ? 'تعذر جلب نتائج الويب الحقيقية حالياً. جرّب محركاً آخر أو أعد المحاولة.'
                : 'Unable to reach live web search right now. Try another engine or retry.'
            );
          }
        }
      } finally {
        if (!cancelled) setSearchLoading(false);
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [activeTab.url, searchEngine, isAr]);

  // Reset iframe loader on URL change and keep livePage fetch strictly for Reader Mode
  useEffect(() => {
    const isHttp =
      activeTab.url.startsWith('http://') || activeTab.url.startsWith('https://');
    if (
      isHttp &&
      !activeTab.readerMode &&
      !isYouTubeUrl(activeTab.url) &&
      !getSocialPlatform(activeTab.url)
    ) {
      setIframeLoading(true);
    } else {
      setIframeLoading(false);
    }
    if (!isHttp || !activeTab.readerMode) {
      setLivePage(null);
      setPageLoading(false);
      setPageError(null);
      return;
    }

    let cancelled = false;
    setPageLoading(true);
    setPageError(null);
    setLivePage(null);

    const load = async () => {
      try {
        const resp = await fetch(
          `/api/dzfox/page?url=${encodeURIComponent(activeTab.url)}&etp=${strictEtp ? '1' : '0'}`
        );
        const data = (await resp.json()) as LivePageData & { error?: string };
        if (!resp.ok || data.error) {
          throw new Error(data.error || 'Could not load page');
        }
        if (!cancelled) {
          setLivePage(data);
          if (data.trackersBlocked > 0) {
            setTotalBlocked((prev) => prev + data.trackersBlocked);
          }
          setTabs((prev) =>
            prev.map((t) =>
              t.id === activeTab.id
                ? {
                    ...t,
                    title: data.title || t.title,
                    trackersBlocked: data.trackersBlocked,
                    memoryMb: Math.min(260, 74 + Math.round((data.wordCount || 200) / 40)),
                  }
                : t
            )
          );
          recordHistory(data.title || activeTab.url, data.url || activeTab.url, activeTab.private);
        }
      } catch (err) {
        if (!cancelled && !knownPage) {
          setPageError(
            err instanceof Error
              ? err.message
              : isAr
              ? 'تعذر جلب محتوى الصفحة.'
              : 'Unable to fetch this page inside DzFox.'
          );
        }
      } finally {
        if (!cancelled) setPageLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [activeTab.url, activeTab.id, activeTab.private, activeTab.readerMode, strictEtp, knownPage, isAr]);

  // Listen to sandboxed Web View iframe navigation & metadata messages (100% in-browser)
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== 'null') return;
      const data = event.data as {
        type?: string;
        url?: unknown;
        title?: unknown;
        trackersBlocked?: unknown;
      } | null;
      if (!data || typeof data !== 'object') return;
      if (data.type === 'dzfox:navigate' && typeof data.url === 'string') {
        if (data.url.startsWith('https://') || data.url.startsWith('http://')) {
          navigateRef.current(data.url);
        }
      } else if (data.type === 'dzfox:loaded') {
        setIframeLoading(false);
        const curTab = activeTabRef.current;
        const pageUrl = typeof data.url === 'string' ? data.url : curTab.url;
        const pageTitle = typeof data.title === 'string' && data.title.trim() ? data.title.trim() : '';
        const blocked = typeof data.trackersBlocked === 'number' ? data.trackersBlocked : 0;
        if (blocked > 0) setTotalBlocked((prev) => prev + blocked);
        setTabs((prev) =>
          prev.map((t) =>
            t.id === curTab.id
              ? {
                  ...t,
                  title: pageTitle || t.title,
                  trackersBlocked: blocked,
                }
              : t
          )
        );
        if (pageTitle) recordHistory(pageTitle, pageUrl, curTab.private);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const switchTab = (id: number) => {
    setActiveTabId(id);
    const target = tabs.find((t) => t.id === id);
    if (target) setAddressInput(target.url);
    closeAllPopovers();
  };

  const openNewTab = (isPrivate = false, initialUrl = 'about:home', container: ContainerId = 'default') => {
    const id = nextTabId;
    setNextTabId((v) => v + 1);
    const known = resolveKnownPage(initialUrl);
    const tab: FoxTab = {
      id,
      title: known ? known.title : initialUrl.startsWith('about:') && initialUrl !== 'about:home' ? initialUrl : isPrivate ? 'Private Tab' : 'DzFox Start',
      url: initialUrl,
      history: [initialUrl],
      historyIndex: 0,
      private: isPrivate,
      pinned: false,
      muted: false,
      container: isPrivate ? 'default' : container,
      readerMode: false,
      trackersBlocked: strictEtp && known ? known.trackersBlocked : 0,
      memoryMb: 64,
    };
    setTabs((prev) => [...prev, tab]);
    setActiveTabId(id);
    setAddressInput(initialUrl);
    closeAllPopovers();
  };

  const closeTab = (id: number) => {
    if (tabs.length <= 1) return;
    const target = tabs.find((t) => t.id === id);
    if (target && !target.private) {
      setClosedTabs((prev) => [target, ...prev].slice(0, 10));
    }
    const idx = tabs.findIndex((t) => t.id === id);
    const nextTabs = tabs.filter((t) => t.id !== id);
    setTabs(nextTabs);
    if (activeTabId === id) {
      const fallback = nextTabs[Math.max(0, idx - 1)];
      setActiveTabId(fallback.id);
      setAddressInput(fallback.url);
    }
  };

  const reopenClosedTab = () => {
    const last = closedTabs[0];
    if (!last) return;
    setClosedTabs((prev) => prev.slice(1));
    const id = nextTabId;
    setNextTabId((v) => v + 1);
    const restored: FoxTab = { ...last, id, pinned: false };
    setTabs((prev) => [...prev, restored]);
    setActiveTabId(id);
    setAddressInput(restored.url);
    closeAllPopovers();
  };

  const duplicateTab = (id: number) => {
    const src = tabs.find((t) => t.id === id);
    if (!src) return;
    openNewTab(src.private, src.url, src.container);
  };

  const togglePinTab = (id: number) => {
    setTabs((prev) =>
      prev.map((t) => (t.id === id ? { ...t, pinned: !t.pinned } : t))
    );
  };

  const toggleMuteTab = (id: number) => {
    setTabs((prev) =>
      prev.map((t) => (t.id === id ? { ...t, muted: !t.muted } : t))
    );
  };

  const navigate = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;
    let targetUrl = trimmed;
    if (
      !trimmed.startsWith('about:') &&
      !trimmed.startsWith('http://') &&
      !trimmed.startsWith('https://') &&
      !trimmed.startsWith('search:')
    ) {
      if (trimmed.includes('.') && !trimmed.includes(' ')) {
        targetUrl = httpsOnly ? `https://${trimmed}` : `http://${trimmed}`;
      } else {
        targetUrl = `search:${trimmed}`;
      }
    } else if (httpsOnly && trimmed.startsWith('http://')) {
      targetUrl = `https://${trimmed.slice('http://'.length)}`;
    }

    const known = resolveKnownPage(targetUrl);
    const title =
      targetUrl === 'about:home'
        ? activeTab.private
          ? 'Private Tab'
          : 'DzFox Start'
        : targetUrl.startsWith('about:')
        ? targetUrl
        : targetUrl.startsWith('search:')
        ? `${targetUrl.slice(7)} — Search`
        : known
        ? known.title
        : targetUrl.replace(/^https?:\/\//, '').slice(0, 32);

    if (known) recordHistory(known.title, known.url, activeTab.private);

    setTabs((prev) =>
      prev.map((t) => {
        if (t.id !== activeTab.id) return t;
        const sliced = t.history.slice(0, t.historyIndex + 1);
        return {
          ...t,
          title,
          url: targetUrl,
          history: [...sliced, targetUrl],
          historyIndex: sliced.length,
          trackersBlocked: strictEtp && known ? known.trackersBlocked : 0,
        };
      })
    );
    setAddressInput(targetUrl);
    setHomeQuery('');
    closeAllPopovers();
  };
  navigateRef.current = navigate;
  activeTabRef.current = activeTab;

  const goBack = () => {
    if (activeTab.historyIndex <= 0) return;
    const nextIdx = activeTab.historyIndex - 1;
    const nextUrl = activeTab.history[nextIdx];
    const known = resolveKnownPage(nextUrl);
    setTabs((prev) =>
      prev.map((t) =>
        t.id === activeTab.id
          ? {
              ...t,
              historyIndex: nextIdx,
              url: nextUrl,
              title: nextUrl === 'about:home' ? 'DzFox Start' : known?.title || nextUrl,
            }
          : t
      )
    );
    setAddressInput(nextUrl);
  };

  const goForward = () => {
    if (activeTab.historyIndex + 1 >= activeTab.history.length) return;
    const nextIdx = activeTab.historyIndex + 1;
    const nextUrl = activeTab.history[nextIdx];
    const known = resolveKnownPage(nextUrl);
    setTabs((prev) =>
      prev.map((t) =>
        t.id === activeTab.id
          ? {
              ...t,
              historyIndex: nextIdx,
              url: nextUrl,
              title: nextUrl === 'about:home' ? 'DzFox Start' : known?.title || nextUrl,
            }
          : t
      )
    );
    setAddressInput(nextUrl);
  };

  const toggleReader = () => {
    setTabs((prev) =>
      prev.map((t) => (t.id === activeTab.id ? { ...t, readerMode: !t.readerMode } : t))
    );
  };

  const toggleBookmark = () => {
    if (activeTab.url.startsWith('about:') || activeTab.url.startsWith('search:')) return;
    if (isBookmarked) {
      setBookmarks((prev) => prev.filter((b) => b.url !== activeTab.url));
    } else {
      setBookmarks((prev) => [
        ...prev,
        { title: activeTab.title, url: activeTab.url, folder: 'Toolbar' },
      ]);
    }
  };

  const togglePocket = () => {
    if (activeTab.url.startsWith('about:') || activeTab.url.startsWith('search:')) return;
    if (isSavedInPocket) {
      setReadingList((prev) => prev.filter((r) => r.url !== activeTab.url));
    } else {
      setReadingList((prev) => [
        {
          url: activeTab.url,
          title: activeTab.title,
          addedAt: new Date().toTimeString().slice(0, 5),
        },
        ...prev,
      ]);
    }
  };

  const saveSnapshotToDownloads = () => {
    const cleanName = activeTab.title.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 32) || 'page';
    const sizeKb = Math.max(8, Math.round((livePage?.wordCount || 120) * 0.14));
    setDownloads((prev) => [
      {
        id: `dl-${Date.now()}`,
        filename: `${cleanName}_snapshot.md`,
        sourceUrl: activeTab.url,
        sizeKb,
        savedAt: new Date().toTimeString().slice(0, 5),
        kind: 'Reader Snapshot',
      },
      ...prev,
    ]);
    navigate('about:downloads');
  };

  const toggleConfig = (key: string) => {
    setConfigFlags((prev) =>
      prev.map((f) => (f.key === key ? { ...f, value: !f.value } : f))
    );
  };

  const toggleExtension = (id: string) => {
    setExtensions((prev) =>
      prev.map((e) => (e.id === id ? { ...e, enabled: !e.enabled } : e))
    );
  };

  const findMatchCount = useMemo(() => {
    const q = findQuery.trim().toLowerCase();
    if (!q) return 0;
    const text = livePage
      ? `${livePage.title} ${livePage.summary} ${livePage.paragraphs.join(' ')}`
      : knownPage
      ? `${knownPage.title} ${knownPage.summaryEn} ${knownPage.readerParagraphs.join(' ')}`
      : '';
    if (!text) return 0;
    return text.toLowerCase().split(q).length - 1;
  }, [findQuery, livePage, knownPage]);

  const highlightText = (text: string) => {
    const q = findQuery.trim();
    if (!findOpen || !q) return text;
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === q.toLowerCase() ? (
        <mark key={i} className="bg-amber-300 text-slate-950 rounded px-0.5">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const searchQuery = activeTab.url.startsWith('search:') ? activeTab.url.slice(7) : '';

  const surfaceThemeClass = activeTab.private
    ? 'bg-indigo-950 text-indigo-50'
    : activeTab.readerMode && readerTheme === 'sepia'
    ? 'bg-[#f4ecd8] text-[#3b2f1e]'
    : activeTab.readerMode && readerTheme === 'light'
    ? 'bg-white text-slate-900'
    : (activeTab.readerMode && readerTheme === 'dark') || darkReaderEnabled
    ? 'bg-slate-950 text-slate-100'
    : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100';

  const renderTabItem = (tab: FoxTab, vertical = false) => {
    const active = tab.id === activeTab.id;
    const container = CONTAINERS.find((c) => c.id === tab.container) || CONTAINERS[0];
    return (
      <div
        key={tab.id}
        onClick={() => switchTab(tab.id)}
        className={`group flex items-center gap-1.5 text-xs cursor-pointer transition-colors ${
          vertical
            ? `px-2 py-1.5 rounded-md border-l-2 ${
                tab.private ? 'border-purple-400' : container.borderClass
              } ${
                active
                  ? activeTab.private
                    ? 'bg-indigo-900 text-white'
                    : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-white/40 dark:hover:bg-slate-800/60'
              }`
            : `px-2.5 py-1.5 rounded-t-lg border-t-2 ${
                tab.private ? 'border-purple-400' : container.borderClass
              } ${tab.pinned ? 'w-9 justify-center' : 'max-w-[175px] min-w-[100px]'} ${
                active
                  ? tab.private
                    ? 'bg-indigo-900 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-white/40 dark:hover:bg-slate-800/60'
              }`
        }`}
        title={tab.title}
      >
        {tab.private ? (
          <EyeOff className="w-3 h-3 text-purple-400 shrink-0" />
        ) : tab.pinned ? (
          <Pin className="w-3 h-3 text-orange-500 shrink-0" />
        ) : (
          <span className={`w-2 h-2 rounded-full shrink-0 ${container.dotClass}`} />
        )}
        {(!tab.pinned || vertical) && <span className="truncate flex-1">{tab.title}</span>}
        {(!tab.pinned || vertical) && (
          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleMuteTab(tab.id);
              }}
              className="opacity-0 group-hover:opacity-70 hover:!opacity-100 p-0.5 rounded"
              title={tab.muted ? 'Unmute' : 'Mute'}
            >
              {tab.muted ? <VolumeX className="w-2.5 h-2.5" /> : <Volume2 className="w-2.5 h-2.5" />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePinTab(tab.id);
              }}
              className="opacity-0 group-hover:opacity-70 hover:!opacity-100 p-0.5 rounded"
              title={tab.pinned ? 'Unpin' : 'Pin'}
            >
              <Pin className="w-2.5 h-2.5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                duplicateTab(tab.id);
              }}
              className="opacity-0 group-hover:opacity-70 hover:!opacity-100 p-0.5 rounded"
              title="Duplicate"
            >
              <Copy className="w-2.5 h-2.5" />
            </button>
            {tabs.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(tab.id);
                }}
                className="opacity-60 hover:opacity-100 rounded p-0.5"
                title="Close tab"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`flex flex-col h-full ${surfaceThemeClass}`}>
      {/* Horizontal Tab Strip (hidden when Vertical Tabs enabled) */}
      {!verticalTabs && (
        <div
          className={`flex items-center gap-1 px-2 pt-1.5 border-b ${
            activeTab.private
              ? 'bg-indigo-950 border-indigo-800'
              : 'bg-slate-200/80 dark:bg-slate-950 border-slate-300/70 dark:border-slate-800'
          }`}
        >
          <div className="flex items-center gap-1 flex-1 min-w-0 overflow-x-auto">
            {tabs.map((tab) => renderTabItem(tab, false))}
          </div>

          <button
            type="button"
            onClick={() => openNewTab(false)}
            title={isAr ? 'تبويب جديد' : 'New Tab'}
            className="p-1.5 rounded hover:bg-slate-300/60 dark:hover:bg-slate-800 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowContainerMenu((v) => !v);
                setShowMenuPanel(false);
                setShowShieldPanel(false);
                setShowRustPanel(false);
              }}
              title={isAr ? 'تبويب حاوية جديد' : 'New Container Tab'}
              className="p-1.5 rounded hover:bg-slate-300/60 dark:hover:bg-slate-800 shrink-0"
            >
              <Layers className="w-3.5 h-3.5" />
            </button>
            {showContainerMenu && (
              <div className="absolute right-0 top-8 z-50 w-44 p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl text-xs text-slate-900 dark:text-slate-100">
                {CONTAINERS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => openNewTab(false, 'about:home', c.id)}
                    className="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
                  >
                    <span className={`w-2 h-2 rounded-full ${c.dotClass}`} />
                    <span>{isAr ? c.nameAr : c.nameEn}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          {closedTabs.length > 0 && (
            <button
              type="button"
              onClick={reopenClosedTab}
              title={isAr ? 'إعادة فتح آخر تبويب مغلق' : 'Reopen Closed Tab'}
              className="p-1.5 rounded hover:bg-slate-300/60 dark:hover:bg-slate-800 shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => openNewTab(true)}
            title={isAr ? 'تبويب خاص جديد' : 'New Private Tab'}
            className="p-1.5 rounded hover:bg-indigo-600/20 text-indigo-500 dark:text-indigo-300 shrink-0"
          >
            <EyeOff className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Navigation & Address Bar */}
      <div
        className={`relative flex items-center gap-1 px-2 py-1.5 border-b ${
          activeTab.private
            ? 'bg-indigo-900 border-indigo-800'
            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100'
        }`}
      >
        <button
          type="button"
          onClick={() => toggleConfig('browser.tabs.vertical')}
          title={isAr ? 'تبديل التبويبات العمودية' : 'Toggle Vertical Tabs'}
          className={`p-1.5 rounded ${verticalTabs ? 'text-orange-500 bg-orange-500/10' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
        >
          <PanelLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={goBack}
          disabled={activeTab.historyIndex <= 0}
          className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
          title="Back"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={goForward}
          disabled={activeTab.historyIndex + 1 >= activeTab.history.length}
          className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
          title="Forward"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => navigate(activeTab.url)}
          className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
          title="Reload"
        >
          <RotateCw className={`w-3.5 h-3.5 ${searchLoading || pageLoading ? 'animate-spin' : ''}`} />
        </button>
        <button
          type="button"
          onClick={() => navigate('about:home')}
          className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
          title="Home"
        >
          <Home className="w-3.5 h-3.5" />
        </button>

        {/* Address Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate(addressInput);
          }}
          className={`flex-1 flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs min-w-0 ${
            activeTab.private
              ? 'bg-indigo-950 border-indigo-700'
              : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-within:border-orange-500'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              const next = !showShieldPanel;
              closeAllPopovers();
              setShowShieldPanel(next);
            }}
            title="Enhanced Tracking Protection"
            className="text-emerald-600 dark:text-emerald-400 shrink-0"
          >
            {strictEtp ? <ShieldCheck className="w-3.5 h-3.5" /> : <Shield className="w-3.5 h-3.5 text-slate-400" />}
          </button>
          {activeTab.url.startsWith('https://') && (
            <Lock className="w-3 h-3 text-slate-400 shrink-0" />
          )}
          <select
            value={searchEngine}
            onChange={(e) => setSearchEngine(e.target.value)}
            aria-label={isAr ? 'اختر محرك البحث' : 'Select search engine'}
            title={isAr ? 'محرك البحث الافتراضي' : 'Search engine'}
            className={`shrink-0 bg-transparent text-[11px] font-medium pr-1 border-r focus:outline-none cursor-pointer ${
              activeTab.private
                ? 'border-indigo-700 text-indigo-200 [&>option]:bg-indigo-950'
                : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 [&>option]:bg-white dark:[&>option]:bg-slate-900'
            }`}
          >
            {SEARCH_ENGINES.map((eng) => (
              <option key={eng.id} value={eng.id}>
                {eng.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            dir="ltr"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            placeholder={
              isAr ? 'أدخل رابطاً أو عبارة بحث أو about:config...' : 'Search, enter URL, or about:config...'
            }
            className="flex-1 bg-transparent focus:outline-none font-mono text-[11px] min-w-0"
          />
          {readerEnabled &&
            (activeTab.url.startsWith('http://') || activeTab.url.startsWith('https://')) && (
              <button
                type="button"
                onClick={toggleReader}
                title={
                  activeTab.readerMode
                    ? isAr ? 'العودة لعرض الموقع الكامل' : 'Exit Reader Mode (Full Web View)'
                    : isAr ? 'وضع القراءة المريح' : 'Enter Reader Mode'
                }
                className={`p-0.5 rounded ${
                  activeTab.readerMode
                    ? 'text-orange-500'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
              </button>
            )}
          {!activeTab.url.startsWith('about:') && !activeTab.url.startsWith('search:') && (
            <button
              type="button"
              onClick={togglePocket}
              title={isAr ? 'حفظ لقائمة القراءة' : 'Save to Reading List (Pocket)'}
              className={isSavedInPocket ? 'text-emerald-500' : 'text-slate-400 hover:text-emerald-500'}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSavedInPocket ? 'fill-current' : ''}`} />
            </button>
          )}
          <button
            type="button"
            onClick={toggleBookmark}
            title={isAr ? 'إشارة مرجعية' : 'Bookmark Page'}
            className={isBookmarked ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'}
          >
            <Star className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </form>

        <button
          type="button"
          onClick={() => setFindOpen((v) => !v)}
          title={isAr ? 'بحث في الصفحة' : 'Find in Page'}
          className={`p-1.5 rounded ${findOpen ? 'text-orange-500 bg-orange-500/10' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
        >
          <Search className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={saveSnapshotToDownloads}
          title={isAr ? 'حفظ لقطة للتنزيلات' : 'Snapshot Page to Downloads'}
          className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Camera className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => {
            const next = !showRustPanel;
            closeAllPopovers();
            setShowRustPanel(next);
          }}
          title="Rust Source Inspector"
          className={`p-1.5 rounded ${showRustPanel ? 'bg-orange-500/15 text-orange-500' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
        >
          <Code2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => {
            const next = !showMenuPanel;
            closeAllPopovers();
            setShowMenuPanel(next);
          }}
          title={isAr ? 'قائمة موزيلا' : 'Firefox Menu'}
          className={`p-1.5 rounded ${showMenuPanel ? 'bg-orange-500/15 text-orange-500' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
        >
          <Menu className="w-3.5 h-3.5" />
        </button>

        {/* ETP Shield Popover */}
        {showShieldPanel && (
          <div className="absolute left-16 top-11 z-50 w-68 p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl space-y-2.5 text-xs text-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between font-semibold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                {isAr ? 'حماية التتبع المتقدمة' : 'Enhanced Tracking Protection'}
              </span>
              <button
                type="button"
                onClick={() => toggleConfig('privacy.trackingprotection.enabled')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                  strictEtp ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              >
                {strictEtp ? 'Strict' : 'Off'}
              </button>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span>HTTPS-Only Mode</span>
              <button
                type="button"
                onClick={() => toggleConfig('dom.security.https_only_mode')}
                className="font-mono text-emerald-600 dark:text-emerald-400"
              >
                {httpsOnly ? 'On' : 'Off'}
              </button>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums border-t border-slate-200 dark:border-slate-800 pt-2">
              {isAr
                ? `${activeTab.trackersBlocked} محظور هنا · الإجمالي: ${totalBlocked}`
                : `${activeTab.trackersBlocked} blocked on page · ${totalBlocked} total`}
            </div>
          </div>
        )}

        {/* Classic-Modern Firefox Hamburger Menu */}
        {showMenuPanel && (
          <div className="absolute right-2 top-11 z-50 w-60 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl space-y-1 text-xs text-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between px-2 py-1 border-b border-slate-200 dark:border-slate-800">
              <span className="font-medium">{isAr ? 'التكبير' : 'Zoom'}</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoomPercent((z) => Math.max(70, z - 10))}
                  className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ZoomOut className="w-3 h-3" />
                </button>
                <span className="font-mono tabular-nums w-10 text-center">{zoomPercent}%</span>
                <button
                  type="button"
                  onClick={() => setZoomPercent((z) => Math.min(150, z + 10))}
                  className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ZoomIn className="w-3 h-3" />
                </button>
              </div>
            </div>
            {[
              { icon: Plus, label: isAr ? 'تبويب جديد' : 'New Tab', action: () => openNewTab(false) },
              { icon: EyeOff, label: isAr ? 'تبويب خاص جديد' : 'New Private Tab', action: () => openNewTab(true) },
              { icon: Bookmark, label: isAr ? 'الإشارات المرجعية' : 'Bookmarks', action: () => navigate('about:bookmarks') },
              { icon: BookOpen, label: isAr ? 'قائمة القراءة (Pocket)' : 'Reading List', action: () => navigate('about:readinglist') },
              { icon: History, label: isAr ? 'السجل' : 'History', action: () => navigate('about:history') },
              { icon: Download, label: isAr ? 'التنزيلات واللقطات' : 'Downloads', action: () => navigate('about:downloads') },
              { icon: Puzzle, label: isAr ? 'الإضافات والملحقات' : 'Add-ons & Themes', action: () => navigate('about:addons') },
              { icon: Activity, label: isAr ? 'مدير مهام التبويبات' : 'Task Manager', action: () => navigate('about:processes') },
              { icon: SlidersHorizontal, label: 'about:config', action: () => navigate('about:config') },
              { icon: Settings, label: isAr ? 'الإعدادات' : 'Settings', action: () => navigate('about:preferences') },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
                >
                  <Icon className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Rust Source Panel */}
        {showRustPanel && (
          <div className="absolute right-2 top-11 z-50 w-80 p-3 rounded-lg bg-slate-950 text-slate-100 border border-slate-700 shadow-xl space-y-2 text-xs">
            <div className="flex items-center justify-between font-semibold text-orange-400">
              <span>unisysdz-apps/apps/dz-fox/</span>
              <span className="text-[10px] font-mono text-slate-400">Rust 2021</span>
            </div>
            <div className="space-y-1.5">
              {RUST_SOURCE_SUMMARY.map((item) => (
                <div key={item.file} className="border-b border-slate-800 pb-1 last:border-0">
                  <div className="font-mono text-[11px] text-emerald-400">{item.file}</div>
                  <div className="text-[10px] text-slate-400">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bookmarks Toolbar */}
      {showBookmarksBar && (
        <div
          className={`flex items-center gap-1 px-3 py-1 border-b overflow-x-auto text-[11px] ${
            activeTab.private
              ? 'bg-indigo-900/70 border-indigo-800'
              : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          {bookmarks.map((bm) => (
            <button
              key={bm.url}
              type="button"
              onClick={() => navigate(bm.url)}
              className="px-2 py-0.5 rounded hover:bg-slate-200/70 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {bm.title}
            </button>
          ))}
        </div>
      )}

      {/* Find in Page Bar */}
      {findOpen && (
        <div className="flex items-center gap-2 px-3 py-1.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100">
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={findQuery}
            onChange={(e) => setFindQuery(e.target.value)}
            placeholder={isAr ? 'بحث داخل الصفحة...' : 'Find in page...'}
            className="flex-1 bg-transparent focus:outline-none text-xs"
          />
          <span className="font-mono tabular-nums text-[11px] text-slate-500">
            {findQuery ? `${findMatchCount} matches` : ''}
          </span>
          <button type="button" onClick={() => setFindOpen(false)} className="p-0.5">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Reader Mode Controls */}
      {activeTab.readerMode && (knownPage || livePage) && (
        <div className="flex flex-wrap items-center justify-center gap-3 px-3 py-1.5 border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-950 text-[11px] text-slate-700 dark:text-slate-200">
          <div className="flex items-center gap-1">
            {(['auto', 'light', 'sepia', 'dark'] as ReaderTheme[]).map((rt) => (
              <button
                key={rt}
                type="button"
                onClick={() => setReaderTheme(rt)}
                className={`px-2 py-0.5 rounded capitalize ${
                  readerTheme === rt ? 'bg-orange-500 text-white' : 'hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {rt}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setReaderSerif((v) => !v)}
            className="px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700"
          >
            {readerSerif ? 'Serif' : 'Sans'}
          </button>
          <div className="flex items-center gap-1.5">
            <span>Aa</span>
            <input
              type="range"
              min={13}
              max={22}
              value={readerFontSize}
              onChange={(e) => setReaderFontSize(Number(e.target.value))}
              className="w-20 accent-orange-500"
            />
          </div>
          {livePage?.readTimeMin && (
            <span className="font-mono tabular-nums text-slate-500">
              {livePage.readTimeMin} min read
            </span>
          )}
        </div>
      )}

      {/* Main Content Area (+ optional Vertical Tabs Sidebar) */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {verticalTabs && (
          <aside className="w-48 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-950/70 p-2 flex flex-col gap-1 overflow-y-auto">
            <div className="flex items-center justify-between px-1 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              <span>{isAr ? 'التبويبات' : 'Tabs'} ({tabs.length})</span>
              <div className="flex gap-1">
                <button type="button" onClick={() => openNewTab(false)} title="New Tab">
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => openNewTab(true)} title="New Private Tab">
                  <EyeOff className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            {tabs.map((tab) => renderTabItem(tab, true))}
          </aside>
        )}

        <div
          className={`flex-1 relative min-h-0 ${
            (activeTab.url.startsWith('http://') || activeTab.url.startsWith('https://')) &&
            !activeTab.readerMode
              ? 'overflow-hidden p-0'
              : 'overflow-y-auto p-6'
          }`}
          style={{ fontSize: `${zoomPercent}%` }}
          onClick={closeAllPopovers}
        >
          {isAboutPage ? (
            <AboutPages
              url={activeTab.url}
              lang={lang}
              tabs={tabs}
              bookmarks={bookmarks}
              history={history}
              downloads={downloads}
              readingList={readingList}
              extensions={extensions}
              configFlags={configFlags}
              searchEngine={searchEngine}
              onNavigate={navigate}
              onRemoveBookmark={(u) => setBookmarks((prev) => prev.filter((b) => b.url !== u))}
              onClearHistory={() => setHistory([])}
              onClearDownloads={() => setDownloads([])}
              onRemoveReadingItem={(u) => setReadingList((prev) => prev.filter((r) => r.url !== u))}
              onToggleExtension={toggleExtension}
              onToggleConfig={toggleConfig}
              onChangeSearchEngine={setSearchEngine}
              onCloseTab={closeTab}
            />
          ) : activeTab.url === 'about:home' ? (
            <div className="max-w-xl mx-auto space-y-6 pt-3">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-orange-500/15 text-orange-500">
                  {activeTab.private ? <EyeOff className="w-6 h-6 text-indigo-300" /> : <Flame className="w-6 h-6" />}
                </div>
                <h3 className="text-xl font-bold tracking-tight">
                  {activeTab.private
                    ? isAr ? 'التصفح الخاص — DzFox' : 'DzFox Private Window'
                    : 'DzFox Browser'}
                </h3>
                <p className="text-xs opacity-70">
                  {isAr
                    ? 'متصفح مستوحى من موزيلا بلغة Rust · كل التصفح يبقى داخل المتصفح'
                    : 'Mozilla-inspired Rust browser · 100% in-browser navigation'}
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate(homeQuery);
                }}
                className="relative"
              >
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={homeQuery}
                  onChange={(e) => setHomeQuery(e.target.value)}
                  placeholder={
                    isAr
                      ? `ابحث عبر ${SEARCH_ENGINES.find((e) => e.id === searchEngine)?.name} أو أدخل رابطاً...`
                      : `Search with ${SEARCH_ENGINES.find((e) => e.id === searchEngine)?.name} or enter URL...`
                  }
                  className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border focus:outline-none focus:border-orange-500 ${
                    activeTab.private
                      ? 'bg-indigo-900 border-indigo-700 text-white placeholder:text-indigo-300'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                  }`}
                />
              </form>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {SEARCH_ENGINES.map((eng) => {
                    const active = searchEngine === eng.id;
                    return (
                      <button
                        key={eng.id}
                        type="button"
                        onClick={() => {
                          setSearchEngine(eng.id);
                          if (homeQuery.trim()) navigate(`search:${homeQuery.trim()}`);
                        }}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-orange-500 text-white border-orange-500'
                            : activeTab.private
                            ? 'bg-indigo-900/60 border-indigo-700 text-indigo-100 hover:border-purple-400'
                            : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-orange-500'
                        }`}
                      >
                        {eng.name}
                      </button>
                    );
                  })}
                </div>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      const activeEng = SEARCH_ENGINES.find((e) => e.id === searchEngine);
                      if (activeEng?.url) navigate(activeEng.url);
                    }}
                    className="text-[11px] font-mono text-orange-600 dark:text-orange-400 hover:underline cursor-pointer"
                  >
                    {isAr
                      ? `فتح الصفحة الرئيسية لـ ${SEARCH_ENGINES.find((e) => e.id === searchEngine)?.name}`
                      : `Open ${SEARCH_ENGINES.find((e) => e.id === searchEngine)?.name} homepage`}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-semibold text-center opacity-70">
                  {isAr ? 'وسائل التواصل الاجتماعي' : 'Social Media'}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {[
                    { label: 'YouTube', url: 'https://www.youtube.com/', dot: 'bg-red-600' },
                    { label: 'Facebook', url: 'https://www.facebook.com/', dot: 'bg-blue-600' },
                    { label: 'TikTok', url: 'https://www.tiktok.com/', dot: 'bg-pink-500' },
                    { label: 'Instagram', url: 'https://www.instagram.com/', dot: 'bg-purple-500' },
                    { label: 'X', url: 'https://x.com/', dot: 'bg-slate-900 dark:bg-slate-100' },
                    { label: 'Reddit', url: 'https://www.reddit.com/', dot: 'bg-orange-600' },
                    { label: 'Telegram', url: 'https://t.me/s/telegram', dot: 'bg-sky-500' },
                    { label: 'LinkedIn', url: 'https://www.linkedin.com/', dot: 'bg-blue-700' },
                    { label: 'Threads', url: 'https://www.threads.net/', dot: 'bg-zinc-700' },
                    { label: 'Pinterest', url: 'https://www.pinterest.com/', dot: 'bg-rose-600' },
                    { label: 'Snapchat', url: 'https://www.snapchat.com/', dot: 'bg-yellow-400' },
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => navigate(s.url)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                        activeTab.private
                          ? 'bg-indigo-900/60 border-indigo-700 text-indigo-100 hover:border-purple-400'
                          : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-orange-500'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                      <span>{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {KNOWN_PAGES.map((p) => (
                  <button
                    key={p.url}
                    type="button"
                    onClick={() => navigate(p.url)}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      activeTab.private
                        ? 'bg-indigo-900/60 border-indigo-800 hover:border-purple-400'
                        : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-orange-500'
                    }`}
                  >
                    <div className="text-xs font-semibold truncate">{p.title}</div>
                    <div className="text-[10px] opacity-60 mt-0.5 truncate">{p.category}</div>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono opacity-75">
                <button type="button" onClick={() => navigate('about:addons')} className="hover:underline">
                  about:addons
                </button>
                <span>·</span>
                <button type="button" onClick={() => navigate('about:history')} className="hover:underline">
                  about:history
                </button>
                <span>·</span>
                <button type="button" onClick={() => navigate('about:config')} className="hover:underline">
                  about:config
                </button>
                <span>·</span>
                <button type="button" onClick={() => navigate('about:processes')} className="hover:underline">
                  about:processes
                </button>
              </div>
            </div>
          ) : activeTab.url.startsWith('search:') ? (
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="flex items-center justify-between text-xs opacity-70">
                <span>
                  {SEARCH_ENGINES.find((e) => e.id === searchEngine)?.name} ·{' '}
                  {searchLoading
                    ? isAr ? 'جارٍ البحث...' : 'Searching...'
                    : `${searchResults.length} results for “${searchQuery}”`}
                </span>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        searchQuery.includes('.') ? searchQuery : `${searchQuery.replace(/\s+/g, '')}.com`
                      )
                    }
                    className="text-orange-600 dark:text-orange-400 hover:underline font-mono text-[11px]"
                  >
                    {isAr
                      ? 'فتح الموقع داخل DzFox'
                      : `Open ${searchQuery.includes('.') ? searchQuery : `${searchQuery.replace(/\s+/g, '')}.com`}`}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pb-1 border-b border-slate-200/70 dark:border-slate-800">
                {SEARCH_ENGINES.map((eng) => (
                  <button
                    key={eng.id}
                    type="button"
                    onClick={() => setSearchEngine(eng.id)}
                    className={`px-2 py-0.5 rounded text-[11px] font-medium border transition-colors cursor-pointer ${
                      searchEngine === eng.id
                        ? 'bg-orange-500 text-white border-orange-500'
                        : 'border-slate-200 dark:border-slate-800 hover:border-orange-500 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {eng.name}
                  </button>
                ))}
              </div>

              {searchLoading ? (
                <div className="flex items-center gap-2 py-8 justify-center text-xs opacity-70">
                  <Loader2 className="w-4 h-4 animate-spin text-orange-500" />
                  <span>{isAr ? 'جارٍ جلب النتائج داخل DzFox...' : 'Fetching live search results...'}</span>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 text-xs opacity-75">
                  {searchError ||
                    (isAr
                      ? `لم يتم العثور على نتائج لـ "${searchQuery}".`
                      : `No results found for “${searchQuery}”.`)}
                </div>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {searchResults.map((hit) => (
                    <div key={hit.url} className="py-3 space-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => navigate(hit.url)}
                          className="text-sm font-semibold text-orange-600 dark:text-orange-400 hover:underline text-left cursor-pointer"
                        >
                          {hit.title}
                        </button>
                        <span className="text-[10px] font-mono opacity-60 shrink-0">
                          {hit.source}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate(hit.url)}
                        className="block max-w-full text-left text-[11px] font-mono text-emerald-600 dark:text-emerald-400 hover:underline truncate cursor-pointer"
                      >
                        {hit.url}
                      </button>
                      <p className="text-xs opacity-85 leading-relaxed">{hit.snippet}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (activeTab.url.startsWith('http://') || activeTab.url.startsWith('https://')) &&
            !activeTab.readerMode &&
            isYouTubeUrl(activeTab.url) ? (
            <YouTubeView
              url={activeTab.url}
              lang={lang}
              darkMode={activeTab.private || darkReaderEnabled}
              onNavigate={navigate}
              onTitleUpdate={(nextTitle) => {
                const curTab = activeTabRef.current;
                if (!nextTitle || curTab.title === nextTitle) return;
                setTabs((prev) =>
                  prev.map((t) => (t.id === curTab.id ? { ...t, title: nextTitle } : t))
                );
                recordHistory(nextTitle, curTab.url, curTab.private);
              }}
            />
          ) : (activeTab.url.startsWith('http://') || activeTab.url.startsWith('https://')) &&
            !activeTab.readerMode &&
            getSocialPlatform(activeTab.url) ? (
            <SocialView
              url={activeTab.url}
              platform={getSocialPlatform(activeTab.url)!}
              lang={lang}
              darkMode={activeTab.private || darkReaderEnabled}
              onNavigate={navigate}
              onTitleUpdate={(nextTitle) => {
                const curTab = activeTabRef.current;
                if (!nextTitle || curTab.title === nextTitle) return;
                setTabs((prev) =>
                  prev.map((t) => (t.id === curTab.id ? { ...t, title: nextTitle } : t))
                );
                recordHistory(nextTitle, curTab.url, curTab.private);
              }}
            />
          ) : (activeTab.url.startsWith('http://') || activeTab.url.startsWith('https://')) &&
            !activeTab.readerMode ? (
            <div className="relative w-full h-full bg-white">
              {iframeLoading && (
                <div className="absolute top-2 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/85 text-white text-[11px]">
                  <Loader2 className="w-3 h-3 animate-spin text-orange-400" />
                  <span>{isAr ? 'جارٍ تحميل الصفحة...' : 'Loading page...'}</span>
                </div>
              )}
              <iframe
                key={`${activeTab.id}-${activeTab.url}-${strictEtp ? '1' : '0'}-${darkReaderEnabled ? '1' : '0'}`}
                src={`/api/dzfox/proxy?url=${encodeURIComponent(activeTab.url)}&etp=${strictEtp ? '1' : '0'}&dark=${darkReaderEnabled ? '1' : '0'}`}
                sandbox="allow-scripts allow-forms"
                referrerPolicy="no-referrer"
                title={activeTab.title}
                onLoad={() => setIframeLoading(false)}
                className="w-full h-full border-0 bg-white"
              />
            </div>
          ) : pageLoading ? (
            <div className="flex items-center gap-2 py-12 justify-center text-xs opacity-70">
              <Loader2 className="w-4 h-4 animate-spin text-orange-500" />
              <span>
                {isAr
                  ? `جارٍ تجهيز وضع القراءة لـ ${activeTab.url}...`
                  : `Preparing Reader Mode for ${activeTab.url}...`}
              </span>
            </div>
          ) : livePage ? (
            <article
              style={activeTab.readerMode ? { fontSize: `${readerFontSize}px` } : undefined}
              className={
                activeTab.readerMode
                  ? `max-w-xl mx-auto space-y-4 ${readerSerif ? 'font-serif' : 'font-sans'}`
                  : 'max-w-2xl mx-auto space-y-4'
              }
            >
              <div className="space-y-1 border-b border-slate-200/70 dark:border-slate-800 pb-3">
                <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  {activeTab.readerMode ? 'Reader Mode · ' : ''}
                  {livePage.tlsSecure ? 'HTTPS' : 'HTTP'} · {livePage.trackersBlocked} trackers blocked
                  {livePage.wordCount ? ` · ${livePage.wordCount} words` : ''}
                </div>
                <h2 className="text-lg font-bold">{highlightText(livePage.title)}</h2>
                <p className="text-xs opacity-65 font-mono truncate">{livePage.url}</p>
              </div>

              {livePage.summary && (
                <p className="text-sm leading-relaxed">{highlightText(livePage.summary)}</p>
              )}

              {!activeTab.readerMode && livePage.headings && livePage.headings.length > 0 && (
                <div className="flex flex-wrap gap-1.5 text-[11px] opacity-75">
                  {livePage.headings.slice(0, 6).map((h) => (
                    <span key={h} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/70">
                      {h}
                    </span>
                  ))}
                </div>
              )}

              {livePage.paragraphs.length > 0 && (
                <div className="space-y-3 text-sm leading-7">
                  {livePage.paragraphs.map((para, i) => (
                    <p key={i}>{highlightText(para)}</p>
                  ))}
                </div>
              )}

              {!activeTab.readerMode && livePage.links.length > 0 && (
                <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-semibold opacity-70">
                    {isAr ? 'روابط داخل الصفحة (تفتح داخل DzFox)' : 'Links on this page (stay in DzFox)'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {livePage.links.map((lk) => (
                      <button
                        key={lk.url}
                        type="button"
                        onClick={() => navigate(lk.url)}
                        className="text-left text-xs text-orange-600 dark:text-orange-400 hover:underline truncate cursor-pointer"
                      >
                        {lk.text}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ) : knownPage ? (
            <article
              style={activeTab.readerMode ? { fontSize: `${readerFontSize}px` } : undefined}
              className={
                activeTab.readerMode
                  ? `max-w-xl mx-auto space-y-4 ${readerSerif ? 'font-serif' : 'font-sans'}`
                  : 'max-w-2xl mx-auto space-y-4'
              }
            >
              <div className="space-y-1 border-b border-slate-200/70 dark:border-slate-800 pb-3">
                <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  {activeTab.readerMode ? 'Reader Mode · ' : ''}
                  {knownPage.category} · {activeTab.trackersBlocked} trackers blocked
                </div>
                <h2 className="text-lg font-bold">{highlightText(knownPage.title)}</h2>
                <p className="text-xs opacity-65 font-mono truncate">{knownPage.url}</p>
              </div>
              <p className="text-sm leading-relaxed">
                {highlightText(isAr ? knownPage.summaryAr : knownPage.summaryEn)}
              </p>
              {activeTab.readerMode ? (
                <div className="space-y-3 text-sm leading-7">
                  {knownPage.readerParagraphs.map((para, i) => (
                    <p key={i}>{highlightText(para)}</p>
                  ))}
                </div>
              ) : (
                <ul className="space-y-1.5 text-xs border-t border-slate-200/70 dark:border-slate-800 pt-3">
                  {knownPage.highlights.map((h) => (
                    <li key={h} className="py-1 border-b border-slate-200/40 dark:border-slate-800/40 last:border-0">
                      · {highlightText(h)}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ) : (
            <div className="max-w-lg mx-auto p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <div className="font-semibold text-sm">
                {isAr ? 'تعذر عرض محتوى الصفحة' : 'Could Not Load Page Inside DzFox'}
              </div>
              <p className="opacity-75 leading-relaxed">
                {pageError ||
                  (isAr
                    ? 'لم يتمكن المتصفح من قراءة هذه الصفحة.'
                    : 'DzFox could not extract readable content from this address.')}
              </p>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => navigate(activeTab.url)}
                  className="px-3 py-1.5 rounded bg-orange-600 text-white hover:bg-orange-700 font-medium"
                >
                  {isAr ? 'إعادة المحاولة' : 'Retry'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('about:home')}
                  className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700"
                >
                  {isAr ? 'العودة للرئيسية' : 'Back Home'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
