import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Globe,
  Plus,
  RotateCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { IMPORTANT_LINKS } from '../../data/osDefaults';
import { AppId, ImportantLink, Language } from '../../types/os';
import { UniSysDzLogo } from '../common/UniSysDzLogo';

interface WebBrowserAppProps {
  lang: Language;
  initialUrl?: string;
  onLaunchApp: (appId: AppId) => void;
}

interface BrowserTab {
  id: string;
  title: string;
  url: string;
  history: string[];
  historyIndex: number;
}

export const WebBrowserApp: React.FC<WebBrowserAppProps> = ({
  lang,
  initialUrl = 'https://unisysdz.local/handbook',
  onLaunchApp,
}) => {
  const isAr = lang === 'ar';
  const [tabs, setTabs] = useState<BrowserTab[]>([
    {
      id: 'btab-1',
      title: 'UniSysDz Portal',
      url: initialUrl,
      history: [initialUrl],
      historyIndex: 0,
    },
  ]);
  const [activeTabId, setActiveTabId] = useState('btab-1');
  const [addressInput, setAddressInput] = useState(initialUrl);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const findLinkForUrl = (url: string): ImportantLink | undefined => {
    const clean = url.trim().toLowerCase();
    return IMPORTANT_LINKS.find(
      (l) =>
        clean.includes(l.url.toLowerCase().replace('https://', '')) ||
        clean.includes(l.id.replace('link-', ''))
    );
  };

  const navigate = (targetUrl: string) => {
    const normalized = targetUrl.startsWith('http') ? targetUrl : `https://${targetUrl}`;
    const matched = findLinkForUrl(normalized);
    const title = matched
      ? isAr
        ? matched.titleAr
        : matched.titleEn
      : normalized.replace('https://', '').split('/')[0];

    setTabs((prev) =>
      prev.map((t) => {
        if (t.id !== activeTab.id) return t;
        const nextHistory = [...t.history.slice(0, t.historyIndex + 1), normalized];
        return {
          ...t,
          title,
          url: normalized,
          history: nextHistory,
          historyIndex: nextHistory.length - 1,
        };
      })
    );
    setAddressInput(normalized);
  };

  const goBack = () => {
    if (activeTab.historyIndex <= 0) return;
    const nextIdx = activeTab.historyIndex - 1;
    const url = activeTab.history[nextIdx];
    const matched = findLinkForUrl(url);
    setTabs((prev) =>
      prev.map((t) =>
        t.id === activeTab.id
          ? {
              ...t,
              url,
              historyIndex: nextIdx,
              title: matched ? (isAr ? matched.titleAr : matched.titleEn) : url,
            }
          : t
      )
    );
    setAddressInput(url);
  };

  const goForward = () => {
    if (activeTab.historyIndex >= activeTab.history.length - 1) return;
    const nextIdx = activeTab.historyIndex + 1;
    const url = activeTab.history[nextIdx];
    const matched = findLinkForUrl(url);
    setTabs((prev) =>
      prev.map((t) =>
        t.id === activeTab.id
          ? {
              ...t,
              url,
              historyIndex: nextIdx,
              title: matched ? (isAr ? matched.titleAr : matched.titleEn) : url,
            }
          : t
      )
    );
    setAddressInput(url);
  };

  const addTab = () => {
    const id = `btab-${Date.now()}`;
    const homeUrl = 'https://unisysdz.local/handbook';
    setTabs((prev) => [
      ...prev,
      { id, title: 'UniSysDz Portal', url: homeUrl, history: [homeUrl], historyIndex: 0 },
    ]);
    setActiveTabId(id);
    setAddressInput(homeUrl);
  };

  const closeTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length === 1) return;
    const next = tabs.filter((t) => t.id !== id);
    setTabs(next);
    if (activeTabId === id) {
      setActiveTabId(next[0].id);
      setAddressInput(next[0].url);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.url);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const activeLink = findLinkForUrl(activeTab.url);

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      {/* Browser Tabs */}
      <div className="flex items-center gap-1 px-2 pt-2 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTabId(tab.id);
                setAddressInput(tab.url);
              }}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-t-lg border-t border-x transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  : 'bg-transparent border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Globe className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="truncate max-w-[140px]">{tab.title}</span>
              {tabs.length > 1 && (
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => closeTab(tab.id, e)}
                  className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800"
                >
                  <X className="w-3 h-3" />
                </span>
              )}
            </button>
          );
        })}
        <button
          onClick={addTab}
          className="p-1.5 rounded-md text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800"
          title="New Tab"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Navigation & Address Bar */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <button
          onClick={goBack}
          disabled={activeTab.historyIndex <= 0}
          className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
          title="Back"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={goForward}
          disabled={activeTab.historyIndex >= activeTab.history.length - 1}
          className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
          title="Forward"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => navigate(activeTab.url)}
          className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
          title="Reload"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate(addressInput);
          }}
          className="flex-1 flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <input
            dir="ltr"
            type="text"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            className="flex-1 bg-transparent text-xs font-mono focus:outline-none"
          />
        </form>

        <button
          onClick={handleCopyUrl}
          className="flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
        >
          {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedUrl ? 'Copied' : 'Copy URL'}</span>
        </button>
      </div>

      {/* Important Links / Bookmarks Bar */}
      <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 overflow-x-auto">
        <Bookmark className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
        {IMPORTANT_LINKS.map((link) => {
          const isCurrent = activeLink?.id === link.id;
          return (
            <button
              key={link.id}
              onClick={() => navigate(link.url)}
              className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                isCurrent
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
              }`}
            >
              {isAr ? link.titleAr : link.titleEn.split(' ')[0] + ' ' + (link.titleEn.split(' ')[1] || '')}
            </button>
          );
        })}
      </div>

      {/* Viewport Page Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/40">
        {activeLink ? (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-2">
                <UniSysDzLogo size={34} showText showSlogan lang={lang} />
                <h1 className="text-xl font-semibold pt-2">
                  {isAr ? activeLink.titleAr : activeLink.titleEn}
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isAr ? activeLink.summaryAr : activeLink.summaryEn}
                </p>
              </div>
              <div className="text-[11px] font-mono text-slate-500">{activeLink.category}</div>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold">
                {isAr ? 'ملاحظات وإرشادات أساسية' : 'Key Reference Notes'}
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
                {activeLink.highlights.map((h) => (
                  <div key={h} className="px-4 py-2.5 text-xs font-mono text-slate-700 dark:text-slate-300">
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick System App Links */}
            <div className="space-y-2.5 pt-2">
              <div className="text-xs font-semibold">
                {isAr ? 'أدوات النظام المرتبطة' : 'Launch Related UniSysDz Tools'}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => onLaunchApp('software-center')}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-600"
                >
                  {isAr ? 'متجر البرامج' : 'Open Software Center'}
                </button>
                <button
                  onClick={() => onLaunchApp('drivers')}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-600"
                >
                  {isAr ? 'إدارة التعريفات' : 'Open Driver Manager'}
                </button>
                <button
                  onClick={() => onLaunchApp('wine-compat')}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-600"
                >
                  {isAr ? 'توافق برامج Linux و Windows' : 'Open Compatibility Hub'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
              <div className="text-sm font-semibold">
                {isAr ? 'بوابة الروابط المهمة والوصول السريع' : 'Important OS Links & Quick Portal'}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr
                  ? `العنوان المطلوب (${activeTab.url}) غير مخزن محلياً. يمكنك نسخه للفتح خارجياً أو تصفح المراجع الأساسية أدناه:`
                  : `Address (${activeTab.url}) is an external web destination. Copy the URL or select a verified UniSysDz reference resource below:`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {IMPORTANT_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => navigate(link.url)}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-600 text-start space-y-1.5"
                >
                  <div className="text-xs font-semibold">{isAr ? link.titleAr : link.titleEn}</div>
                  <div dir="ltr" className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 truncate">
                    {link.url}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {isAr ? link.summaryAr : link.summaryEn}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
