import React from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ArrowDownAZ,
  Bold,
  BookCheck,
  BookMarked,
  BookOpen,
  Calendar,
  CaseSensitive,
  CheckCircle2,
  ChevronDown,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ClipboardPaste,
  Columns,
  Copy,
  Download,
  Eraser,
  Eye,
  EyeOff,
  FileCheck2,
  FilePlus2,
  FileText,
  Globe,
  GraduationCap,
  Grid,
  Headphones,
  HelpCircle,
  Highlighter,
  IndentDecrease,
  IndentIncrease,
  Italic,
  Languages,
  LayoutGrid,
  List,
  ListOrdered,
  ListTree,
  Lock,
  Mail,
  MessageSquare,
  MessageSquarePlus,
  Minus,
  PaintBucket,
  Paintbrush,
  PanelLeft,
  PanelTop,
  PenTool,
  Pilcrow,
  Pin,
  PinOff,
  Printer,
  Quote,
  Redo2,
  RemoveFormatting,
  Save,
  Scan,
  Scissors,
  Search,
  Send,
  Smartphone,
  Sparkles,
  Strikethrough,
  Subscript,
  Superscript,
  Table2,
  Tags,
  Terminal,
  Underline,
  Undo2,
  Unlock,
  UserCheck,
  Users,
  Volume2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Language } from '../../../types/os';
import {
  COLOR_SCHEMES,
  ColorSchemeId,
  ColumnPresetId,
  DESIGN_EFFECTS,
  DESIGN_THEMES,
  DesignEffectId,
  DesignState,
  DesignThemeId,
  FONT_PAIRINGS,
  FontPairingId,
  LayoutState,
  MARGIN_OPTIONS,
  MarginId,
  PAGE_BORDERS,
  PAGE_COLORS,
  PAGE_SIZE_OPTIONS,
  PARAGRAPH_SPACINGS,
  PageBgId,
  PageBorderId,
  PageSizeId,
  ParagraphSpacingId,
  STYLE_SETS,
  StyleSetId,
  WATERMARK_OPTIONS,
  WrapModeId,
} from './designPresets';
import { SHAPE_GALLERY_SECTIONS } from './ShapesGallery';
import {
  PictureFormatRibbon,
  PictureFormatRibbonProps,
  TableDesignRibbon,
  TableDesignRibbonProps,
  TableLayoutRibbon,
  TableLayoutRibbonProps,
} from './ContextualRibbons';

export type RibbonTabId =
  | 'file'
  | 'home'
  | 'insert'
  | 'draw'
  | 'design'
  | 'layout'
  | 'references'
  | 'mailings'
  | 'review'
  | 'view'
  | 'zotero'
  | 'help'
  | 'paperpal'
  | 'rcm'
  | 'quillbot'
  | 'equation'
  | 'tableDesign'
  | 'tableLayout'
  | 'pictureFormat';

export type InsertSnippetKind =
  | 'coverpage'
  | 'blankpage'
  | 'pagebreak'
  | 'table'
  | 'hr'
  | 'date'
  | 'quote'
  | 'footnote'
  | 'toc'
  | 'merge'
  | 'shape'
  | 'icon'
  | 'model3d'
  | 'smartart'
  | 'chart'
  | 'screenshot'
  | 'video'
  | 'link'
  | 'bookmark'
  | 'crossref'
  | 'header'
  | 'footer'
  | 'pagenumber'
  | 'textbox'
  | 'quickparts'
  | 'wordart'
  | 'dropcap'
  | 'signatureline'
  | 'object'
  | 'equation'
  | 'symbol'
  | 'esignature'
  | 'abstract'
  | 'methodology'
  | 'endnote'
  | 'caption'
  | 'tableoffigures'
  | 'indexentry'
  | 'index'
  | 'authority'
  | 'tableofauthorities'
  | 'envelope'
  | 'labels'
  | 'addressblock'
  | 'greetingline';

export const RIBBON_TABS: Array<{ id: RibbonTabId; labelEn: string; labelAr: string }> = [
  { id: 'file', labelEn: 'File', labelAr: 'ملف' },
  { id: 'home', labelEn: 'Home', labelAr: 'الشريط الرئيسي' },
  { id: 'insert', labelEn: 'Insert', labelAr: 'إدراج' },
  { id: 'draw', labelEn: 'Draw', labelAr: 'رسم' },
  { id: 'design', labelEn: 'Design', labelAr: 'تصميم' },
  { id: 'layout', labelEn: 'Layout', labelAr: 'تخطيط' },
  { id: 'references', labelEn: 'References', labelAr: 'مراجع' },
  { id: 'mailings', labelEn: 'Mailings', labelAr: 'مراسلات' },
  { id: 'review', labelEn: 'Review', labelAr: 'مراجعة' },
  { id: 'view', labelEn: 'View', labelAr: 'عرض' },
  { id: 'zotero', labelEn: 'Zotero', labelAr: 'Zotero' },
  { id: 'help', labelEn: 'Help', labelAr: 'مساعدة' },
  { id: 'paperpal', labelEn: 'Paperpal', labelAr: 'Paperpal' },
  { id: 'rcm', labelEn: 'RCM', labelAr: 'RCM' },
  { id: 'quillbot', labelEn: 'QuillBot', labelAr: 'QuillBot' },
  { id: 'equation', labelEn: 'Equation', labelAr: 'معادلة' },
  { id: 'tableDesign', labelEn: 'Table Design', labelAr: 'تصميم الجدول' },
  { id: 'tableLayout', labelEn: 'Table Layout', labelAr: 'تخطيط الجدول' },
  { id: 'pictureFormat', labelEn: 'Picture Format', labelAr: 'تنسيق الصورة' },
];

export const FONT_FAMILIES = [
  'Calibri (Body)',
  'Arial',
  'Georgia',
  'Times New Roman',
  'Segoe UI',
  'Cairo',
  'Courier New',
];

export const FONT_SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 36, 48];

export interface WriterRibbonProps {
  lang: Language;
  activeTab: RibbonTabId;
  onSelectTab: (tab: RibbonTabId) => void;
  fontFamily: string;
  onFontFamily: (font: string) => void;
  fontSize: number;
  onFontSize: (size: number) => void;
  fontColor: string;
  onFontColor: (color: string) => void;
  highlightColor: string;
  onHighlightColor: (color: string) => void;
  lineSpacing: number;
  onLineSpacing: (spacing: number) => void;
  rtl: boolean;
  onSetRtl: (rtl: boolean) => void;
  showMarks: boolean;
  onToggleMarks: () => void;
  showRuler: boolean;
  onToggleRuler: () => void;
  showFind: boolean;
  onToggleFind: () => void;
  drawMode: boolean;
  onToggleDrawMode: () => void;
  drawColor: string;
  onDrawColor: (c: string) => void;
  onClearDrawing: () => void;
  pageBg: PageBgId;
  onPageBg: (bg: PageBgId) => void;
  watermark: string;
  onWatermark: (w: string) => void;
  designState: DesignState;
  onApplyTheme: (id: DesignThemeId) => void;
  onApplyStyleSet: (id: StyleSetId) => void;
  onApplyColorScheme: (id: ColorSchemeId) => void;
  onApplyFontPairing: (id: FontPairingId) => void;
  onApplyParagraphSpacing: (id: ParagraphSpacingId) => void;
  onApplyEffect: (id: DesignEffectId) => void;
  onApplyPageBorder: (id: PageBorderId) => void;
  onSetDesignDefault: () => void;
  layoutState: LayoutState;
  onUpdateLayout: (patch: Partial<LayoutState>, notice?: string) => void;
  showSelectionPane: boolean;
  onToggleSelectionPane: () => void;
  onInsertBreak: (kind: 'pagebreak' | 'columnbreak' | 'sectionbreak') => void;
  zoom: number;
  onZoom: (z: number) => void;
  autoSave: boolean;
  onToggleAutoSave: () => void;
  canUndo: boolean;
  canRedo: boolean;
  savedFlash: boolean;
  onSaveNow: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onExec: (cmd: string, value?: string) => void;
  onChangeCase: () => void;
  onSortLines: () => void;
  onApplyStyle: (style: 'normal' | 'h1' | 'h2' | 'title' | 'quote') => void;
  onInsertSnippet: (kind: InsertSnippetKind) => void;
  onInsertPicture: () => void;
  onRunToolAction: (action: 'trim-spaces' | 'check-stats' | 'citation-audit' | 'extract-summary' | 'fix-case') => void;
  onNewDoc: () => void;
  onExportMd: () => void;
  onExportHtml: () => void;
  onExportTxt: () => void;
  onPrint: () => void;
  onToggleZotero: () => void;
  onInsertCitation: (style: 'APA' | 'IEEE' | 'MLA' | 'Chicago' | 'Harvard') => void;
  citationStyle: 'APA' | 'IEEE' | 'MLA' | 'Chicago' | 'Harvard';
  onCitationStyle: (s: 'APA' | 'IEEE' | 'MLA' | 'Chicago' | 'Harvard') => void;
  citationProvider: 'Zotero' | 'Mendeley' | 'Built-in';
  onCitationProvider: (p: 'Zotero' | 'Mendeley' | 'Built-in') => void;
  onInsertBibliography: () => void;
  onOpenMendeley: () => void;
  onNextFootnote: () => void;
  onShowNotes: () => void;
  onToggleRustPanel: () => void;
  onFormatPainter: () => void;
  formatPainterActive: boolean;
  onAddComment: () => void;
  mailRecipientsCount: number;
  onStartMailMerge: (kind: 'letters' | 'email' | 'envelopes' | 'labels' | 'directory') => void;
  onToggleRecipients: () => void;
  onLoadSampleRecipients: () => void;
  onClearRecipients: () => void;
  highlightMergeFields: boolean;
  onToggleHighlightMergeFields: () => void;
  previewMergeResults: boolean;
  onTogglePreviewMergeResults: () => void;
  activeRecipientIdx: number;
  onChangeRecipientIdx: (idx: number) => void;
  onCheckMergeErrors: () => void;
  onFinishMerge: (mode: 'edit-doc' | 'print' | 'export-html') => void;
  onMailNotice: (msg: string) => void;
  collapseRibbon?: boolean;
  showAddinTabs?: boolean;
  hiddenRibbonTabs?: string[];
  showQat?: boolean;
  // Review & View state + handlers
  isReadingAloud: boolean;
  onToggleReadAloud: () => void;
  showComments: boolean;
  onToggleShowComments: () => void;
  onDeleteComment: () => void;
  onNavComment: (dir: 'prev' | 'next') => void;
  markupMode: 'simple' | 'all' | 'none' | 'original';
  onMarkupMode: (m: 'simple' | 'all' | 'none' | 'original') => void;
  showReviewingPane: boolean;
  onToggleReviewingPane: () => void;
  trackChanges: boolean;
  onToggleTrackChanges: () => void;
  docProtected: boolean;
  onToggleProtectDoc: () => void;
  hideInk: boolean;
  onToggleHideInk: () => void;
  onLookupThesaurus: () => void;
  onCompareSaved: () => void;
  viewMode: 'read' | 'print' | 'web' | 'outline' | 'draft';
  onViewMode: (m: 'read' | 'print' | 'web' | 'outline' | 'draft') => void;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  immersiveReader: boolean;
  onToggleImmersiveReader: () => void;
  pageMovement: 'vertical' | 'side';
  onPageMovement: (p: 'vertical' | 'side') => void;
  showGridlines: boolean;
  onToggleGridlines: () => void;
  showNavPane: boolean;
  onToggleNavPane: () => void;
  splitWindow: boolean;
  onToggleSplitWindow: () => void;
  onInsertTimestampMacro: () => void;
  onOpenDocProperties: () => void;
  onOpenHelpPane: (section: 'overview' | 'support' | 'feedback' | 'training' | 'mobile') => void;
  onOpenParagraphDialog: () => void;
  onInsertCustomTable: (rows: number, cols: number, variant?: 'standard' | 'excel' | 'calendar' | 'matrix') => void;
  onOpenInsertModal: (
    modal:
      | 'customTable'
      | 'chart'
      | 'hyperlink'
      | 'bookmark'
      | 'stockImages'
      | 'stockIcons'
      | 'models3d'
      | 'moreSymbols'
      | 'pageNumFormat'
      | 'inkEquation'
  ) => void;
  onInsertShape: (shapeKind: string, label: string) => void;
  onInsertHeaderVariant: (variant: 'blank' | 'three-col' | 'austin' | 'remove') => void;
  onInsertFooterVariant: (variant: 'blank' | 'three-col' | 'austin' | 'remove') => void;
  onInsertPageNumberVariant: (
    variant:
      | 'top-left'
      | 'top-center'
      | 'top-right'
      | 'bottom-left'
      | 'bottom-center'
      | 'bottom-right'
      | 'margin-left'
      | 'margin-right'
      | 'margin-vert-left'
      | 'margin-vert-right'
      | 'current'
      | 'format-roman'
      | 'remove'
  ) => void;
  onInsertTextBoxVariant: (variant: 'simple' | 'austin-quote' | 'austin-sidebar' | 'banded-quote' | 'banded-sidebar' | 'facet-quote' | 'draw') => void;
  onInsertEquationFormula: (title: string, formula: string) => void;
  tableDesignProps?: TableDesignRibbonProps;
  tableLayoutProps?: TableLayoutRibbonProps;
  pictureFormatProps?: PictureFormatRibbonProps;
}

const GroupLabel: React.FC<{ children: React.ReactNode; onLaunch?: () => void; launchTitle?: string }> = ({
  children,
  onLaunch,
  launchTitle,
}) => (
  <div className="relative text-[10px] text-slate-500 dark:text-slate-400 text-center leading-none pt-1 select-none flex items-center justify-center gap-1">
    <span>{children}</span>
    {onLaunch && (
      <button
        type="button"
        title={launchTitle || 'Dialog Box Launcher'}
        onClick={onLaunch}
        className="ml-1 w-3.5 h-3.5 flex items-center justify-center rounded-xs text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-[#2b579a] cursor-pointer"
      >
        <svg viewBox="0 0 10 10" className="w-2.5 h-2.5 stroke-current fill-none" strokeWidth="1.2">
          <path d="M1 1H7M1 1V7M9 9H4M9 9V4M4 4L8.5 8.5" />
        </svg>
      </button>
    )}
  </div>
);

const IconBtn: React.FC<{
  title: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}> = ({ title, onClick, active, disabled, children }) => (
  <button
    type="button"
    title={title}
    disabled={disabled}
    onMouseDown={(e) => {
      e.preventDefault(); // preserve editor selection
    }}
    onClick={onClick}
    className={`p-1 rounded transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
      active
        ? 'bg-[#2b579a]/15 text-[#2b579a] dark:bg-sky-500/20 dark:text-sky-300'
        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800'
    }`}
  >
    {children}
  </button>
);

type DesignMenuId =
  | 'themes'
  | 'styles'
  | 'colors'
  | 'fonts'
  | 'spacing'
  | 'effects'
  | 'watermark'
  | 'pageColor'
  | 'pageBorders'
  | 'margins'
  | 'orientation'
  | 'size'
  | 'columns'
  | 'breaks'
  | 'lineNumbers'
  | 'hyphenation'
  | 'wrapText'
  | 'align'
  | 'toc'
  | 'addText'
  | 'insertCitation'
  | 'bibliography'
  | 'provider'
  | 'startMailMerge'
  | 'selectRecipients'
  | 'insertMergeField'
  | 'mergeRules'
  | 'finishMerge'
  | 'insertTable'
  | 'insertPictures'
  | 'insertShapes'
  | 'insertHeader'
  | 'insertFooter'
  | 'insertPageNumber'
  | 'insertTextBox'
  | 'insertEquation'
  | 'insertSymbol'
  | 'eqConvert'
  | 'eqStruct'
  | null;

type EqStructKind =
  | 'fraction'
  | 'script'
  | 'radical'
  | 'integral'
  | 'largeop'
  | 'bracket'
  | 'function'
  | 'accent'
  | 'limlog'
  | 'operator'
  | 'matrix';

export type RibbonDisplayMode = 'pinned' | 'tabs' | 'autohide';

