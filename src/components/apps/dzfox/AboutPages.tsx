import React, { useState } from 'react';
import {
  Activity,
  Bookmark,
  Download,
  History,
  Puzzle,
  Search,
  Settings,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { Language } from '../../../types/os';
import {
  AboutConfigFlag,
  CONTAINERS,
  DownloadEntry,
  FoxBookmark,
  FoxExtension,
  FoxTab,
  HistoryEntry,
  ReadingListItem,
  SEARCH_ENGINES,
} from './types';

interface AboutPagesProps {
  url: string;
  lang: Language;
  tabs: FoxTab[];
  bookmarks: FoxBookmark[];
  history: HistoryEntry[];
  downloads: DownloadEntry[];
  readingList: ReadingListItem[];
  extensions: FoxExtension[];
  configFlags: AboutConfigFlag[];
  searchEngine: string;
  onNavigate: (url: string) => void;
  onRemoveBookmark: (url: string) => void;
  onClearHistory: () => void;
  onClearDownloads: () => void;
  onRemoveReadingItem: (url: string) => void;
  onToggleExtension: (id: string) => void;
  onToggleConfig: (key: string) => void;
  onChangeSearchEngine: (engine: string) => void;
  onCloseTab: (id: number) => void;
}

export const AboutPages: React.FC<AboutPagesProps> = ({
  url,
  lang,
  tabs,
  bookmarks,
  history,
  downloads,
  readingList,
  extensions,
  configFlags,
  searchEngine,
  onNavigate,
  onRemoveBookmark,
  onClearHistory,
  onClearDownloads,
  onRemoveReadingItem,
  onToggleExtension,
  onToggleConfig,
  onChangeSearchEngine,
  onCloseTab,
}) => {
  const isAr = lang === 'ar';
  const [filter, setFilter] = useState('');
  const q = filter.trim().toLowerCase();

  if (url === 'about:bookmarks') {
    const items = bookmarks.filter(
      (b) => !q || b.title.toLowerCase().includes(q) || b.url.toLowerCase().includes(q)
    );
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-500" />
            <span>{isAr ? 'مكتبة الإشارات المرجعية' : 'Bookmarks Library'}</span>
          </h2>
          <span className="text-xs font-mono tabular-nums text-slate-500">{items.length}</span>
        </div>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={isAr ? 'تصفية الإشارات...' : 'Filter bookmarks...'}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
          />
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {items.map((b) => (
            <div key={b.url} className="py-2.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => onNavigate(b.url)}
                  className="text-sm font-medium text-orange-600 dark:text-orange-400 hover:underline truncate block text-left"
                >
                  {b.title}
                </button>
                <div className="text-[11px] font-mono text-slate-500 truncate">{b.url}</div>
              </div>
              <button
                type="button"
                onClick={() => onRemoveBookmark(b.url)}
                className="p-1.5 rounded text-slate-400 hover:text-rose-500"
                title="Remove"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (url === 'about:readinglist') {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {isAr ? 'قائمة القراءة (Pocket)' : 'Reading List (Pocket)'}
          </h2>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {readingList.length}
          </span>
        </div>
        {readingList.length === 0 ? (
          <p className="text-xs text-slate-500">
            {isAr
              ? 'لا توجد مقالات محفوظة بعد. اضغط على أيقونة الحفظ داخل أي صفحة.'
              : 'No saved articles yet. Click the Save button on any article page.'}
          </p>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {readingList.map((item) => (
              <div key={item.url} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.url)}
                    className="text-sm font-medium text-orange-600 dark:text-orange-400 hover:underline truncate block text-left"
                  >
                    {item.title}
                  </button>
                  <div className="text-[11px] font-mono text-slate-500 truncate">
                    {item.url} · {item.addedAt}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveReadingItem(item.url)}
                  className="p-1.5 rounded text-slate-400 hover:text-rose-500"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (url === 'about:history') {
    const items = history.filter(
      (h) => !q || h.title.toLowerCase().includes(q) || h.url.toLowerCase().includes(q)
    );
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <History className="w-5 h-5 text-orange-500" />
            <span>{isAr ? 'سجل التصفح' : 'Browsing History'}</span>
          </h2>
          <button
            type="button"
            onClick={onClearHistory}
            className="px-3 py-1 text-xs rounded border border-rose-500/40 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
          >
            {isAr ? 'مسح السجل' : 'Clear History'}
          </button>
        </div>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={isAr ? 'ابحث في السجل...' : 'Search history...'}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
          />
        </div>
        {items.length === 0 ? (
          <p className="text-xs text-slate-500">
            {isAr ? 'السجل فارغ (التبويبات الخاصة لا تُسجَّل أبداً).' : 'History is empty (Private tabs are never recorded).'}
          </p>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {items.map((h) => (
              <div key={h.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onNavigate(h.url)}
                    className="text-sm font-medium text-orange-600 dark:text-orange-400 hover:underline truncate block text-left"
                  >
                    {h.title}
                  </button>
                  <div className="text-[11px] font-mono text-slate-500 truncate">{h.url}</div>
                </div>
                <span className="text-[11px] font-mono tabular-nums text-slate-400 shrink-0">
                  {h.visitedAt}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (url === 'about:downloads') {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Download className="w-5 h-5 text-emerald-600" />
            <span>{isAr ? 'مدير التنزيلات واللقطات' : 'Downloads & Snapshots'}</span>
          </h2>
          {downloads.length > 0 && (
            <button
              type="button"
              onClick={onClearDownloads}
              className="px-3 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isAr ? 'مسح القائمة' : 'Clear List'}
            </button>
          )}
        </div>
        {downloads.length === 0 ? (
          <p className="text-xs text-slate-500">
            {isAr
              ? 'لا توجد تنزيلات حالياً. استخدم زر حفظ اللقطة في شريط المتصفح لحفظ نسخة من أي صفحة.'
              : 'No downloads yet. Click the Snapshot button in the toolbar to save any page.'}
          </p>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {downloads.map((d) => (
              <div key={d.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{d.filename}</div>
                  <div className="text-[11px] font-mono text-slate-500 truncate">
                    {d.kind} · {d.sizeKb} KB · {d.savedAt}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(d.sourceUrl)}
                  className="text-xs text-orange-600 dark:text-orange-400 hover:underline shrink-0"
                >
                  {isAr ? 'فتح المصدر' : 'Open Source'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (url === 'about:addons') {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Puzzle className="w-5 h-5 text-orange-500" />
          <span>{isAr ? 'الإضافات والملحقات (WebExtensions)' : 'Add-ons & Extensions'}</span>
        </h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {extensions.map((ext) => (
            <div key={ext.id} className="py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-sm font-semibold">
                  {ext.name} <span className="text-[11px] font-mono font-normal text-slate-400">v{ext.version}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr ? ext.descAr : ext.descEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleExtension(ext.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md shrink-0 ${
                  ext.enabled
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {ext.enabled ? (isAr ? 'مفعّل' : 'Enabled') : (isAr ? 'معطّل' : 'Disabled')}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (url === 'about:config') {
    const flags = configFlags.filter(
      (f) => !q || f.key.toLowerCase().includes(q) || f.descEn.toLowerCase().includes(q)
    );
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-orange-500" />
          <span>about:config</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {isAr
            ? 'إعدادات موزيلا المتقدمة — أي تغيير ينعكس فوراً على سلوك DzFox.'
            : 'Classic Mozilla advanced preference flags — toggles take effect immediately.'}
        </p>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search preference name..."
            className="w-full pl-8 pr-3 py-1.5 text-xs font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
          />
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {flags.map((flag) => (
            <div key={flag.key} className="py-2.5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-xs font-mono font-semibold truncate">{flag.key}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr ? flag.descAr : flag.descEn}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleConfig(flag.key)}
                className={`px-3 py-1 text-xs font-mono font-medium rounded shrink-0 ${
                  flag.value
                    ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/40'
                    : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
                }`}
              >
                {flag.value ? 'true' : 'false'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (url === 'about:processes') {
    const totalMem = tabs.reduce((acc, t) => acc + t.memoryMb, 0);
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-600" />
            <span>{isAr ? 'مدير مهام المتصفح' : 'Tab Task Manager (about:processes)'}</span>
          </h2>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            Total: {totalMem} MB
          </span>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {tabs.map((t) => {
            const container = CONTAINERS.find((c) => c.id === t.container);
            return (
              <div key={t.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <div className="font-medium truncate">
                    {t.title} {t.pinned ? '· Pinned' : ''} {t.private ? '· Private' : ''}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 truncate">
                    {container?.nameEn} · {t.url}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono tabular-nums text-slate-500">{t.memoryMb} MB</span>
                  {tabs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onCloseTab(t.id)}
                      className="text-rose-500 hover:underline"
                    >
                      {isAr ? 'إنهاء' : 'End'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Default: about:preferences
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <h2 className="text-lg font-bold flex items-center gap-2">
        <Settings className="w-5 h-5 text-orange-500" />
        <span>{isAr ? 'تفضيلات DzFox' : 'DzFox Preferences'}</span>
      </h2>
      <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="text-xs font-semibold">
          {isAr ? 'محرك البحث الافتراضي' : 'Default Search Engine'}
        </div>
        <div className="flex flex-wrap gap-2">
          {SEARCH_ENGINES.map((eng) => (
            <button
              key={eng.id}
              type="button"
              onClick={() => onChangeSearchEngine(eng.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border ${
                searchEngine === eng.id
                  ? 'border-orange-500 bg-orange-500/10 text-orange-600 dark:text-orange-400'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              {eng.name}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-2 text-xs">
        <div className="font-semibold">{isAr ? 'الصفحات الداخلية (about:*)' : 'Quick Internal Pages'}</div>
        <div className="flex flex-wrap gap-2">
          {[
            'about:home',
            'about:bookmarks',
            'about:readinglist',
            'about:history',
            'about:downloads',
            'about:addons',
            'about:config',
            'about:processes',
          ].map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => onNavigate(page)}
              className="px-2.5 py-1 rounded font-mono text-[11px] border border-slate-200 dark:border-slate-800 hover:border-orange-500"
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
