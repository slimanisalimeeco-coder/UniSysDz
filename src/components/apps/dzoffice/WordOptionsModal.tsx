import React, { useState } from 'react';
import {
  BookOpenCheck,
  Eye,
  FileCode2,
  FolderCog,
  HelpCircle,
  Info,
  Languages,
  LayoutGrid,
  PanelsTopLeft,
  Save,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { Language } from '../../../types/os';

export type WordOptionsCategory =
  | 'general'
  | 'display'
  | 'proofing'
  | 'save'
  | 'language'
  | 'accessibility'
  | 'advanced'
  | 'customize_ribbon'
  | 'qat'
  | 'addins'
  | 'trust_center';

export interface WordOptionsState {
  // General
  multiDisplayMode: 'appearance' | 'compatibility';
  showMiniToolbar: boolean;
  enableLivePreview: boolean;
  updateWhileDragging: boolean;
  collapseRibbon: boolean;
  collapseSearchBox: boolean;
  screenTipStyle: 'descriptions' | 'no_descriptions' | 'none';
  userName: string;
  initials: string;
  alwaysUseUserValues: boolean;
  officeBackground: 'Circles and Stripes' | 'No Background' | 'Calligraphy' | 'Circuit' | 'Geometry';
  officeTheme: 'Colorful' | 'Dark Gray' | 'Black' | 'White' | 'Use system setting';
  neverChangePageColor: boolean;
  showStartScreen: boolean;
  sendOptionalDiagnostics: boolean;
  // Display
  showWhiteSpace: boolean;
  showHighlighterMarks: boolean;
  showDocTooltips: boolean;
  showTabChars: boolean;
  showSpaces: boolean;
  showHiddenText: boolean;
  showOptionalHyphens: boolean;
  showObjectAnchors: boolean;
  printDrawings: boolean;
  printBgColors: boolean;
  printDocProps: boolean;
  printHiddenText: boolean;
  updateFieldsOnPrint: boolean;
  updateLinksOnPrint: boolean;
  // Proofing
  spellCheck: boolean;
  ignoreUppercase: boolean;
  ignoreNumbers: boolean;
  ignoreUrls: boolean;
  flagRepeatedWords: boolean;
  germanPostReform: boolean;
  frenchAccentedUpper: boolean;
  suggestMainDictOnly: boolean;
  frenchMode: 'Traditional and new spellings' | 'Traditional spellings' | 'New spellings';
  spanishMode: 'Tuteo verb forms only' | 'Voseo verb forms only' | 'Both tuteo and voseo';
  arabicStrictInitialAlef: boolean;
  arabicStrictFinalYaa: boolean;
  arabicStrictTaaMarboota: boolean;
  markGrammarErrors: boolean;
  frequentlyConfusedWords: boolean;
  checkGrammarWithSpelling: boolean;
  customWords: string[];
  // Save
  autoRecoverMins: number;
  keepLastAutoRecover: boolean;
  defaultFormat: 'docx' | 'html' | 'md' | 'txt';
  autoRecoverLocation: string;
  defaultLocalLocation: string;
  defaultTemplatesLocation: string;
  serverDraftsLocation: string;
  noBackstageShortcuts: boolean;
  saveToComputerDefault: boolean;
  embedFonts: boolean;
  // Language
  displayLanguages: string[];
  preferredAuthoringLang: 'English (United States)' | 'Arabic (Algeria)' | 'Arabic (Bahrain)' | 'French (France)';
  // Accessibility
  showAccessibilityStatus: boolean;
  showAccessibilityInline: boolean;
  feedbackSound: boolean;
  feedbackAnimation: boolean;
  showShortcutTips: boolean;
  enableAltText: boolean;
  expandAllHeadings: boolean;
  highContrastFocus: boolean;
  // Advanced
  typingReplacesSelection: boolean;
  autoSelectWord: boolean;
  dragDropText: boolean;
  ctrlClickHyperlink: boolean;
  smartParagraphSelection: boolean;
  smartCursoring: boolean;
  overtypeMode: boolean;
  enableClickAndType: boolean;
  showAutoComplete: boolean;
  cursorMovement: 'logical' | 'visual';
  // Customize Ribbon & QAT & Add-ins
  showAddinTabs: boolean;
  hiddenRibbonTabs: string[];
  showQat: boolean;
  qatPosition: 'below' | 'above';
  qatShowLabels: boolean;
  qatItems: string[];
  inactiveAddins: string[];
}

export const DEFAULT_WORD_OPTIONS: WordOptionsState = {
  multiDisplayMode: 'appearance',
  showMiniToolbar: true,
  enableLivePreview: true,
  updateWhileDragging: true,
  collapseRibbon: false,
  collapseSearchBox: true,
  screenTipStyle: 'descriptions',
  userName: 'Slimani Salim',
  initials: 'SS',
  alwaysUseUserValues: false,
  officeBackground: 'Circles and Stripes',
  officeTheme: 'Colorful',
  neverChangePageColor: false,
  showStartScreen: true,
  sendOptionalDiagnostics: false,
  showWhiteSpace: true,
  showHighlighterMarks: true,
  showDocTooltips: true,
  showTabChars: false,
  showSpaces: false,
  showHiddenText: false,
  showOptionalHyphens: false,
  showObjectAnchors: true,
  printDrawings: true,
  printBgColors: false,
  printDocProps: false,
  printHiddenText: false,
  updateFieldsOnPrint: false,
  updateLinksOnPrint: false,
  spellCheck: true,
  ignoreUppercase: true,
  ignoreNumbers: true,
  ignoreUrls: true,
  flagRepeatedWords: true,
  germanPostReform: true,
  frenchAccentedUpper: false,
  suggestMainDictOnly: false,
  frenchMode: 'Traditional and new spellings',
  spanishMode: 'Tuteo verb forms only',
  arabicStrictInitialAlef: false,
  arabicStrictFinalYaa: true,
  arabicStrictTaaMarboota: true,
  markGrammarErrors: true,
  frequentlyConfusedWords: true,
  checkGrammarWithSpelling: true,
  customWords: ['UniSysDz', 'DzOffice', 'DzFox', 'Slimani'],
  autoRecoverMins: 10,
  keepLastAutoRecover: true,
  defaultFormat: 'docx',
  autoRecoverLocation: '/home/slimani/.local/share/dzoffice/AutoRecover/',
  defaultLocalLocation: '/home/slimani/Documents/',
  defaultTemplatesLocation: '/home/slimani/Documents/DzOffice Templates/',
  serverDraftsLocation: '/home/slimani/Documents/Workspace Drafts/',
  noBackstageShortcuts: false,
  saveToComputerDefault: true,
  embedFonts: false,
  displayLanguages: ['English', 'Arabic [العربية]', 'French [français]'],
  preferredAuthoringLang: 'English (United States)',
  showAccessibilityStatus: true,
  showAccessibilityInline: false,
  feedbackSound: false,
  feedbackAnimation: true,
  showShortcutTips: true,
  enableAltText: true,
  expandAllHeadings: false,
  highContrastFocus: false,
  typingReplacesSelection: true,
  autoSelectWord: true,
  dragDropText: true,
  ctrlClickHyperlink: true,
  smartParagraphSelection: true,
  smartCursoring: true,
  overtypeMode: false,
  enableClickAndType: true,
  showAutoComplete: true,
  cursorMovement: 'logical',
  showAddinTabs: true,
  hiddenRibbonTabs: [],
  showQat: true,
  qatPosition: 'below',
  qatShowLabels: true,
  qatItems: ['Turn AutoSave On/Off', 'Save', 'Undo', 'Redo'],
  inactiveAddins: ['ActionsPane Schema', 'Actions Pane 3', 'OneNote Notes', 'Time (XML)'],
};

export const STORAGE_KEY_WORD_OPTIONS = 'dzoffice_word_options_v2';

const POPULAR_COMMANDS = [
  '<Separator>',
  'Accept Revision',
  'Add Table',
  'Align Left',
  'Bullets',
  'Center',
  'Change List Level',
  'Copy',
  'Cut',
  'Define New Number Format...',
  'Delete Comment',
  'Draw Table',
  'Draw Vertical Text Box',
  'Email',
  'Find',
  'Font Color',
  'Font Size',
  'Footnote',
  'Format Painter',
  'Print',
];

const ADDINS_CATALOG = [
  { id: 'Date (XML)', location: '/usr/lib/dzoffice/smarttag/date.so', type: 'Action', publisher: 'UniSysDz Office Team', desc: 'Recognizes localized date expressions in documents.' },
  { id: 'Instant Messaging Contacts', location: '/usr/lib/dzoffice/smarttag/im.so', type: 'Action', publisher: 'UniSysDz Office Team', desc: 'Links contact names for quick document sharing.' },
  { id: 'Measurement Converter', location: '/usr/lib/dzoffice/smarttag/units.so', type: 'Action', publisher: 'UniSysDz Office Team', desc: 'Converts metric and imperial units inline.' },
  { id: 'Zotero.dotm', location: '/home/slimani/.zotero/dzoffice/Zotero.rs', type: 'Template', publisher: 'Zotero / Rust Bridge', desc: 'Academic bibliography & inline citation manager.' },
  { id: 'Paperpal', location: '/usr/lib/dzoffice/addins/paperpal.wasm', type: 'Rust Add-in', publisher: 'DzOffice Extensions', desc: 'Offline academic structure & formatting helper.' },
  { id: 'QuillBot', location: '/usr/lib/dzoffice/addins/quillbot.wasm', type: 'Rust Add-in', publisher: 'DzOffice Extensions', desc: 'Local text cleanup, casing, and paragraph sorter.' },
  { id: 'ActionsPane Schema', location: '/usr/share/dzoffice/schemas/actions.xsd', type: 'XML Schema', publisher: 'UniSysDz Office Team', desc: 'Structured XML document actions schema.' },
  { id: 'Actions Pane 3', location: '/usr/share/dzoffice/actions_pane.so', type: 'XML Expansion Pack', publisher: 'UniSysDz Office Team', desc: 'Custom side pane host for structured templates.' },
  { id: 'OneNote Notes', location: '/usr/lib/dzoffice/addins/notes_sync.so', type: 'COM Add-in', publisher: 'UniSysDz Office Team', desc: 'Connect document notes with local notebook.' },
  { id: 'Time (XML)', location: '/usr/lib/dzoffice/smarttag/time.so', type: 'Action', publisher: 'UniSysDz Office Team', desc: 'Recognizes time stamps in scheduled agendas.' },
];

interface WordOptionsModalProps {
  lang: Language;
  options: WordOptionsState;
  showRuler: boolean;
  showMarks: boolean;
  autoSave: boolean;
  rtl: boolean;
  lineNumbers: boolean;
  hyphenation: boolean;
  onSave: (
    nextOptions: WordOptionsState,
    editorFlags: { showRuler: boolean; showMarks: boolean; autoSave: boolean; rtl: boolean; lineNumbers: boolean; hyphenation: boolean }
  ) => void;
  onClose: () => void;
}

export const WordOptionsModal: React.FC<WordOptionsModalProps> = ({
  lang,
  options,
  showRuler,
  showMarks,
  autoSave,
  rtl,
  lineNumbers,
  hyphenation,
  onSave,
  onClose,
}) => {
  const isAr = lang === 'ar';
  const [cat, setCat] = useState<WordOptionsCategory>('general');
  const [draft, setDraft] = useState<WordOptionsState>({ ...options });
  const [flags, setFlags] = useState({ showRuler, showMarks, autoSave, rtl, lineNumbers, hyphenation });
  const [showPrivacyBox, setShowPrivacyBox] = useState(false);
  const [showAutoCorrectBox, setShowAutoCorrectBox] = useState(false);
  const [showCustomDictBox, setShowCustomDictBox] = useState(false);
  const [newDictWord, setNewDictWord] = useState('');
  const [selectedLangIdx, setSelectedLangIdx] = useState(0);
  const [selectedLeftCmd, setSelectedLeftCmd] = useState<string>(POPULAR_COMMANDS[1]);
  const [selectedQatRight, setSelectedQatRight] = useState<string>(options.qatItems[0] || 'Save');
  const [ribbonScope, setRibbonScope] = useState<'Main Tabs' | 'All Tabs'>('Main Tabs');
  const [expandedMailings, setExpandedMailings] = useState(true);
  const [selectedAddinId, setSelectedAddinId] = useState<string>('Date (XML)');
  const [manageAddinType, setManageAddinType] = useState('COM Add-ins');
  const [showHelpBanner, setShowHelpBanner] = useState(false);

  const navGroups: Array<Array<{ id: WordOptionsCategory; label: string; labelAr: string }>> = [
    [
      { id: 'general', label: 'General', labelAr: 'عام' },
      { id: 'display', label: 'Display', labelAr: 'عرض' },
      { id: 'proofing', label: 'Proofing', labelAr: 'تدقيق' },
      { id: 'save', label: 'Save', labelAr: 'حفظ' },
      { id: 'language', label: 'Language', labelAr: 'اللغة' },
      { id: 'accessibility', label: 'Accessibility', labelAr: 'سهولة الوصول' },
      { id: 'advanced', label: 'Advanced', labelAr: 'خيارات متقدمة' },
    ],
    [
      { id: 'customize_ribbon', label: 'Customize Ribbon', labelAr: 'تخصيص الشريط' },
      { id: 'qat', label: 'Quick Access Toolbar', labelAr: 'شريط الوصول السريع' },
    ],
    [
      { id: 'addins', label: 'Add-ins', labelAr: 'الوظائف الإضافية' },
      { id: 'trust_center', label: 'Trust Center', labelAr: 'مركز التوثيق' },
    ],
  ];

  const InfoTip: React.FC<{ title: string }> = ({ title }) => (
    <span title={title} className="inline-flex items-center text-[#2b579a] dark:text-sky-400 cursor-help">
      <Info className="w-3.5 h-3.5" />
    </span>
  );

  const selectedAddin = ADDINS_CATALOG.find((a) => a.id === selectedAddinId) || ADDINS_CATALOG[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center p-3 select-none">
      <div className="w-full max-w-[820px] h-[535px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 shadow-2xl rounded-sm flex flex-col overflow-hidden text-[12px]">
        {/* Window Title Bar */}
        <div className="flex items-center justify-between px-3 py-1.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {isAr ? 'خيارات Word — DzOffice' : 'Word Options'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              title={isAr ? 'مساعدة الخيارات' : 'Options Help'}
              onClick={() => setShowHelpBanner((v) => !v)}
              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              title={isAr ? 'إغلاق' : 'Close'}
              onClick={onClose}
              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showHelpBanner && (
          <div className="px-4 py-1.5 bg-sky-50 dark:bg-sky-950/50 border-b border-sky-200 dark:border-sky-800 text-[11px] text-sky-900 dark:text-sky-200 flex items-center justify-between">
            <span>
              {isAr
                ? 'تُحفظ تفضيلات DzOffice محلياً على جهازك وتُطبَّق فوراً عند الضغط على موافق.'
                : 'Changes are saved locally in your UniSysDz workspace and applied immediately when you click OK.'}
            </span>
            <button type="button" onClick={() => setShowHelpBanner(false)} className="text-sky-700 dark:text-sky-300 underline cursor-pointer">
              {isAr ? 'إخفاء' : 'Dismiss'}
            </button>
          </div>
        )}

        {/* Split Dialog Body */}
        <div className="flex flex-1 min-h-0 overflow-hidden p-2 gap-2 bg-[#f8f8f8] dark:bg-slate-950">
          {/* Left Navigation List */}
          <aside className="w-44 shrink-0 bg-[#f3f3f3] dark:bg-slate-900 border border-slate-300 dark:border-slate-800 p-1 overflow-y-auto">
            {navGroups.map((group, gi) => (
              <React.Fragment key={gi}>
                {gi > 0 && <div className="my-1.5 mx-1 border-t border-slate-300 dark:border-slate-800" />}
                <div className="space-y-0.5">
                  {group.map((item) => {
                    const active = cat === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCat(item.id)}
                        className={`w-full text-left px-2.5 py-1.5 text-[11.5px] rounded-[2px] cursor-pointer transition-colors ${
                          active
                            ? 'bg-white dark:bg-slate-800 border border-slate-400 dark:border-slate-600 font-medium text-slate-900 dark:text-white'
                            : 'text-slate-700 dark:text-slate-300 border border-transparent hover:bg-slate-200/70 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        {isAr ? item.labelAr : item.label}
                      </button>
                    );
                  })}
                </div>
              </React.Fragment>
            ))}
          </aside>

          {/* Right Form Container */}
          <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-3.5 overflow-y-auto select-text space-y-4">
            {/* 1. GENERAL */}
            {cat === 'general' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <Settings2 className="w-5 h-5 text-[#2b579a] dark:text-sky-400 shrink-0" />
                  <h3 className="text-[12.5px] font-medium text-slate-800 dark:text-slate-100">
                    {isAr ? 'خيارات عامة للعمل مع Word.' : 'General options for working with Word.'}
                  </h3>
                </div>

                <section className="space-y-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'خيارات واجهة المستخدم' : 'User Interface options'}
                  </div>
                  <div className="pl-2 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11.5px]">
                      <span>{isAr ? 'عند استخدام شاشات متعددة:' : 'When using multiple displays:'}</span>
                      <InfoTip title="Adjust DPI scaling priority for multi-monitor setups" />
                    </div>
                    <div className="pl-4 space-y-1">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="multiDisplayMode"
                          checked={draft.multiDisplayMode === 'appearance'}
                          onChange={() => setDraft((p) => ({ ...p, multiDisplayMode: 'appearance' }))}
                          className="accent-[#2b579a]"
                        />
                        <span>{isAr ? 'تحسين لأفضل مظهر' : 'Optimize for best appearance'}</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="multiDisplayMode"
                          checked={draft.multiDisplayMode === 'compatibility'}
                          onChange={() => setDraft((p) => ({ ...p, multiDisplayMode: 'compatibility' }))}
                          className="accent-[#2b579a]"
                        />
                        <span>{isAr ? 'تحسين للتوافق (يتطلب إعادة التشغيل)' : 'Optimize for compatibility (application restart required)'}</span>
                      </label>
                    </div>

                    <div className="pt-1 space-y-1.5">
                      {[
                        { key: 'showMiniToolbar' as const, label: isAr ? 'إظهار شريط الأدوات المصغر عند التحديد' : 'Show Mini Toolbar on selection', tip: 'Quick formatting strip on selection' },
                        { key: 'enableLivePreview' as const, label: isAr ? 'تمكين المعاينة المباشرة' : 'Enable Live Preview', tip: 'Preview styling changes live' },
                        { key: 'updateWhileDragging' as const, label: isAr ? 'تحديث محتوى المستند أثناء السحب' : 'Update document content while dragging', tip: 'Smooth drag layout redraw' },
                        { key: 'collapseRibbon' as const, label: isAr ? 'طي الشريط تلقائياً' : 'Collapse the ribbon automatically', tip: 'Hide command deck for writing focus' },
                        { key: 'collapseSearchBox' as const, label: isAr ? 'طي مربع البحث افتراضياً' : 'Collapse the Search box by default', tip: 'Keep search bar minimized' },
                      ].map((chk) => (
                        <label key={chk.key} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={draft[chk.key]}
                            onChange={() => setDraft((p) => ({ ...p, [chk.key]: !p[chk.key] }))}
                            className="accent-[#2b579a] w-3.5 h-3.5"
                          />
                          <span>{chk.label}</span>
                          <InfoTip title={chk.tip} />
                        </label>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <span className="w-28">{isAr ? 'نمط التلميح:' : 'ScreenTip style:'}</span>
                      <select
                        value={draft.screenTipStyle}
                        onChange={(e) => setDraft((p) => ({ ...p, screenTipStyle: e.target.value as WordOptionsState['screenTipStyle'] }))}
                        className="flex-1 max-w-[270px] px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] text-[11.5px]"
                      >
                        <option value="descriptions">Show feature descriptions in ScreenTips</option>
                        <option value="no_descriptions">Don&apos;t show feature descriptions in ScreenTips</option>
                        <option value="none">Don&apos;t show ScreenTips</option>
                      </select>
                    </div>
                  </div>
                </section>

                <section className="space-y-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'تخصيص نسختك من DzOffice' : 'Personalize your copy of DzOffice'}
                  </div>
                  <div className="pl-2 space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="w-28">{isAr ? 'اسم المستخدم:' : 'User name:'}</span>
                      <input
                        type="text"
                        value={draft.userName}
                        onChange={(e) => setDraft((p) => ({ ...p, userName: e.target.value }))}
                        className="w-60 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] text-[11.5px]"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-28">{isAr ? 'الأحرف الأولى:' : 'Initials:'}</span>
                      <input
                        type="text"
                        maxLength={4}
                        value={draft.initials}
                        onChange={(e) => setDraft((p) => ({ ...p, initials: e.target.value }))}
                        className="w-20 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] text-[11.5px]"
                      />
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.alwaysUseUserValues}
                        onChange={() => setDraft((p) => ({ ...p, alwaysUseUserValues: !p.alwaysUseUserValues }))}
                        className="accent-[#2b579a] w-3.5 h-3.5"
                      />
                      <span>{isAr ? 'استخدام هذه القيم دائماً بغض النظر عن تسجيل الدخول.' : 'Always use these values regardless of sign in to Office.'}</span>
                    </label>
                    <div className="flex items-center gap-3">
                      <span className="w-28">{isAr ? 'خلفية المكتب:' : 'Office Background:'}</span>
                      <select
                        value={draft.officeBackground}
                        onChange={(e) => setDraft((p) => ({ ...p, officeBackground: e.target.value as WordOptionsState['officeBackground'] }))}
                        className="w-44 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] text-[11.5px]"
                      >
                        <option value="Circles and Stripes">Circles and Stripes</option>
                        <option value="No Background">No Background</option>
                        <option value="Calligraphy">Calligraphy</option>
                        <option value="Circuit">Circuit</option>
                        <option value="Geometry">Geometry</option>
                      </select>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="w-28">{isAr ? 'سمة المكتب:' : 'Office Theme:'}</span>
                      <select
                        value={draft.officeTheme}
                        onChange={(e) => setDraft((p) => ({ ...p, officeTheme: e.target.value as WordOptionsState['officeTheme'] }))}
                        className="w-44 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] text-[11.5px]"
                      >
                        <option value="Colorful">Colorful</option>
                        <option value="Dark Gray">Dark Gray</option>
                        <option value="Black">Black</option>
                        <option value="White">White</option>
                        <option value="Use system setting">Use system setting</option>
                      </select>
                      <label className="flex items-center gap-1.5 cursor-pointer text-[11.5px]">
                        <input
                          type="checkbox"
                          checked={draft.neverChangePageColor}
                          onChange={() => setDraft((p) => ({ ...p, neverChangePageColor: !p.neverChangePageColor }))}
                          className="accent-[#2b579a] w-3.5 h-3.5"
                        />
                        <span>{isAr ? 'عدم تغيير لون صفحة المستند أبداً' : 'Never change the document page color'}</span>
                        <InfoTip title="Keep document paper bright white regardless of UI theme" />
                      </label>
                    </div>
                  </div>
                </section>

                <section className="space-y-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'إعدادات الخصوصية' : 'Privacy Settings'}
                  </div>
                  <div className="pl-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => setShowPrivacyBox((v) => !v)}
                      className="px-3 py-1 border border-slate-300 dark:border-slate-700 bg-[#fdfdfd] dark:bg-slate-800 hover:border-[#2b579a] rounded-[2px] text-[11.5px] cursor-pointer"
                    >
                      {isAr ? 'إعدادات الخصوصية...' : 'Privacy Settings...'}
                    </button>
                    {showPrivacyBox && (
                      <div className="p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 rounded space-y-1.5 text-[11px]">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={draft.sendOptionalDiagnostics}
                            onChange={() => setDraft((p) => ({ ...p, sendOptionalDiagnostics: !p.sendOptionalDiagnostics }))}
                            className="accent-[#2b579a]"
                          />
                          <span>{isAr ? 'الاحتفاظ بسجل الجلسة محلياً فقط داخل مساحة العمل' : 'Keep workspace usage preferences strictly inside local storage'}</span>
                        </label>
                      </div>
                    )}
                  </div>
                </section>

                <section className="space-y-2 pb-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'خيارات بدء التشغيل' : 'Start up options'}
                  </div>
                  <div className="pl-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.showStartScreen}
                        onChange={() => setDraft((p) => ({ ...p, showStartScreen: !p.showStartScreen }))}
                        className="accent-[#2b579a] w-3.5 h-3.5"
                      />
                      <span>{isAr ? 'إظهار شاشة البدء عند تشغيل هذا التطبيق' : 'Show the Start screen when this application starts'}</span>
                    </label>
                  </div>
                </section>
              </>
            )}

            {/* 2. DISPLAY (matching Display screenshot) */}
            {cat === 'display' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <Eye className="w-5 h-5 text-[#2b579a] dark:text-sky-400 shrink-0" />
                  <h3 className="text-[12.5px] font-medium">
                    {isAr ? 'تغيير كيفية عرض محتوى المستند على الشاشة وعند الطباعة.' : 'Change how document content is displayed on the screen and when printed.'}
                  </h3>
                </div>

                <section className="space-y-1.5">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'خيارات عرض الصفحة' : 'Page display options'}
                  </div>
                  <div className="pl-2 space-y-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.showWhiteSpace} onChange={() => setDraft((p) => ({ ...p, showWhiteSpace: !p.showWhiteSpace }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'إظهار المسافة البيضاء بين الصفحات في تخطيط الطباعة' : 'Show white space between pages in Print Layout view'}</span>
                      <InfoTip title="Show page margins and shadows in Print Layout" />
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.showHighlighterMarks} onChange={() => setDraft((p) => ({ ...p, showHighlighterMarks: !p.showHighlighterMarks }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'إظهار علامات التمييز اللوني' : 'Show highlighter marks'}</span>
                      <InfoTip title="Display text highlight colors on screen and print" />
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.showDocTooltips} onChange={() => setDraft((p) => ({ ...p, showDocTooltips: !p.showDocTooltips }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'إظهار تلميحات المستند عند التمرير' : 'Show document tooltips on hover'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={flags.showRuler} onChange={() => setFlags((f) => ({ ...f, showRuler: !f.showRuler }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'إظهار المسطرة الأفقية' : 'Show horizontal ruler'}</span>
                    </label>
                  </div>
                </section>

                <section className="space-y-1.5">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'إظهار علامات التنسيق هذه دائماً على الشاشة' : 'Always show these formatting marks on the screen'}
                  </div>
                  <div className="pl-2 space-y-1.5 max-w-sm">
                    {[
                      { label: isAr ? 'علامات الجدولة' : 'Tab characters', sym: '→', checked: draft.showTabChars, toggle: () => setDraft((p) => ({ ...p, showTabChars: !p.showTabChars })) },
                      { label: isAr ? 'المسافات' : 'Spaces', sym: '···', checked: draft.showSpaces, toggle: () => setDraft((p) => ({ ...p, showSpaces: !p.showSpaces })) },
                      { label: isAr ? 'علامات الفقرة' : 'Paragraph marks', sym: '¶', checked: flags.showMarks, toggle: () => setFlags((f) => ({ ...f, showMarks: !f.showMarks })) },
                      { label: isAr ? 'نص مخفي' : 'Hidden text', sym: 'abc', checked: draft.showHiddenText, toggle: () => setDraft((p) => ({ ...p, showHiddenText: !p.showHiddenText })) },
                      { label: isAr ? 'واصلات اختيارية' : 'Optional hyphens', sym: '¬', checked: draft.showOptionalHyphens, toggle: () => setDraft((p) => ({ ...p, showOptionalHyphens: !p.showOptionalHyphens })) },
                      { label: isAr ? 'مرابط الكائنات' : 'Object anchors', sym: '⚓', checked: draft.showObjectAnchors, toggle: () => setDraft((p) => ({ ...p, showObjectAnchors: !p.showObjectAnchors })) },
                    ].map((row) => (
                      <label key={row.label} className="flex items-center justify-between cursor-pointer">
                        <span className="flex items-center gap-2">
                          <input type="checkbox" checked={row.checked} onChange={row.toggle} className="accent-[#2b579a]" />
                          <span>{row.label}</span>
                        </span>
                        <span className="font-mono text-[#2b579a] w-8 text-center">{row.sym}</span>
                      </label>
                    ))}
                    <label className="flex items-center gap-2 cursor-pointer pt-0.5">
                      <input
                        type="checkbox"
                        checked={flags.showMarks && draft.showTabChars && draft.showSpaces}
                        onChange={(e) => {
                          const v = e.target.checked;
                          setFlags((f) => ({ ...f, showMarks: v }));
                          setDraft((p) => ({ ...p, showTabChars: v, showSpaces: v, showHiddenText: v, showOptionalHyphens: v }));
                        }}
                        className="accent-[#2b579a]"
                      />
                      <span>{isAr ? 'إظهار كافة علامات التنسيق' : 'Show all formatting marks'}</span>
                    </label>
                  </div>
                </section>

                <section className="space-y-1.5">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'خيارات الطباعة' : 'Printing options'}
                  </div>
                  <div className="pl-2 space-y-1.5">
                    {[
                      { key: 'printDrawings' as const, label: isAr ? 'طباعة الرسومات المنشأة في Word' : 'Print drawings created in Word' },
                      { key: 'printBgColors' as const, label: isAr ? 'طباعة ألوان وصور الخلفية' : 'Print background colors and images' },
                      { key: 'printDocProps' as const, label: isAr ? 'طباعة خصائص المستند' : 'Print document properties' },
                      { key: 'printHiddenText' as const, label: isAr ? 'طباعة النص المخفي' : 'Print hidden text' },
                      { key: 'updateFieldsOnPrint' as const, label: isAr ? 'تحديث الحقول قبل الطباعة' : 'Update fields before printing' },
                      { key: 'updateLinksOnPrint' as const, label: isAr ? 'تحديث البيانات المرتبطة قبل الطباعة' : 'Update linked data before printing' },
                    ].map((opt) => (
                      <label key={opt.key} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draft[opt.key]}
                          onChange={() => setDraft((p) => ({ ...p, [opt.key]: !p[opt.key] }))}
                          className="accent-[#2b579a]"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* 3. PROOFING (matching Proofing screenshot) */}
            {cat === 'proofing' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <BookOpenCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <h3 className="text-[12.5px] font-medium">
                    {isAr ? 'تغيير كيفية تصحيح النصوص وتنسيقها في Word.' : 'Change how Word corrects and formats your text.'}
                  </h3>
                </div>

                <section className="space-y-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'خيارات التصحيح التلقائي' : 'AutoCorrect options'}
                  </div>
                  <div className="pl-2 flex items-center gap-3">
                    <span>{isAr ? 'تغيير طريقة التصحيح أثناء الكتابة:' : 'Change how Word corrects and formats text as you type:'}</span>
                    <button
                      type="button"
                      onClick={() => setShowAutoCorrectBox((v) => !v)}
                      className="px-3 py-0.5 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-[#2b579a] rounded-[2px] cursor-pointer"
                    >
                      {isAr ? 'خيارات التصحيح التلقائي...' : 'AutoCorrect Options...'}
                    </button>
                  </div>
                  {showAutoCorrectBox && (
                    <div className="ml-2 p-2.5 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 rounded text-[11px] space-y-1">
                      <div className="font-medium text-[#2b579a]">AutoCorrect Rules Active</div>
                      <div className="text-slate-600 dark:text-slate-400">Straight quotes → smart quotes · Capitalize first letter of sentences · Correct TWO INitial CApitals</div>
                    </div>
                  )}
                </section>

                <section className="space-y-1.5">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'عند تصحيح الإملاء في برامج المكتب' : 'When correcting spelling in Office programs'}
                  </div>
                  <div className="pl-2 space-y-1.5">
                    {[
                      { key: 'ignoreUppercase' as const, label: isAr ? 'تجاهل الكلمات بالأحرف الكبيرة' : 'Ignore words in UPPERCASE' },
                      { key: 'ignoreNumbers' as const, label: isAr ? 'تجاهل الكلمات التي تحتوي على أرقام' : 'Ignore words that contain numbers' },
                      { key: 'ignoreUrls' as const, label: isAr ? 'تجاهل عناوين الإنترنت والملفات' : 'Ignore Internet and file addresses' },
                      { key: 'flagRepeatedWords' as const, label: isAr ? 'تمييز الكلمات المكررة' : 'Flag repeated words' },
                      { key: 'germanPostReform' as const, label: 'German: Use post-reform rules' },
                      { key: 'frenchAccentedUpper' as const, label: 'Enforce accented uppercase in French' },
                      { key: 'suggestMainDictOnly' as const, label: isAr ? 'اقتراح من القاموس الرئيسي فقط' : 'Suggest from main dictionary only' },
                    ].map((opt) => (
                      <label key={opt.key} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draft[opt.key]}
                          onChange={() => setDraft((p) => ({ ...p, [opt.key]: !p[opt.key] }))}
                          className="accent-[#2b579a]"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}

                    <div className="pt-1 space-y-1.5">
                      <button
                        type="button"
                        onClick={() => setShowCustomDictBox((v) => !v)}
                        className="px-3 py-0.5 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-[#2b579a] rounded-[2px] cursor-pointer"
                      >
                        {isAr ? `القواميس المخصصة (${draft.customWords.length})...` : `Custom Dictionaries (${draft.customWords.length})...`}
                      </button>
                      {showCustomDictBox && (
                        <div className="p-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 rounded space-y-2 max-w-sm">
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={newDictWord}
                              onChange={(e) => setNewDictWord(e.target.value)}
                              placeholder="Add custom dictionary term..."
                              className="flex-1 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-[2px] text-[11px]"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (!newDictWord.trim()) return;
                                setDraft((p) => ({ ...p, customWords: [...p.customWords, newDictWord.trim()] }));
                                setNewDictWord('');
                              }}
                              className="px-2.5 py-0.5 bg-[#2b579a] text-white rounded-[2px] text-[11px] cursor-pointer"
                            >
                              Add
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-1 text-[10.5px] text-slate-600 dark:text-slate-300">
                            {draft.customWords.map((w, idx) => (
                              <button
                                key={`${w}-${idx}`}
                                type="button"
                                title="Click to remove word"
                                onClick={() => setDraft((p) => ({ ...p, customWords: p.customWords.filter((_, i) => i !== idx) }))}
                                className="px-1.5 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded cursor-pointer hover:border-rose-400"
                              >
                                {w} ×
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <span className="w-28">French modes:</span>
                      <select
                        value={draft.frenchMode}
                        onChange={(e) => setDraft((p) => ({ ...p, frenchMode: e.target.value as WordOptionsState['frenchMode'] }))}
                        className="px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px]"
                      >
                        <option value="Traditional and new spellings">Traditional and new spellings</option>
                        <option value="Traditional spellings">Traditional spellings</option>
                        <option value="New spellings">New spellings</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-28">Spanish modes:</span>
                      <select
                        value={draft.spanishMode}
                        onChange={(e) => setDraft((p) => ({ ...p, spanishMode: e.target.value as WordOptionsState['spanishMode'] }))}
                        className="px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px]"
                      >
                        <option value="Tuteo verb forms only">Tuteo verb forms only</option>
                        <option value="Voseo verb forms only">Voseo verb forms only</option>
                        <option value="Both tuteo and voseo">Both tuteo and voseo</option>
                      </select>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer pt-1">
                      <input type="checkbox" checked={draft.arabicStrictInitialAlef} onChange={() => setDraft((p) => ({ ...p, arabicStrictInitialAlef: !p.arabicStrictInitialAlef }))} className="accent-[#2b579a]" />
                      <span>Arabic: Strict initial alef hamza</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.arabicStrictFinalYaa} onChange={() => setDraft((p) => ({ ...p, arabicStrictFinalYaa: !p.arabicStrictFinalYaa }))} className="accent-[#2b579a]" />
                      <span>Arabic: Strict final yaa</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.arabicStrictTaaMarboota} onChange={() => setDraft((p) => ({ ...p, arabicStrictTaaMarboota: !p.arabicStrictTaaMarboota }))} className="accent-[#2b579a]" />
                      <span>Arabic: Strict taa marboota</span>
                    </label>
                  </div>
                </section>

                <section className="space-y-1.5 pb-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'عند تصحيح الإملاء والنحو في Word' : 'When correcting spelling and grammar in Word'}
                  </div>
                  <div className="pl-2 space-y-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.spellCheck} onChange={() => setDraft((p) => ({ ...p, spellCheck: !p.spellCheck }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'تدقيق إملائي أثناء الكتابة' : 'Check spelling as you type'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.markGrammarErrors} onChange={() => setDraft((p) => ({ ...p, markGrammarErrors: !p.markGrammarErrors }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'تمييز الأخطاء النحوية أثناء الكتابة' : 'Mark grammar errors as you type'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.frequentlyConfusedWords} onChange={() => setDraft((p) => ({ ...p, frequentlyConfusedWords: !p.frequentlyConfusedWords }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'كلمات كثيراً ما يُخلَط بينها' : 'Frequently confused words'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.checkGrammarWithSpelling} onChange={() => setDraft((p) => ({ ...p, checkGrammarWithSpelling: !p.checkGrammarWithSpelling }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'تدقيق النحو مع الإملاء' : 'Check grammar with spelling'}</span>
                    </label>
                  </div>
                </section>
              </>
            )}

            {/* 4. SAVE (matching Save screenshot) */}
            {cat === 'save' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <Save className="w-5 h-5 text-purple-600 shrink-0" />
                  <h3 className="text-[12.5px] font-medium">
                    {isAr ? 'تخصيص كيفية حفظ المستندات.' : 'Customize how documents are saved.'}
                  </h3>
                </div>

                <section className="space-y-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'حفظ المستندات' : 'Save Documents'}
                  </div>
                  <div className="pl-2 space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={flags.autoSave} onChange={() => setFlags((f) => ({ ...f, autoSave: !f.autoSave }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'الحفظ التلقائي للمستندات افتراضياً في DzOffice' : 'AutoSave files stored locally by default in DzOffice'}</span>
                      <InfoTip title="Automatically saves changes into UniSysDz local storage" />
                    </label>

                    <div className="flex items-center gap-3">
                      <span className="w-40">{isAr ? 'حفظ الملفات بهذا التنسيق:' : 'Save files in this format:'}</span>
                      <select
                        value={draft.defaultFormat}
                        onChange={(e) => setDraft((p) => ({ ...p, defaultFormat: e.target.value as WordOptionsState['defaultFormat'] }))}
                        className="w-60 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px]"
                      >
                        <option value="docx">Word Document (*.docx)</option>
                        <option value="html">Web Document (*.html)</option>
                        <option value="md">Markdown (*.md)</option>
                        <option value="txt">Plain Text (*.txt)</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={draft.keepLastAutoRecover} onChange={() => setDraft((p) => ({ ...p, keepLastAutoRecover: !p.keepLastAutoRecover }))} className="accent-[#2b579a]" />
                        <span>{isAr ? 'حفظ معلومات الاسترداد التلقائي كل' : 'Save AutoRecover information every'}</span>
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={draft.autoRecoverMins}
                        onChange={(e) => setDraft((p) => ({ ...p, autoRecoverMins: Math.max(1, Number(e.target.value) || 10) }))}
                        className="w-16 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] tabular-nums"
                      />
                      <span>{isAr ? 'دقيقة' : 'minutes'}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-40">{isAr ? 'مسار الاسترداد التلقائي:' : 'AutoRecover file location:'}</span>
                      <input
                        type="text"
                        value={draft.autoRecoverLocation}
                        onChange={(e) => setDraft((p) => ({ ...p, autoRecoverLocation: e.target.value }))}
                        className="flex-1 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] font-mono text-[10.5px]"
                      />
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.noBackstageShortcuts} onChange={() => setDraft((p) => ({ ...p, noBackstageShortcuts: !p.noBackstageShortcuts }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'عدم إظهار شاشة File عند الفتح أو الحفظ بالاختصارات' : "Don't show the Backstage when opening or saving files with keyboard shortcuts"}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.saveToComputerDefault} onChange={() => setDraft((p) => ({ ...p, saveToComputerDefault: !p.saveToComputerDefault }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'الحفظ على الجهاز افتراضياً' : 'Save to Computer by default'}</span>
                    </label>

                    <div className="flex items-center gap-2">
                      <span className="w-40">{isAr ? 'مجلد الملفات الافتراضي:' : 'Default local file location:'}</span>
                      <input
                        type="text"
                        value={draft.defaultLocalLocation}
                        onChange={(e) => setDraft((p) => ({ ...p, defaultLocalLocation: e.target.value }))}
                        className="flex-1 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] font-mono text-[10.5px]"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-40">{isAr ? 'مجلد القوالب الشخصية:' : 'Default templates location:'}</span>
                      <input
                        type="text"
                        value={draft.defaultTemplatesLocation}
                        onChange={(e) => setDraft((p) => ({ ...p, defaultTemplatesLocation: e.target.value }))}
                        className="flex-1 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] font-mono text-[10.5px]"
                      />
                    </div>
                  </div>
                </section>

                <section className="space-y-2 pb-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'خيارات التحرير دون اتصال وموثوقية الخطوط' : 'Offline editing & document font fidelity'}
                  </div>
                  <div className="pl-2 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-40">{isAr ? 'مسار مسودات الخادم:' : 'Server drafts location:'}</span>
                      <input
                        type="text"
                        value={draft.serverDraftsLocation}
                        onChange={(e) => setDraft((p) => ({ ...p, serverDraftsLocation: e.target.value }))}
                        className="flex-1 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] font-mono text-[10.5px]"
                      />
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.embedFonts} onChange={() => setDraft((p) => ({ ...p, embedFonts: !p.embedFonts }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'تضمين الخطوط داخل الملف عند المشاركة' : 'Embed fonts in the file'}</span>
                      <InfoTip title="Includes used fonts inside exported HTML packages" />
                    </label>
                  </div>
                </section>
              </>
            )}

            {/* 5. LANGUAGE (matching Language screenshot) */}
            {cat === 'language' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <Languages className="w-5 h-5 text-[#2b579a] shrink-0" />
                  <h3 className="text-[12.5px] font-medium">
                    {isAr ? 'تعيين تفضيلات لغة Office.' : 'Set the Office Language Preferences'}
                  </h3>
                </div>

                <section className="space-y-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'لغة عرض الواجهة' : 'Office display language'}
                  </div>
                  <div className="flex gap-2 items-start">
                    <div className="flex-1 border border-slate-300 dark:border-slate-700 rounded-[2px] divide-y divide-slate-200 dark:divide-slate-800">
                      {draft.displayLanguages.map((ln, idx) => (
                        <button
                          key={ln}
                          type="button"
                          onClick={() => setSelectedLangIdx(idx)}
                          className={`w-full text-left px-3 py-1.5 cursor-pointer flex items-center gap-2 ${
                            selectedLangIdx === idx ? 'bg-sky-50 dark:bg-slate-800 font-semibold' : ''
                          }`}
                        >
                          <span className="tabular-nums text-slate-400">{idx + 1}.</span>
                          <span>{ln}</span>
                          {idx === 0 && <span className="text-[10.5px] text-[#2b579a]">&lt;preferred&gt;</span>}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-col gap-1 w-32 shrink-0">
                      <button
                        type="button"
                        disabled={selectedLangIdx === 0}
                        onClick={() => {
                          if (selectedLangIdx === 0) return;
                          const arr = [...draft.displayLanguages];
                          [arr[selectedLangIdx - 1], arr[selectedLangIdx]] = [arr[selectedLangIdx], arr[selectedLangIdx - 1]];
                          setDraft((p) => ({ ...p, displayLanguages: arr }));
                          setSelectedLangIdx((i) => i - 1);
                        }}
                        className="px-2 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 rounded-[2px] text-[11px] cursor-pointer"
                      >
                        Move Up
                      </button>
                      <button
                        type="button"
                        disabled={selectedLangIdx >= draft.displayLanguages.length - 1}
                        onClick={() => {
                          if (selectedLangIdx >= draft.displayLanguages.length - 1) return;
                          const arr = [...draft.displayLanguages];
                          [arr[selectedLangIdx], arr[selectedLangIdx + 1]] = [arr[selectedLangIdx + 1], arr[selectedLangIdx]];
                          setDraft((p) => ({ ...p, displayLanguages: arr }));
                          setSelectedLangIdx((i) => i + 1);
                        }}
                        className="px-2 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 rounded-[2px] text-[11px] cursor-pointer"
                      >
                        Move Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const picked = draft.displayLanguages[selectedLangIdx];
                          const next = [picked, ...draft.displayLanguages.filter((_, i) => i !== selectedLangIdx)];
                          setDraft((p) => ({ ...p, displayLanguages: next }));
                          setSelectedLangIdx(0);
                          setFlags((f) => ({ ...f, rtl: picked.toLowerCase().includes('arabic') }));
                        }}
                        className="px-2 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-[2px] text-[11px] cursor-pointer"
                      >
                        Set as Preferred
                      </button>
                    </div>
                  </div>
                </section>

                <section className="space-y-2 pb-2">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'لغات التأليف والتدقيق الإملائي' : 'Office authoring languages and proofing'}
                  </div>
                  <div className="border border-slate-300 dark:border-slate-700 divide-y divide-slate-200 dark:divide-slate-800 rounded-[2px]">
                    {(
                      [
                        { name: 'English (United States)', rtlVal: false },
                        { name: 'Arabic (Algeria)', rtlVal: true },
                        { name: 'Arabic (Bahrain)', rtlVal: true },
                        { name: 'French (France)', rtlVal: false },
                      ] as const
                    ).map((langOpt) => {
                      const active = draft.preferredAuthoringLang === langOpt.name;
                      return (
                        <button
                          key={langOpt.name}
                          type="button"
                          onClick={() => {
                            setDraft((p) => ({ ...p, preferredAuthoringLang: langOpt.name }));
                            setFlags((f) => ({ ...f, rtl: langOpt.rtlVal }));
                          }}
                          className={`w-full flex items-center justify-between px-3 py-1.5 text-left cursor-pointer ${
                            active ? 'bg-sky-50 dark:bg-slate-800 font-semibold' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          }`}
                        >
                          <span>
                            {langOpt.name} {active && <span className="text-[#2b579a] text-[10.5px]">&lt;preferred&gt;</span>}
                          </span>
                          <span className="text-slate-500 text-[11px]">Proofing installed</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </>
            )}

            {/* 6. ACCESSIBILITY (matching Accessibility screenshot) */}
            {cat === 'accessibility' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <UserCheck className="w-5 h-5 text-[#2b579a] shrink-0" />
                  <h3 className="text-[12.5px] font-medium">
                    {isAr ? 'جعل Word أكثر سهولة في الوصول.' : 'Make Word more accessible.'}
                  </h3>
                </div>

                <section className="space-y-1.5">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'تسهيل وصول الآخرين إلى المستند' : 'Make your document accessible to others'}
                  </div>
                  <div className="pl-2 space-y-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.showAccessibilityStatus} onChange={() => setDraft((p) => ({ ...p, showAccessibilityStatus: !p.showAccessibilityStatus }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'إظهار حالة إمكانية الوصول في شريط المعلومات' : 'Show accessibility status for the Accessibility Assistant in the Status Bar'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.showAccessibilityInline} onChange={() => setDraft((p) => ({ ...p, showAccessibilityInline: !p.showAccessibilityInline }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'إظهار حالة إمكانية الوصول داخل المستند' : 'Show accessibility status inline with the document'}</span>
                    </label>
                  </div>
                </section>

                <section className="space-y-1.5">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'خيارات الملاحظات التفاعلية' : 'Feedback options'}
                  </div>
                  <div className="pl-2 space-y-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.feedbackSound} onChange={() => setDraft((p) => ({ ...p, feedbackSound: !p.feedbackSound }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'توفير ملاحظات بالصوت' : 'Provide feedback with sound'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.feedbackAnimation} onChange={() => setDraft((p) => ({ ...p, feedbackAnimation: !p.feedbackAnimation }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'توفير ملاحظات بالحركة' : 'Provide feedback with animation'}</span>
                    </label>
                  </div>
                </section>

                <section className="space-y-1.5">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'خيارات عرض التطبيق والنص البديل' : 'Application display, Alt Text & Document options'}
                  </div>
                  <div className="pl-2 space-y-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.showShortcutTips} onChange={() => setDraft((p) => ({ ...p, showShortcutTips: !p.showShortcutTips }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'إظهار اختصارات لوحة المفاتيح في التلميحات' : 'Show shortcut keys in ScreenTips'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.enableAltText} onChange={() => setDraft((p) => ({ ...p, enableAltText: !p.enableAltText }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'تمكين توصيف النص البديل للصور' : 'Enable Alt Text descriptions for embedded media'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.expandAllHeadings} onChange={() => setDraft((p) => ({ ...p, expandAllHeadings: !p.expandAllHeadings }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'توسيع جميع العناوين عند فتح المستند' : 'Expand all headings when opening a document'}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.highContrastFocus} onChange={() => setDraft((p) => ({ ...p, highContrastFocus: !p.highContrastFocus }))} className="accent-[#2b579a]" />
                      <span>{isAr ? 'إظهار إطار تركيز عالي التباين حول منطقة الكتابة' : 'High-contrast focus ring around editor page'}</span>
                    </label>
                  </div>
                </section>
              </>
            )}

            {/* 7. ADVANCED (matching Advanced screenshot) */}
            {cat === 'advanced' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <SlidersHorizontal className="w-5 h-5 text-slate-600 dark:text-slate-300 shrink-0" />
                  <h3 className="text-[12.5px] font-medium">
                    {isAr ? 'خيارات متقدمة للعمل مع Word.' : 'Advanced options for working with Word.'}
                  </h3>
                </div>

                <section className="space-y-1.5">
                  <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1">
                    {isAr ? 'خيارات التحرير' : 'Editing options'}
                  </div>
                  <div className="pl-2 space-y-1.5">
                    {[
                      { key: 'typingReplacesSelection' as const, label: isAr ? 'الكتابة تستبدل النص المحدد' : 'Typing replaces selected text' },
                      { key: 'autoSelectWord' as const, label: isAr ? 'تحديد الكلمة بأكملها تلقائياً عند التحديد' : 'When selecting, automatically select entire word' },
                      { key: 'dragDropText' as const, label: isAr ? 'السماح بسحب النص وإفلاته' : 'Allow text to be dragged and dropped' },
                      { key: 'ctrlClickHyperlink' as const, label: isAr ? 'استخدام CTRL + نقر لاتباع الارتباط' : 'Use CTRL + Click to follow hyperlink' },
                      { key: 'smartParagraphSelection' as const, label: isAr ? 'استخدام تحديد الفقرة الذكي' : 'Use smart paragraph selection' },
                      { key: 'smartCursoring' as const, label: isAr ? 'استخدام المؤشر الذكي' : 'Use smart cursoring' },
                      { key: 'overtypeMode' as const, label: isAr ? 'وضع الكتابة الفوقية (Overtype)' : 'Use overtype mode' },
                      { key: 'enableClickAndType' as const, label: isAr ? 'تمكين النقر والكتابة' : 'Enable click and type' },
                      { key: 'showAutoComplete' as const, label: isAr ? 'إظهار اقتراحات الإكمال التلقائي' : 'Show AutoComplete suggestions' },
                    ].map((opt) => (
                      <label key={opt.key} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draft[opt.key]}
                          onChange={() => setDraft((p) => ({ ...p, [opt.key]: !p[opt.key] }))}
                          className="accent-[#2b579a]"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}

                    <div className="pt-1 space-y-1">
                      <div className="font-medium">{isAr ? 'حركة المؤشر:' : 'Cursor movement:'}</div>
                      <label className="flex items-center gap-2 pl-4 cursor-pointer">
                        <input type="radio" name="cursorMovement" checked={draft.cursorMovement === 'logical'} onChange={() => setDraft((p) => ({ ...p, cursorMovement: 'logical' }))} className="accent-[#2b579a]" />
                        <span>Logical</span>
                      </label>
                      <label className="flex items-center gap-2 pl-4 cursor-pointer">
                        <input type="radio" name="cursorMovement" checked={draft.cursorMovement === 'visual'} onChange={() => setDraft((p) => ({ ...p, cursorMovement: 'visual' }))} className="accent-[#2b579a]" />
                        <span>Visual</span>
                      </label>
                    </div>

                    <div className="pt-1 space-y-1.5 border-t border-slate-200 dark:border-slate-800">
                      <label className="flex items-center gap-2 cursor-pointer pt-1">
                        <input type="checkbox" checked={flags.lineNumbers} onChange={() => setFlags((f) => ({ ...f, lineNumbers: !f.lineNumbers }))} className="accent-[#2b579a]" />
                        <span>{isAr ? 'إظهار أرقام الأسطر على الهامش' : 'Show line numbers in page margin'}</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={flags.hyphenation} onChange={() => setFlags((f) => ({ ...f, hyphenation: !f.hyphenation }))} className="accent-[#2b579a]" />
                        <span>{isAr ? 'تفعيل الواصلة التلقائية للأسطر' : 'Enable automatic hyphenation'}</span>
                      </label>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* 8. CUSTOMIZE RIBBON (matching Customize Ribbon dual-pane screenshot) */}
            {cat === 'customize_ribbon' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <PanelsTopLeft className="w-5 h-5 text-[#2b579a] shrink-0" />
                  <h3 className="text-[12.5px] font-medium">
                    {isAr ? 'تخصيص الشريط واختصارات لوحة المفاتيح.' : 'Customize the Ribbon and keyboard shortcuts.'}
                  </h3>
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-center">
                  <div className="space-y-1">
                    <div className="text-[11px] flex items-center gap-1">
                      <span>Choose commands from:</span>
                      <InfoTip title="Select command group" />
                    </div>
                    <select className="w-full px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] text-[11px]">
                      <option>Popular Commands</option>
                      <option>All Commands</option>
                      <option>Main Tabs</option>
                    </select>
                  </div>
                  <div />
                  <div className="space-y-1">
                    <div className="text-[11px] flex items-center gap-1">
                      <span>Customize the Ribbon:</span>
                      <InfoTip title="Show or hide tabs on top Ribbon" />
                    </div>
                    <select
                      value={ribbonScope}
                      onChange={(e) => setRibbonScope(e.target.value as 'Main Tabs' | 'All Tabs')}
                      className="w-full px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] text-[11px]"
                    >
                      <option value="Main Tabs">Main Tabs</option>
                      <option value="All Tabs">All Tabs</option>
                    </select>
                  </div>

                  {/* Left Command List */}
                  <div className="h-64 border border-slate-300 dark:border-slate-700 overflow-y-auto bg-white dark:bg-slate-950 p-1 space-y-0.5">
                    {POPULAR_COMMANDS.filter((c) => c !== '<Separator>').map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => setSelectedLeftCmd(cmd)}
                        className={`w-full text-left px-2 py-1 text-[11px] rounded-[2px] cursor-pointer ${
                          selectedLeftCmd === cmd ? 'bg-[#2b579a] text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>

                  {/* Shuttle Buttons */}
                  <div className="flex flex-col gap-2 px-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (!draft.qatItems.includes(selectedLeftCmd)) {
                          setDraft((p) => ({ ...p, qatItems: [...p.qatItems, selectedLeftCmd] }));
                        }
                      }}
                      className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#2b579a] text-[11px] rounded-[2px] cursor-pointer"
                    >
                      Add &gt;&gt;
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft((p) => ({ ...p, showAddinTabs: !p.showAddinTabs }))}
                      className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] rounded-[2px] cursor-pointer"
                    >
                      &lt;&lt; Remove
                    </button>
                  </div>

                  {/* Right Ribbon Tree */}
                  <div className="h-64 border border-slate-300 dark:border-slate-700 overflow-y-auto bg-white dark:bg-slate-950 p-1.5 space-y-1 text-[11px]">
                    <div className="font-semibold text-slate-700 dark:text-slate-200 px-1">{ribbonScope}</div>
                    {[
                      { id: 'home', label: 'Home' },
                      { id: 'insert', label: 'Insert' },
                      { id: 'draw', label: 'Draw' },
                      { id: 'design', label: 'Design' },
                      { id: 'layout', label: 'Layout' },
                      { id: 'references', label: 'References' },
                      { id: 'mailings', label: 'Mailings' },
                      { id: 'review', label: 'Review' },
                      { id: 'view', label: 'View' },
                      { id: 'zotero', label: 'Zotero' },
                      { id: 'paperpal', label: 'Paperpal' },
                      { id: 'rcm', label: 'RCM' },
                      { id: 'quillbot', label: 'QuillBot' },
                    ].map((tab) => {
                      const visible = !draft.hiddenRibbonTabs.includes(tab.id);
                      return (
                        <div key={tab.id}>
                          <label className="flex items-center gap-1.5 px-1 py-0.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded cursor-pointer">
                            {tab.id === 'mailings' ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setExpandedMailings((v) => !v);
                                }}
                                className="w-3 text-[9px] text-slate-500 cursor-pointer"
                              >
                                {expandedMailings ? '▾' : '▸'}
                              </button>
                            ) : (
                              <span className="w-3 text-[9px] text-slate-400">▸</span>
                            )}
                            <input
                              type="checkbox"
                              checked={visible}
                              onChange={() =>
                                setDraft((p) => ({
                                  ...p,
                                  hiddenRibbonTabs: visible
                                    ? [...p.hiddenRibbonTabs, tab.id]
                                    : p.hiddenRibbonTabs.filter((x) => x !== tab.id),
                                }))
                              }
                              className="accent-[#2b579a]"
                            />
                            <span>{tab.label}</span>
                          </label>
                          {tab.id === 'mailings' && expandedMailings && (
                            <div className="pl-7 space-y-0.5 text-[10.5px] text-slate-500">
                              <div>▸ Create</div>
                              <div>▸ Start Mail Merge</div>
                              <div>▸ Write &amp; Insert Fields</div>
                              <div>▸ Preview Results</div>
                              <div>▸ Finish</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                    <input
                      type="checkbox"
                      checked={draft.showAddinTabs}
                      onChange={() => setDraft((p) => ({ ...p, showAddinTabs: !p.showAddinTabs }))}
                      className="accent-[#2b579a]"
                    />
                    <span>Show Add-in tabs (Zotero, Paperpal, RCM, QuillBot)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, hiddenRibbonTabs: [], showAddinTabs: true }))}
                    className="px-3 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#2b579a] rounded-[2px] text-[11px] cursor-pointer"
                  >
                    Reset all customizations
                  </button>
                </div>
              </>
            )}

            {/* 9. QUICK ACCESS TOOLBAR (matching QAT screenshot) */}
            {cat === 'qat' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <LayoutGrid className="w-5 h-5 text-[#2b579a] shrink-0" />
                  <h3 className="text-[12.5px] font-medium">
                    {isAr ? 'تخصيص شريط أدوات الوصول السريع.' : 'Customize the Quick Access Toolbar.'}
                  </h3>
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-center">
                  <div className="space-y-1">
                    <div className="text-[11px]">Choose commands from:</div>
                    <select className="w-full px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] text-[11px]">
                      <option>Popular Commands</option>
                    </select>
                  </div>
                  <div />
                  <div className="space-y-1">
                    <div className="text-[11px]">Customize Quick Access Toolbar:</div>
                    <select className="w-full px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px] text-[11px]">
                      <option>For all documents (default)</option>
                    </select>
                  </div>

                  {/* Left List */}
                  <div className="h-60 border border-slate-300 dark:border-slate-700 overflow-y-auto bg-white dark:bg-slate-950 p-1 space-y-0.5">
                    {POPULAR_COMMANDS.map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => setSelectedLeftCmd(cmd)}
                        className={`w-full text-left px-2 py-1 text-[11px] rounded-[2px] cursor-pointer ${
                          selectedLeftCmd === cmd ? 'bg-[#2b579a] text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>

                  {/* Add / Remove Shuttle */}
                  <div className="flex flex-col gap-2 px-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (!draft.qatItems.includes(selectedLeftCmd)) {
                          setDraft((p) => ({ ...p, qatItems: [...p.qatItems, selectedLeftCmd] }));
                        }
                      }}
                      className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#2b579a] text-[11px] rounded-[2px] cursor-pointer"
                    >
                      Add &gt;&gt;
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          qatItems: p.qatItems.filter((x) => x !== selectedQatRight),
                        }))
                      }
                      className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-rose-400 text-[11px] rounded-[2px] cursor-pointer"
                    >
                      &lt;&lt; Remove
                    </button>
                  </div>

                  {/* Right QAT Items */}
                  <div className="h-60 border border-slate-300 dark:border-slate-700 overflow-y-auto bg-white dark:bg-slate-950 p-1 space-y-0.5">
                    {draft.qatItems.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSelectedQatRight(item)}
                        className={`w-full text-left px-2 py-1 text-[11px] rounded-[2px] cursor-pointer ${
                          selectedQatRight === item ? 'bg-[#2b579a] text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.showQat} onChange={() => setDraft((p) => ({ ...p, showQat: !p.showQat }))} className="accent-[#2b579a]" />
                      <span>Show Quick Access Toolbar</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <span>Toolbar Position</span>
                      <select
                        value={draft.qatPosition}
                        onChange={(e) => setDraft((p) => ({ ...p, qatPosition: e.target.value as 'below' | 'above' }))}
                        className="px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px]"
                      >
                        <option value="below">Below Ribbon</option>
                        <option value="above">Above Ribbon</option>
                      </select>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={draft.qatShowLabels} onChange={() => setDraft((p) => ({ ...p, qatShowLabels: !p.qatShowLabels }))} className="accent-[#2b579a]" />
                      <span>Always show command labels</span>
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, qatItems: DEFAULT_WORD_OPTIONS.qatItems, showQat: true, qatPosition: 'below', qatShowLabels: true }))}
                    className="px-3 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#2b579a] rounded-[2px] cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </>
            )}

            {/* 10. ADD-INS (matching Add-ins catalog screenshot) */}
            {cat === 'addins' && (
              <>
                <div className="flex items-center gap-2.5 pb-1">
                  <Sparkles className="w-5 h-5 text-[#2b579a] shrink-0" />
                  <h3 className="text-[12.5px] font-medium">
                    {isAr ? 'عرض وإدارة الوظائف الإضافية في DzOffice.' : 'View and manage Office Add-ins.'}
                  </h3>
                </div>

                <div className="font-semibold text-[11.5px]">Add-ins</div>
                <div className="border border-slate-300 dark:border-slate-700 h-56 overflow-y-auto text-[11px] bg-white dark:bg-slate-950">
                  <div className="grid grid-cols-[1.2fr_1.4fr_0.7fr] px-2 py-1 border-b border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-semibold sticky top-0">
                    <span>Name ^</span>
                    <span>Location</span>
                    <span>Type</span>
                  </div>
                  <div className="px-2 py-1 font-semibold bg-slate-100/70 dark:bg-slate-800/50">Active Application Add-ins</div>
                  {ADDINS_CATALOG.filter((a) => !draft.inactiveAddins.includes(a.id)).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedAddinId(item.id)}
                      className={`w-full grid grid-cols-[1.2fr_1.4fr_0.7fr] px-2 py-1 text-left border-b border-slate-100 dark:border-slate-800/60 cursor-pointer ${
                        selectedAddinId === item.id ? 'bg-sky-50 dark:bg-slate-800 ring-1 ring-inset ring-slate-400' : 'hover:bg-slate-50 dark:hover:bg-slate-900'
                      }`}
                    >
                      <span className="truncate pr-2">{item.id}</span>
                      <span className="truncate pr-2 text-slate-500 font-mono text-[10px]">{item.location}</span>
                      <span className="truncate text-slate-600 dark:text-slate-400">{item.type}</span>
                    </button>
                  ))}
                  <div className="px-2 py-1 font-semibold bg-slate-100/70 dark:bg-slate-800/50">Inactive Application Add-ins</div>
                  {ADDINS_CATALOG.filter((a) => draft.inactiveAddins.includes(a.id)).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedAddinId(item.id)}
                      className={`w-full grid grid-cols-[1.2fr_1.4fr_0.7fr] px-2 py-1 text-left border-b border-slate-100 dark:border-slate-800/60 cursor-pointer ${
                        selectedAddinId === item.id ? 'bg-sky-50 dark:bg-slate-800 ring-1 ring-inset ring-slate-400' : 'hover:bg-slate-50 dark:hover:bg-slate-900'
                      }`}
                    >
                      <span className="truncate pr-2">{item.id}</span>
                      <span className="truncate pr-2 text-slate-500 font-mono text-[10px]">{item.location}</span>
                      <span className="truncate text-slate-600 dark:text-slate-400">{item.type}</span>
                    </button>
                  ))}
                </div>

                {/* Add-in Details */}
                <div className="space-y-0.5 text-[11px] border-b border-slate-200 dark:border-slate-800 pb-2">
                  <div className="grid grid-cols-[95px_1fr]"><span className="text-slate-500">Add-in:</span><span className="font-medium">{selectedAddin.id}</span></div>
                  <div className="grid grid-cols-[95px_1fr]"><span className="text-slate-500">Publisher:</span><span>{selectedAddin.publisher}</span></div>
                  <div className="grid grid-cols-[95px_1fr]"><span className="text-slate-500">Compatibility:</span><span>No compatibility issues</span></div>
                  <div className="grid grid-cols-[95px_1fr]"><span className="text-slate-500">Location:</span><span className="font-mono text-[10px] truncate">{selectedAddin.location}</span></div>
                  <div className="grid grid-cols-[95px_1fr] pt-1"><span className="text-slate-500">Description:</span><span>{selectedAddin.desc}</span></div>
                </div>

                <div className="flex items-center gap-2 text-[11px]">
                  <span>Manage:</span>
                  <select
                    value={manageAddinType}
                    onChange={(e) => setManageAddinType(e.target.value)}
                    className="w-44 px-2 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-[2px]"
                  >
                    <option value="COM Add-ins">COM Add-ins</option>
                    <option value="Actions">Actions</option>
                    <option value="Templates">Templates</option>
                    <option value="XML Expansion Packs">XML Expansion Packs</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        inactiveAddins: p.inactiveAddins.includes(selectedAddin.id)
                          ? p.inactiveAddins.filter((x) => x !== selectedAddin.id)
                          : [...p.inactiveAddins, selectedAddin.id],
                      }))
                    }
                    className="px-3 py-0.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#2b579a] rounded-[2px] cursor-pointer"
                  >
                    Go... (Toggle Active)
                  </button>
                </div>
              </>
            )}

            {/* 11. TRUST CENTER */}
            {cat === 'trust_center' && (
              <section className="space-y-3">
                <div className="font-semibold border-b border-slate-300 dark:border-slate-700 pb-1 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{isAr ? 'مركز التوثيق وأمان المستندات' : 'Trust Center & Document Security'}</span>
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr
                    ? 'يقوم DzOffice بتنقية كافة ملفات HTML المستوردة عبر قائمة السماح الصارمة ومنع أي نصوص برمجية ضارة تلقائياً، مع معالجة جميع البيانات محلياً.'
                    : 'DzOffice enforces strict HTML allowlist sanitization on every opened document, blocks untrusted active scripts, and processes all files inside the local UniSysDz sandbox.'}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <FolderCog className="w-4 h-4 text-[#2b579a]" />
                  <span>Trusted Location: {draft.defaultLocalLocation}</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <FileCode2 className="w-4 h-4 text-emerald-600" />
                  <span>Protected View: Active for imported HTML files</span>
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Footer OK / Cancel */}
        <div className="px-3 py-2 bg-[#f8f8f8] dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onSave(draft, flags);
              onClose();
            }}
            className="w-20 py-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:border-[#2b579a] text-[11.5px] rounded-[2px] cursor-pointer"
          >
            {isAr ? 'موافق' : 'OK'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-20 py-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:border-slate-500 text-[11.5px] rounded-[2px] cursor-pointer"
          >
            {isAr ? 'إلغاء الأمر' : 'Cancel'}
          </button>
        </div>
      </div>
    </div>
  );
};
