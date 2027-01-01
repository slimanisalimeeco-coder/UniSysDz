import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  Download,
  File,
  FileText,
  FolderOpen,
  History,
  Home,
  Plus,
  Printer,
  Save,
  Search,
  Settings,
  Share2,
  Star,
  UserCircle2,
  X,
} from 'lucide-react';
import { Language } from '../../../types/os';
import {
  OFFICE_TEMPLATES,
  RecentWorkspaceDoc,
  STORAGE_KEY_PERSONAL_TEMPLATES,
  SUGGESTED_TEMPLATE_SEARCHES,
} from './officeTemplates';
import { TemplateThumbnail } from './TemplateThumbnail';

export type BackstageSection =
  | 'home'
  | 'new'
  | 'open'
  | 'info'
  | 'save'
  | 'saveas'
  | 'history'
  | 'print'
  | 'share'
  | 'export'
  | 'close'
  | 'account'
  | 'options';

interface PersonalTemplateEntry {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

interface FileBackstageViewProps {
  lang: Language;
  initialSection?: BackstageSection;
  docTitle: string;
  onDocTitle: (t: string) => void;
  wordCount: number;
  charCount: number;
  undoCount: number;
  autoSave: boolean;
  onToggleAutoSave: () => void;
  showRuler: boolean;
  onToggleRuler: () => void;
  showMarks: boolean;
  onToggleMarks: () => void;
  rtl: boolean;
  onSetRtl: (rtl: boolean) => void;
  onCloseBackstage: () => void;
  onNewBlank: () => void;
  onApplyTemplateId: (templateId: string, docTitleOverride?: string) => void;
  onOpenLocalFile: (content: string, isHtml: boolean, filename: string) => void;
  onSaveNow: () => void;
  onUndo: () => void;
  onExportMd: (filename?: string) => void;
  onExportHtml: (filename?: string) => void;
  onExportTxt: (filename?: string) => void;
  onPrint: () => void;
  onCopyPlainText: () => void;
  userName?: string;
  onOpenWordOptions: () => void;
  recentDocs: RecentWorkspaceDoc[];
  onTogglePinRecent: (id: string) => void;
  onOpenRecentDoc: (doc: RecentWorkspaceDoc) => void;
  currentDocPlainText: string;
}

export const FileBackstageView: React.FC<FileBackstageViewProps> = (props) => {
  const isAr = props.lang === 'ar';
  const [section, setSection] = useState<BackstageSection>(props.initialSection || 'home');
  const [copied, setCopied] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);
  const [homeNewExpanded, setHomeNewExpanded] = useState(true);
  const [homeDocsTab, setHomeDocsTab] = useState<'recent' | 'favorites'>('recent');
  const [newTemplatesTab, setNewTemplatesTab] = useState<'office' | 'personal'>('office');
  const [templateSearch, setTemplateSearch] = useState('');
  const [selectedSuggested, setSelectedSuggested] = useState<string>('');
  const [personalTemplates, setPersonalTemplates] = useState<PersonalTemplateEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PERSONAL_TEMPLATES);
      return saved ? (JSON.parse(saved) as PersonalTemplateEntry[]) : [];
    } catch {
      return [];
    }
  });
  const openFileRef = useRef<HTMLInputElement>(null);

  const navTop: Array<{ id: BackstageSection; label: string; labelAr: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'home', label: 'Home', labelAr: 'الرئيسية', icon: Home },
    { id: 'new', label: 'New', labelAr: 'جديد', icon: File },
    { id: 'open', label: 'Open', labelAr: 'فتح', icon: FolderOpen },
  ];

  const navMid: Array<{ id: BackstageSection; label: string; labelAr: string; disabled?: boolean }> = [
    { id: 'info', label: 'Info', labelAr: 'معلومات' },
    { id: 'save', label: 'Save', labelAr: 'حفظ' },
    { id: 'saveas', label: 'Save As', labelAr: 'حفظ باسم' },
    { id: 'history', label: 'History', labelAr: 'السجل', disabled: props.undoCount === 0 },
    { id: 'print', label: 'Print', labelAr: 'طباعة' },
    { id: 'share', label: 'Share', labelAr: 'مشاركة' },
    { id: 'export', label: 'Export', labelAr: 'تصدير' },
    { id: 'close', label: 'Close', labelAr: 'إغلاق' },
  ];

  const navBottom: Array<{ id: BackstageSection; label: string; labelAr: string }> = [
    { id: 'account', label: 'Account', labelAr: 'الحساب' },
    { id: 'options', label: 'Options', labelAr: 'خيارات' },
  ];

  const handleSelectNav = (id: BackstageSection) => {
    if (id === 'save') {
      props.onSaveNow();
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 1800);
    } else if (id === 'close') {
      props.onNewBlank();
      props.onCloseBackstage();
      return;
    } else if (id === 'options') {
      props.onOpenWordOptions();
      return;
    }
    setSection(id);
  };

  const handleLocalFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const isHtml = /\.html?$/i.test(file.name);
      props.onOpenLocalFile(text, isHtml, file.name);
      props.onCloseBackstage();
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const homeFeaturedTemplates = useMemo(
    () => OFFICE_TEMPLATES.filter((t) => t.featuredOnHome),
    []
  );

  const filteredTemplates = useMemo(() => {
    const q = templateSearch.trim().toLowerCase();
    return OFFICE_TEMPLATES.filter((t) => {
      if (selectedSuggested && t.category !== selectedSuggested) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.titleAr.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [templateSearch, selectedSuggested]);

  const displayedRecentDocs = useMemo(() => {
    if (homeDocsTab === 'favorites') {
      return props.recentDocs.filter((d) => d.pinned);
    }
    return props.recentDocs;
  }, [props.recentDocs, homeDocsTab]);

  const saveCurrentAsPersonalTemplate = () => {
    const entry: PersonalTemplateEntry = {
      id: `pt-${Date.now()}`,
      title: `${props.docTitle || 'Custom_Template'}`,
      content: props.currentDocPlainText || 'Custom Workspace Template',
      createdAt: new Date().toLocaleDateString(),
    };
    const next = [entry, ...personalTemplates];
    setPersonalTemplates(next);
    try {
      localStorage.setItem(STORAGE_KEY_PERSONAL_TEMPLATES, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="absolute inset-0 z-40 flex bg-[#f3f3f3] dark:bg-slate-950 text-slate-900 dark:text-slate-100 select-none">
      <input
        ref={openFileRef}
        type="file"
        accept=".txt,.md,.html,.htm"
        onChange={handleLocalFileChange}
        className="hidden"
      />

      {/* Left Word Backstage Navigation Rail */}
      <nav className="w-40 shrink-0 bg-[#f3f3f3] dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col py-2.5 overflow-y-auto text-[12px]">
        <div className="px-4 pb-3">
          <button
            type="button"
            title={isAr ? 'العودة إلى المستند' : 'Back to Document'}
            onClick={props.onCloseBackstage}
            className="w-7 h-7 rounded-full border border-slate-400 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-0.5">
          {navTop.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`relative w-full flex items-center gap-3 px-4 py-2 text-left transition-colors cursor-pointer ${
                  active
                    ? 'text-[#2b579a] dark:text-sky-400 font-medium bg-white/60 dark:bg-slate-900/70'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-900'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[#2b579a] dark:bg-sky-400" />
                )}
                <Icon className="w-4 h-4 shrink-0" />
                <span>{isAr ? item.labelAr : item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mx-4 my-2 border-t border-slate-300/80 dark:border-slate-800" />

        <div className="space-y-0.5">
          {navMid.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={item.disabled}
                onClick={() => handleSelectNav(item.id)}
                className={`relative w-full flex items-center px-11 py-1.5 text-left transition-colors cursor-pointer disabled:text-slate-400 dark:disabled:text-slate-600 disabled:cursor-not-allowed ${
                  active
                    ? 'text-[#2b579a] dark:text-sky-400 font-medium bg-white/60 dark:bg-slate-900/70'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-900'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r bg-[#2b579a] dark:bg-sky-400" />
                )}
                <span>{isAr ? item.labelAr : item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mx-4 my-2 border-t border-slate-300/80 dark:border-slate-800" />

        <div className="space-y-0.5">
          {navBottom.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`relative w-full flex items-center px-11 py-1.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'text-[#2b579a] dark:text-sky-400 font-medium bg-white/60 dark:bg-slate-900/70'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-900'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r bg-[#2b579a] dark:bg-sky-400" />
                )}
                <span>{isAr ? item.labelAr : item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Right Backstage Content Panel */}
      <div className="flex-1 bg-white dark:bg-slate-900 px-8 py-5 overflow-y-auto text-xs select-text">
        {savedBanner && (
          <div className="mb-4 px-3 py-1.5 rounded bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
            <Check className="w-3.5 h-3.5" />
            <span>{isAr ? 'تم حفظ المستند محلياً.' : 'Document saved to local workspace.'}</span>
          </div>
        )}

        {/* HOME BACKSTAGE */}
        {section === 'home' && (
          <div className="max-w-4xl space-y-5">
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setHomeNewExpanded((v) => !v)}
                className="flex items-center gap-1.5 text-lg font-normal text-slate-800 dark:text-white cursor-pointer"
              >
                <ChevronDown className={`w-4 h-4 transition-transform ${homeNewExpanded ? '' : '-rotate-90'}`} />
                <span>{isAr ? 'جديد' : 'New'}</span>
              </button>

              {homeNewExpanded && (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pl-3">
                  {/* Blank Document */}
                  <button
                    type="button"
                    onClick={() => {
                      props.onNewBlank();
                      props.onCloseBackstage();
                    }}
                    className="group flex flex-col items-center text-center space-y-1.5 cursor-pointer"
                  >
                    <div className="p-0.5 rounded-xs group-hover:ring-2 group-hover:ring-[#2b579a]">
                      <TemplateThumbnail variant="single-spaced" compact />
                    </div>
                    <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200">
                      {isAr ? 'مستند فارغ' : 'Blank document'}
                    </span>
                  </button>

                  {homeFeaturedTemplates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        props.onApplyTemplateId(tpl.id, tpl.docFileName);
                        props.onCloseBackstage();
                      }}
                      className="group flex flex-col items-center text-center space-y-1.5 cursor-pointer"
                    >
                      <div className="p-0.5 rounded-xs group-hover:ring-2 group-hover:ring-[#2b579a]">
                        <TemplateThumbnail variant={tpl.variant} compact />
                      </div>
                      <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200 line-clamp-1 max-w-[118px]">
                        {isAr ? tpl.titleAr : tpl.title}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <div className="border-t border-slate-200 dark:border-slate-800 pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSection('new')}
                  className="text-[11.5px] font-medium text-[#2b579a] dark:text-sky-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>{isAr ? 'المزيد من القوالب' : 'More templates'}</span>
                  <span>→</span>
                </button>
              </div>
            </div>

            {/* Recent / Favorites */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-6 border-b border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setHomeDocsTab('recent')}
                  className={`pb-1.5 text-[12.5px] cursor-pointer transition-colors ${
                    homeDocsTab === 'recent'
                      ? 'font-semibold text-[#2b579a] dark:text-sky-400 border-b-2 border-[#2b579a]'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {isAr ? 'الأخيرة' : 'Recent'}
                </button>
                <button
                  type="button"
                  onClick={() => setHomeDocsTab('favorites')}
                  className={`pb-1.5 text-[12.5px] cursor-pointer transition-colors ${
                    homeDocsTab === 'favorites'
                      ? 'font-semibold text-[#2b579a] dark:text-sky-400 border-b-2 border-[#2b579a]'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {isAr ? 'المفضلة' : 'Favorites'}
                </button>
              </div>

              <div className="grid grid-cols-[24px_1fr_130px_32px] items-center px-2 py-1 text-[11px] text-slate-500 border-b border-slate-100 dark:border-slate-800">
                <File className="w-3.5 h-3.5" />
                <span>{isAr ? 'الاسم' : 'Name'}</span>
                <span>{isAr ? 'تاريخ التعديل' : 'Date modified'}</span>
                <span />
              </div>

              {displayedRecentDocs.length === 0 ? (
                <div className="py-6 text-center text-[11.5px] text-slate-500">
                  {isAr ? 'لا توجد مستندات مثبتة في المفضلة بعد. اضغط على النجمة لتثبيت أي مستند.' : 'No favorite documents yet. Click the star on any recent document to pin it here.'}
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {displayedRecentDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className="grid grid-cols-[28px_1fr_130px_32px] items-center px-2 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <div className="w-5 h-6 rounded-xs bg-[#2b579a] text-white text-[9px] font-bold flex items-center justify-center">
                        W
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          props.onOpenRecentDoc(doc);
                          props.onCloseBackstage();
                        }}
                        className="text-left min-w-0 pr-3 cursor-pointer"
                      >
                        <div className="text-[12px] font-normal text-slate-900 dark:text-slate-100 truncate">
                          {doc.title}
                        </div>
                        <div className="text-[10.5px] text-slate-500 truncate">{doc.location}</div>
                      </button>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                        {doc.modifiedLabel}
                      </div>
                      <button
                        type="button"
                        title={doc.pinned ? 'Remove from Favorites' : 'Pin to Favorites'}
                        onClick={() => props.onTogglePinRecent(doc.id)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer flex justify-center"
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            doc.pinned ? 'fill-amber-400 text-amber-500' : 'text-slate-400'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* NEW BACKSTAGE */}
        {section === 'new' && (
          <div className="max-w-5xl space-y-5">
            <h2 className="text-xl font-normal text-slate-800 dark:text-white">
              {isAr ? 'جديد' : 'New'}
            </h2>

            {/* Blank Document Featured Card */}
            <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  props.onNewBlank();
                  props.onCloseBackstage();
                }}
                className="group w-[150px] flex flex-col items-center text-center space-y-2 cursor-pointer"
              >
                <div className="w-[144px] h-[188px] bg-white border border-slate-300 shadow-xs group-hover:ring-2 group-hover:ring-[#2b579a]" />
                <span className="text-[11.5px] font-semibold text-slate-800 dark:text-slate-100">
                  {isAr ? 'مستند فارغ' : 'Blank document'}
                </span>
              </button>
            </div>

            {/* Office | Personal tabs */}
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setNewTemplatesTab('office')}
                className={`pb-1 text-[13px] cursor-pointer ${
                  newTemplatesTab === 'office'
                    ? 'font-semibold text-slate-900 dark:text-white border-b-2 border-[#2b579a]'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Office
              </button>
              <button
                type="button"
                onClick={() => setNewTemplatesTab('personal')}
                className={`pb-1 text-[13px] cursor-pointer ${
                  newTemplatesTab === 'personal'
                    ? 'font-semibold text-slate-900 dark:text-white border-b-2 border-[#2b579a]'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {isAr ? 'الشخصية' : 'Personal'}
              </button>
            </div>

            {newTemplatesTab === 'office' ? (
              <>
                {/* Search input & Suggested searches */}
                <div className="space-y-2 max-w-2xl">
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      value={templateSearch}
                      onChange={(e) => setTemplateSearch(e.target.value)}
                      placeholder={isAr ? 'ابحث في القوالب الجاهزة...' : 'Search for online templates'}
                      className="w-full h-8 pl-3 pr-9 border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-950 text-[12px] outline-none focus:border-[#2b579a]"
                    />
                    {templateSearch ? (
                      <button
                        type="button"
                        onClick={() => setTemplateSearch('')}
                        className="absolute right-2.5 text-slate-500 hover:text-slate-800 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    ) : (
                      <Search className="w-4 h-4 text-slate-500 absolute right-2.5 pointer-events-none" />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'عمليات بحث مقترحة:' : 'Suggested searches:'}
                    </span>
                    {SUGGESTED_TEMPLATE_SEARCHES.map((cat) => {
                      const active = selectedSuggested === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedSuggested(active ? '' : cat)}
                          className={`cursor-pointer hover:underline ${
                            active ? 'text-[#2b579a] font-semibold underline' : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                    {selectedSuggested && (
                      <button
                        type="button"
                        onClick={() => setSelectedSuggested('')}
                        className="text-[#2b579a] underline cursor-pointer"
                      >
                        All
                      </button>
                    )}
                  </div>
                </div>

                {/* 4-Column Rich Template Gallery */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-7 pt-2">
                  {filteredTemplates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        props.onApplyTemplateId(tpl.id, tpl.docFileName);
                        props.onCloseBackstage();
                      }}
                      className="group flex flex-col items-center text-center space-y-2 cursor-pointer"
                    >
                      <div className="w-full flex items-center justify-center min-h-[182px] group-hover:ring-2 group-hover:ring-[#2b579a] p-0.5 rounded-xs transition-all">
                        <TemplateThumbnail variant={tpl.variant} />
                      </div>
                      <span className="text-[11.5px] font-medium text-slate-800 dark:text-slate-200 line-clamp-1 w-full">
                        {isAr ? tpl.titleAr : tpl.title}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-[11.5px] text-slate-600 dark:text-slate-400">
                    {isAr
                      ? 'احفظ المستند الحالي كقالب شخصي متاح دائماً.'
                      : 'Save your current workspace draft as a reusable personal template.'}
                  </p>
                  <button
                    type="button"
                    onClick={saveCurrentAsPersonalTemplate}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#2b579a] text-white text-[11px] font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'حفظ المستند كقالب' : 'Save Current as Template'}</span>
                  </button>
                </div>

                {personalTemplates.length === 0 ? (
                  <div className="p-8 border border-dashed border-slate-300 dark:border-slate-700 rounded text-center text-slate-500">
                    {isAr ? 'لا توجد قوالب شخصية محفوظة بعد.' : 'No personal templates saved yet.'}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {personalTemplates.map((pt) => (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => {
                          props.onOpenLocalFile(pt.content, false, `${pt.title}.txt`);
                          props.onCloseBackstage();
                        }}
                        className="p-3 border border-slate-200 dark:border-slate-700 hover:border-[#2b579a] rounded text-left space-y-2 cursor-pointer"
                      >
                        <FileText className="w-6 h-6 text-[#2b579a]" />
                        <div className="font-semibold text-[11.5px] truncate">{pt.title}</div>
                        <div className="text-[10px] text-slate-400">{pt.createdAt}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {section === 'open' && (
          <div className="max-w-lg space-y-4">
            <h2 className="text-lg font-semibold">{isAr ? 'فتح ملف محلي' : 'Open Document'}</h2>
            <p className="text-slate-500 text-[11px]">
              {isAr ? 'افتح ملف نصي (.txt، .md، أو .html) من جهازك مباشرة داخل DzOffice Writer.' : 'Open a local .txt, .md, or .html document from your device into DzOffice Writer.'}
            </p>
            <button
              type="button"
              onClick={() => openFileRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 rounded bg-[#2b579a] text-white hover:bg-[#22457a] font-medium cursor-pointer"
            >
              <FolderOpen className="w-4 h-4" />
              <span>{isAr ? 'استعراض ملفات الجهاز...' : 'Browse Local Files...'}</span>
            </button>
          </div>
        )}

        {(section === 'info' || section === 'save') && (
          <div className="max-w-lg space-y-4">
            <h2 className="text-lg font-semibold">{section === 'save' ? (isAr ? 'حفظ المستند' : 'Save Document') : (isAr ? 'معلومات المستند' : 'Document Info')}</h2>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
              <div className="flex justify-between p-2.5">
                <span className="text-slate-500">{isAr ? 'اسم الملف' : 'Title'}</span>
                <span className="font-semibold">{props.docTitle}.docx</span>
              </div>
              <div className="flex justify-between p-2.5">
                <span className="text-slate-500">{isAr ? 'الكلمات / الأحرف' : 'Words / Characters'}</span>
                <span className="font-mono tabular-nums">{props.wordCount} / {props.charCount}</span>
              </div>
              <div className="flex justify-between p-2.5">
                <span className="text-slate-500">{isAr ? 'المؤلف' : 'Author'}</span>
                <span>{props.userName || 'Slimani Salim'} · UniSysDz</span>
              </div>
              <div className="flex justify-between p-2.5 items-center">
                <span className="text-slate-500">{isAr ? 'الحفظ التلقائي' : 'AutoSave'}</span>
                <button
                  type="button"
                  onClick={props.onToggleAutoSave}
                  className="px-2.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {props.autoSave ? (isAr ? 'مفعّل' : 'On') : (isAr ? 'متوقف' : 'Off')}
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                props.onSaveNow();
                setSavedBanner(true);
                setTimeout(() => setSavedBanner(false), 1800);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded bg-[#2b579a] text-white hover:bg-[#22457a] font-medium cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isAr ? 'حفظ الآن' : 'Save Workspace Copy'}</span>
            </button>
          </div>
        )}

        {(section === 'saveas' || section === 'export') && (
          <div className="max-w-lg space-y-4">
            <h2 className="text-lg font-semibold">{section === 'saveas' ? (isAr ? 'حفظ باسم' : 'Save As') : (isAr ? 'تصدير المستند' : 'Export Document')}</h2>
            <label className="block space-y-1">
              <span className="text-[11px] text-slate-500">{isAr ? 'اسم الملف:' : 'File name:'}</span>
              <input
                type="text"
                value={props.docTitle}
                onChange={(e) => props.onDocTitle(e.target.value)}
                className="w-full px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => props.onExportHtml(`${props.docTitle || 'DzOffice_Doc'}.html`)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-slate-200 dark:border-slate-700 hover:border-[#2b579a] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#2b579a]" />
                <span>HTML (.html)</span>
              </button>
              <button
                type="button"
                onClick={() => props.onExportMd(`${props.docTitle || 'DzOffice_Doc'}.md`)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-slate-200 dark:border-slate-700 hover:border-[#2b579a] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-emerald-600" />
                <span>Markdown (.md)</span>
              </button>
              <button
                type="button"
                onClick={() => props.onExportTxt(`${props.docTitle || 'DzOffice_Doc'}.txt`)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-slate-200 dark:border-slate-700 hover:border-[#2b579a] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-slate-600" />
                <span>Plain Text (.txt)</span>
              </button>
            </div>
          </div>
        )}

        {section === 'history' && (
          <div className="max-w-lg space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <History className="w-5 h-5 text-[#2b579a]" />
              <span>{isAr ? 'سجل التعديلات' : 'Version History'}</span>
            </h2>
            <p className="text-slate-500 text-[11px]">
              {isAr
                ? `يوجد ${props.undoCount} لقطة تعديل محفوظة في هذه الجلسة.`
                : `${props.undoCount} local edit snapshot(s) captured during this session.`}
            </p>
            <button
              type="button"
              disabled={props.undoCount === 0}
              onClick={() => {
                props.onUndo();
                props.onCloseBackstage();
              }}
              className="px-4 py-2 rounded bg-[#2b579a] text-white disabled:opacity-40 cursor-pointer"
            >
              {isAr ? 'استعادة آخر نسخة سابقة' : 'Restore Previous Snapshot'}
            </button>
          </div>
        )}

        {section === 'print' && (
          <div className="max-w-lg space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Printer className="w-5 h-5 text-[#2b579a]" />
              <span>{isAr ? 'طباعة المستند' : 'Print'}</span>
            </h2>
            <p className="text-slate-500 text-[11px]">
              {isAr ? 'جاهز للطباعة أو الحفظ بصيغة PDF عبر مربع طباعة النظام.' : 'Ready to print or save as PDF using your browser print dialog.'}
            </p>
            <button
              type="button"
              onClick={props.onPrint}
              className="flex items-center gap-2 px-4 py-2 rounded bg-[#2b579a] text-white hover:bg-[#22457a] font-medium cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{isAr ? 'طباعة الآن' : 'Print Document'}</span>
            </button>
          </div>
        )}

        {section === 'share' && (
          <div className="max-w-lg space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Share2 className="w-5 h-5 text-[#2b579a]" />
              <span>{isAr ? 'مشاركة المستند' : 'Share'}</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  props.onCopyPlainText();
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#2b579a] text-white cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? (isAr ? 'تم النسخ!' : 'Copied!') : (isAr ? 'نسخ نص المستند' : 'Copy Document Text')}</span>
              </button>
              <button
                type="button"
                onClick={() => props.onExportHtml(`${props.docTitle || 'DzOffice_Doc'}.html`)}
                className="px-3.5 py-2 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isAr ? 'تصدير نسخة قابلة للمشاركة (.html)' : 'Export Shareable HTML'}
              </button>
            </div>
          </div>
        )}

        {section === 'account' && (
          <div className="max-w-lg space-y-4">
            <h2 className="text-lg font-semibold">{isAr ? 'الحساب ومعلومات الحزمة' : 'Account & Product Info'}</h2>
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <UserCircle2 className="w-10 h-10 text-[#2b579a]" />
              <div>
                <div className="font-semibold text-sm">{props.userName || 'Slimani Salim'}</div>
                <div className="text-[11px] text-slate-500">UniSysDz Workstation · Pure Rust Userland</div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] space-y-1">
              <div className="font-semibold text-[#2b579a]">DzOffice Suite v0.9 (Rust)</div>
              <div className="text-slate-500">Developed by Slimani Salim · unisysdz-apps/apps/dz-office/</div>
            </div>
          </div>
        )}

        {section === 'options' && (
          <div className="max-w-lg space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Settings className="w-5 h-5 text-[#2b579a]" />
              <span>{isAr ? 'خيارات المحرر' : 'Word Options'}</span>
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};