export const WriterRibbon: React.FC<WriterRibbonProps> = (props) => {
  const isAr = props.lang === 'ar';
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [openMenu, setOpenMenu] = React.useState<DesignMenuId>(null);
  const [menuPos, setMenuPos] = React.useState<{ left: number; top: number }>({ left: 12, top: 120 });
  const [tableHover, setTableHover] = React.useState<{ r: number; c: number }>({ r: 0, c: 0 });
  const [quickTablesOpen, setQuickTablesOpen] = React.useState(false);
  const [pageNumSub, setPageNumSub] = React.useState<'top' | 'bottom' | 'margins' | 'current' | null>(null);
  const [eqConvertMode, setEqConvertMode] = React.useState<'unicode' | 'latex' | 'text'>('unicode');
  const [eqMoreSymbols, setEqMoreSymbols] = React.useState(false);
  const [eqStructKind, setEqStructKind] = React.useState<EqStructKind>('fraction');
  const [displayMode, setDisplayMode] = React.useState<RibbonDisplayMode>(() => {
    if (props.collapseRibbon) return 'tabs';
    try {
      const saved = localStorage.getItem('dzoffice_ribbon_display_mode_v1');
      if (saved === 'pinned' || saved === 'tabs' || saved === 'autohide') return saved;
    } catch {
      // ignore storage errors
    }
    return 'pinned';
  });
  const [floatingOpen, setFloatingOpen] = React.useState(false);
  const [showDisplayMenu, setShowDisplayMenu] = React.useState(false);

  const changeDisplayMode = (mode: RibbonDisplayMode) => {
    setDisplayMode(mode);
    setFloatingOpen(false);
    setShowDisplayMenu(false);
    try {
      localStorage.setItem('dzoffice_ribbon_display_mode_v1', mode);
    } catch {
      // ignore storage errors
    }
  };

  React.useEffect(() => {
    if (props.collapseRibbon) {
      setDisplayMode('tabs');
      setFloatingOpen(false);
    }
  }, [props.collapseRibbon]);

  React.useEffect(() => {
    setOpenMenu(null);
  }, [props.activeTab]);

  React.useEffect(() => {
    if (!openMenu && !floatingOpen && !showDisplayMenu) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setShowDisplayMenu(false);
        if (displayMode !== 'pinned') {
          setFloatingOpen(false);
        }
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [openMenu, floatingOpen, showDisplayMenu, displayMode]);

  const toggleMenu = (menu: Exclude<DesignMenuId, null>, e: React.MouseEvent<HTMLButtonElement>) => {
    if (openMenu === menu) {
      setOpenMenu(null);
      return;
    }
    const approxWidth =
      menu === 'insertShapes' || menu === 'insertTextBox'
        ? 395
        : menu === 'insertHeader' || menu === 'insertFooter' || menu === 'insertEquation'
        ? 335
        : 245;
    const rootRect = rootRef.current?.getBoundingClientRect();
    const btnRect = e.currentTarget.getBoundingClientRect();
    if (rootRect) {
      const left = Math.max(8, Math.min(Math.max(8, rootRect.width - approxWidth), btnRect.left - rootRect.left));
      const top = btnRect.bottom - rootRect.top + 4;
      setMenuPos({ left, top });
    }
    setTableHover({ r: 0, c: 0 });
    setQuickTablesOpen(false);
    setPageNumSub(null);
    setOpenMenu(menu);
  };

  const activeScheme = COLOR_SCHEMES.find((c) => c.id === props.designState.colorSchemeId) || COLOR_SCHEMES[0];
  const isRibbonDeckVisible = displayMode === 'pinned' || floatingOpen;

  return (
    <div ref={rootRef} className="relative bg-[#f3f3f3] dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 select-none shrink-0 z-30">
      {/* Ultra-slim Auto-hide Top Handle when full-screen paper mode is active */}
      {displayMode === 'autohide' && !floatingOpen && (
        <div className="flex items-center justify-between px-3 h-5 bg-[#f3f3f3] dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[10.5px]">
          <button
            type="button"
            onClick={() => setFloatingOpen(true)}
            className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-[#2b579a] cursor-pointer"
          >
            <span className="font-bold tracking-widest">···</span>
            <span>{isAr ? 'إظهار الشريط مؤقتاً' : 'Show Ribbon'}</span>
          </button>
          <button
            type="button"
            title={isAr ? 'تثبيت الشريط دائماً' : 'Pin Ribbon (Always Show)'}
            onClick={() => changeDisplayMode('pinned')}
            className="flex items-center gap-1 text-[#2b579a] dark:text-sky-400 hover:underline cursor-pointer"
          >
            <Pin className="w-3 h-3" />
            <span>{isAr ? 'تثبيت الشريط' : 'Pin Ribbon'}</span>
          </button>
        </div>
      )}

      {/* Top Ribbon Tab Bar */}
      {(displayMode !== 'autohide' || floatingOpen) && (
      <div className="flex items-center justify-between gap-1 px-2 pt-1 bg-[#f3f3f3] dark:bg-slate-950/80">
        <div className="flex items-center gap-0.5 overflow-x-auto min-w-0">
          {RIBBON_TABS.filter(
            (t) =>
              (props.showAddinTabs !== false ||
                !['zotero', 'paperpal', 'rcm', 'quillbot'].includes(t.id)) &&
              !(props.hiddenRibbonTabs || []).includes(t.id)
          ).map((tab) => {
            const active = props.activeTab === tab.id && (displayMode === 'pinned' || floatingOpen || tab.id === 'file');
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  props.onSelectTab(tab.id);
                  if (tab.id !== 'file' && displayMode !== 'pinned') {
                    setFloatingOpen((prev) => (props.activeTab === tab.id ? !prev : true));
                  }
                }}
                onDoubleClick={() => {
                  if (tab.id !== 'file') {
                    changeDisplayMode(displayMode === 'pinned' ? 'tabs' : 'pinned');
                  }
                }}
                className={`px-2.5 py-1.5 text-[11.5px] whitespace-nowrap relative transition-colors cursor-pointer ${
                  tab.id === 'equation' ||
                  tab.id === 'tableDesign' ||
                  tab.id === 'tableLayout' ||
                  tab.id === 'pictureFormat'
                    ? active
                      ? 'font-semibold text-[#2b579a] dark:text-sky-400 bg-sky-50/80 dark:bg-sky-950/40 rounded-t'
                      : 'font-medium text-[#2b579a] dark:text-sky-400 hover:bg-sky-50/60 dark:hover:bg-slate-800 rounded-t'
                    : active
                    ? 'font-semibold text-slate-950 dark:text-white'
                    : 'font-normal text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-t'
                }`}
              >
                <span>{isAr ? tab.labelAr : tab.labelEn}</span>
                {active && (
                  <span className="absolute left-2 right-2 bottom-0 h-[2.5px] rounded-full bg-[#2b579a] dark:bg-sky-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Ribbon Collapse / Pin / Display Mode Controls */}
        <div className="flex items-center gap-0.5 shrink-0 pb-1">
          <button
            type="button"
            title={
              displayMode === 'pinned'
                ? isAr
                  ? 'طي الشريط (توفير مساحة للورقة)'
                  : 'Collapse the Ribbon (more page space)'
                : isAr
                ? 'تثبيت الشريط مفتوحاً'
                : 'Pin Ribbon Open'
            }
            onClick={() => changeDisplayMode(displayMode === 'pinned' ? 'tabs' : 'pinned')}
            className="p-1 rounded hover:bg-slate-200/80 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer flex items-center gap-1 text-[10.5px]"
          >
            {displayMode === 'pinned' ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <Pin className="w-3.5 h-3.5 text-[#2b579a] dark:text-sky-400" />
            )}
          </button>
          <div className="relative">
            <button
              type="button"
              title={isAr ? 'خيارات عرض الشريط' : 'Ribbon Display Options'}
              onClick={() => setShowDisplayMenu((v) => !v)}
              className={`p-1 rounded hover:bg-slate-200/80 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer flex items-center gap-0.5 ${
                showDisplayMenu ? 'bg-slate-200 dark:bg-slate-800 text-[#2b579a]' : ''
              }`}
            >
              <PanelTop className="w-3.5 h-3.5" />
              <ChevronDown className="w-2.5 h-2.5" />
            </button>

            {showDisplayMenu && (
              <div className="absolute right-0 top-full mt-1 z-50 w-56 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-xl p-1 text-[11px]">
                <button
                  type="button"
                  onClick={() => changeDisplayMode('autohide')}
                  className={`w-full text-left px-2.5 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex items-start gap-2 ${
                    displayMode === 'autohide' ? 'bg-[#2b579a]/10 text-[#2b579a] font-semibold' : ''
                  }`}
                >
                  <PinOff className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <div>
                    <div>{isAr ? 'إخفاء الشريط تلقائياً (ملء الورقة)' : 'Full-screen / Auto-hide Ribbon'}</div>
                    <div className="text-[10px] font-normal text-slate-500">
                      {isAr ? 'أقصى مساحة ممكنة للورقة' : 'Hide tabs & commands for maximum page space'}
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => changeDisplayMode('tabs')}
                  className={`w-full text-left px-2.5 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex items-start gap-2 ${
                    displayMode === 'tabs' ? 'bg-[#2b579a]/10 text-[#2b579a] font-semibold' : ''
                  }`}
                >
                  <ChevronUp className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <div>
                    <div>{isAr ? 'إظهار التبويبات فقط (طي الشريط)' : 'Show Tabs Only (Collapsed)'}</div>
                    <div className="text-[10px] font-normal text-slate-500">
                      {isAr ? 'انقر على أي تبويب لفتحه مؤقتاً' : 'Click any tab to temporarily expand tools'}
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => changeDisplayMode('pinned')}
                  className={`w-full text-left px-2.5 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex items-start gap-2 ${
                    displayMode === 'pinned' ? 'bg-[#2b579a]/10 text-[#2b579a] font-semibold' : ''
                  }`}
                >
                  <Pin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <div>
                    <div>{isAr ? 'تثبيت الشريط دائماً' : 'Always Show Ribbon (Pinned)'}</div>
                    <div className="text-[10px] font-normal text-slate-500">
                      {isAr ? 'إبقاء التبويبات والأوامر ظاهرة دائماً' : 'Keep tabs and commands pinned open'}
                    </div>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      )}

      {/* Ribbon Content Deck (inline when pinned, floating overlay when unpinned & tab clicked) */}
      {isRibbonDeckVisible && (
      <div
        className={`${
          displayMode === 'pinned'
            ? 'relative mx-2 my-1'
            : 'absolute left-2 right-2 top-full mt-1 z-40 shadow-xl'
        } px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex items-stretch gap-1`}
      >
        <div className="flex-1 min-w-0 overflow-x-auto">
        {props.activeTab === 'home' && (
          <div className="flex items-stretch gap-2.5 min-w-max">
            {/* Clipboard Group */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1.5">
                <button
                  type="button"
                  title="Paste"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onExec('paste')}
                  className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-[10.5px] text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <ClipboardPaste className="w-6 h-6 text-[#d97706]" />
                  <span className="mt-0.5 flex items-center gap-0.5">
                    {isAr ? 'لصق' : 'Paste'}
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </span>
                </button>
                <div className="flex flex-col gap-0.5">
                  <IconBtn title="Cut" onClick={() => props.onExec('cut')}>
                    <Scissors className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Copy" onClick={() => props.onExec('copy')}>
                    <Copy className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn
                    title="Format Painter"
                    active={props.formatPainterActive}
                    onClick={props.onFormatPainter}
                  >
                    <Paintbrush className="w-3.5 h-3.5 text-amber-600" />
                  </IconBtn>
                </div>
              </div>
              <GroupLabel>{isAr ? 'الحافظة' : 'Clipboard'}</GroupLabel>
            </div>

            {/* Font Group */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-1">
                  <select
                    aria-label="Font Family"
                    value={props.fontFamily}
                    onChange={(e) => props.onFontFamily(e.target.value)}
                    className="h-6 w-36 px-1.5 text-[11px] rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-[#2b579a]"
                  >
                    {FONT_FAMILIES.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                  <select
                    aria-label="Font Size"
                    value={props.fontSize}
                    onChange={(e) => props.onFontSize(Number(e.target.value))}
                    className="h-6 w-12 px-1 text-[11px] rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums focus:outline-none focus:border-[#2b579a]"
                  >
                    {FONT_SIZES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <IconBtn title="Increase Font Size" onClick={() => props.onFontSize(Math.min(48, props.fontSize + 2))}>
                    <span className="text-[11px] font-semibold px-0.5">A<sup className="text-[8px]">▲</sup></span>
                  </IconBtn>
                  <IconBtn title="Decrease Font Size" onClick={() => props.onFontSize(Math.max(8, props.fontSize - 2))}>
                    <span className="text-[11px] font-semibold px-0.5">A<sup className="text-[8px]">▼</sup></span>
                  </IconBtn>
                  <IconBtn title="Clear All Formatting" onClick={() => props.onExec('removeFormat')}>
                    <RemoveFormatting className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                  </IconBtn>
                </div>

                <div className="flex items-center gap-0.5">
                  <IconBtn title="Bold" onClick={() => props.onExec('bold')}>
                    <Bold className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Italic" onClick={() => props.onExec('italic')}>
                    <Italic className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Underline" onClick={() => props.onExec('underline')}>
                    <Underline className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Strikethrough" onClick={() => props.onExec('strikeThrough')}>
                    <Strikethrough className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Subscript" onClick={() => props.onExec('subscript')}>
                    <Subscript className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Superscript" onClick={() => props.onExec('superscript')}>
                    <Superscript className="w-3.5 h-3.5" />
                  </IconBtn>
                  <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-1" />
                  <label title="Text Highlight Color" className="relative flex items-center p-1 rounded hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer">
                    <Highlighter className="w-3.5 h-3.5" />
                    <span className="absolute left-1 right-1 bottom-0.5 h-1 rounded-sm" style={{ backgroundColor: props.highlightColor }} />
                    <input
                      type="color"
                      value={props.highlightColor}
                      onChange={(e) => props.onHighlightColor(e.target.value)}
                      className="sr-only"
                    />
                  </label>
                  <label title="Font Color" className="relative flex items-center p-1 rounded hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer">
                    <span className="text-[12px] font-bold leading-none px-0.5">A</span>
                    <span className="absolute left-1 right-1 bottom-0.5 h-1 rounded-sm" style={{ backgroundColor: props.fontColor }} />
                    <input
                      type="color"
                      value={props.fontColor}
                      onChange={(e) => props.onFontColor(e.target.value)}
                      className="sr-only"
                    />
                  </label>
                  <IconBtn title="Change Case (Aa)" onClick={props.onChangeCase}>
                    <CaseSensitive className="w-4 h-4" />
                  </IconBtn>
                </div>
              </div>
              <GroupLabel>{isAr ? 'الخط' : 'Font'}</GroupLabel>
            </div>

            {/* Paragraph Group */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-0.5">
                  <IconBtn title="Bullets" onClick={() => props.onExec('insertUnorderedList')}>
                    <List className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Numbering" onClick={() => props.onExec('insertOrderedList')}>
                    <ListOrdered className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Multilevel List" onClick={() => props.onInsertSnippet('toc')}>
                    <ListTree className="w-3.5 h-3.5" />
                  </IconBtn>
                  <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-0.5" />
                  <IconBtn title="Decrease Indent" onClick={() => props.onExec('outdent')}>
                    <IndentDecrease className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Increase Indent" onClick={() => props.onExec('indent')}>
                    <IndentIncrease className="w-3.5 h-3.5" />
                  </IconBtn>
                </div>
                <div className="flex items-center gap-0.5">
                  <IconBtn title="Align Left" onClick={() => props.onExec('justifyLeft')}>
                    <AlignLeft className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Align Center" onClick={() => props.onExec('justifyCenter')}>
                    <AlignCenter className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Align Right" onClick={() => props.onExec('justifyRight')}>
                    <AlignRight className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Justify" onClick={() => props.onExec('justifyFull')}>
                    <AlignJustify className="w-3.5 h-3.5" />
                  </IconBtn>
                  <select
                    aria-label="Line Spacing"
                    title="Line Spacing"
                    value={props.lineSpacing}
                    onChange={(e) => props.onLineSpacing(Number(e.target.value))}
                    className="h-6 ml-0.5 px-1 text-[10px] rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  >
                    <option value={1.15}>1.15</option>
                    <option value={1.5}>1.5</option>
                    <option value={1.8}>1.8</option>
                    <option value={2.2}>2.2</option>
                  </select>
                </div>
                <div className="flex items-center gap-0.5">
                  <IconBtn title="Left-to-Right (LTR)" active={!props.rtl} onClick={() => props.onSetRtl(false)}>
                    <span className="text-[10px] font-mono font-semibold px-0.5">▸¶</span>
                  </IconBtn>
                  <IconBtn title="Right-to-Left (RTL)" active={props.rtl} onClick={() => props.onSetRtl(true)}>
                    <span className="text-[10px] font-mono font-semibold px-0.5">¶◂</span>
                  </IconBtn>
                  <IconBtn title="Shading" onClick={() => props.onPageBg(props.pageBg === 'sepia' ? 'white' : 'sepia')}>
                    <PaintBucket className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Insert Border / Rule" onClick={() => props.onInsertSnippet('hr')}>
                    <Grid className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Sort Selected Lines A–Z" onClick={props.onSortLines}>
                    <ArrowDownAZ className="w-3.5 h-3.5 text-sky-600" />
                  </IconBtn>
                  <IconBtn title="Show/Hide ¶ Marks" active={props.showMarks} onClick={props.onToggleMarks}>
                    <Pilcrow className="w-3.5 h-3.5" />
                  </IconBtn>
                </div>
              </div>
              <GroupLabel onLaunch={props.onOpenParagraphDialog} launchTitle={isAr ? 'إعدادات الفقرة' : 'Paragraph Settings'}>
                {isAr ? 'فقرة' : 'Paragraph'}
              </GroupLabel>
            </div>

            {/* Styles Group */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1 pt-0.5">
                {[
                  { id: 'normal' as const, label: 'Normal', cls: 'text-[10px]' },
                  { id: 'h1' as const, label: 'H1', cls: 'text-xs font-bold text-[#2b579a] dark:text-sky-400' },
                  { id: 'h2' as const, label: 'H2', cls: 'text-[11px] font-semibold text-slate-700 dark:text-slate-200' },
                  { id: 'title' as const, label: 'Title', cls: 'text-[11px] font-bold tracking-tight' },
                  { id: 'quote' as const, label: 'Quote', cls: 'text-[10px] italic text-slate-500' },
                ].map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onApplyStyle(st.id)}
                    className="w-12 h-11 rounded border border-slate-200 dark:border-slate-700 hover:border-[#2b579a] bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center cursor-pointer"
                  >
                    <span className={st.cls}>{st.label === 'Normal' ? 'Aa' : st.label}</span>
                    <span className="text-[8.5px] text-slate-500 mt-0.5">{st.label}</span>
                  </button>
                ))}
              </div>
              <GroupLabel>{isAr ? 'الأنماط' : 'Styles'}</GroupLabel>
            </div>

            {/* Editing Group */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={props.onToggleFind}
                className={`flex flex-col items-center justify-center px-2.5 py-1.5 rounded text-[10.5px] cursor-pointer ${
                  props.showFind
                    ? 'bg-[#2b579a]/15 text-[#2b579a] dark:text-sky-300'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                <Search className="w-5 h-5" />
                <span className="mt-1">{isAr ? 'بحث واستبدال' : 'Editing'}</span>
              </button>
              <GroupLabel>{isAr ? 'تحرير' : 'Editing'}</GroupLabel>
            </div>

            {/* Add-ins Group */}
            <div className="flex flex-col justify-between">
              <button
                type="button"
                onClick={props.onToggleZotero}
                className="flex flex-col items-center justify-center px-2.5 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-[10.5px] text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <LayoutGrid className="w-5 h-5 text-[#d24726]" />
                <span className="mt-1">{isAr ? 'الإضافات' : 'Add-ins'}</span>
              </button>
              <GroupLabel>{isAr ? 'إضافات' : 'Add-ins'}</GroupLabel>
            </div>
          </div>
        )}

        {props.activeTab === 'file' && (
          <div className="flex flex-wrap items-center gap-2 py-1.5 text-xs">
            <button type="button" onClick={props.onNewDoc} className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <FilePlus2 className="w-3.5 h-3.5 text-[#2b579a]" />
              <span>{isAr ? 'مستند جديد' : 'New Document'}</span>
            </button>
            <button type="button" onClick={props.onSaveNow} className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#2b579a] text-white hover:bg-[#22457a] cursor-pointer">
              <Save className="w-3.5 h-3.5" />
              <span>{isAr ? 'حفظ' : 'Save Now'}</span>
            </button>
            <button type="button" onClick={props.onExportMd} className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <Download className="w-3.5 h-3.5" />
              <span>Export .md</span>
            </button>
            <button type="button" onClick={props.onExportHtml} className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <Download className="w-3.5 h-3.5" />
              <span>Export .html</span>
            </button>
            <button type="button" onClick={props.onExportTxt} className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <Download className="w-3.5 h-3.5" />
              <span>Export .txt</span>
            </button>
            <button type="button" onClick={props.onPrint} className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <Printer className="w-3.5 h-3.5" />
              <span>{isAr ? 'طباعة' : 'Print'}</span>
            </button>
          </div>
        )}

        {props.activeTab === 'insert' && (
          <div className="flex items-stretch gap-2.5 min-w-max text-[11px]">
            {/* Pages */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex flex-col gap-0.5">
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('coverpage')} className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer">
                  <FilePlus2 className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                  <span>{isAr ? 'صفحة غلاف' : 'Cover Page'}</span>
                </button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('blankpage')} className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer">
                  <FilePlus2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>{isAr ? 'صفحة فارغة' : 'Blank Page'}</span>
                </button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('pagebreak')} className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer">
                  <Minus className="w-3.5 h-3.5 text-sky-600" />
                  <span>{isAr ? 'فاصل صفحات' : 'Page Break'}</span>
                </button>
              </div>
              <GroupLabel>{isAr ? 'صفحات' : 'Pages'}</GroupLabel>
            </div>

            {/* Tables */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => toggleMenu('insertTable', e)}
                className={`flex flex-col items-center justify-center px-2.5 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                  openMenu === 'insertTable' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                }`}
              >
                <Table2 className="w-6 h-6 text-slate-700 dark:text-slate-200" />
                <span className="mt-0.5 flex items-center gap-0.5">
                  {isAr ? 'جدول' : 'Table'}
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </span>
              </button>
              <GroupLabel>{isAr ? 'جداول' : 'Tables'}</GroupLabel>
            </div>

            {/* Illustrations */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1.5">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('insertPictures', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'insertPictures' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <LayoutGrid className="w-6 h-6 text-sky-600" />
                  <span className="mt-0.5 flex items-center gap-0.5">
                    {isAr ? 'صور' : 'Pictures'}
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </span>
                </button>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('insertShapes', e)}
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer ${
                      openMenu === 'insertShapes' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-sky-500 inline-block" />
                    <span>{isAr ? 'أشكال' : 'Shapes'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onOpenInsertModal('stockIcons')}
                    className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                    <span>{isAr ? 'أيقونات' : 'Icons'}</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onOpenInsertModal('models3d')}
                    className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                  >
                    <Grid className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{isAr ? 'نماذج ثلاثية' : '3D Models'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                </div>
                <div className="flex flex-col gap-0.5">
                  <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('smartart')} className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer">
                    <ListTree className="w-3.5 h-3.5 text-emerald-600" />
                    <span>SmartArt</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onOpenInsertModal('chart')}
                    className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                  >
                    <Columns className="w-3.5 h-3.5 text-sky-600" />
                    <span>{isAr ? 'مخطط' : 'Chart'}</span>
                  </button>
                  <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('screenshot')} className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer">
                    <Search className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isAr ? 'لقطة شاشة' : 'Screenshot'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'رسوم توضيحية' : 'Illustrations'}</GroupLabel>
            </div>

            {/* Media */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('video')} className="flex flex-col items-center justify-center px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <BookOpen className="w-6 h-6 text-sky-600" />
                <span className="mt-0.5 text-center leading-tight">{isAr ? 'فيديو' : 'Online'}<br />{isAr ? 'أونلاين' : 'Videos'}</span>
              </button>
              <GroupLabel>{isAr ? 'الوسائط' : 'Media'}</GroupLabel>
            </div>

            {/* Links */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex flex-col gap-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onOpenInsertModal('hyperlink')}
                  className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                  <span>{isAr ? 'ارتباط تشعبي' : 'Link'}</span>
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onOpenInsertModal('bookmark')}
                  className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <BookMarked className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                  <span>{isAr ? 'إشارة مرجعية' : 'Bookmark'}</span>
                </button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('crossref')} className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer">
                  <List className="w-3.5 h-3.5 text-rose-500" />
                  <span>{isAr ? 'إسناد ترافقي' : 'Cross-reference'}</span>
                </button>
              </div>
              <GroupLabel>{isAr ? 'روابط' : 'Links'}</GroupLabel>
            </div>

            {/* Comments */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={props.onAddComment} className="flex flex-col items-center justify-center px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <MessageSquarePlus className="w-6 h-6 text-emerald-600" />
                <span className="mt-0.5">{isAr ? 'تعليق' : 'Comment'}</span>
              </button>
              <GroupLabel>{isAr ? 'تعليقات' : 'Comments'}</GroupLabel>
            </div>

            {/* Header & Footer */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex flex-col gap-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('insertHeader', e)}
                  className={`flex items-center justify-between gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer ${
                    openMenu === 'insertHeader' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <AlignLeft className="w-3.5 h-3.5 text-amber-600" />
                    <span>{isAr ? 'رأس الصفحة' : 'Header'}</span>
                  </span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('insertFooter', e)}
                  className={`flex items-center justify-between gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer ${
                    openMenu === 'insertFooter' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <AlignRight className="w-3.5 h-3.5 text-amber-600" />
                    <span>{isAr ? 'تذييل الصفحة' : 'Footer'}</span>
                  </span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('insertPageNumber', e)}
                  className={`flex items-center justify-between gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer ${
                    openMenu === 'insertPageNumber' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold text-[#2b579a] w-3.5 text-center">#</span>
                    <span>{isAr ? 'رقم الصفحة' : 'Page Number'}</span>
                  </span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
              </div>
              <GroupLabel>{isAr ? 'الرأس والتذييل' : 'Header & Footer'}</GroupLabel>
            </div>

            {/* Text */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('insertTextBox', e)}
                  className={`flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'insertTextBox' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-6 h-6 border border-[#2b579a] text-[#2b579a] dark:text-sky-400 font-semibold flex items-center justify-center rounded-sm text-xs">A</span>
                  <span className="mt-0.5 text-center leading-tight flex items-center gap-0.5">
                    <span>Text Box</span>
                    <ChevronDown className="w-2 h-2 opacity-60" />
                  </span>
                </button>
                <div className="flex flex-col gap-0.5">
                  <IconBtn title="Quick Parts" onClick={() => props.onInsertSnippet('quickparts')}>
                    <Quote className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="WordArt" onClick={() => props.onInsertSnippet('wordart')}>
                    <span className="text-[11px] font-bold italic text-sky-600">A</span>
                  </IconBtn>
                  <IconBtn title="Drop Cap" onClick={() => props.onInsertSnippet('dropcap')}>
                    <span className="text-[10px] font-bold">A≡</span>
                  </IconBtn>
                </div>
                <div className="flex flex-col gap-0.5">
                  <IconBtn title="Signature Line" onClick={() => props.onInsertSnippet('signatureline')}>
                    <PenTool className="w-3.5 h-3.5" />
                  </IconBtn>
                  <IconBtn title="Date & Time" onClick={() => props.onInsertSnippet('date')}>
                    <Calendar className="w-3.5 h-3.5 text-sky-600" />
                  </IconBtn>
                  <IconBtn title="Embedded Object" onClick={() => props.onInsertSnippet('object')}>
                    <Table2 className="w-3.5 h-3.5" />
                  </IconBtn>
                </div>
              </div>
              <GroupLabel>{isAr ? 'نص' : 'Text'}</GroupLabel>
            </div>

            {/* Symbols */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex flex-col gap-1 pt-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('insertEquation', e)}
                  className={`flex items-center justify-between gap-1.5 px-2 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer ${
                    openMenu === 'insertEquation' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="text-base font-serif leading-none">π</span>
                    <span>{isAr ? 'معادلة' : 'Equation'}</span>
                  </span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('insertSymbol', e)}
                  className={`flex items-center justify-between gap-1.5 px-2 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer ${
                    openMenu === 'insertSymbol' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="text-base font-serif leading-none">Ω</span>
                    <span>{isAr ? 'رمز' : 'Symbol'}</span>
                  </span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
              </div>
              <GroupLabel>{isAr ? 'رموز' : 'Symbols'}</GroupLabel>
            </div>

            {/* eSignature */}
            <div className="flex flex-col justify-between">
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('esignature')} className="flex flex-col items-center justify-center px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <PenTool className="w-6 h-6 text-slate-700 dark:text-slate-200" />
                <span className="mt-0.5 text-center leading-tight">eSignature<br />fields</span>
              </button>
              <GroupLabel>eSignature</GroupLabel>
            </div>
          </div>
        )}

        {props.activeTab === 'draw' && (
          <div className="flex flex-wrap items-center gap-2 py-1.5 text-xs">
            <button
              type="button"
              onClick={props.onToggleDrawMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded font-medium cursor-pointer ${
                props.drawMode ? 'bg-[#2b579a] text-white' : 'border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>{props.drawMode ? (isAr ? 'إيقاف الرسم' : 'Drawing Active') : (isAr ? 'تفعيل قلم الرسم' : 'Enable Pen Draw')}</span>
            </button>
            {['#1e293b', '#dc2626', '#2563eb', '#059669', '#f59e0b'].map((c) => (
              <button
                key={c}
                type="button"
                aria-label={`Ink ${c}`}
                onClick={() => props.onDrawColor(c)}
                style={{ backgroundColor: c }}
                className={`w-5 h-5 rounded-full cursor-pointer ${props.drawColor === c ? 'ring-2 ring-offset-2 ring-slate-700 dark:ring-white' : ''}`}
              />
            ))}
            <button
              type="button"
              onClick={props.onClearDrawing}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 cursor-pointer"
            >
              <Eraser className="w-3.5 h-3.5" />
              <span>{isAr ? 'مسح الرسم' : 'Clear Ink'}</span>
            </button>
          </div>
        )}

        {props.activeTab === 'design' && (
          <div className="flex items-stretch gap-2.5 min-w-max text-[11px]">
            {/* Document Formatting Group */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                {/* Themes */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('themes', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'themes' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-8 h-8 rounded border border-slate-400/80 bg-white dark:bg-slate-950 flex flex-col items-center justify-between p-0.5 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]">
                    <span className="text-[11px] font-serif font-semibold text-[#2b579a] leading-none pt-1">Aa</span>
                    <span className="flex w-full h-1.5 gap-[1px]">
                      <span className="flex-1 bg-[#2b579a]" />
                      <span className="flex-1 bg-[#ed7d31]" />
                      <span className="flex-1 bg-[#70ad47]" />
                      <span className="flex-1 bg-[#ffc000]" />
                    </span>
                  </span>
                  <span className="mt-0.5 text-[10.5px] leading-tight">{isAr ? 'نسق' : 'Themes'}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                {/* Live Style Set Gallery */}
                <div className="flex items-stretch border border-slate-300/90 dark:border-slate-700 rounded bg-white dark:bg-slate-950 overflow-hidden">
                  <div className="flex items-stretch divide-x divide-slate-200/60 dark:divide-slate-800">
                    {STYLE_SETS.map((st) => {
                      const active = props.designState.styleSetId === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          title={st.label}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => props.onApplyStyleSet(st.id)}
                          className={`w-[58px] h-[54px] px-1 py-1 text-left flex flex-col justify-start overflow-hidden transition-colors cursor-pointer ${
                            active
                              ? 'bg-slate-200/80 dark:bg-slate-800 ring-1 ring-inset ring-slate-500/70'
                              : 'hover:bg-slate-100/80 dark:hover:bg-slate-900'
                          }`}
                        >
                          <span className={st.titleClass}>{st.titleText}</span>
                          <span className={`${st.headingClass} mt-0.5 truncate`}>{st.headingText}</span>
                          <span className={`${st.bodyClass} mt-0.5 line-clamp-3`}>
                            On the Insert tab, galleries coordinate the look of your document.
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    title={isAr ? 'المزيد من الأنماط' : 'More Style Sets'}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('styles', e)}
                    className="w-5 border-l border-slate-300/80 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-200/70 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronDown className="w-3 h-3 text-slate-600 dark:text-slate-300" />
                  </button>
                </div>

                {/* Colors */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('colors', e)}
                  className={`flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'colors' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-7 h-7 grid grid-cols-2 grid-rows-2 border border-slate-300 dark:border-slate-600 rounded-[2px] overflow-hidden">
                    <span style={{ backgroundColor: activeScheme.primary }} />
                    <span style={{ backgroundColor: activeScheme.muted }} />
                    <span style={{ backgroundColor: activeScheme.secondary }} />
                    <span style={{ backgroundColor: activeScheme.accent }} />
                  </span>
                  <span className="mt-0.5 text-[10.5px] leading-tight">{isAr ? 'الألوان' : 'Colors'}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                {/* Fonts */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('fonts', e)}
                  className={`flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'fonts' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-7 h-7 border border-slate-400/80 bg-white dark:bg-slate-950 rounded-[2px] flex items-center justify-center font-serif text-base font-semibold text-slate-800 dark:text-slate-100">
                    {isAr ? 'أ' : 'A'}
                  </span>
                  <span className="mt-0.5 text-[10.5px] leading-tight">{isAr ? 'الخطوط' : 'Fonts'}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                {/* Stacked Paragraph Spacing / Effects / Set as Default */}
                <div className="flex flex-col gap-0.5 pl-0.5">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('spacing', e)}
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap ${
                      openMenu === 'spacing' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <Paintbrush className="w-3.5 h-3.5 text-[#2b579a]" />
                    <span>{isAr ? 'تباعد الفقرات' : 'Paragraph Spacing'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('effects', e)}
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap ${
                      openMenu === 'effects' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-sky-200 to-sky-500 border border-[#2b579a] inline-block" />
                    <span>{isAr ? 'تأثيرات' : 'Effects'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={props.onSetDesignDefault}
                    className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isAr ? 'تعيين كافتراضي' : 'Set as Default'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'تنسيق المستند' : 'Document Formatting'}</GroupLabel>
            </div>

            {/* Page Background Group */}
            <div className="flex flex-col justify-between">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('watermark', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'watermark' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-6 h-7 border border-slate-500/80 bg-white dark:bg-slate-950 rounded-[2px] flex items-center justify-center">
                    <span className="text-sm font-semibold text-rose-500/70 -rotate-12 leading-none">A</span>
                  </span>
                  <span className="mt-0.5 text-[10.5px] leading-tight">{isAr ? 'علامة مائية' : 'Watermark'}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('pageColor', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'pageColor' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-6 h-7 border border-slate-500/80 bg-sky-100 dark:bg-slate-800 rounded-[2px] flex items-center justify-center">
                    <PaintBucket className="w-4 h-4 text-[#2b579a] dark:text-sky-300" />
                  </span>
                  <span className="mt-0.5 text-[10.5px] leading-tight text-center">
                    {isAr ? 'لون الصفحة' : <>Page<br />Color</>}
                  </span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('pageBorders', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'pageBorders' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-6 h-7 border-2 border-[#ed7d31] bg-white dark:bg-slate-950 rounded-[2px] flex items-center justify-center p-0.5">
                    <span className="w-full h-full border border-slate-300 dark:border-slate-700" />
                  </span>
                  <span className="mt-0.5 text-[10.5px] leading-tight text-center">
                    {isAr ? 'حدود الصفحة' : <>Page<br />Borders</>}
                  </span>
                </button>
              </div>
              <GroupLabel>{isAr ? 'خلفية الصفحة' : 'Page Background'}</GroupLabel>
            </div>
          </div>
        )}

        {props.activeTab === 'layout' && (
          <div className="flex items-stretch gap-2.5 min-w-max text-[11px]">
            {/* Page Setup Group */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                {/* Margins */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('margins', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'margins' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-6 h-7 border border-slate-500 bg-white dark:bg-slate-950 relative">
                    <span className="absolute inset-x-0 top-1.5 h-px bg-sky-500" />
                    <span className="absolute inset-x-0 bottom-1.5 h-px bg-sky-500" />
                    <span className="absolute inset-y-0 left-1.5 w-px bg-sky-500" />
                    <span className="absolute inset-y-0 right-1.5 w-px bg-sky-500" />
                  </span>
                  <span className="mt-0.5 text-[10.5px] leading-tight">{isAr ? 'الهوامش' : 'Margins'}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                {/* Orientation */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('orientation', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'orientation' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-7 h-7 relative flex items-center justify-center">
                    <span className="w-4 h-5 border border-slate-600 bg-white dark:bg-slate-950 rounded-[1px] -translate-x-1 -translate-y-0.5" />
                    <span className="w-5 h-3.5 border border-[#2b579a] bg-sky-50 dark:bg-slate-800 rounded-[1px] translate-x-1 translate-y-1 absolute" />
                  </span>
                  <span className="mt-0.5 text-[10.5px] leading-tight">{isAr ? 'الاتجاه' : 'Orientation'}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                {/* Size */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('size', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'size' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="w-7 h-7 relative flex items-center justify-center">
                    <span className="w-5 h-6 border border-slate-500 bg-white dark:bg-slate-950 rounded-[1px]" />
                    <span className="absolute -top-0.5 inset-x-1 border-t border-sky-500" />
                    <span className="absolute -left-0.5 inset-y-1 border-l border-sky-500" />
                  </span>
                  <span className="mt-0.5 text-[10.5px] leading-tight">{isAr ? 'الحجم' : 'Size'}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                {/* Columns */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('columns', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'columns' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <Columns className="w-6 h-6 text-[#2b579a] dark:text-sky-400" />
                  <span className="mt-0.5 text-[10.5px] leading-tight">{isAr ? 'الأعمدة' : 'Columns'}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                {/* Stacked Breaks / Line Numbers / Hyphenation */}
                <div className="flex flex-col gap-0.5 pl-0.5">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('breaks', e)}
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap ${
                      openMenu === 'breaks' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <Minus className="w-3.5 h-3.5 text-sky-600" />
                    <span>{isAr ? 'الفواصل' : 'Breaks'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('lineNumbers', e)}
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap ${
                      openMenu === 'lineNumbers' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <ListOrdered className="w-3.5 h-3.5 text-sky-600" />
                    <span>{isAr ? 'أرقام الأسطر' : 'Line Numbers'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('hyphenation', e)}
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap ${
                      openMenu === 'hyphenation' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300">a-</span>
                    <span>{isAr ? 'واصلة' : 'Hyphenation'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'إعداد الصفحة' : 'Page Setup'}</GroupLabel>
            </div>

            {/* Paragraph Group */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-3">
                {/* Indent */}
                <div className="space-y-1">
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-300 font-medium">{isAr ? 'مسافة بادئة' : 'Indent'}</div>
                  <label className="flex items-center gap-1">
                    <IndentIncrease className="w-3.5 h-3.5 text-[#2b579a]" />
                    <span className="w-8 text-[10.5px] text-slate-600 dark:text-slate-300">{isAr ? 'يسار:' : 'Left:'}</span>
                    <input
                      type="number"
                      step={0.2}
                      min={0}
                      max={6}
                      value={props.layoutState.indentLeftCm}
                      onChange={(e) => props.onUpdateLayout({ indentLeftCm: Math.max(0, Math.min(6, Number(e.target.value) || 0)) })}
                      className="w-14 h-5 px-1 text-[10.5px] tabular-nums rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                    <span className="text-[9.5px] text-slate-400">cm</span>
                  </label>
                  <label className="flex items-center gap-1">
                    <IndentDecrease className="w-3.5 h-3.5 text-[#2b579a]" />
                    <span className="w-8 text-[10.5px] text-slate-600 dark:text-slate-300">{isAr ? 'يمين:' : 'Right:'}</span>
                    <input
                      type="number"
                      step={0.2}
                      min={0}
                      max={6}
                      value={props.layoutState.indentRightCm}
                      onChange={(e) => props.onUpdateLayout({ indentRightCm: Math.max(0, Math.min(6, Number(e.target.value) || 0)) })}
                      className="w-14 h-5 px-1 text-[10.5px] tabular-nums rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                    <span className="text-[9.5px] text-slate-400">cm</span>
                  </label>
                </div>

                {/* Spacing */}
                <div className="space-y-1">
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-300 font-medium">{isAr ? 'تباعد' : 'Spacing'}</div>
                  <label className="flex items-center gap-1">
                    <span className="w-10 text-[10.5px] text-slate-600 dark:text-slate-300">{isAr ? 'قبل:' : 'Before:'}</span>
                    <input
                      type="number"
                      step={2}
                      min={0}
                      max={36}
                      value={props.layoutState.spaceBeforePt}
                      onChange={(e) => props.onUpdateLayout({ spaceBeforePt: Math.max(0, Math.min(36, Number(e.target.value) || 0)) })}
                      className="w-14 h-5 px-1 text-[10.5px] tabular-nums rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                    <span className="text-[9.5px] text-slate-400">pt</span>
                  </label>
                  <label className="flex items-center gap-1">
                    <span className="w-10 text-[10.5px] text-slate-600 dark:text-slate-300">{isAr ? 'بعد:' : 'After:'}</span>
                    <input
                      type="number"
                      step={2}
                      min={0}
                      max={36}
                      value={props.layoutState.spaceAfterPt}
                      onChange={(e) => props.onUpdateLayout({ spaceAfterPt: Math.max(0, Math.min(36, Number(e.target.value) || 0)) })}
                      className="w-14 h-5 px-1 text-[10.5px] tabular-nums rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                    <span className="text-[9.5px] text-slate-400">pt</span>
                  </label>
                </div>
              </div>
              <GroupLabel onLaunch={props.onOpenParagraphDialog} launchTitle={isAr ? 'إعدادات الفقرة' : 'Paragraph Settings'}>
                {isAr ? 'فقرة' : 'Paragraph'}
              </GroupLabel>
            </div>

            {/* Arrange Group */}
            <div className="flex flex-col justify-between">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  disabled
                  title="Select an image or shape to change position"
                  className="flex flex-col items-center justify-center px-1.5 py-1 rounded text-slate-400 cursor-not-allowed"
                >
                  <LayoutGrid className="w-6 h-6 opacity-50" />
                  <span className="mt-0.5 text-[10px] leading-tight">{isAr ? 'موضع' : 'Position'}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-40" />
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('wrapText', e)}
                  className={`flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'wrapText' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <AlignJustify className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                  <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'التفاف' : <>Wrap<br />Text</>}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>

                <button
                  type="button"
                  disabled
                  title="Select a floating object"
                  className="flex flex-col items-center justify-center px-1.5 py-1 rounded text-slate-400 cursor-not-allowed"
                >
                  <Copy className="w-5 h-5 opacity-50" />
                  <span className="mt-1 text-[9.5px] leading-tight text-center">{isAr ? 'للأمام' : <>Bring<br />Forward</>}</span>
                </button>

                <button
                  type="button"
                  disabled
                  title="Select a floating object"
                  className="flex flex-col items-center justify-center px-1.5 py-1 rounded text-slate-400 cursor-not-allowed"
                >
                  <Copy className="w-5 h-5 opacity-50 rotate-180" />
                  <span className="mt-1 text-[9.5px] leading-tight text-center">{isAr ? 'للخلف' : <>Send<br />Backward</>}</span>
                </button>

                <button
                  type="button"
                  onClick={props.onToggleSelectionPane}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                    props.showSelectionPane
                      ? 'bg-[#2b579a]/15 text-[#2b579a] dark:text-sky-300 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <span className="w-6 h-6 relative flex items-center justify-center">
                    <span className="w-4 h-4 border border-[#ed7d31] bg-amber-100 dark:bg-amber-900/40 rounded-[1px] translate-x-1 -translate-y-0.5 absolute" />
                    <span className="w-4 h-3.5 border border-slate-600 bg-white dark:bg-slate-900 rounded-[1px] -translate-x-1 translate-y-1 absolute" />
                  </span>
                  <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'جزء التحديد' : <>Selection<br />Pane</>}</span>
                </button>

                <div className="flex flex-col gap-0.5 pl-0.5">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('align', e)}
                    className={`flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap ${
                      openMenu === 'align' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <AlignLeft className="w-3.5 h-3.5 text-[#2b579a]" />
                    <span>{isAr ? 'محاذاة' : 'Align'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                  <button
                    type="button"
                    disabled
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded text-slate-400 cursor-not-allowed whitespace-nowrap"
                  >
                    <Grid className="w-3.5 h-3.5 opacity-50" />
                    <span>{isAr ? 'تجميع' : 'Group'}</span>
                  </button>
                  <button
                    type="button"
                    disabled
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded text-slate-400 cursor-not-allowed whitespace-nowrap"
                  >
                    <Redo2 className="w-3.5 h-3.5 opacity-50" />
                    <span>{isAr ? 'تدوير' : 'Rotate'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'ترتيب' : 'Arrange'}</GroupLabel>
            </div>
          </div>
        )}

        {props.activeTab === 'references' && (
          <div className="flex items-stretch gap-2.5 min-w-max text-[11px]">
            {/* Table of Contents */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('toc', e)}
                  className={`flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'toc' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <BookOpen className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                  <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'جدول' : <>Table of<br />Contents</>}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('addText', e)}
                    className={`flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap ${
                      openMenu === 'addText' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <ListTree className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isAr ? 'إضافة نص' : 'Add Text'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('toc')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap"
                  >
                    <FilePlus2 className="w-3.5 h-3.5 text-rose-500" />
                    <span>{isAr ? 'تحديث الجدول' : 'Update Table'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'جدول المحتويات' : 'Table of Contents'}</GroupLabel>
            </div>

            {/* Footnotes */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onInsertSnippet('footnote')}
                  className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <span className="text-lg font-light leading-none text-slate-800 dark:text-slate-100">
                    ab<sup className="text-[10px] font-bold text-rose-600">1</sup>
                  </span>
                  <span className="mt-1 text-[10px] leading-tight text-center">{isAr ? 'حاشية' : <>Insert<br />Footnote</>}</span>
                </button>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('endnote')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap"
                  >
                    <span className="text-[10px] font-mono font-bold text-[#2b579a] w-3.5 text-center">i</span>
                    <span>{isAr ? 'تعليق ختامي' : 'Insert Endnote'}</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={props.onNextFootnote}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap"
                  >
                    <span className="text-[10px] font-bold text-rose-500">ab¹</span>
                    <span>{isAr ? 'الحاشية التالية' : 'Next Footnote'}</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={props.onShowNotes}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap text-slate-600 dark:text-slate-300"
                  >
                    <BookMarked className="w-3 h-3" />
                    <span>{isAr ? 'إظهار الملاحظات' : 'Show Notes'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'الحواشي السفلية' : 'Footnotes'}</GroupLabel>
            </div>

            {/* Citations & Bibliography */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1.5">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('insertCitation', e)}
                  className={`flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'insertCitation' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <Quote className="w-5 h-5 text-emerald-600" />
                  <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'إدراج اقتباس' : <>Insert<br />Citation</>}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={props.onToggleZotero}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap"
                  >
                    <BookMarked className="w-3.5 h-3.5 text-[#2b579a]" />
                    <span>{isAr ? 'إدارة المصادر' : 'Manage Sources'}</span>
                  </button>
                  <div className="flex items-center gap-1 px-1">
                    <span className="text-[10px] text-slate-600 dark:text-slate-300">{isAr ? 'النمط:' : 'Style:'}</span>
                    <select
                      aria-label="Citation Style"
                      value={props.citationStyle}
                      onChange={(e) => props.onCitationStyle(e.target.value as 'APA' | 'IEEE' | 'MLA' | 'Chicago' | 'Harvard')}
                      className="h-5 px-1 text-[10px] rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    >
                      {(['APA', 'IEEE', 'MLA', 'Chicago', 'Harvard'] as const).map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('bibliography', e)}
                    className={`flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap ${
                      openMenu === 'bibliography' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                    <span>{isAr ? 'المراجع' : 'Bibliography'}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>
                </div>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('provider', e)}
                  className={`flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    openMenu === 'provider' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                  }`}
                >
                  <span className="text-sky-600 font-bold text-sm leading-none">⇄</span>
                  <span className="mt-1 text-[10px] leading-tight text-center">{isAr ? 'تغيير المزود' : <>Change<br />Provider</>}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
              </div>
              <GroupLabel>{isAr ? 'الاقتباسات والمراجع' : 'Citations & Bibliography'}</GroupLabel>
            </div>

            {/* Captions */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onInsertSnippet('caption')}
                  className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <LayoutGrid className="w-5 h-5 text-sky-600" />
                  <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'تسمية توضيحية' : <>Insert<br />Caption</>}</span>
                </button>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('tableoffigures')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap"
                  >
                    <Table2 className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                    <span>{isAr ? 'جدول الأشكال' : 'Insert Table of Figures'}</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('tableoffigures')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap text-slate-500"
                  >
                    <FilePlus2 className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تحديث الجدول' : 'Update Table'}</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('crossref')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap"
                  >
                    <List className="w-3.5 h-3.5 text-rose-500" />
                    <span>{isAr ? 'إسناد ترافقي' : 'Cross-reference'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'التسميات التوضيحية' : 'Captions'}</GroupLabel>
            </div>

            {/* Index */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onInsertSnippet('indexentry')}
                  className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <FilePlus2 className="w-5 h-5 text-emerald-600" />
                  <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'تحديد إدخال' : <>Mark<br />Entry</>}</span>
                </button>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('index')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap"
                  >
                    <ListOrdered className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                    <span>{isAr ? 'إدراج فهرس' : 'Insert Index'}</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('index')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer whitespace-nowrap text-slate-500"
                  >
                    <FilePlus2 className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تحديث الفهرس' : 'Update Index'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'فهرس' : 'Index'}</GroupLabel>
            </div>

            {/* Table of Authorities */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onInsertSnippet('authority')}
                  className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <BookMarked className="w-5 h-5 text-emerald-600" />
                  <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'تحديد اقتباس' : <>Mark<br />Citation</>}</span>
                </button>
                <div className="flex flex-col gap-1 pt-0.5">
                  <IconBtn title={isAr ? 'إدراج جدول المصادر الرسمية' : 'Insert Table of Authorities'} onClick={() => props.onInsertSnippet('tableofauthorities')}>
                    <FilePlus2 className="w-3.5 h-3.5 text-rose-500" />
                  </IconBtn>
                  <IconBtn title={isAr ? 'تحديث الجدول' : 'Update Authorities Table'} onClick={() => props.onInsertSnippet('tableofauthorities')}>
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                  </IconBtn>
                </div>
              </div>
              <GroupLabel>{isAr ? 'جدول المصادر' : 'Table of Authorities'}</GroupLabel>
            </div>

            {/* Cite with Mendeley */}
            <div className="flex flex-col justify-between">
              <button
                type="button"
                onClick={props.onOpenMendeley}
                className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-[#b91c1c] text-white font-bold text-sm flex items-center justify-center shadow-sm">
                  M
                </span>
                <span className="mt-0.5 text-[10px] leading-tight text-center">Mendeley<br />Cite</span>
              </button>
              <GroupLabel>{isAr ? 'Mendeley' : 'Cite with Mendeley'}</GroupLabel>
            </div>
          </div>
        )}

        {props.activeTab === 'mailings' && (() => {
          const hasRecipients = props.mailRecipientsCount > 0;
          return (
            <div className="flex items-stretch gap-2.5 min-w-max text-[11px]">
              {/* Create */}
              <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-1">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('envelope')}
                    className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Mail className="w-6 h-6 text-slate-700 dark:text-slate-200" />
                    <span className="mt-1 text-[10.5px] leading-tight">{isAr ? 'مغلفات' : 'Envelopes'}</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('labels')}
                    className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Tags className="w-6 h-6 text-sky-600" />
                    <span className="mt-1 text-[10.5px] leading-tight">{isAr ? 'تسميات' : 'Labels'}</span>
                  </button>
                </div>
                <GroupLabel>{isAr ? 'إنشاء' : 'Create'}</GroupLabel>
              </div>

              {/* Start Mail Merge */}
              <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-1">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('startMailMerge', e)}
                    className={`flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                      openMenu === 'startMailMerge' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <Mail className="w-6 h-6 text-[#2b579a]" />
                    <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'بدء دمج' : <>Start Mail<br />Merge</>}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>

                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('selectRecipients', e)}
                    className={`flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                      openMenu === 'selectRecipients' ? 'bg-slate-200/70 dark:bg-slate-800' : ''
                    }`}
                  >
                    <Users className="w-6 h-6 text-sky-600" />
                    <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'تحديد مستلمين' : <>Select<br />Recipients</>}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>

                  <button
                    type="button"
                    onClick={props.onToggleRecipients}
                    className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <UserCheck className={`w-6 h-6 ${hasRecipients ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'تحرير القائمة' : <>Edit<br />Recipient List</>}</span>
                  </button>
                </div>
                <GroupLabel>{isAr ? 'بدء دمج المراسلات' : 'Start Mail Merge'}</GroupLabel>
              </div>

              {/* Write & Insert Fields */}
              <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-1">
                  <button
                    type="button"
                    disabled={!hasRecipients}
                    onClick={props.onToggleHighlightMergeFields}
                    className={`flex flex-col items-center justify-center px-1.5 py-1 rounded cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      props.highlightMergeFields
                        ? 'bg-[#2b579a]/15 text-[#2b579a] font-semibold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Highlighter className="w-5 h-5 text-amber-600" />
                    <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'تمييز الحقول' : <>Highlight<br />Merge Fields</>}</span>
                  </button>

                  <button
                    type="button"
                    disabled={!hasRecipients}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('addressblock')}
                    className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Table2 className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                    <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'كتلة العنوان' : <>Address<br />Block</>}</span>
                  </button>

                  <button
                    type="button"
                    disabled={!hasRecipients}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => props.onInsertSnippet('greetingline')}
                    className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <MessageSquarePlus className="w-5 h-5 text-sky-600" />
                    <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'سطر الترحيب' : <>Greeting<br />Line</>}</span>
                  </button>

                  <button
                    type="button"
                    disabled={!hasRecipients}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => toggleMenu('insertMergeField', e)}
                    className={`flex flex-col items-center justify-center px-1.5 py-1 rounded cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      openMenu === 'insertMergeField' ? 'bg-slate-200/70 dark:bg-slate-800' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <ListTree className="w-5 h-5 text-[#2b579a]" />
                    <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'إدراج حقل' : <>Insert Merge<br />Field</>}</span>
                    <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                  </button>

                  <div className="flex flex-col gap-0.5 pl-0.5">
                    <button
                      type="button"
                      disabled={!hasRecipients}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={(e) => toggleMenu('mergeRules', e)}
                      className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      <span>{isAr ? 'قواعد' : 'Rules'}</span>
                      <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                    </button>
                    <button
                      type="button"
                      disabled={!hasRecipients}
                      onClick={props.onToggleRecipients}
                      className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <Grid className="w-3 h-3 text-slate-600" />
                      <span>{isAr ? 'مطابقة الحقول' : 'Match Fields'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={!hasRecipients}
                      onClick={() => props.onMailNotice(isAr ? 'تم تحديث كافة التسميات بالبيانات الحالية.' : 'Updated all labels with current recipient fields.')}
                      className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <Tags className="w-3 h-3 text-sky-600" />
                      <span>{isAr ? 'تحديث التسميات' : 'Update Labels'}</span>
                    </button>
                  </div>
                </div>
                <GroupLabel>{isAr ? 'كتابة وإدراج الحقول' : 'Write & Insert Fields'}</GroupLabel>
              </div>

              {/* Preview Results */}
              <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-1.5">
                  <button
                    type="button"
                    disabled={!hasRecipients}
                    onClick={props.onTogglePreviewMergeResults}
                    className={`flex flex-col items-center justify-center px-1.5 py-1 rounded cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      props.previewMergeResults
                        ? 'bg-[#2b579a]/15 text-[#2b579a] font-semibold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-[11px] font-mono font-bold leading-none text-slate-700 dark:text-slate-200">&laquo;&raquo;</span>
                    <span className="text-[11px] font-bold leading-tight text-[#2b579a] dark:text-sky-400">ABC</span>
                    <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'معاينة النتائج' : <>Preview<br />Results</>}</span>
                  </button>

                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-0.5">
                      <IconBtn title="First Record" disabled={!hasRecipients} onClick={() => props.onChangeRecipientIdx(0)}>
                        <ChevronFirst className="w-3.5 h-3.5" />
                      </IconBtn>
                      <IconBtn title="Previous Record" disabled={!hasRecipients || props.activeRecipientIdx <= 0} onClick={() => props.onChangeRecipientIdx(Math.max(0, props.activeRecipientIdx - 1))}>
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </IconBtn>
                      <input
                        type="number"
                        aria-label="Recipient Record"
                        disabled={!hasRecipients}
                        min={1}
                        max={Math.max(1, props.mailRecipientsCount)}
                        value={hasRecipients ? props.activeRecipientIdx + 1 : 0}
                        onChange={(e) => {
                          const n = Number(e.target.value) || 1;
                          props.onChangeRecipientIdx(Math.max(0, Math.min(props.mailRecipientsCount - 1, n - 1)));
                        }}
                        className="w-10 h-5 text-center text-[10.5px] tabular-nums rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 disabled:opacity-45"
                      />
                      <IconBtn title="Next Record" disabled={!hasRecipients || props.activeRecipientIdx >= props.mailRecipientsCount - 1} onClick={() => props.onChangeRecipientIdx(Math.min(props.mailRecipientsCount - 1, props.activeRecipientIdx + 1))}>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </IconBtn>
                      <IconBtn title="Last Record" disabled={!hasRecipients} onClick={() => props.onChangeRecipientIdx(props.mailRecipientsCount - 1)}>
                        <ChevronLast className="w-3.5 h-3.5" />
                      </IconBtn>
                    </div>
                    <button
                      type="button"
                      disabled={!hasRecipients}
                      onClick={props.onToggleRecipients}
                      className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <Search className="w-3 h-3 text-[#2b579a]" />
                      <span>{isAr ? 'بحث عن مستلم' : 'Find Recipient'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={!hasRecipients}
                      onClick={props.onCheckMergeErrors}
                      className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <FileCheck2 className="w-3 h-3 text-emerald-600" />
                      <span>{isAr ? 'فحص الأخطاء' : 'Check for Errors'}</span>
                    </button>
                  </div>
                </div>
                <GroupLabel>{isAr ? 'معاينة النتائج' : 'Preview Results'}</GroupLabel>
              </div>

              {/* Finish */}
              <div className="flex flex-col justify-between">
                <button
                  type="button"
                  disabled={!hasRecipients}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('finishMerge', e)}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    openMenu === 'finishMerge' ? 'bg-slate-200/70 dark:bg-slate-800' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Send className="w-6 h-6 text-[#2b579a]" />
                  <span className="mt-0.5 text-[10px] leading-tight text-center">{isAr ? 'إنهاء ودمج' : <>Finish &<br />Merge</>}</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
                <GroupLabel>{isAr ? 'إنهاء' : 'Finish'}</GroupLabel>
              </div>
            </div>
          );
        })()}

        {props.activeTab === 'review' && (
          <div className="flex items-stretch gap-2.5 min-w-max">
            {/* Proofing */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1.5">
                <button
                  type="button"
                  onClick={() => props.onRunToolAction('check-stats')}
                  className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <BookCheck className="w-5 h-5 text-emerald-600" />
                  <span className="text-[10.5px] leading-tight mt-0.5 text-center">
                    {isAr ? 'تدقيق' : 'Spelling &\nGrammar'}
                  </span>
                </button>
                <div className="flex flex-col gap-0.5 text-[11px]">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={props.onLookupThesaurus}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-slate-600" />
                    <span>{isAr ? 'قاموس المرادفات' : 'Thesaurus'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => props.onRunToolAction('check-stats')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <ListTree className="w-3.5 h-3.5 text-sky-600" />
                    <span>{isAr ? 'عدد الكلمات' : 'Word Count'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'تدقيق' : 'Proofing'}</GroupLabel>
            </div>

            {/* Speech */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={props.onToggleReadAloud}
                className={`flex flex-col items-center justify-center px-2.5 py-1 rounded cursor-pointer ${
                  props.isReadingAloud
                    ? 'bg-[#2b579a] text-white'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Volume2 className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                <span className="text-[10.5px] leading-tight mt-0.5 text-center">
                  {props.isReadingAloud ? (isAr ? 'إيقاف القراءة' : 'Stop Reading') : (isAr ? 'قراءة بصوت\nعالٍ' : 'Read\nAloud')}
                </span>
              </button>
              <GroupLabel>{isAr ? 'الكلام' : 'Speech'}</GroupLabel>
            </div>

            {/* Accessibility */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() =>
                  props.onMailNotice(
                    isAr
                      ? 'فحص سهولة الوصول: لا توجد مشاكل تعارض — المستند متوافق.'
                      : 'Accessibility Checker: No issues found — Good to go.'
                  )
                }
                className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <UserCheck className="w-5 h-5 text-sky-600" />
                <span className="text-[10.5px] leading-tight mt-0.5 text-center">
                  {isAr ? 'فحص\nالوصول ▾' : 'Check\nAccessibility ▾'}
                </span>
              </button>
              <GroupLabel>{isAr ? 'الوصول' : 'Accessibility'}</GroupLabel>
            </div>

            {/* Language */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  props.onSetRtl(!props.rtl);
                  props.onMailNotice(props.rtl ? 'Language set to English (LTR)' : 'تم التحويل إلى العربية (RTL)');
                }}
                className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Languages className="w-5 h-5 text-emerald-600" />
                <span className="text-[10.5px] leading-tight mt-0.5">
                  {isAr ? 'اللغة ▾' : 'Language ▾'}
                </span>
              </button>
              <GroupLabel>{isAr ? 'اللغة' : 'Language'}</GroupLabel>
            </div>

            {/* Comments */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-2 text-[11px]">
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={props.onAddComment}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isAr ? 'تعليق جديد' : 'New Comment'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={props.onDeleteComment}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Eraser className="w-3.5 h-3.5 text-rose-500" />
                    <span>{isAr ? 'حذف ▾' : 'Delete ▾'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => props.onNavComment('prev')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
                    <span>{isAr ? 'السابق' : 'Previous'}</span>
                  </button>
                </div>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => props.onNavComment('next')}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                    <span>{isAr ? 'التالي' : 'Next'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={props.onToggleShowComments}
                    className={`flex items-center gap-1 px-1.5 py-0.5 rounded cursor-pointer ${
                      props.showComments ? 'bg-[#2b579a]/10 text-[#2b579a] font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Quote className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إظهار التعليقات' : 'Show Comments'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'التعليقات' : 'Comments'}</GroupLabel>
            </div>

            {/* Markup */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex flex-col gap-1 text-[11px]">
                <select
                  value={props.markupMode}
                  onChange={(e) => props.onMarkupMode(e.target.value as 'simple' | 'all' | 'none' | 'original')}
                  className="px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[11px]"
                >
                  <option value="simple">Simple Markup</option>
                  <option value="all">All Markup</option>
                  <option value="none">No Markup</option>
                  <option value="original">Original</option>
                </select>
                <button
                  type="button"
                  onClick={props.onToggleShowComments}
                  className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-rose-500" />
                  <span>{isAr ? 'إظهار العلامات ▾' : 'Show Markup ▾'}</span>
                </button>
                <button
                  type="button"
                  onClick={props.onToggleReviewingPane}
                  className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-left cursor-pointer ${
                    props.showReviewingPane ? 'bg-[#2b579a]/10 text-[#2b579a] font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <PanelLeft className="w-3.5 h-3.5 text-[#2b579a]" />
                  <span>{isAr ? 'جزء المراجعة ▾' : 'Reviewing Pane ▾'}</span>
                </button>
              </div>
              <GroupLabel>{isAr ? 'التغييرات' : 'Markup'}</GroupLabel>
            </div>

            {/* Tracking / Compare / Protect / Ink */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={props.onToggleTrackChanges}
                className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                  props.trackChanges ? 'bg-[#2b579a]/15 text-[#2b579a] font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <PenTool className="w-5 h-5 text-sky-600" />
                <span className="text-[10.5px] leading-tight mt-0.5">{isAr ? 'التتبع ▾' : 'Tracking ▾'}</span>
              </button>
              <GroupLabel>{isAr ? 'تتبع' : 'Tracking'}</GroupLabel>
            </div>

            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={props.onCompareSaved}
                className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Columns className="w-5 h-5 text-[#2b579a]" />
                <span className="text-[10.5px] leading-tight mt-0.5">{isAr ? 'مقارنة ▾' : 'Compare ▾'}</span>
              </button>
              <GroupLabel>{isAr ? 'مقارنة' : 'Compare'}</GroupLabel>
            </div>

            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={props.onToggleProtectDoc}
                className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                  props.docProtected ? 'bg-amber-500/15 text-amber-700 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {props.docProtected ? <Lock className="w-5 h-5 text-amber-600" /> : <Unlock className="w-5 h-5 text-amber-600" />}
                <span className="text-[10.5px] leading-tight mt-0.5">{props.docProtected ? (isAr ? 'مقفل' : 'Locked') : (isAr ? 'حماية ▾' : 'Protect ▾')}</span>
              </button>
              <GroupLabel>{isAr ? 'حماية' : 'Protect'}</GroupLabel>
            </div>

            <div className="flex flex-col justify-between">
              <button
                type="button"
                onClick={props.onToggleHideInk}
                className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                  props.hideInk ? 'bg-rose-500/15 text-rose-700 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {props.hideInk ? <EyeOff className="w-5 h-5 text-rose-600" /> : <Eye className="w-5 h-5 text-rose-600" />}
                <span className="text-[10.5px] leading-tight mt-0.5">{props.hideInk ? (isAr ? 'إظهار الحبر' : 'Show Ink') : (isAr ? 'إخفاء\nالحبر ▾' : 'Hide\nInk ▾')}</span>
              </button>
              <GroupLabel>{isAr ? 'حبر' : 'Ink'}</GroupLabel>
            </div>
          </div>
        )}

        {props.activeTab === 'view' && (
          <div className="flex items-stretch gap-2.5 min-w-max">
            {/* Views */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onClick={() => props.onViewMode('read')}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                    props.viewMode === 'read' ? 'bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="w-5 h-5 text-slate-700 dark:text-slate-200" />
                  <span className="text-[10.5px] leading-tight mt-0.5 text-center">{isAr ? 'وضع\nالقراءة' : 'Read\nMode'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => props.onViewMode('print')}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                    props.viewMode === 'print' ? 'bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-5 h-5 text-slate-700 dark:text-slate-200" />
                  <span className="text-[10.5px] leading-tight mt-0.5 text-center">{isAr ? 'تخطيط\nالطباعة' : 'Print\nLayout'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => props.onViewMode('web')}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                    props.viewMode === 'web' ? 'bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Globe className="w-5 h-5 text-sky-600" />
                  <span className="text-[10.5px] leading-tight mt-0.5 text-center">{isAr ? 'تخطيط\nالويب' : 'Web\nLayout'}</span>
                </button>
                <div className="flex flex-col gap-0.5 text-[11px] pl-1">
                  <button
                    type="button"
                    onClick={() => props.onViewMode('outline')}
                    className={`flex items-center gap-1 px-1.5 py-0.5 rounded cursor-pointer ${
                      props.viewMode === 'outline' ? 'bg-slate-200 dark:bg-slate-800 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <ListTree className="w-3.5 h-3.5" />
                    <span>{isAr ? 'مخطط تفصيلي' : 'Outline'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => props.onViewMode('draft')}
                    className={`flex items-center gap-1 px-1.5 py-0.5 rounded cursor-pointer ${
                      props.viewMode === 'draft' ? 'bg-slate-200 dark:bg-slate-800 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>{isAr ? 'مسودة' : 'Draft'}</span>
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'طرق العرض' : 'Views'}</GroupLabel>
            </div>

            {/* Immersive */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onClick={props.onToggleFocusMode}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                    props.focusMode ? 'bg-[#2b579a] text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Scan className="w-5 h-5" />
                  <span className="text-[10.5px] leading-tight mt-0.5">{isAr ? 'تركيز' : 'Focus'}</span>
                </button>
                <button
                  type="button"
                  onClick={props.onToggleImmersiveReader}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                    props.immersiveReader ? 'bg-[#2b579a]/15 text-[#2b579a] font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Volume2 className="w-5 h-5 text-sky-600" />
                  <span className="text-[10.5px] leading-tight mt-0.5 text-center">{isAr ? 'القارئ\nالشامل' : 'Immersive\nReader'}</span>
                </button>
              </div>
              <GroupLabel>{isAr ? 'غامر' : 'Immersive'}</GroupLabel>
            </div>

            {/* Page Movement */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onClick={() => props.onPageMovement('vertical')}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                    props.pageMovement === 'vertical' ? 'bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-5 h-5 text-sky-600" />
                  <span className="text-[10.5px] leading-tight mt-0.5">{isAr ? 'عمودي' : 'Vertical'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => props.onPageMovement('side')}
                  className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
                    props.pageMovement === 'side' ? 'bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Columns className="w-5 h-5 text-sky-600" />
                  <span className="text-[10.5px] leading-tight mt-0.5 text-center">{isAr ? 'جنباً\nلجنب' : 'Side\nto Side'}</span>
                </button>
              </div>
              <GroupLabel>{isAr ? 'حركة الصفحة' : 'Page Movement'}</GroupLabel>
            </div>

            {/* Show checkboxes */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex flex-col gap-1 text-[11px] justify-center">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={props.showRuler} onChange={props.onToggleRuler} className="accent-[#2b579a]" />
                  <span>{isAr ? 'المسطرة' : 'Ruler'}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={props.showGridlines} onChange={props.onToggleGridlines} className="accent-[#2b579a]" />
                  <span>{isAr ? 'خطوط الشبكة' : 'Gridlines'}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={props.showNavPane} onChange={props.onToggleNavPane} className="accent-[#2b579a]" />
                  <span>{isAr ? 'جزء التنقل' : 'Navigation Pane'}</span>
                </label>
              </div>
              <GroupLabel>{isAr ? 'إظهار' : 'Show'}</GroupLabel>
            </div>

            {/* Zoom */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1">
                <button
                  type="button"
                  onClick={() => props.onZoom(Math.min(180, props.zoom + 10))}
                  className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ZoomIn className="w-5 h-5 text-slate-700 dark:text-slate-200" />
                  <span className="text-[10.5px] leading-tight mt-0.5">{isAr ? 'تكبير' : 'Zoom'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => props.onZoom(100)}
                  className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <span className="px-1.5 py-0.5 rounded bg-[#0284c7] text-white font-mono text-[10px] font-bold">100</span>
                  <span className="text-[10.5px] leading-tight mt-0.5 tabular-nums">100%</span>
                </button>
                <div className="flex flex-col gap-0.5 text-[11px] pl-1">
                  <button type="button" onClick={() => props.onZoom(90)} className="text-left px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                    {isAr ? 'صفحة واحدة' : 'One Page'}
                  </button>
                  <button type="button" onClick={() => props.onZoom(70)} className="text-left px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                    {isAr ? 'عدة صفحات' : 'Multiple Pages'}
                  </button>
                  <button type="button" onClick={() => props.onZoom(115)} className="text-left px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                    {isAr ? 'عرض الصفحة' : 'Page Width'}
                  </button>
                </div>
              </div>
              <GroupLabel>{isAr ? 'تكبير/تصغير' : 'Zoom'}</GroupLabel>
            </div>

            {/* Window */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex flex-col gap-0.5 text-[11px]">
                <button type="button" onClick={props.onNewDoc} className="text-left px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                  {isAr ? 'نافذة جديدة' : 'New Window'}
                </button>
                <button type="button" onClick={() => props.onPageMovement('side')} className="text-left px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                  {isAr ? 'ترتيب الكل' : 'Arrange All'}
                </button>
                <button
                  type="button"
                  onClick={props.onToggleSplitWindow}
                  className={`text-left px-1.5 py-0.5 rounded cursor-pointer ${
                    props.splitWindow ? 'bg-[#2b579a]/15 text-[#2b579a] font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {isAr ? 'تقسيم النافذة' : 'Split'}
                </button>
              </div>
              <GroupLabel>{isAr ? 'نافذة' : 'Window'}</GroupLabel>
            </div>

            {/* Macros & Properties */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={props.onInsertTimestampMacro}
                className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Terminal className="w-5 h-5 text-rose-600" />
                <span className="text-[10.5px] leading-tight mt-0.5">{isAr ? 'ماكرو ▾' : 'Macros ▾'}</span>
              </button>
              <GroupLabel>{isAr ? 'وحدات ماكرو' : 'Macros'}</GroupLabel>
            </div>

            <div className="flex flex-col justify-between">
              <button
                type="button"
                onClick={props.onOpenDocProperties}
                className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <LayoutGrid className="w-5 h-5 text-teal-600" />
                <span className="text-[10.5px] leading-tight mt-0.5">{isAr ? 'الخصائص' : 'Properties'}</span>
              </button>
              <GroupLabel>SharePoint</GroupLabel>
            </div>
          </div>
        )}

        {props.activeTab === 'zotero' && (
          <div className="flex flex-wrap items-center gap-2 py-1.5 text-xs">
            <button type="button" onClick={props.onToggleZotero} className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#cc2936] text-white hover:bg-[#b0222e] cursor-pointer">
              <BookMarked className="w-3.5 h-3.5" />
              <span>{isAr ? 'مكتبة المراجع (Zotero)' : 'Open Zotero Library'}</span>
            </button>
            {(['APA', 'IEEE', 'MLA'] as const).map((style) => (
              <button
                key={style}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => props.onInsertCitation(style)}
                className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:border-[#cc2936] cursor-pointer"
              >
                + {style} Citation
              </button>
            ))}
            <button type="button" onClick={props.onInsertBibliography} className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              {isAr ? 'إدراج المراجع' : 'Add Bibliography'}
            </button>
          </div>
        )}

        {props.activeTab === 'help' && (
          <div className="flex items-stretch gap-3 min-w-max">
            {/* Help Group */}
            <div className="flex flex-col justify-between pr-3 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-1.5">
                <button
                  type="button"
                  onClick={() => props.onOpenHelpPane('overview')}
                  className="flex flex-col items-center justify-center px-2.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <HelpCircle className="w-6 h-6 text-[#0284c7]" />
                  <span className="text-[10.5px] leading-tight mt-0.5">{isAr ? 'مساعدة' : 'Help'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => props.onOpenHelpPane('support')}
                  className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Headphones className="w-6 h-6 text-slate-700 dark:text-slate-200" />
                  <span className="text-[10.5px] leading-tight mt-0.5 text-center">
                    {isAr ? 'الاتصال\nبالدعم' : 'Contact\nSupport'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => props.onOpenHelpPane('feedback')}
                  className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <MessageSquare className="w-6 h-6 text-slate-700 dark:text-slate-200" />
                  <span className="text-[10.5px] leading-tight mt-0.5">{isAr ? 'ملاحظات' : 'Feedback'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => props.onOpenHelpPane('training')}
                  className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <GraduationCap className="w-6 h-6 text-slate-700 dark:text-slate-200" />
                  <span className="text-[10.5px] leading-tight mt-0.5 text-center">
                    {isAr ? 'إظهار\nالتدريب' : 'Show\nTraining'}
                  </span>
                </button>
              </div>
              <GroupLabel>{isAr ? 'مساعدة' : 'Help'}</GroupLabel>
            </div>

            {/* Mobile Group */}
            <div className="flex flex-col justify-between pr-3 border-r border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => props.onOpenHelpPane('mobile')}
                className="flex flex-col items-center justify-center px-2.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Smartphone className="w-6 h-6 text-slate-700 dark:text-slate-200" />
                <span className="text-[10.5px] leading-tight mt-0.5 text-center">
                  {isAr ? 'تطبيق Word\nللجوال' : 'Get Word\nMobile App'}
                </span>
              </button>
              <GroupLabel>{isAr ? 'الجوال' : 'Mobile'}</GroupLabel>
            </div>

            {/* Developed by Slimani Salim + Rust Source */}
            <div className="flex flex-col justify-between pl-1">
              <div className="flex items-center gap-2.5 h-full">
                <div className="text-[11px] leading-snug pr-1">
                  <div className="font-semibold text-[#2b579a] dark:text-sky-400">
                    Developed by Slimani Salim
                  </div>
                  <div className="text-[10px] text-slate-500">
                    DzOffice Suite · UniSysDz (Rust)
                  </div>
                </div>
                <button
                  type="button"
                  onClick={props.onToggleRustPanel}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-slate-900 text-white hover:bg-slate-800 text-[11px] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{isAr ? 'ملفات Rust' : 'Rust Source'}</span>
                </button>
              </div>
              <GroupLabel>{isAr ? 'حول البرنامج' : 'About'}</GroupLabel>
            </div>
          </div>
        )}

        {props.activeTab === 'paperpal' && (
          <div className="flex flex-wrap items-center gap-2 py-1.5 text-xs">
            <button type="button" onClick={() => props.onRunToolAction('check-stats')} className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAr ? 'فحص القابلية للقراءة' : 'Readability Check'}</span>
            </button>
            <button type="button" onClick={() => props.onRunToolAction('trim-spaces')} className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              {isAr ? 'تنظيف المسافات الزائدة' : 'Trim Extra Spaces'}
            </button>
            <button type="button" onClick={() => props.onRunToolAction('fix-case')} className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              {isAr ? 'تعديل حالة الأحرف' : 'Normalize Case'}
            </button>
            <span className="text-[10.5px] text-slate-500">
              {isAr ? 'أداة تحرير محلية بدون إنترنت' : 'Offline academic style checks'}
            </span>
          </div>
        )}

        {props.activeTab === 'rcm' && (
          <div className="flex flex-wrap items-center gap-2 py-1.5 text-xs">
            <button type="button" onClick={() => props.onRunToolAction('citation-audit')} className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-teal-700 text-white hover:bg-teal-800 cursor-pointer">
              <BookMarked className="w-3.5 h-3.5" />
              <span>{isAr ? 'تدقيق المراجع والاقتباسات' : 'Audit Citations'}</span>
            </button>
            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('abstract')} className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              {isAr ? '+ ملخص البحث' : '+ Abstract Block'}
            </button>
            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => props.onInsertSnippet('methodology')} className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              {isAr ? '+ المنهجية' : '+ Methodology'}
            </button>
            <button type="button" onClick={props.onInsertBibliography} className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              {isAr ? 'إدراج المراجع' : 'Insert Bibliography'}
            </button>
          </div>
        )}

        {props.activeTab === 'quillbot' && (
          <div className="flex flex-wrap items-center gap-2 py-1.5 text-xs">
            <button type="button" onClick={() => props.onRunToolAction('extract-summary')} className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer">
              <ListTree className="w-3.5 h-3.5" />
              <span>{isAr ? 'استخراج ملخص النقاط' : 'Extract Key Lines'}</span>
            </button>
            <button type="button" onClick={props.onChangeCase} className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              {isAr ? 'تبديل حالة النص' : 'Switch Case'}
            </button>
            <button type="button" onClick={props.onSortLines} className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              {isAr ? 'ترتيب الفقرات' : 'Sort Lines A–Z'}
            </button>
            <button type="button" onClick={() => props.onRunToolAction('trim-spaces')} className="px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              {isAr ? 'تنظيف النص' : 'Clean Text'}
            </button>
          </div>
        )}

        {props.activeTab === 'equation' && (
          <div className="flex items-stretch gap-2.5 min-w-max text-[11px]">
            {/* Tools */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex flex-col gap-1 pt-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('insertEquation', e)}
                  className="flex items-center justify-between gap-1.5 px-2 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <span className="text-[15px] font-serif leading-none">π</span>
                    <span>{isAr ? 'معادلة' : 'Equation'}</span>
                  </span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
                <button
                  type="button"
                  onClick={() => props.onOpenInsertModal('inkEquation')}
                  className="flex items-center gap-1.5 px-2 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5 text-[#2b579a]" />
                  <span>{isAr ? 'معادلة بالحبر' : 'Ink Equation'}</span>
                </button>
              </div>
              <GroupLabel>{isAr ? 'أدوات' : 'Tools'}</GroupLabel>
            </div>

            {/* Conversions */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => setEqConvertMode('unicode')}
                    className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-left cursor-pointer ${
                      eqConvertMode === 'unicode' ? 'bg-slate-200/90 dark:bg-slate-800 border border-slate-400/60 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="font-mono text-[10px]">/</span>
                    <span>Unicode</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEqConvertMode('latex')}
                    className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-left cursor-pointer ${
                      eqConvertMode === 'latex' ? 'bg-slate-200/90 dark:bg-slate-800 border border-slate-400/60 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="font-mono text-[10px]">{'{}'}</span>
                    <span>LaTeX</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEqConvertMode('text')}
                    className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-left cursor-pointer ${
                      eqConvertMode === 'text' ? 'bg-slate-200/90 dark:bg-slate-800 border border-slate-400/60 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-[10px] font-serif">ab</span>
                    <span>Text</span>
                  </button>
                </div>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => toggleMenu('eqConvert', e)}
                  className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <span className="text-[15px] font-serif italic leading-tight">eˣ</span>
                  <span className="mt-0.5 text-[10.5px]">Convert</span>
                  <ChevronDown className="w-2.5 h-2.5 opacity-60" />
                </button>
              </div>
              <GroupLabel>{isAr ? 'تحويلات' : 'Conversions'}</GroupLabel>
            </div>

            {/* Symbols */}
            <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
              <div className="flex items-stretch border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-950 overflow-hidden">
                <div className="grid grid-cols-12 gap-[2px] p-1">
                  {(eqMoreSymbols
                    ? ['α', 'β', 'γ', 'δ', 'ε', 'θ', 'λ', 'μ', 'π', 'ρ', 'σ', 'Ω', 'Δ', 'Σ', 'Φ', '∫', '∬', '∮', '∑', '∏', '∂', '∇', '∈', '∉']
                    : ['±', '∞', '=', '≠', '~', '×', '÷', '!', '∝', '<', '≪', '>', '≫', '≤', '≥', '∓', '≅', '≈', '≡', '∀', '∁', '∂', '√', '∛']
                  ).map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => props.onExec('insertText', sym)}
                      className="w-6 h-6 border border-slate-200 dark:border-slate-800 hover:bg-[#cce4f7] dark:hover:bg-[#2b579a]/40 hover:border-[#2b579a] font-serif text-[13px] flex items-center justify-center rounded-xs cursor-pointer"
                    >
                      {sym}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  title="Switch math symbol page"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setEqMoreSymbols((v) => !v)}
                  className="w-5 border-l border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
                >
                  <ChevronDown className={`w-3 h-3 transition-transform ${eqMoreSymbols ? 'rotate-180' : ''}`} />
                </button>
              </div>
              <GroupLabel>{isAr ? 'رموز' : 'Symbols'}</GroupLabel>
            </div>

            {/* Structures */}
            <div className="flex flex-col justify-between">
              <div className="flex items-start gap-1">
                {(
                  [
                    { id: 'fraction' as const, glyph: 'x/y', label: 'Fraction' },
                    { id: 'script' as const, glyph: 'eˣ', label: 'Script' },
                    { id: 'radical' as const, glyph: 'ⁿ√x', label: 'Radical' },
                    { id: 'integral' as const, glyph: '∫', label: 'Integral' },
                    { id: 'largeop' as const, glyph: '∑', label: 'Large\nOperator' },
                    { id: 'bracket' as const, glyph: '{( )}', label: 'Bracket' },
                    { id: 'function' as const, glyph: 'sinθ', label: 'Function' },
                    { id: 'accent' as const, glyph: 'ä', label: 'Accent' },
                    { id: 'limlog' as const, glyph: 'lim', label: 'Limit and\nLog' },
                    { id: 'operator' as const, glyph: 'Δ̲', label: 'Operator' },
                    { id: 'matrix' as const, glyph: '[1 0]', label: 'Matrix' },
                  ]
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      setEqStructKind(st.id);
                      toggleMenu('eqStruct', e);
                    }}
                    className="flex flex-col items-center justify-center px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer min-w-[44px]"
                  >
                    <span className="h-6 flex items-center justify-center font-serif text-[14px] text-slate-800 dark:text-slate-100">{st.glyph}</span>
                    <span className="text-[10px] leading-tight text-center whitespace-pre-line">{st.label}</span>
                    <ChevronDown className="w-2 h-2 opacity-60 mt-0.5" />
                  </button>
                ))}
              </div>
              <GroupLabel>{isAr ? 'بنيات' : 'Structures'}</GroupLabel>
            </div>
          </div>
        )}

        {props.activeTab === 'tableDesign' && props.tableDesignProps && (
          <TableDesignRibbon {...props.tableDesignProps} />
        )}

        {props.activeTab === 'tableLayout' && props.tableLayoutProps && (
          <TableLayoutRibbon {...props.tableLayoutProps} />
        )}

        {props.activeTab === 'pictureFormat' && props.pictureFormatProps && (
          <PictureFormatRibbon {...props.pictureFormatProps} />
        )}
        </div>

        {/* Word-style Bottom-Right Pin / Collapse Corner Action inside Ribbon Deck */}
        <div className="shrink-0 flex items-end pl-1">
          <button
            type="button"
            title={
              displayMode === 'pinned'
                ? isAr
                  ? 'طي الشريط (توفير مساحة للورقة)'
                  : 'Collapse the Ribbon'
                : isAr
                ? 'تثبيت الشريط مفتوحاً'
                : 'Pin the Ribbon'
            }
            onClick={() => changeDisplayMode(displayMode === 'pinned' ? 'tabs' : 'pinned')}
            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-[#2b579a] cursor-pointer"
          >
            {displayMode === 'pinned' ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <Pin className="w-3.5 h-3.5 text-[#2b579a]" />
            )}
          </button>
        </div>
      </div>
      )}

      {/* Quick Access Toolbar (hidden in Auto-hide mode unless ribbon floating panel is opened) */}
      {props.showQat !== false && (displayMode === 'pinned' || displayMode === 'tabs') && (
      <div className="flex items-center gap-3 px-3 py-1 bg-[#fafafa] dark:bg-slate-950/60 border-t border-slate-200/80 dark:border-slate-800 text-[11px]">
        <button
          type="button"
          onClick={props.onToggleAutoSave}
          className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 cursor-pointer"
        >
          <span className="font-medium">{isAr ? 'الحفظ التلقائي' : 'AutoSave'}</span>
          <span
            className={`relative inline-flex h-4 w-8 items-center rounded-full transition-colors ${
              props.autoSave ? 'bg-[#2b579a]' : 'bg-slate-400 dark:bg-slate-600'
            }`}
          >
            <span
              className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                props.autoSave ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </span>
          <span className="text-[10px] text-slate-500">
            {props.autoSave ? (isAr ? 'مفعّل' : 'On') : (isAr ? 'متوقف' : 'Off')}
          </span>
        </button>

        <div className="h-3.5 w-px bg-slate-200 dark:bg-slate-700" />

        <button
          type="button"
          onClick={props.onSaveNow}
          className="flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-[#2b579a] cursor-pointer"
        >
          <Save className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
          <span>{props.savedFlash ? (isAr ? 'تم الحفظ' : 'Saved') : (isAr ? 'حفظ' : 'Save')}</span>
        </button>

        <button
          type="button"
          disabled={!props.canUndo}
          onMouseDown={(e) => e.preventDefault()}
          onClick={props.onUndo}
          className="flex items-center gap-1 text-slate-600 dark:text-slate-300 disabled:text-slate-400 dark:disabled:text-slate-600 cursor-pointer disabled:cursor-not-allowed"
        >
          <Undo2 className="w-3.5 h-3.5" />
          <span>{props.canUndo ? (isAr ? 'تراجع' : 'Undo') : (isAr ? 'لا يوجد تراجع' : "Can't Undo")}</span>
        </button>

        <button
          type="button"
          disabled={!props.canRedo}
          onMouseDown={(e) => e.preventDefault()}
          onClick={props.onRedo}
          className="flex items-center gap-1 text-slate-600 dark:text-slate-300 disabled:text-slate-400 dark:disabled:text-slate-600 cursor-pointer disabled:cursor-not-allowed"
        >
          <Redo2 className="w-3.5 h-3.5" />
          <span>{props.canRedo ? (isAr ? 'إعادة' : 'Redo') : (isAr ? 'لا يوجد إعادة' : "Can't Repeat")}</span>
        </button>
      </div>
      )}

      {/* Unclipped Ribbon Dropdown Popover */}
      {openMenu && (
        <div
          style={{ left: menuPos.left, top: menuPos.top }}
          className={`absolute z-50 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-xl p-1.5 text-[11px] ${
            openMenu === 'insertShapes' || openMenu === 'insertTextBox'
              ? 'w-[380px]'
              : openMenu === 'insertHeader' || openMenu === 'insertFooter' || openMenu === 'insertEquation' || openMenu === 'eqStruct'
              ? 'w-[320px]'
              : openMenu === 'insertPageNumber'
              ? 'w-[280px]'
              : openMenu === 'insertTable' || openMenu === 'insertSymbol'
              ? 'w-[228px]'
              : 'w-56'
          }`}
        >
          {openMenu === 'themes' && (
            <div className="space-y-0.5">
              {DESIGN_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    props.onApplyTheme(t.id);
                    setOpenMenu(null);
                  }}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.designState.themeId === t.id ? 'bg-[#2b579a]/10 font-semibold text-[#2b579a] dark:text-sky-300' : ''
                  }`}
                >
                  <span>{t.label}</span>
                  <span className="flex gap-0.5">
                    {t.swatches.map((hex) => (
                      <span key={hex} className="w-2.5 h-2.5 rounded-[1px]" style={{ backgroundColor: hex }} />
                    ))}
                  </span>
                </button>
              ))}
            </div>
          )}

          {openMenu === 'styles' && (
            <div className="max-h-60 overflow-y-auto space-y-0.5">
              {STYLE_SETS.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    props.onApplyStyleSet(st.id);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.designState.styleSetId === st.id ? 'bg-[#2b579a]/10 font-semibold text-[#2b579a] dark:text-sky-300' : ''
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'colors' && (
            <div className="space-y-0.5">
              {COLOR_SCHEMES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    props.onApplyColorScheme(c.id);
                    setOpenMenu(null);
                  }}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.designState.colorSchemeId === c.id ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  <span>{isAr ? c.labelAr : c.label}</span>
                  <span className="flex gap-0.5">
                    {[c.primary, c.secondary, c.accent, c.muted].map((hex) => (
                      <span key={hex} className="w-3 h-3 rounded-[1px]" style={{ backgroundColor: hex }} />
                    ))}
                  </span>
                </button>
              ))}
            </div>
          )}

          {openMenu === 'fonts' && (
            <div className="space-y-0.5">
              {FONT_PAIRINGS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    props.onApplyFontPairing(f.id);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.designState.fontPairingId === f.id ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  <div style={{ fontFamily: f.headingFont }} className="font-semibold leading-tight">{f.label}</div>
                  <div className="text-[9.5px] text-slate-500">{f.bodyFont}</div>
                </button>
              ))}
            </div>
          )}

          {openMenu === 'spacing' && (
            <div className="space-y-0.5">
              {PARAGRAPH_SPACINGS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    props.onApplyParagraphSpacing(s.id);
                    setOpenMenu(null);
                  }}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.designState.paragraphSpacingId === s.id ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  <span>{isAr ? s.labelAr : s.label}</span>
                  <span className="text-[9.5px] font-mono text-slate-500">{s.lineHeight}x</span>
                </button>
              ))}
            </div>
          )}

          {openMenu === 'effects' && (
            <div className="space-y-0.5">
              {DESIGN_EFFECTS.map((ef) => (
                <button
                  key={ef.id}
                  type="button"
                  onClick={() => {
                    props.onApplyEffect(ef.id);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.designState.effectId === ef.id ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  {isAr ? ef.labelAr : ef.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'watermark' && (
            <div className="space-y-0.5">
              {WATERMARK_OPTIONS.map((w) => (
                <button
                  key={w || 'none'}
                  type="button"
                  onClick={() => {
                    props.onWatermark(w);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.watermark === w ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  {w || (isAr ? 'بدون علامة مائية' : 'No Watermark')}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'pageColor' && (
            <div className="space-y-1 p-1">
              <div className="text-[10px] text-slate-500 px-1">{isAr ? 'ألوان الصفحة' : 'Theme Page Colors'}</div>
              <div className="grid grid-cols-4 gap-1.5">
                {PAGE_COLORS.map((pc) => (
                  <button
                    key={pc.id}
                    type="button"
                    title={isAr ? pc.labelAr : pc.label}
                    onClick={() => {
                      props.onPageBg(pc.id);
                      setOpenMenu(null);
                    }}
                    style={{ backgroundColor: pc.swatch }}
                    className={`h-7 rounded border cursor-pointer ${
                      props.pageBg === pc.id ? 'border-[#2b579a] ring-2 ring-[#2b579a]/30' : 'border-slate-300 dark:border-slate-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {openMenu === 'pageBorders' && (
            <div className="space-y-0.5">
              {PAGE_BORDERS.map((pb) => (
                <button
                  key={pb.id}
                  type="button"
                  onClick={() => {
                    props.onApplyPageBorder(pb.id);
                    setOpenMenu(null);
                  }}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.designState.pageBorderId === pb.id ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  <span>{isAr ? pb.labelAr : pb.label}</span>
                  <span className="w-6 h-4 rounded-[1px] bg-white" style={{ border: pb.style }} />
                </button>
              ))}
            </div>
          )}

          {openMenu === 'margins' && (
            <div className="space-y-0.5">
              {MARGIN_OPTIONS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    props.onUpdateLayout({ margins: m.id as MarginId }, isAr ? `الهوامش: ${m.labelAr}` : `Margins: ${m.label}`);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.layoutState.margins === m.id ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  <div>{isAr ? m.labelAr : m.label}</div>
                  <div className="text-[9.5px] text-slate-500">{m.detail}</div>
                </button>
              ))}
            </div>
          )}

          {openMenu === 'orientation' && (
            <div className="space-y-0.5">
              {(['portrait', 'landscape'] as const).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => {
                    props.onUpdateLayout({ orientation: o }, isAr ? (o === 'portrait' ? 'الاتجاه: عمودي' : 'الاتجاه: أفقي') : `Orientation: ${o}`);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded capitalize hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.layoutState.orientation === o ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  {isAr ? (o === 'portrait' ? 'عمودي (Portrait)' : 'أفقي (Landscape)') : o}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'size' && (
            <div className="space-y-0.5">
              {PAGE_SIZE_OPTIONS.map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => {
                    props.onUpdateLayout({ pageSize: sz.id as PageSizeId }, isAr ? `حجم الصفحة: ${sz.label}` : `Page size: ${sz.label}`);
                    setOpenMenu(null);
                  }}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.layoutState.pageSize === sz.id ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  <span>{sz.label}</span>
                  <span className="text-[9.5px] text-slate-500">{sz.dim}</span>
                </button>
              ))}
            </div>
          )}

          {openMenu === 'columns' && (
            <div className="space-y-0.5">
              {([1, 2, 3] as ColumnPresetId[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    props.onUpdateLayout({ columns: c }, isAr ? `الأعمدة: ${c}` : `Columns: ${c}`);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.layoutState.columns === c ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  {isAr ? `${c} عمود` : `${c} Column${c > 1 ? 's' : ''}`}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'breaks' && (
            <div className="space-y-0.5">
              {[
                { id: 'pagebreak' as const, label: isAr ? 'فاصل صفحات' : 'Page Break' },
                { id: 'columnbreak' as const, label: isAr ? 'فاصل أعمدة' : 'Column Break' },
                { id: 'sectionbreak' as const, label: isAr ? 'فاصل مقطع (الصفحة التالية)' : 'Section Break (Next Page)' },
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    props.onInsertBreak(b.id);
                    setOpenMenu(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {b.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'lineNumbers' && (
            <div className="space-y-0.5">
              {[
                { val: false, label: isAr ? 'بدون' : 'None' },
                { val: true, label: isAr ? 'مستمر' : 'Continuous' },
              ].map((opt) => (
                <button
                  key={String(opt.val)}
                  type="button"
                  onClick={() => {
                    props.onUpdateLayout({ lineNumbers: opt.val }, isAr ? (opt.val ? 'تم تفعيل أرقام الأسطر' : 'تم إخفاء أرقام الأسطر') : `Line numbers: ${opt.label}`);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.layoutState.lineNumbers === opt.val ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'hyphenation' && (
            <div className="space-y-0.5">
              {[
                { val: false, label: isAr ? 'بدون' : 'None' },
                { val: true, label: isAr ? 'تلقائي' : 'Automatic' },
              ].map((opt) => (
                <button
                  key={String(opt.val)}
                  type="button"
                  onClick={() => {
                    props.onUpdateLayout({ hyphenation: opt.val }, isAr ? `الواصلة: ${opt.label}` : `Hyphenation: ${opt.label}`);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.layoutState.hyphenation === opt.val ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'wrapText' && (
            <div className="space-y-0.5">
              {([
                { id: 'inline', label: isAr ? 'مع النص' : 'In Line with Text' },
                { id: 'square', label: isAr ? 'مربع' : 'Square' },
                { id: 'tight', label: isAr ? 'مشدود' : 'Tight' },
                { id: 'behind', label: isAr ? 'خلف النص' : 'Behind Text' },
              ] as Array<{ id: WrapModeId; label: string }>).map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    props.onUpdateLayout({ wrapMode: w.id }, isAr ? `التفاف النص: ${w.label}` : `Wrap text: ${w.label}`);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.layoutState.wrapMode === w.id ? 'bg-[#2b579a]/10 font-semibold' : ''
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'align' && (
            <div className="space-y-0.5">
              {[
                { cmd: 'justifyLeft', label: isAr ? 'محاذاة لليسار' : 'Align Left' },
                { cmd: 'justifyCenter', label: isAr ? 'توسيط' : 'Align Center' },
                { cmd: 'justifyRight', label: isAr ? 'محاذاة لليمين' : 'Align Right' },
                { cmd: 'justifyFull', label: isAr ? 'ضبط' : 'Justify' },
              ].map((al) => (
                <button
                  key={al.cmd}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onExec(al.cmd);
                    setOpenMenu(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {al.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'toc' && (
            <div className="space-y-0.5">
              {[
                { label: isAr ? 'جدول محتويات تلقائي 1' : 'Automatic Table 1' },
                { label: isAr ? 'جدول محتويات تلقائي 2' : 'Automatic Table 2' },
                { label: isAr ? 'جدول محتويات يدوي' : 'Manual Table' },
              ].map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onInsertSnippet('toc');
                    setOpenMenu(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'addText' && (
            <div className="space-y-0.5">
              {[
                { label: isAr ? 'المستوى 1 (H1)' : 'Level 1 (H1)', style: 'h1' as const },
                { label: isAr ? 'المستوى 2 (H2)' : 'Level 2 (H2)', style: 'h2' as const },
                { label: isAr ? 'نص عادي' : 'Do Not Show in TOC', style: 'normal' as const },
              ].map((lv) => (
                <button
                  key={lv.label}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onApplyStyle(lv.style);
                    setOpenMenu(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {lv.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'insertCitation' && (
            <div className="space-y-0.5">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  props.onInsertCitation(props.citationStyle);
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer font-medium"
              >
                + {isAr ? `إدراج اقتباس (${props.citationStyle})` : `Insert Citation (${props.citationStyle})`}
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onToggleZotero();
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-[#2b579a]"
              >
                {isAr ? 'إضافة مصدر جديد...' : 'Add New Source...'}
              </button>
            </div>
          )}

          {openMenu === 'bibliography' && (
            <div className="space-y-0.5">
              {[
                isAr ? 'المراجع (Bibliography)' : 'Bibliography',
                isAr ? 'قائمة المراجع (References)' : 'References',
                isAr ? 'الأعمال المستشهد بها (Works Cited)' : 'Works Cited',
              ].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => {
                    props.onInsertBibliography();
                    setOpenMenu(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {b}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'provider' && (
            <div className="space-y-0.5">
              {(['Zotero', 'Mendeley', 'Built-in'] as const).map((prov) => (
                <button
                  key={prov}
                  type="button"
                  onClick={() => {
                    props.onCitationProvider(prov);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                    props.citationProvider === prov ? 'bg-[#2b579a]/10 font-semibold text-[#2b579a]' : ''
                  }`}
                >
                  {prov}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'startMailMerge' && (
            <div className="space-y-0.5">
              {([
                { id: 'letters', label: isAr ? 'رسائل (Letters)' : 'Letters' },
                { id: 'email', label: isAr ? 'رسائل بريد إلكتروني' : 'E-mail Messages' },
                { id: 'envelopes', label: isAr ? 'مغلفات (Envelopes)' : 'Envelopes' },
                { id: 'labels', label: isAr ? 'تسميات (Labels)' : 'Labels' },
                { id: 'directory', label: isAr ? 'دليل (Directory)' : 'Directory' },
              ] as const).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    props.onStartMailMerge(m.id);
                    setOpenMenu(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'selectRecipients' && (
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  props.onToggleRecipients();
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isAr ? 'كتابة قائمة جديدة / تحرير...' : 'Type a New List / Edit...'}
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onLoadSampleRecipients();
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-[#2b579a]"
              >
                {isAr ? 'تحميل قائمة UniSysDz التجريبية' : 'Use Sample UniSysDz List'}
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onClearRecipients();
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 cursor-pointer"
              >
                {isAr ? 'مسح قائمة المستلمين' : 'Clear Recipient List'}
              </button>
            </div>
          )}

          {openMenu === 'insertMergeField' && (
            <div className="space-y-0.5">
              {['{{First_Name}}', '{{Last_Name}}', '{{Organization}}', '{{City}}', '{{Country}}', '{{Email}}'].map((tok) => (
                <button
                  key={tok}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onExec('insertText', ` ${tok} `);
                    setOpenMenu(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded font-mono text-[10.5px] hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {tok}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'mergeRules' && (
            <div className="space-y-0.5">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  props.onExec('insertText', ' [IF {{Country}}="Algeria" THEN "Welcome to Algiers" ELSE "Welcome"] ');
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                If...Then...Else...
              </button>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  props.onExec('insertText', ' {{NEXT_RECORD}} ');
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Next Record
              </button>
            </div>
          )}

          {openMenu === 'finishMerge' && (
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  props.onFinishMerge('edit-doc');
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer font-medium"
              >
                {isAr ? 'دمج المستندات الفردية الآن' : 'Edit Individual Documents...'}
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onFinishMerge('print');
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isAr ? 'طباعة المستندات المدمجة' : 'Print Documents...'}
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onFinishMerge('export-html');
                  setOpenMenu(null);
                }}
                className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-[#2b579a]"
              >
                {isAr ? 'تصدير جميع المراسلات المدمجة (.html)' : 'Export All Merged (.html)'}
              </button>
            </div>
          )}

          {openMenu === 'insertTable' && (
            <div className="space-y-1.5 p-0.5">
              <div className="px-1 font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                {tableHover.r > 0
                  ? `${tableHover.c}×${tableHover.r} Table`
                  : isAr ? 'إدراج جدول' : 'Insert Table'}
              </div>
              <div
                onMouseLeave={() => setTableHover({ r: 0, c: 0 })}
                className="grid grid-cols-7 gap-1 px-1 py-0.5"
              >
                {Array.from({ length: 42 }).map((_, idx) => {
                  const r = Math.floor(idx / 7) + 1;
                  const c = (idx % 7) + 1;
                  const lit = r <= tableHover.r && c <= tableHover.c;
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      onMouseEnter={() => setTableHover({ r, c })}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        props.onInsertCustomTable(r, c, 'standard');
                        setOpenMenu(null);
                      }}
                      className={`w-6 h-6 border cursor-pointer transition-colors ${
                        lit
                          ? 'border-[#e07a35] bg-[#fce4d6] dark:bg-amber-900/40'
                          : 'border-slate-400/80 dark:border-slate-600 bg-white dark:bg-slate-950'
                      }`}
                    />
                  );
                })}
              </div>
              <div className="border-t border-slate-200 dark:border-slate-800 pt-1 space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenInsertModal('customTable');
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <Table2 className="w-3.5 h-3.5 text-slate-600" />
                  <span>Insert Table...</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    props.onInsertCustomTable(2, 3, 'standard');
                    setOpenMenu(null);
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5 text-[#2b579a]" />
                  <span>Draw Table</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    props.onInsertCustomTable(4, 3, 'excel');
                    setOpenMenu(null);
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <span className="w-3.5 h-3.5 bg-emerald-700 text-white text-[9px] font-bold flex items-center justify-center rounded-xs">X</span>
                  <span>Excel Spreadsheet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setQuickTablesOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Grid className="w-3.5 h-3.5 text-slate-600" />
                    <span>Quick Tables</span>
                  </span>
                  <ChevronRight className="w-3 h-3 opacity-60" />
                </button>
                {quickTablesOpen && (
                  <div className="pl-4 space-y-0.5 border-l border-slate-200 dark:border-slate-700 ml-2">
                    <button
                      type="button"
                      onClick={() => {
                        props.onInsertCustomTable(5, 7, 'calendar');
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Calendar (Month Grid)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        props.onInsertCustomTable(4, 4, 'matrix');
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Comparison Matrix
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {openMenu === 'insertPictures' && (
            <div className="space-y-0.5">
              <div className="px-2 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 mb-1">
                {isAr ? 'إدراج صورة من' : 'Insert Picture From'}
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  props.onInsertPicture();
                }}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
              >
                <LayoutGrid className="w-4 h-4 text-[#0284c7]" />
                <span>{isAr ? 'صور...' : 'Pictures...'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  props.onOpenInsertModal('stockImages');
                }}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#0284c7]" />
                <span>{isAr ? 'صور مخزنة...' : 'Stock Images...'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  props.onOpenInsertModal('stockImages');
                }}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
              >
                <Globe className="w-4 h-4 text-[#0284c7]" />
                <span>{isAr ? 'صور عبر الإنترنت...' : 'Online Pictures...'}</span>
              </button>
            </div>
          )}

          {openMenu === 'insertShapes' && (
            <div className="flex flex-col">
              <div className="max-h-[430px] overflow-y-auto space-y-2 p-1 pr-1.5">
                {SHAPE_GALLERY_SECTIONS.map((sec) => (
                  <div key={sec.group} className="space-y-1">
                    <div className="text-[11px] font-semibold bg-[#f3f4f6] dark:bg-slate-800 px-2 py-0.5 rounded-xs text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700">
                      {isAr ? sec.groupAr : sec.group}
                    </div>
                    <div className="grid grid-cols-12 gap-0.5 px-0.5">
                      {sec.items.map((sh) => (
                        <button
                          key={`${sec.group}-${sh.id}`}
                          type="button"
                          title={sh.label}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            props.onInsertShape(sh.id, sh.label);
                            setOpenMenu(null);
                          }}
                          className="h-7 w-7 rounded-xs hover:bg-[#cce4f7] dark:hover:bg-[#2b579a]/40 border border-transparent hover:border-[#0078d7] flex items-center justify-center cursor-pointer"
                        >
                          {sh.renderIcon()}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  props.onInsertShape('canvas', isAr ? 'لوحة رسم جديدة' : 'New Drawing Canvas');
                  setOpenMenu(null);
                }}
                className="w-full flex items-center gap-2 px-2.5 py-2 border-t border-slate-200 dark:border-slate-700 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 text-left cursor-pointer text-[11.5px] font-normal text-slate-800 dark:text-slate-100"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
                  <path d="M4,4 H17 V14 H10 V17 H4 Z" stroke="#334155" strokeWidth="1.3" />
                  <text x="15.5" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0078d7">A</text>
                </svg>
                <span className="underline decoration-slate-400 underline-offset-2">
                  {isAr ? 'لوحة رسم جديدة' : 'New Drawing Canvas'}
                </span>
              </button>
            </div>
          )}

          {(openMenu === 'insertHeader' || openMenu === 'insertFooter') && (() => {
            const isHeader = openMenu === 'insertHeader';
            const applyVariant = (v: 'blank' | 'three-col' | 'austin' | 'remove') => {
              if (isHeader) props.onInsertHeaderVariant(v);
              else props.onInsertFooterVariant(v);
              setOpenMenu(null);
            };
            return (
              <div className="space-y-2 p-1 max-h-80 overflow-y-auto">
                <div className="text-[10.5px] font-semibold text-slate-700 dark:text-slate-200 px-1">
                  Built-in
                </div>
                <button
                  type="button"
                  onClick={() => applyVariant('blank')}
                  className="w-full text-left border border-slate-300 dark:border-slate-700 rounded-xs p-2 bg-white dark:bg-slate-950 hover:border-[#2b579a] cursor-pointer space-y-1"
                >
                  <div className="font-semibold text-[11px]">Blank</div>
                  <div className="border border-slate-400/70 p-2 text-[9px] text-slate-600 dark:text-slate-400">[Type here]</div>
                </button>
                <button
                  type="button"
                  onClick={() => applyVariant('three-col')}
                  className="w-full text-left border border-slate-300 dark:border-slate-700 rounded-xs p-2 bg-white dark:bg-slate-950 hover:border-[#2b579a] cursor-pointer space-y-1"
                >
                  <div className="font-semibold text-[11px]">Blank (Three Columns)</div>
                  <div className="border border-slate-400/70 p-2 text-[9px] text-slate-600 dark:text-slate-400 flex justify-between">
                    <span>[Type here]</span>
                    <span>[Type here]</span>
                    <span>[Type here]</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => applyVariant('austin')}
                  className="w-full text-left border border-slate-300 dark:border-slate-700 rounded-xs p-2 bg-white dark:bg-slate-950 hover:border-[#2b579a] cursor-pointer space-y-1"
                >
                  <div className="font-semibold text-[11px]">Austin</div>
                  <div className="border-2 border-slate-400/70 p-2 text-[9px] text-[#2b579a] font-semibold">[Document title]</div>
                </button>
                <div className="border-t border-slate-200 dark:border-slate-800 pt-1 space-y-0.5">
                  <button
                    type="button"
                    onClick={() => applyVariant('austin')}
                    className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5 text-sky-600" />
                    <span>{isHeader ? 'More Headers from Office.com' : 'More Footers from Office.com'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyVariant('blank')}
                    className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-slate-600" />
                    <span>{isHeader ? 'Edit Header' : 'Edit Footer'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyVariant('remove')}
                    className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 text-left cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>{isHeader ? 'Remove Header' : 'Remove Footer'}</span>
                  </button>
                </div>
              </div>
            );
          })()}

          {openMenu === 'insertPageNumber' && (
            <div className="relative space-y-0.5 p-0.5">
              {[
                { key: 'top' as const, label: 'Top of Page', action: () => props.onInsertPageNumberVariant('top-center') },
                { key: 'bottom' as const, label: 'Bottom of Page', action: () => props.onInsertPageNumberVariant('bottom-center') },
                { key: 'margins' as const, label: 'Page Margins', action: () => props.onInsertPageNumberVariant('margin-left') },
                { key: 'current' as const, label: 'Current Position', action: () => props.onInsertPageNumberVariant('current') },
              ].map((it) => (
                <div key={it.key}>
                  <button
                    type="button"
                    onMouseEnter={() => setPageNumSub(it.key)}
                    onClick={() => {
                      it.action();
                      setOpenMenu(null);
                    }}
                    className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left cursor-pointer ${
                      pageNumSub === it.key ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{it.label}</span>
                    <ChevronRight className="w-3 h-3 opacity-60" />
                  </button>
                </div>
              ))}

              {/* Adjacent Visual Gallery Flyout for Top / Bottom / Margins */}
              {(pageNumSub === 'top' || pageNumSub === 'bottom') && (
                <div className="mt-1 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-950 p-2 space-y-2 shadow-lg">
                  <div className="text-[10.5px] font-semibold text-slate-700 dark:text-slate-200">Simple</div>
                  {(
                    [
                      { title: 'Plain Number 1', align: 'text-left', variant: pageNumSub === 'top' ? 'top-left' : 'bottom-left' },
                      { title: 'Plain Number 2', align: 'text-center', variant: pageNumSub === 'top' ? 'top-center' : 'bottom-center' },
                      { title: 'Plain Number 3', align: 'text-right', variant: pageNumSub === 'top' ? 'top-right' : 'bottom-right' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => {
                        props.onInsertPageNumberVariant(item.variant);
                        setOpenMenu(null);
                      }}
                      className="w-full text-left group cursor-pointer"
                    >
                      <div className="text-[10px] font-medium mb-0.5">{item.title}</div>
                      <div className={`border-x border-t border-slate-400 px-3 py-2 text-[10px] font-bold group-hover:border-[#2b579a] group-hover:bg-sky-50/40 ${item.align}`}>
                        1
                      </div>
                    </button>
                  ))}
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-1 text-[10px] text-slate-500">
                    More Page Numbers from Office.com
                  </div>
                </div>
              )}

              {pageNumSub === 'margins' && (
                <div className="mt-1 border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-950 p-2 space-y-2 shadow-lg">
                  <div className="text-[10.5px] font-semibold text-slate-700 dark:text-slate-200">Page X</div>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { label: 'Accent Bar, Left', variant: 'margin-left' as const, badgePos: 'top-1 left-1' },
                        { label: 'Accent Bar, Right', variant: 'margin-right' as const, badgePos: 'top-1 right-1' },
                        { label: 'Vertical, Left', variant: 'margin-vert-left' as const, badgePos: 'bottom-1 left-1' },
                        { label: 'Vertical, Right', variant: 'margin-vert-right' as const, badgePos: 'bottom-1 right-1' },
                      ]
                    ).map((m) => (
                      <button
                        key={m.label}
                        type="button"
                        onClick={() => {
                          props.onInsertPageNumberVariant(m.variant);
                          setOpenMenu(null);
                        }}
                        className="flex flex-col items-center gap-1 cursor-pointer group"
                      >
                        <span className="relative w-full h-14 border border-slate-500 bg-white dark:bg-slate-900 group-hover:border-[#2b579a]">
                          <span className={`absolute ${m.badgePos} text-[7px] font-bold text-[#2b579a]`}>Page | 1</span>
                        </span>
                        <span className="text-[9.5px] text-center leading-tight">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-slate-200 dark:border-slate-800 pt-1 space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenInsertModal('pageNumFormat');
                  }}
                  className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Format Page Numbers...
                </button>
                <button
                  type="button"
                  onClick={() => {
                    props.onInsertPageNumberVariant('remove');
                    setOpenMenu(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 cursor-pointer"
                >
                  Remove Page Numbers
                </button>
              </div>
            </div>
          )}

          {openMenu === 'insertTextBox' && (
            <div className="space-y-2 p-1 max-h-80 overflow-y-auto">
              <div className="text-[10.5px] font-semibold text-slate-700 dark:text-slate-200 px-1">Built-in</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'simple' as const, label: 'Simple Text Box', preview: 'border border-slate-400 p-1 text-[7px] text-center' },
                  { id: 'austin-quote' as const, label: 'Austin Quote', preview: 'border-y-2 border-[#2b579a] py-1 text-[7px] text-[#2b579a]' },
                  { id: 'austin-sidebar' as const, label: 'Austin Sidebar', preview: 'ml-auto w-7 h-14 border-t-4 border-[#1e3a5f] bg-slate-100 p-0.5 text-[6px]' },
                  { id: 'banded-quote' as const, label: 'Banded Quote', preview: 'border-t-4 border-[#5b9bd5] pt-1 text-[7px]' },
                  { id: 'banded-sidebar' as const, label: 'Banded Sidebar', preview: 'ml-auto w-7 h-14 bg-[#5b9bd5]/80 text-white p-0.5 text-[6px]' },
                  { id: 'facet-quote' as const, label: 'Facet Quote', preview: 'bg-gradient-to-br from-sky-100 to-white border border-sky-300 p-1 text-[7px]' },
                ].map((tb) => (
                  <button
                    key={tb.id}
                    type="button"
                    onClick={() => {
                      props.onInsertTextBoxVariant(tb.id);
                      setOpenMenu(null);
                    }}
                    className="flex flex-col items-center gap-1 group cursor-pointer"
                  >
                    <span className="w-full h-24 border border-slate-400/80 bg-white dark:bg-slate-950 group-hover:border-[#2b579a] p-2 flex flex-col justify-center">
                      <span className={tb.preview}>Sample quote or callout</span>
                    </span>
                    <span className="text-[10.5px] text-center leading-tight">{tb.label}</span>
                  </button>
                ))}
              </div>
              <div className="border-t border-slate-200 dark:border-slate-800 pt-1 space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    props.onInsertTextBoxVariant('draw');
                    setOpenMenu(null);
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <span className="w-3.5 h-3.5 border border-[#2b579a] text-[#2b579a] text-[9px] font-bold flex items-center justify-center">A</span>
                  <span>Draw Text Box</span>
                </button>
              </div>
            </div>
          )}

          {openMenu === 'insertEquation' && (
            <div className="space-y-1.5 p-1 max-h-80 overflow-y-auto">
              <div className="text-[10.5px] font-semibold text-slate-700 dark:text-slate-200 px-1">Built-In</div>
              {[
                { title: 'Area of Circle', eq: 'A = πr²' },
                { title: 'Binomial Theorem', eq: '(x + a)ⁿ = ∑ C(n,k) xᵏ aⁿ⁻ᵏ' },
                { title: 'Expansion of a Sum', eq: '(1 + x)ⁿ = 1 + nx/1! + n(n − 1)x²/2! + ⋯' },
                { title: 'Quadratic Formula', eq: 'x = (−b ± √(b² − 4ac)) / 2a' },
              ].map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    props.onInsertEquationFormula(item.title, item.eq);
                    setOpenMenu(null);
                  }}
                  className="w-full text-left border border-slate-300 dark:border-slate-700 rounded-xs p-2 bg-white dark:bg-slate-950 hover:border-[#2b579a] cursor-pointer space-y-1"
                >
                  <div className="font-semibold text-[11px]">{item.title}</div>
                  <div className="font-serif italic text-[13px] text-slate-800 dark:text-slate-100">{item.eq}</div>
                </button>
              ))}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-1 space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    props.onInsertEquationFormula('Equation Field', 'f(x) = ∫ a·xⁿ dx');
                    props.onSelectTab('equation');
                    setOpenMenu(null);
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <span className="font-serif text-sm">π</span>
                  <span>Insert New Equation</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenInsertModal('inkEquation');
                  }}
                  className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5 text-[#2b579a]" />
                  <span>Ink Equation</span>
                </button>
              </div>
            </div>
          )}

          {openMenu === 'insertSymbol' && (
            <div className="space-y-1 p-0.5">
              <div className="grid grid-cols-5 gap-1">
                {[':', ']', '[', '€', '£', '¥', '©', '®', '™', '±', '≠', '≤', '≥', '÷', '×', '∞', 'μ', 'α', 'β', 'π'].map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      props.onExec('insertText', sym);
                      setOpenMenu(null);
                    }}
                    className="h-8 rounded-xs hover:bg-[#cce4f7] dark:hover:bg-[#2b579a]/40 border border-transparent hover:border-[#0078d7] font-serif text-[16px] flex items-center justify-center cursor-pointer"
                  >
                    {sym}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  props.onOpenInsertModal('moreSymbols');
                }}
                className="w-full flex items-center gap-2 px-2 py-1.5 border-t border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-left cursor-pointer font-medium"
              >
                <span className="font-serif text-base">Ω</span>
                <span>More Symbols...</span>
              </button>
            </div>
          )}

          {openMenu === 'eqConvert' && (
            <div className="space-y-0.5">
              {[
                { label: 'Current - Professional', mode: 'unicode' as const },
                { label: 'Current - Linear', mode: 'text' as const },
                { label: 'All - LaTeX Format', mode: 'latex' as const },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    setEqConvertMode(opt.mode);
                    setOpenMenu(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {openMenu === 'eqStruct' && (
            <div className="space-y-1 p-1">
              <div className="text-[10.5px] font-semibold capitalize text-slate-600 dark:text-slate-300 px-1">
                {eqStructKind} Templates
              </div>
              <div className="grid grid-cols-2 gap-1">
                {(
                  {
                    fraction: [
                      { lbl: 'Stacked (x/y)', val: eqConvertMode === 'latex' ? '\\frac{x}{y}' : ' (x / y) ' },
                      { lbl: 'Derivative (dy/dx)', val: eqConvertMode === 'latex' ? '\\frac{dy}{dx}' : ' (dy / dx) ' },
                      { lbl: 'Half (½)', val: ' ½ ' },
                      { lbl: 'Skewed (a⁄b)', val: ' a⁄b ' },
                    ],
                    script: [
                      { lbl: 'Superscript (eˣ)', val: eqConvertMode === 'latex' ? 'e^{x}' : ' eˣ ' },
                      { lbl: 'Subscript (xₙ)', val: eqConvertMode === 'latex' ? 'x_{n}' : ' xₙ ' },
                      { lbl: 'Squared (x²)', val: ' x² ' },
                      { lbl: 'Sub & Sup (xᵢ²)', val: ' xᵢ² ' },
                    ],
                    radical: [
                      { lbl: 'Square Root (√x)', val: eqConvertMode === 'latex' ? '\\sqrt{x}' : ' √(x) ' },
                      { lbl: 'Cube Root (∛x)', val: ' ∛(x) ' },
                      { lbl: 'Nth Root (ⁿ√x)', val: eqConvertMode === 'latex' ? '\\sqrt[n]{x}' : ' ⁿ√(x) ' },
                      { lbl: 'Quadratic Discr.', val: ' √(b² − 4ac) ' },
                    ],
                    integral: [
                      { lbl: 'Indefinite (∫)', val: ' ∫ f(x) dx ' },
                      { lbl: 'Definite (∫ₐᵇ)', val: eqConvertMode === 'latex' ? '\\int_{a}^{b} f(x)dx' : ' ∫ₐᵇ f(x) dx ' },
                      { lbl: 'Double (∬)', val: ' ∬ f(x,y) dA ' },
                      { lbl: 'Contour (∮)', val: ' ∮ E · dℓ ' },
                    ],
                    largeop: [
                      { lbl: 'Summation (∑)', val: eqConvertMode === 'latex' ? '\\sum_{i=1}^{n} x_i' : ' ∑ᵢ₌₁ⁿ xᵢ ' },
                      { lbl: 'Product (∏)', val: ' ∏ᵢ₌₁ⁿ xᵢ ' },
                      { lbl: 'Union (⋃)', val: ' ⋃ᵢ₌₁ⁿ Aᵢ ' },
                      { lbl: 'Intersection (⋂)', val: ' ⋂ᵢ₌₁ⁿ Aᵢ ' },
                    ],
                    bracket: [
                      { lbl: 'Parentheses (x)', val: ' (x) ' },
                      { lbl: 'Brackets [x]', val: ' [x] ' },
                      { lbl: 'Braces {x}', val: ' {x} ' },
                      { lbl: 'Absolute |x|', val: ' |x| ' },
                    ],
                    function: [
                      { lbl: 'sin θ', val: ' sin(θ) ' },
                      { lbl: 'cos θ', val: ' cos(θ) ' },
                      { lbl: 'tan θ', val: ' tan(θ) ' },
                      { lbl: 'arcsin x', val: ' arcsin(x) ' },
                    ],
                    accent: [
                      { lbl: 'Mean (x̄)', val: ' x̄ ' },
                      { lbl: 'Hat (x̂)', val: ' x̂ ' },
                      { lbl: 'Dot (ẋ)', val: ' ẋ ' },
                      { lbl: 'Vector (x⃗)', val: ' x⃗ ' },
                    ],
                    limlog: [
                      { lbl: 'Limit (n→∞)', val: eqConvertMode === 'latex' ? '\\lim_{n\\to\\infty} a_n' : ' limₙ→∞ (aₙ) ' },
                      { lbl: 'Log₁₀(x)', val: ' log₁₀(x) ' },
                      { lbl: 'Natural Log (ln)', val: ' ln(x) ' },
                      { lbl: 'Max / Min', val: ' max(a, b) ' },
                    ],
                    operator: [
                      { lbl: 'Delta (Δ)', val: ' Δy / Δx ' },
                      { lbl: 'Assign (:=)', val: ' y := f(x) ' },
                      { lbl: 'Approx (≈)', val: ' π ≈ 3.14159 ' },
                      { lbl: 'Implies (⇒)', val: ' P ⇒ Q ' },
                    ],
                    matrix: [
                      { lbl: '2×2 Matrix', val: '[ a  b ; c  d ]' },
                      { lbl: '2×2 Identity', val: '[ 1  0 ; 0  1 ]' },
                      { lbl: '3×3 Matrix', val: '[ a  b  c ; d  e  f ; g  h  i ]' },
                      { lbl: 'Column Vector', val: '[ x₁ ; x₂ ; x₃ ]' },
                    ],
                  }[eqStructKind]
                ).map((tpl) => (
                  <button
                    key={tpl.lbl}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      props.onExec('insertText', tpl.val);
                      setOpenMenu(null);
                    }}
                    className="p-1.5 border border-slate-200 dark:border-slate-700 rounded hover:border-[#2b579a] hover:bg-sky-50/40 dark:hover:bg-slate-800 text-left cursor-pointer"
                  >
                    <div className="font-serif text-[12px] text-[#2b579a] dark:text-sky-300">{tpl.val.trim()}</div>
                    <div className="text-[9.5px] text-slate-500">{tpl.lbl}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
