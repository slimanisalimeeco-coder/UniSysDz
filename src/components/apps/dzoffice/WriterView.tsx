import React, { useEffect, useRef, useState } from 'react';
import { BookCheck, BookMarked, BookOpen, FileText, Globe, HelpCircle, Minus, Plus, Scan, Trash2, UserCheck, X } from 'lucide-react';
import { Language } from '../../../types/os';
import { InsertSnippetKind, RibbonTabId, WriterRibbon } from './WriterRibbon';
import { FileBackstageView } from './FileBackstageView';
import { ParagraphModal } from './ParagraphModal';
import {
  BookmarkModal,
  ChartSpec,
  CustomTableModal,
  InkEquationModal,
  InsertChartModal,
  InsertHyperlinkModal,
  Models3DModal,
  MoreSymbolsModal,
  PageNumberConfig,
  PageNumberFormatModal,
  StockImagesModal,
} from './InsertDialogs';
import {
  AltTextModal,
  BorderPresetKind,
  DEFAULT_PICTURE_STATE,
  PLAIN_TABLE_STYLES,
  PictureFormatState,
  PictureStylePreset,
  TableFormulaModal,
  TablePropertiesModal,
  TableStyleOptions,
  TableStylePreset,
} from './ContextualRibbons';
import {
  DEFAULT_RECENT_DOCS,
  populateTemplateIntoElement,
  RecentWorkspaceDoc,
  STORAGE_KEY_RECENT_DOCS,
} from './officeTemplates';
import {
  DEFAULT_WORD_OPTIONS,
  STORAGE_KEY_WORD_OPTIONS,
  WordOptionsModal,
  WordOptionsState,
} from './WordOptionsModal';
import {
  COLOR_SCHEMES,
  ColorSchemeId,
  DEFAULT_LAYOUT,
  DESIGN_EFFECTS,
  DESIGN_THEMES,
  DesignEffectId,
  DesignState,
  DesignThemeId,
  FONT_PAIRINGS,
  FontPairingId,
  INITIAL_RECIPIENTS,
  LayoutState,
  MARGIN_OPTIONS,
  MailRecipient,
  PAGE_BORDERS,
  PAGE_COLORS,
  PAGE_SIZE_OPTIONS,
  PARAGRAPH_SPACINGS,
  PageBgId,
  PageBorderId,
  ParagraphSpacingId,
  STORAGE_KEY_DESIGN_DEFAULT,
  STYLE_SETS,
  StyleSetId,
} from './designPresets';

const DEFAULT_DESIGN: DesignState = {
  themeId: 'office',
  styleSetId: 'basic',
  colorSchemeId: 'office',
  fontPairingId: 'calibri',
  paragraphSpacingId: 'default',
  effectId: 'office',
  pageBorderId: 'none',
  pageBg: 'white',
  watermark: '',
};

interface ZoteroRef {
  id: string;
  author: string;
  year: string;
  title: string;
  venue: string;
}

interface WriterViewProps {
  lang: Language;
  onToggleRustPanel: () => void;
}

const STORAGE_KEY_HTML = 'dzoffice_writer_html_v2';
const STORAGE_KEY_ZOTERO = 'dzoffice_zotero_refs_v1';

const INITIAL_REFS: ZoteroRef[] = [
  {
    id: 'ref-1',
    author: 'Slimani, S.',
    year: '2026',
    title: 'UniSysDz: Independent Rust Userland on Linux 6.12 LTS',
    venue: 'UniSysDz Technical Reports',
  },
  {
    id: 'ref-2',
    author: 'Klabnik, S. & Nichols, C.',
    year: '2023',
    title: 'The Rust Programming Language',
    venue: 'No Starch Press',
  },
];

const INITIAL_LINES: Array<{ tag: 'h1' | 'p' | 'li'; text: string }> = [
  { tag: 'h1', text: 'UniSysDz Technical Brief' },
  {
    tag: 'p',
    text: 'DzOffice Writer is a Microsoft Word–inspired document editor written in pure Rust and hosted inside unisysdz-apps.',
  },
  {
    tag: 'li',
    text: 'Full 12-tab Ribbon interface (File, Home, Insert, Draw, Design, Layout, References, Mailings, Review, View, Zotero, Help)',
  },
  {
    tag: 'li',
    text: 'Rich text formatting, Arabic RTL / English LTR direction, Undo/Redo history, AutoSave toggle, Find & Replace, and ink drawing',
  },
  {
    tag: 'li',
    text: 'Built-in Zotero reference manager with APA, IEEE, and MLA citation insertion',
  },
];

const ALLOWED_TAGS = new Set([
  'P', 'DIV', 'BR', 'SPAN', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE',
  'SUB', 'SUP', 'H1', 'H2', 'H3', 'H4', 'UL', 'OL', 'LI', 'BLOCKQUOTE',
  'HR', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'FONT', 'MARK',
  'IMG', 'A',
]);

const SVG_TAGS = new Set([
  'SVG', 'PATH', 'RECT', 'CIRCLE', 'ELLIPSE', 'LINE', 'POLYGON', 'POLYLINE', 'G', 'TEXT',
]);

const SAFE_ATTRS = [
  'color', 'face', 'size', 'dir', 'align', 'alt', 'id', 'title', 'target', 'rel',
  'colspan', 'rowspan', 'data-comment', 'data-note', 'data-caption',
  'data-dz-header', 'data-dz-footer', 'data-dz-pagenum', 'data-bookmark',
  'viewBox', 'width', 'height', 'd', 'x', 'y', 'x1', 'y1', 'x2', 'y2',
  'cx', 'cy', 'r', 'rx', 'ry', 'points', 'fill', 'opacity', 'stroke', 'stroke-width',
  'stroke-dasharray', 'text-anchor', 'font-size', 'font-weight', 'font-family', 'transform',
];

function sanitizeNode(node: Node): Node | null {
  if (node.nodeType === Node.TEXT_NODE) {
    return document.createTextNode(node.textContent || '');
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  const el = node as HTMLElement;
  const upperTag = el.tagName.toUpperCase();
  const isSvg = SVG_TAGS.has(upperTag);
  if (!ALLOWED_TAGS.has(upperTag) && !isSvg) {
    const frag = document.createDocumentFragment();
    for (const child of Array.from(el.childNodes)) {
      const clean = sanitizeNode(child);
      if (clean) frag.appendChild(clean);
    }
    return frag;
  }
  const cleanEl = isSvg
    ? document.createElementNS('http://www.w3.org/2000/svg', el.tagName.toLowerCase())
    : document.createElement(el.tagName.toLowerCase());
  const styleAttr = el.getAttribute('style');
  if (styleAttr && !/url\s*\(|expression\s*\(/i.test(styleAttr)) {
    cleanEl.setAttribute('style', styleAttr);
  }
  for (const attr of SAFE_ATTRS) {
    const val = el.getAttribute(attr);
    if (val) cleanEl.setAttribute(attr, val);
  }
  if (upperTag === 'IMG') {
    const src = el.getAttribute('src') || '';
    if (src.startsWith('data:image/') || src.startsWith('https://')) {
      cleanEl.setAttribute('src', src);
    } else {
      return null;
    }
  }
  if (upperTag === 'A') {
    const href = el.getAttribute('href') || '';
    if (
      href.startsWith('https://') ||
      href.startsWith('http://') ||
      href.startsWith('#') ||
      href.startsWith('mailto:')
    ) {
      cleanEl.setAttribute('href', href);
    }
  }
  for (const child of Array.from(el.childNodes)) {
    const cleanChild = sanitizeNode(child);
    if (cleanChild) cleanEl.appendChild(cleanChild);
  }
  return cleanEl;
}

function downloadBlob(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

export const WriterView: React.FC<WriterViewProps> = ({ lang, onToggleRustPanel }) => {
  const isAr = lang === 'ar';
  const editorRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const drawingRef = useRef(false);
  const [pageIds, setPageIds] = useState<string[]>(['page-1']);
  const pageIdsRef = useRef<string[]>(['page-1']);
  const [activePageIdx, setActivePageIdx] = useState(0);
  const activePageIdxRef = useRef(0);
  const pageBodyRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pageRefHandlersRef = useRef<Record<string, (el: HTMLDivElement | null) => void>>({});
  const manualBreakPageIdsRef = useRef<Set<string>>(new Set());
  const pendingPageNodesRef = useRef<Record<string, Node[]>>({});
  const pendingFocusPageIdRef = useRef<string | null>(null);
  const layoutDimsRef = useRef<{ maxContentHeightPx: number; viewMode: string }>({
    maxContentHeightPx: 680,
    viewMode: 'print',
  });

  const getAllPageBodies = (): HTMLDivElement[] =>
    pageIdsRef.current
      .map((id) => pageBodyRefs.current[id])
      .filter((el): el is HTMLDivElement => Boolean(el));

  const getDocInnerText = (): string =>
    getAllPageBodies()
      .map((b) => b.innerText || '')
      .join('\n');

  const getDocHtml = (): string =>
    pageIdsRef.current
      .map((id, idx) => {
        const body = pageBodyRefs.current[id];
        const html = body ? body.innerHTML : '';
        if (idx === 0) return html;
        const isManual =
          manualBreakPageIdsRef.current.has(id) || body?.dataset.manualBreak === 'true';
        const sep = isManual
          ? '<hr data-dz-page-break="true" data-dz-manual-break="true" />'
          : '<hr data-dz-page-break="true" />';
        return `${sep}${html}`;
      })
      .join('');
  const [toolMessage, setToolMessage] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<RibbonTabId>('home');
  const [backstageOpen, setBackstageOpen] = useState(false);
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [wordOptions, setWordOptions] = useState<WordOptionsState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_WORD_OPTIONS);
      return saved ? { ...DEFAULT_WORD_OPTIONS, ...(JSON.parse(saved) as Partial<WordOptionsState>) } : DEFAULT_WORD_OPTIONS;
    } catch {
      return DEFAULT_WORD_OPTIONS;
    }
  });
  const [docTitle, setDocTitle] = useState('UniSysDz_Document');
  const [fontFamily, setFontFamily] = useState('Calibri (Body)');
  const [fontSize, setFontSize] = useState(12);
  const [fontColor, setFontColor] = useState('#dc2626');
  const [highlightColor, setHighlightColor] = useState('#fef08a');
  const [lineSpacing, setLineSpacing] = useState(1.5);
  const [rtl, setRtl] = useState(isAr);
  const [showMarks, setShowMarks] = useState(false);
  const [showRuler, setShowRuler] = useState(true);
  const [showFind, setShowFind] = useState(false);
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');

  const [drawMode, setDrawMode] = useState(false);
  const [drawColor, setDrawColor] = useState('#2563eb');
  const [designState, setDesignState] = useState<DesignState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DESIGN_DEFAULT);
      return saved ? { ...DEFAULT_DESIGN, ...(JSON.parse(saved) as Partial<DesignState>) } : DEFAULT_DESIGN;
    } catch {
      return DEFAULT_DESIGN;
    }
  });
  const [layoutState, setLayoutState] = useState<LayoutState>(DEFAULT_LAYOUT);
  const [showSelectionPane, setShowSelectionPane] = useState(false);
  const [outlineItems, setOutlineItems] = useState<Array<{ idx: number; tag: string; label: string }>>([]);
  const [zoom, setZoom] = useState(100);
  const [viewMode, setViewMode] = useState<'read' | 'print' | 'web' | 'outline' | 'draft'>('print');
  const [focusMode, setFocusMode] = useState(false);
  const [immersiveReader, setImmersiveReader] = useState(false);
  const [pageMovement, setPageMovement] = useState<'vertical' | 'side'>('vertical');
  const [showGridlines, setShowGridlines] = useState(false);
  const [showNavPane, setShowNavPane] = useState(false);
  const [splitWindow, setSplitWindow] = useState(false);
  const [isReadingAloud, setIsReadingAloud] = useState(false);
  const [showComments, setShowComments] = useState(true);
  const [markupMode, setMarkupMode] = useState<'simple' | 'all' | 'none' | 'original'>('simple');
  const [showReviewingPane, setShowReviewingPane] = useState(false);
  const [trackChanges, setTrackChanges] = useState(false);
  const [docProtected, setDocProtected] = useState(false);
  const [hideInk, setHideInk] = useState(false);
  const [commentList, setCommentList] = useState<string[]>([]);
  const [activeCommentIdx, setActiveCommentIdx] = useState(0);
  const [helpSection, setHelpSection] = useState<'overview' | 'support' | 'feedback' | 'training' | 'mobile' | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [formatPainterActive, setFormatPainterActive] = useState(false);
  const [showParagraphModal, setShowParagraphModal] = useState(false);
  const [activeInsertModal, setActiveInsertModal] = useState<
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
    | null
  >(null);
  const [pageNumberConfig, setPageNumberConfig] = useState<PageNumberConfig>({
    format: '1, 2, 3, ...',
    includeChapter: false,
    chapterStyle: 'Heading 1',
    separator: '-',
    startMode: 'continue',
    startAt: 1,
  });
  const lastPageNumPlacementRef = useRef<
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
  >('bottom-center');
  const [hyperlinkSeedText, setHyperlinkSeedText] = useState('');
  // Contextual Table & Picture state
  const selectedTableRef = useRef<HTMLTableElement | null>(null);
  const selectedCellRef = useRef<HTMLTableCellElement | null>(null);
  const selectedImgRef = useRef<HTMLImageElement | null>(null);
  const [tableStyleOpts, setTableStyleOpts] = useState<TableStyleOptions>({
    headerRow: true,
    firstColumn: true,
    totalRow: false,
    lastColumn: false,
    bandedRows: true,
    bandedColumns: false,
  });
  const [activeTableStyleId, setActiveTableStyleId] = useState<string>('plain-grid');
  const [tablePenColor, setTablePenColor] = useState('#0f172a');
  const [tablePenWidthPt, setTablePenWidthPt] = useState('0.5');
  const [tablePenStyle, setTablePenStyle] = useState<'solid' | 'dashed' | 'dotted' | 'double'>('solid');
  const [borderPainterActive, setBorderPainterActive] = useState(false);
  const [tableCellHeightCm, setTableCellHeightCm] = useState(0.51);
  const [tableCellWidthCm, setTableCellWidthCm] = useState(3.2);
  const [picState, setPicState] = useState<PictureFormatState>(DEFAULT_PICTURE_STATE);
  const [selectedPicSrc, setSelectedPicSrc] = useState<string | null>(null);
  const [showAltTextModal, setShowAltTextModal] = useState(false);
  const [showFormulaModal, setShowFormulaModal] = useState(false);
  const [showTablePropsModal, setShowTablePropsModal] = useState(false);
  const [rulerTabMode, setRulerTabMode] = useState<'L' | '⊥' | '⅃' | '⊥.'>('L');
  const [macroRecording, setMacroRecording] = useState(false);
  const [recentDocs, setRecentDocs] = useState<RecentWorkspaceDoc[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_RECENT_DOCS);
      return saved ? (JSON.parse(saved) as RecentWorkspaceDoc[]) : DEFAULT_RECENT_DOCS;
    } catch {
      return DEFAULT_RECENT_DOCS;
    }
  });

  const refreshOutline = () => {
    const allBodies = getAllPageBodies();
    if (allBodies.length === 0) return;
    const items: Array<{ idx: number; tag: string; label: string }> = [];
    let counter = 0;
    allBodies.forEach((el) => {
      Array.from(el.children).forEach((child) => {
        items.push({
          idx: counter++,
          tag: child.tagName.toLowerCase(),
          label: (child.textContent || '').trim().slice(0, 36) || (child.tagName === 'IMG' ? 'Image' : child.tagName === 'TABLE' ? 'Table' : 'Block'),
        });
      });
    });
    setOutlineItems(items);
  };

  const applyParagraphLayoutToDom = (next: LayoutState) => {
    const bodies = getAllPageBodies();
    if (bodies.length === 0) return;
    const computedLh =
      next.lineSpacingMode === 'single'
        ? '1.05'
        : next.lineSpacingMode === '1.5'
        ? '1.5'
        : next.lineSpacingMode === 'double'
        ? '2'
        : String(next.lineSpacingAt || lineSpacing);
    bodies.forEach((el) => {
      el.querySelectorAll<HTMLElement>('p,li,blockquote').forEach((node) => {
        node.style.marginTop = `${next.spaceBeforePt}pt`;
        node.style.marginBottom = `${next.spaceAfterPt}pt`;
        node.style.paddingLeft = `${next.indentLeftCm}cm`;
        node.style.paddingRight = `${next.indentRightCm}cm`;
        node.style.textAlign = next.alignment === 'justify' ? 'justify' : next.alignment;
        node.style.lineHeight = computedLh;
        node.style.textIndent =
          next.specialIndent === 'firstline'
            ? `${next.specialByCm}cm`
            : next.specialIndent === 'hanging'
            ? `-${next.specialByCm}cm`
            : '0';
        node.style.breakInside = next.keepLinesTogether ? 'avoid' : '';
        node.style.breakBefore = next.pageBreakBefore ? 'page' : '';
      });
    });
  };

  const handleUpdateLayout = (patch: Partial<LayoutState>, notice?: string) => {
    setLayoutState((prev) => {
      const next = { ...prev, ...patch };
      applyParagraphLayoutToDom(next);
      return next;
    });
    if (notice) showNotice(notice);
  };

  const handleInsertBreak = (kind: 'pagebreak' | 'columnbreak' | 'sectionbreak') => {
    if (kind === 'pagebreak' || kind === 'sectionbreak') {
      insertNewPageAfterActive(kind === 'sectionbreak');
      refreshOutline();
      return;
    }
    const pb = document.createElement('div');
    pb.style.borderTop = '2px dashed #94a3b8';
    pb.style.margin = '18px 0';
    pb.style.paddingTop = '4px';
    pb.style.textAlign = 'center';
    pb.style.fontSize = '10px';
    pb.style.color = '#64748b';
    pb.textContent = '— Column Break —';
    appendBlock(pb);
    refreshOutline();
  };

  const pageBg = designState.pageBg;
  const watermark = designState.watermark;
  const setPageBg = (bg: PageBgId) => setDesignState((prev) => ({ ...prev, pageBg: bg }));
  const setWatermark = (w: string) => setDesignState((prev) => ({ ...prev, watermark: w }));

  const [autoSave, setAutoSave] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const [showZotero, setShowZotero] = useState(false);
  const [citationStyle, setCitationStyle] = useState<'APA' | 'IEEE' | 'MLA' | 'Chicago' | 'Harvard'>('APA');
  const [citationProvider, setCitationProvider] = useState<'Zotero' | 'Mendeley' | 'Built-in'>('Zotero');
  const [refs, setRefs] = useState<ZoteroRef[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ZOTERO);
      return saved ? (JSON.parse(saved) as ZoteroRef[]) : INITIAL_REFS;
    } catch {
      return INITIAL_REFS;
    }
  });
  const [newRefAuthor, setNewRefAuthor] = useState('');
  const [newRefTitle, setNewRefTitle] = useState('');
  const [newRefYear, setNewRefYear] = useState('2026');

  const [mailRecipients, setMailRecipients] = useState<MailRecipient[]>(() => {
    try {
      const saved = localStorage.getItem('dzoffice_mail_recipients_v1');
      return saved ? (JSON.parse(saved) as MailRecipient[]) : INITIAL_RECIPIENTS;
    } catch {
      return INITIAL_RECIPIENTS;
    }
  });
  const [showRecipientsPane, setShowRecipientsPane] = useState(false);
  const [highlightMergeFields, setHighlightMergeFields] = useState(false);
  const [previewMergeResults, setPreviewMergeResults] = useState(false);
  const [activeRecipientIdx, setActiveRecipientIdx] = useState(0);
  const mergeTemplateHtmlRef = useRef<string | null>(null);
  const [recSearch, setRecSearch] = useState('');
  const [newRecFirst, setNewRecFirst] = useState('');
  const [newRecLast, setNewRecLast] = useState('');
  const [newRecOrg, setNewRecOrg] = useState('');
  const [newRecCity, setNewRecCity] = useState('');
  const [newRecEmail, setNewRecEmail] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('dzoffice_mail_recipients_v1', JSON.stringify(mailRecipients));
    } catch {
      // ignore storage errors
    }
  }, [mailRecipients]);

  const updateMetrics = () => {
    const text = getDocInnerText();
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    setWordCount(words);
    setCharCount(text.replace(/\n/g, '').length);
  };

  const placeCaretInNode = (node: Node, atEnd = false) => {
    try {
      const sel = window.getSelection();
      if (!sel) return;
      const range = document.createRange();
      range.selectNodeContents(node);
      range.collapse(!atEnd);
      sel.removeAllRanges();
      sel.addRange(range);
    } catch {
      // ignore selection edge cases
    }
  };

  const normalizeDirectInlineNodes = (body: HTMLDivElement) => {
    const children = Array.from(body.childNodes);
    for (const ch of children) {
      if (ch.nodeType === Node.TEXT_NODE && (ch.textContent || '').length > 0) {
        const p = document.createElement('p');
        body.insertBefore(p, ch);
        p.appendChild(ch);
      } else if (ch.nodeType === Node.ELEMENT_NODE && (ch as HTMLElement).tagName === 'BR') {
        const p = document.createElement('p');
        body.insertBefore(p, ch);
        p.appendChild(ch);
      }
    }
  };

  const reflowFromPage = (startIdx: number, depth = 0) => {
    if (depth > 14) return;
    const { maxContentHeightPx, viewMode: vm } = layoutDimsRef.current;
    if (vm !== 'print') return;
    const ids = pageIdsRef.current;
    if (startIdx < 0 || startIdx >= ids.length) return;
    const body = pageBodyRefs.current[ids[startIdx]];
    if (!body) return;

    normalizeDirectInlineNodes(body);

    if (body.scrollHeight > maxContentHeightPx && body.childNodes.length > 1) {
      const sel = window.getSelection();
      const anchorNode = sel?.anchorNode || null;
      const overflowNodes: Node[] = [];
      let caretMoved = false;

      while (body.scrollHeight > maxContentHeightPx && body.childNodes.length > 1) {
        const tail = body.lastChild;
        if (!tail) break;
        if (anchorNode && (tail === anchorNode || tail.contains(anchorNode))) {
          caretMoved = true;
        }
        body.removeChild(tail);
        overflowNodes.unshift(tail);
      }

      if (overflowNodes.length === 0) return;

      const nextIdx = startIdx + 1;
      if (nextIdx < ids.length) {
        const nextId = ids[nextIdx];
        const nextBody = pageBodyRefs.current[nextId];
        if (nextBody) {
          for (let k = overflowNodes.length - 1; k >= 0; k--) {
            nextBody.prepend(overflowNodes[k]);
          }
          if (caretMoved) {
            nextBody.focus();
            placeCaretInNode(overflowNodes[0], false);
            editorRef.current = nextBody;
            activePageIdxRef.current = nextIdx;
            setActivePageIdx(nextIdx);
            nextBody.parentElement?.scrollIntoView({ behavior: 'auto', block: 'nearest' });
          }
          reflowFromPage(nextIdx, depth + 1);
        } else {
          pendingPageNodesRef.current[nextId] = [
            ...overflowNodes,
            ...(pendingPageNodesRef.current[nextId] || []),
          ];
          if (caretMoved) {
            pendingFocusPageIdRef.current = nextId;
            activePageIdxRef.current = nextIdx;
            setActivePageIdx(nextIdx);
          }
        }
      } else {
        const newId = `page-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        pendingPageNodesRef.current[newId] = overflowNodes;
        if (caretMoved) {
          pendingFocusPageIdRef.current = newId;
          activePageIdxRef.current = nextIdx;
          setActivePageIdx(nextIdx);
        }
        const nextIds = [...ids, newId];
        pageIdsRef.current = nextIds;
        setPageIds(nextIds);
      }
      return;
    }

    // Pull content back up when layout gets larger (unless next page is an intentional break/blank page)
    const nextIdx = startIdx + 1;
    if (nextIdx < ids.length) {
      const nextId = ids[nextIdx];
      const nextBody = pageBodyRefs.current[nextId];
      const isManualNext =
        manualBreakPageIdsRef.current.has(nextId) || nextBody?.dataset.manualBreak === 'true';
      if (nextBody && !isManualNext) {
        while (nextBody.firstChild) {
          const candidate = nextBody.firstChild;
          body.appendChild(candidate);
          if (body.scrollHeight > maxContentHeightPx) {
            body.removeChild(candidate);
            nextBody.prepend(candidate);
            break;
          }
        }
        if ((nextBody.innerText || '').trim() === '' && nextBody.children.length === 0 && ids.length > 1) {
          const trimmed = ids.filter((id) => id !== nextId);
          pageIdsRef.current = trimmed;
          setPageIds(trimmed);
          if (activePageIdxRef.current >= trimmed.length) {
            activePageIdxRef.current = trimmed.length - 1;
            setActivePageIdx(trimmed.length - 1);
          }
        }
      }
    }
  };

  const reflowAllPages = () => {
    for (let i = 0; i < pageIdsRef.current.length; i++) {
      reflowFromPage(i, 0);
    }
  };

  const getPageBodyRefCallback = (pid: string) => {
    if (!pageRefHandlersRef.current[pid]) {
      pageRefHandlersRef.current[pid] = (el: HTMLDivElement | null) => {
        pageBodyRefs.current[pid] = el;
        if (!el) return;
        const pIdx = pageIdsRef.current.indexOf(pid);
        if (pIdx === activePageIdxRef.current) editorRef.current = el;

        if (manualBreakPageIdsRef.current.has(pid)) {
          el.dataset.manualBreak = 'true';
        }

        if (pendingPageNodesRef.current[pid]) {
          const queued = pendingPageNodesRef.current[pid];
          delete pendingPageNodesRef.current[pid];
          el.textContent = '';
          queued.forEach((n) => el.appendChild(n));
          if (pIdx >= 0) {
            requestAnimationFrame(() => reflowFromPage(pIdx));
          }
        }

        if (pendingFocusPageIdRef.current === pid) {
          pendingFocusPageIdRef.current = null;
          editorRef.current = el;
          const focusAndPlace = () => {
            el.focus();
            try {
              document.execCommand('defaultParagraphSeparator', false, 'p');
            } catch {
              // ignore
            }
            if (el.firstChild) placeCaretInNode(el.firstChild, false);
            el.parentElement?.scrollIntoView({ behavior: 'auto', block: 'nearest' });
          };
          focusAndPlace();
          requestAnimationFrame(() => {
            if (document.activeElement !== el) {
              focusAndPlace();
            }
          });
        }
      };
    }
    return pageRefHandlersRef.current[pid];
  };

  const insertNewPageAfterActive = (manualBreakOnly = false, blankMiddlePage = false) => {
    const curIdx = Math.min(activePageIdxRef.current, pageIdsRef.current.length - 1);
    const curId = pageIdsRef.current[curIdx];
    const curBody = pageBodyRefs.current[curId];
    if (!curBody) return;
    pushSnapshot();

    const trailingNodes: Node[] = [];
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && curBody.contains(sel.anchorNode)) {
      let block: Node | null = sel.anchorNode;
      while (block && block.parentNode !== curBody) {
        block = block.parentNode;
      }
      if (block && block.parentNode === curBody) {
        let sib = block.nextSibling;
        while (sib) {
          const next = sib.nextSibling;
          curBody.removeChild(sib);
          trailingNodes.push(sib);
          sib = next;
        }
      }
    }

    const newIds = [...pageIdsRef.current];
    if (blankMiddlePage) {
      const blankId = `page-${Date.now()}-b`;
      const blankP = document.createElement('p');
      blankP.appendChild(document.createElement('br'));
      pendingPageNodesRef.current[blankId] = [blankP];
      manualBreakPageIdsRef.current.add(blankId);
      pendingFocusPageIdRef.current = blankId;

      if (trailingNodes.length > 0) {
        const afterId = `page-${Date.now()}-a`;
        pendingPageNodesRef.current[afterId] = trailingNodes;
        manualBreakPageIdsRef.current.add(afterId);
        newIds.splice(curIdx + 1, 0, blankId, afterId);
      } else {
        newIds.splice(curIdx + 1, 0, blankId);
      }
    } else {
      const nextPageId = `page-${Date.now()}-p`;
      const nodesForNext = trailingNodes.length > 0 ? trailingNodes : [(() => {
        const p = document.createElement('p');
        p.appendChild(document.createElement('br'));
        return p;
      })()];
      pendingPageNodesRef.current[nextPageId] = nodesForNext;
      manualBreakPageIdsRef.current.add(nextPageId);
      pendingFocusPageIdRef.current = nextPageId;
      newIds.splice(curIdx + 1, 0, nextPageId);
    }

    pageIdsRef.current = newIds;
    setPageIds(newIds);
    activePageIdxRef.current = curIdx + 1;
    setActivePageIdx(curIdx + 1);
    updateMetrics();
    if (!manualBreakOnly) {
      showNotice(
        blankMiddlePage
          ? isAr ? 'تم إدراج صفحة فارغة جديدة حسب تخطيط الورقة.' : 'Inserted new blank page using current layout.'
          : isAr ? 'تم إدراج فاصل صفحة جديد.' : 'Inserted page break.'
      );
    }
  };

  const populateDefaultDoc = (el: HTMLDivElement) => {
    el.textContent = '';
    let ul: HTMLUListElement | null = null;
    for (const line of INITIAL_LINES) {
      if (line.tag === 'li') {
        if (!ul) {
          ul = document.createElement('ul');
          ul.style.paddingLeft = '22px';
          ul.style.listStyleType = 'disc';
          el.appendChild(ul);
        }
        const li = document.createElement('li');
        li.textContent = line.text;
        ul.appendChild(li);
      } else {
        ul = null;
        const node = document.createElement(line.tag);
        if (line.tag === 'h1') {
          node.style.fontSize = '22px';
          node.style.fontWeight = '700';
          node.style.color = '#2b579a';
          node.style.marginBottom = '10px';
        } else {
          node.style.marginBottom = '10px';
        }
        node.textContent = line.text;
        el.appendChild(node);
      }
    }
  };

  useEffect(() => {
    const el = pageBodyRefs.current['page-1'];
    if (!el) return;
    editorRef.current = el;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HTML);
      if (saved) {
        restoreSanitizedHtml(saved);
      } else {
        populateDefaultDoc(el);
      }
    } catch {
      populateDefaultDoc(el);
    }
    updateMetrics();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ZOTERO, JSON.stringify(refs));
    } catch {
      // ignore storage errors
    }
  }, [refs]);

  const pushSnapshot = () => {
    const html = getDocHtml();
    setUndoStack((prev) => [...prev.slice(-24), html]);
    setRedoStack([]);
  };

  const restoreSanitizedHtml = (html: string) => {
    const breakRe = /<hr[^>]*data-dz-page-break=["']?true["']?[^>]*>/gi;
    const chunks: string[] = [];
    const chunkManual: boolean[] = [false];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = breakRe.exec(html)) !== null) {
      chunks.push(html.slice(lastIndex, match.index));
      chunkManual.push(/data-dz-manual-break=["']?true["']?/i.test(match[0]));
      lastIndex = match.index + match[0].length;
    }
    chunks.push(html.slice(lastIndex));

    const nextIds = chunks.map((_, idx) => (idx === 0 ? 'page-1' : `page-r-${Date.now()}-${idx}`));
    manualBreakPageIdsRef.current = new Set(
      nextIds.filter((_, idx) => idx > 0 && Boolean(chunkManual[idx]))
    );
    pageIdsRef.current = nextIds;

    chunks.forEach((chunkHtml, idx) => {
      const parsed = new DOMParser().parseFromString(chunkHtml, 'text/html');
      const cleanNodes: Node[] = [];
      for (const child of Array.from(parsed.body.childNodes)) {
        const clean = sanitizeNode(child);
        if (clean) cleanNodes.push(clean);
      }
      if (cleanNodes.length === 0) {
        const p = document.createElement('p');
        p.appendChild(document.createElement('br'));
        cleanNodes.push(p);
      }
      const targetId = nextIds[idx];
      const existingEl = pageBodyRefs.current[targetId];
      if (existingEl && idx === 0 && nextIds.length === 1) {
        existingEl.textContent = '';
        cleanNodes.forEach((n) => existingEl.appendChild(n));
      } else {
        pendingPageNodesRef.current[targetId] = cleanNodes;
        if (existingEl) {
          existingEl.textContent = '';
          cleanNodes.forEach((n) => existingEl.appendChild(n));
          if (manualBreakPageIdsRef.current.has(targetId)) {
            existingEl.dataset.manualBreak = 'true';
          }
          delete pendingPageNodesRef.current[targetId];
        }
      }
    });

    setPageIds(nextIds);
    activePageIdxRef.current = 0;
    setActivePageIdx(0);
    requestAnimationFrame(() => {
      reflowAllPages();
      updateMetrics();
    });
  };

  const saveNow = () => {
    try {
      localStorage.setItem(STORAGE_KEY_HTML, getDocHtml());
    } catch {
      // ignore
    }
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1200);
  };

  const handleInput = (pageIdx?: number) => {
    if (typeof pageIdx === 'number') {
      reflowFromPage(pageIdx);
    }
    updateMetrics();
    if (autoSave) {
      try {
        localStorage.setItem(STORAGE_KEY_HTML, getDocHtml());
      } catch {
        // ignore
      }
    }
  };

  const exec = (cmd: string, value?: string) => {
    const active = pageBodyRefs.current[pageIdsRef.current[activePageIdxRef.current]] || editorRef.current;
    active?.focus();
    pushSnapshot();
    try {
      document.execCommand(cmd, false, value);
    } catch {
      // ignore unsupported command
    }
    handleInput(activePageIdxRef.current);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const current = getDocHtml();
    const previous = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, current]);
    restoreSanitizedHtml(previous);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const current = getDocHtml();
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setUndoStack((prev) => [...prev, current]);
    restoreSanitizedHtml(next);
  };

  const handleFontFamily = (f: string) => {
    setFontFamily(f);
    exec('fontName', f.replace(' (Body)', ''));
  };

  const handleFontSize = (sz: number) => {
    setFontSize(sz);
    const active = pageBodyRefs.current[pageIdsRef.current[activePageIdxRef.current]] || editorRef.current;
    active?.focus();
    pushSnapshot();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
      const span = document.createElement('span');
      span.style.fontSize = `${sz}pt`;
      try {
        sel.getRangeAt(0).surroundContents(span);
      } catch {
        document.execCommand('fontSize', false, sz >= 24 ? '5' : sz >= 16 ? '4' : '3');
      }
    }
    handleInput(activePageIdxRef.current);
  };

  const handleChangeCase = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    const text = sel.toString();
    const next =
      text === text.toUpperCase()
        ? text.toLowerCase()
        : text === text.toLowerCase()
        ? text.replace(/\b\w/g, (c) => c.toUpperCase())
        : text.toUpperCase();
    exec('insertText', next);
  };

  const handleSortLines = () => {
    const el = pageBodyRefs.current[pageIdsRef.current[activePageIdxRef.current]] || editorRef.current;
    if (!el) return;
    pushSnapshot();
    const blocks = Array.from(el.children) as HTMLElement[];
    const sorted = [...blocks].sort((a, b) =>
      (a.textContent || '').localeCompare(b.textContent || '')
    );
    el.textContent = '';
    sorted.forEach((n) => el.appendChild(n));
    handleInput(activePageIdxRef.current);
  };

  const handleApplyStyle = (style: 'normal' | 'h1' | 'h2' | 'title' | 'quote') => {
    if (style === 'h1') exec('formatBlock', 'h1');
    else if (style === 'h2') exec('formatBlock', 'h2');
    else if (style === 'quote') exec('formatBlock', 'blockquote');
    else if (style === 'title') {
      exec('formatBlock', 'h1');
      exec('justifyCenter');
    } else {
      exec('formatBlock', 'p');
    }
  };

  const appendBlock = (node: HTMLElement) => {
    const curIdx = activePageIdxRef.current;
    const el = pageBodyRefs.current[pageIdsRef.current[curIdx]] || editorRef.current;
    if (!el) return;
    pushSnapshot();
    el.appendChild(node);
    handleInput(curIdx);
  };

  const showNotice = (msg: string) => {
    setToolMessage(msg);
    setTimeout(() => setToolMessage(null), 4200);
  };

  const applyDesignToDom = (next: DesignState) => {
    const bodies = getAllPageBodies();
    if (bodies.length === 0) return;
    const styleSet = STYLE_SETS.find((s) => s.id === next.styleSetId) || STYLE_SETS[0];
    const scheme = COLOR_SCHEMES.find((c) => c.id === next.colorSchemeId) || COLOR_SCHEMES[0];
    const pairing = FONT_PAIRINGS.find((f) => f.id === next.fontPairingId) || FONT_PAIRINGS[0];
    const spacing = PARAGRAPH_SPACINGS.find((s) => s.id === next.paragraphSpacingId) || PARAGRAPH_SPACINGS[0];

    bodies.forEach((el) => {
      el.querySelectorAll<HTMLElement>('h1').forEach((h) => {
        h.style.color = scheme.primary;
        h.style.fontFamily = pairing.headingFont;
        h.style.textTransform = styleSet.uppercaseTitle ? 'uppercase' : 'none';
        h.style.textAlign = styleSet.centered ? 'center' : '';
        h.style.borderTop = styleSet.borderedTitle ? `1px solid ${scheme.muted}` : '';
        h.style.borderBottom = styleSet.borderedTitle ? `1px solid ${scheme.muted}` : '';
        h.style.padding = styleSet.borderedTitle ? '6px 0' : '';
        h.style.marginBottom = `${spacing.marginBottomPx}px`;
      });
      el.querySelectorAll<HTMLElement>('h2,h3').forEach((h) => {
        h.style.color = styleSet.headingColor || scheme.secondary;
        h.style.fontFamily = pairing.headingFont;
        h.style.marginBottom = `${Math.max(2, spacing.marginBottomPx - 2)}px`;
      });
      el.querySelectorAll<HTMLElement>('p,li').forEach((p) => {
        p.style.marginBottom = `${spacing.marginBottomPx}px`;
      });
    });
    setFontFamily(pairing.bodyFont);
    setLineSpacing(spacing.lineHeight);
  };

  const updateDesign = (patch: Partial<DesignState>, notice?: string) => {
    setDesignState((prev) => {
      const next = { ...prev, ...patch };
      applyDesignToDom(next);
      return next;
    });
    if (notice) showNotice(notice);
  };

  const handleApplyTheme = (id: DesignThemeId) => {
    const theme = DESIGN_THEMES.find((t) => t.id === id);
    if (!theme) return;
    updateDesign(
      { themeId: id, colorSchemeId: theme.colors, fontPairingId: theme.fonts, styleSetId: theme.styleSet },
      isAr ? `تم تطبيق النسق: ${theme.label}` : `Applied theme: ${theme.label}`
    );
  };

  const handleApplyStyleSet = (id: StyleSetId) => {
    const st = STYLE_SETS.find((s) => s.id === id);
    if (!st) return;
    const spacingMatch = PARAGRAPH_SPACINGS.find((sp) => Math.abs(sp.lineHeight - st.lineSpacing) < 0.15);
    updateDesign(
      { styleSetId: id, ...(spacingMatch ? { paragraphSpacingId: spacingMatch.id } : {}) },
      isAr ? `تم تطبيق النمط: ${st.label}` : `Applied style set: ${st.label}`
    );
  };

  const handleApplyColorScheme = (id: ColorSchemeId) => {
    const cs = COLOR_SCHEMES.find((c) => c.id === id);
    updateDesign({ colorSchemeId: id }, cs ? (isAr ? `تم تطبيق لوحة الألوان: ${cs.labelAr}` : `Applied color palette: ${cs.label}`) : undefined);
  };

  const handleApplyFontPairing = (id: FontPairingId) => {
    const fp = FONT_PAIRINGS.find((f) => f.id === id);
    updateDesign({ fontPairingId: id }, fp ? (isAr ? `تم تطبيق الخطوط: ${fp.label}` : `Applied font set: ${fp.label}`) : undefined);
  };

  const handleApplyParagraphSpacing = (id: ParagraphSpacingId) => {
    const sp = PARAGRAPH_SPACINGS.find((s) => s.id === id);
    updateDesign({ paragraphSpacingId: id }, sp ? (isAr ? `تباعد الفقرات: ${sp.labelAr}` : `Paragraph spacing: ${sp.label}`) : undefined);
  };

  const handleApplyEffect = (id: DesignEffectId) => {
    const ef = DESIGN_EFFECTS.find((e) => e.id === id);
    updateDesign({ effectId: id }, ef ? (isAr ? `تم تطبيق التأثير: ${ef.labelAr}` : `Applied effect: ${ef.label}`) : undefined);
  };

  const handleApplyPageBorder = (id: PageBorderId) => {
    const pb = PAGE_BORDERS.find((b) => b.id === id);
    updateDesign({ pageBorderId: id }, pb ? (isAr ? `حدود الصفحة: ${pb.labelAr}` : `Page border: ${pb.label}`) : undefined);
  };

  const handleSetDesignDefault = () => {
    try {
      localStorage.setItem(STORAGE_KEY_DESIGN_DEFAULT, JSON.stringify(designState));
    } catch {
      // ignore storage errors
    }
    showNotice(isAr ? 'تم حفظ التصميم كافتراضي للمستندات القادمة.' : 'Current document design saved as default.');
  };

  const handleInsertPictureFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl.startsWith('data:image/')) return;
      const img = document.createElement('img');
      img.src = dataUrl;
      img.alt = file.name;
      img.style.maxWidth = '100%';
      img.style.borderRadius = '6px';
      img.style.margin = '10px 0';
      appendBlock(img);
      selectedImgRef.current = img;
      setSelectedPicSrc(dataUrl);
      setActiveTab('pictureFormat');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRunToolAction = (
    action: 'trim-spaces' | 'check-stats' | 'citation-audit' | 'extract-summary' | 'fix-case'
  ) => {
    const bodies = getAllPageBodies();
    if (bodies.length === 0) return;
    const rawText = getDocInnerText();
    if (action === 'trim-spaces') {
      pushSnapshot();
      bodies.forEach((el) => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let node: Node | null;
        while ((node = walker.nextNode())) {
          if (node.textContent) {
            node.textContent = node.textContent.replace(/[ \t]{2,}/g, ' ');
          }
        }
      });
      handleInput(0);
      showNotice(isAr ? 'تم تنظيف المسافات المكررة في المستند.' : 'Extra whitespace cleaned across the document.');
    } else if (action === 'check-stats') {
      const sentences = rawText.split(/[.!?؟]+/).filter((s) => s.trim().length > 2);
      const words = rawText.trim() ? rawText.trim().split(/\s+/).length : 0;
      const avg = sentences.length ? Math.round(words / sentences.length) : 0;
      showNotice(
        isAr
          ? `${sentences.length} جملة · ${words} كلمة · متوسط طول الجملة: ${avg} كلمة`
          : `${sentences.length} sentences · ${words} words · Avg sentence length: ${avg} words`
      );
    } else if (action === 'citation-audit') {
      const bracketCount = (rawText.match(/\[\d+\]/g) || []).length;
      const parenCount = (rawText.match(/\([A-Z][A-Za-z&.,\s]+,?\s*(?:19|20)\d{2}\)/g) || []).length;
      showNotice(
        isAr
          ? `تم العثور على ${bracketCount} اقتباس رقمي و${parenCount} اقتباس نصي (${refs.length} مرجع في Zotero).`
          : `Found ${bracketCount} numeric citations & ${parenCount} author-year citations (${refs.length} Zotero refs).`
      );
    } else if (action === 'extract-summary') {
      const lines = rawText
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.length > 18)
        .slice(0, 3);
      const box = document.createElement('div');
      box.style.borderLeft = '3px solid #059669';
      box.style.padding = '8px 12px';
      box.style.margin = '12px 0';
      box.style.background = 'rgba(5,150,105,0.06)';
      const t = document.createElement('div');
      t.style.fontWeight = '700';
      t.style.fontSize = '12px';
      t.textContent = isAr ? 'ملخص النقاط الرئيسية' : 'Key Points Summary';
      box.appendChild(t);
      (lines.length ? lines : ['Add document text to extract summary.']).forEach((ln) => {
        const p = document.createElement('p');
        p.style.fontSize = '12px';
        p.textContent = `• ${ln}`;
        box.appendChild(p);
      });
      appendBlock(box);
      showNotice(isAr ? 'تم إدراج ملخص النقاط داخل المستند.' : 'Key lines summary inserted into document.');
    } else if (action === 'fix-case') {
      handleChangeCase();
    }
  };

  const handleInsertSnippet = (kind: InsertSnippetKind) => {
    const makeStyledBox = (label: string, body: string, borderCol = '#2b579a', bg = 'rgba(43,87,154,0.06)') => {
      const box = document.createElement('div');
      box.style.border = `1px solid ${borderCol}`;
      box.style.background = bg;
      box.style.borderRadius = '6px';
      box.style.padding = '10px 14px';
      box.style.margin = '12px 0';
      const title = document.createElement('div');
      title.style.fontWeight = '700';
      title.style.fontSize = '12px';
      title.style.marginBottom = '4px';
      title.textContent = label;
      const p = document.createElement('p');
      p.style.fontSize = '12px';
      p.textContent = body;
      box.appendChild(title);
      box.appendChild(p);
      return box;
    };

    if (kind === 'hr') {
      const hr = document.createElement('hr');
      hr.style.margin = '14px 0';
      hr.style.borderColor = '#cbd5e1';
      appendBlock(hr);
    } else if (kind === 'coverpage') {
      const cover = document.createElement('div');
      cover.style.borderTop = '6px solid #2b579a';
      cover.style.padding = '28px 20px';
      cover.style.marginBottom = '18px';
      cover.style.background = 'rgba(43,87,154,0.05)';
      cover.style.textAlign = 'center';
      const h = document.createElement('h1');
      h.style.fontSize = '24px';
      h.style.fontWeight = '700';
      h.textContent = isAr ? 'عنوان الوثيقة الرئيسي' : 'Document Cover Title';
      const sub = document.createElement('p');
      sub.style.fontSize = '13px';
      sub.style.color = '#475569';
      sub.style.marginTop = '6px';
      sub.textContent = `${isAr ? 'إعداد:' : 'Author:'} UniSysDz · ${new Date().getFullYear()}`;
      cover.appendChild(h);
      cover.appendChild(sub);
      pushSnapshot();
      (pageBodyRefs.current[pageIdsRef.current[0]] || editorRef.current)?.prepend(cover);
      handleInput(0);
    } else if (kind === 'blankpage') {
      insertNewPageAfterActive(false, true);
    } else if (kind === 'pagebreak') {
      insertNewPageAfterActive(false, false);
    } else if (kind === 'date') {
      exec('insertText', new Date().toLocaleDateString(isAr ? 'ar-DZ' : 'en-GB', { dateStyle: 'full' }));
    } else if (kind === 'quote') {
      const bq = document.createElement('blockquote');
      bq.style.borderLeft = '3px solid #2b579a';
      bq.style.padding = '8px 14px';
      bq.style.margin = '10px 0';
      bq.style.background = 'rgba(43,87,154,0.06)';
      bq.textContent = isAr ? 'اقتباس: أضف نصك هنا...' : 'Quote: Enter highlighted text here...';
      appendBlock(bq);
    } else if (kind === 'table') {
      const table = document.createElement('table');
      table.style.width = '100%';
      table.style.borderCollapse = 'collapse';
      table.style.margin = '12px 0';
      for (let r = 0; r < 3; r++) {
        const tr = document.createElement('tr');
        for (let c = 0; c < 3; c++) {
          const cell = document.createElement(r === 0 ? 'th' : 'td');
          cell.style.border = '1px solid #cbd5e1';
          cell.style.padding = '6px 8px';
          cell.style.fontSize = '12px';
          cell.textContent = r === 0 ? `Header ${c + 1}` : `Row ${r}, Col ${c + 1}`;
          tr.appendChild(cell);
        }
        table.appendChild(tr);
      }
      appendBlock(table);
    } else if (kind === 'shape') {
      appendBlock(makeStyledBox(isAr ? 'شكل هندسي' : 'Shape Callout', isAr ? 'مربع نصي بارز يمكن تعديل محتواه مباشرة.' : 'Editable callout shape — click to customize text.', '#0284c7', 'rgba(2,132,199,0.09)'));
    } else if (kind === 'icon') {
      exec('insertText', ' ★ ◈ ✓ ⚡ ');
    } else if (kind === 'model3d') {
      appendBlock(makeStyledBox(isAr ? 'عنصر نموذج ثلاثي الأبعاد' : '3D Model Placeholder', isAr ? 'مشهد ثلاثي الأبعاد (.glb/.obj) مرتبط بالمستند.' : 'Linked 3D asset reference (.glb / .obj) — rotates in native DzOffice.', '#4f46e5', 'rgba(79,70,229,0.07)'));
    } else if (kind === 'smartart') {
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.gap = '8px';
      row.style.margin = '12px 0';
      ['1. Research', '2. Draft', '3. Review', '4. Publish'].forEach((step) => {
        const box = document.createElement('div');
        box.style.flex = '1';
        box.style.background = '#059669';
        box.style.color = '#fff';
        box.style.borderRadius = '6px';
        box.style.padding = '8px';
        box.style.textAlign = 'center';
        box.style.fontSize = '11px';
        box.style.fontWeight = '600';
        box.textContent = step;
        row.appendChild(box);
      });
      appendBlock(row);
    } else if (kind === 'chart') {
      const wrap = document.createElement('div');
      wrap.style.border = '1px solid #cbd5e1';
      wrap.style.borderRadius = '6px';
      wrap.style.padding = '12px';
      wrap.style.margin = '12px 0';
      const title = document.createElement('div');
      title.style.fontSize = '11px';
      title.style.fontWeight = '700';
      title.style.marginBottom = '8px';
      title.textContent = isAr ? 'مخطط بياني (Q1–Q4)' : 'Sample Bar Chart (Q1–Q4)';
      wrap.appendChild(title);
      const bars = document.createElement('div');
      bars.style.display = 'flex';
      bars.style.alignItems = 'flex-end';
      bars.style.gap = '12px';
      bars.style.height = '76px';
      [
        { label: 'Q1', h: 38, col: '#2b579a' },
        { label: 'Q2', h: 62, col: '#0284c7' },
        { label: 'Q3', h: 48, col: '#059669' },
        { label: 'Q4', h: 72, col: '#d97706' },
      ].forEach((b) => {
        const colWrap = document.createElement('div');
        colWrap.style.flex = '1';
        colWrap.style.textAlign = 'center';
        const bar = document.createElement('div');
        bar.style.height = `${b.h}px`;
        bar.style.background = b.col;
        bar.style.borderRadius = '4px 4px 0 0';
        const cap = document.createElement('div');
        cap.style.fontSize = '10px';
        cap.style.marginTop = '2px';
        cap.textContent = b.label;
        colWrap.appendChild(bar);
        colWrap.appendChild(cap);
        bars.appendChild(colWrap);
      });
      wrap.appendChild(bars);
      appendBlock(wrap);
    } else if (kind === 'screenshot') {
      appendBlock(makeStyledBox(isAr ? 'إطار لقطة شاشة' : 'Screenshot Frame', isAr ? 'استخدم زر الصور لإدراج لقطة شاشة محفوظة على جهازك.' : 'Use Pictures to embed a captured PNG/JPEG screenshot from your device.', '#059669', 'rgba(5,150,105,0.06)'));
    } else if (kind === 'video') {
      appendBlock(makeStyledBox(isAr ? 'فيديو عبر الإنترنت' : 'Online Video Reference', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ (click to edit link)', '#0284c7', 'rgba(2,132,199,0.06)'));
    } else if (kind === 'link') {
      const a = document.createElement('a');
      a.href = 'https://github.com/slimanisalim/unisysdz-apps';
      a.style.color = '#2b579a';
      a.style.textDecoration = 'underline';
      a.textContent = 'https://github.com/slimanisalim/unisysdz-apps';
      appendBlock(a);
    } else if (kind === 'bookmark') {
      const bm = document.createElement('span');
      bm.id = `bm-${Date.now()}`;
      bm.style.background = '#e0f2fe';
      bm.style.padding = '1px 6px';
      bm.style.borderRadius = '4px';
      bm.style.fontSize = '11px';
      bm.textContent = isAr ? ' [إشارة مرجعية] ' : ' [Bookmark] ';
      appendBlock(bm);
    } else if (kind === 'crossref') {
      exec('insertText', ' (see Section 1, p. 1) ');
    } else if (kind === 'header') {
      const hd = document.createElement('div');
      hd.style.borderBottom = '1px solid #cbd5e1';
      hd.style.paddingBottom = '4px';
      hd.style.marginBottom = '12px';
      hd.style.fontSize = '10px';
      hd.style.color = '#64748b';
      hd.textContent = isAr ? 'رأس الصفحة — UniSysDz Document' : 'Header — UniSysDz Document';
      pushSnapshot();
      (pageBodyRefs.current[pageIdsRef.current[0]] || editorRef.current)?.prepend(hd);
      handleInput(0);
    } else if (kind === 'footer') {
      const ft = document.createElement('div');
      ft.style.borderTop = '1px solid #cbd5e1';
      ft.style.paddingTop = '4px';
      ft.style.marginTop = '16px';
      ft.style.fontSize = '10px';
      ft.style.color = '#64748b';
      ft.textContent = isAr ? 'تذييل الصفحة — تم الإنشاء بواسطة DzOffice' : 'Footer — Created with DzOffice Suite (Rust)';
      appendBlock(ft);
    } else if (kind === 'pagenumber') {
      const pn = document.createElement('div');
      pn.style.textAlign = 'center';
      pn.style.fontSize = '10px';
      pn.style.color = '#64748b';
      pn.style.marginTop = '10px';
      pn.textContent = 'Page 1 of 1';
      appendBlock(pn);
    } else if (kind === 'textbox') {
      appendBlock(makeStyledBox(isAr ? 'مربع نص' : 'Text Box', isAr ? 'اكتب محتوى مربع النص هنا...' : 'Click here to edit text box content...', '#2b579a', '#ffffff'));
    } else if (kind === 'quickparts') {
      exec('insertText', ' [Quick Part: UniSysDz Official Release v1.0] ');
    } else if (kind === 'wordart') {
      const wa = document.createElement('div');
      wa.style.fontSize = '24px';
      wa.style.fontWeight = '800';
      wa.style.fontStyle = 'italic';
      wa.style.color = '#0284c7';
      wa.style.letterSpacing = '0.03em';
      wa.style.margin = '10px 0';
      wa.textContent = isAr ? 'عنوان فني مميز' : 'Featured WordArt Heading';
      appendBlock(wa);
    } else if (kind === 'dropcap') {
      const p = document.createElement('p');
      const first = document.createElement('span');
      first.style.fontSize = '34px';
      first.style.fontWeight = '700';
      first.style.float = 'left';
      first.style.lineHeight = '0.9';
      first.style.marginRight = '6px';
      first.style.color = '#2b579a';
      first.textContent = 'U';
      p.appendChild(first);
      p.appendChild(document.createTextNode('niSysDz delivers a clean, independent Linux experience built with pure Rust.'));
      appendBlock(p);
    } else if (kind === 'signatureline') {
      const sig = document.createElement('div');
      sig.style.marginTop = '20px';
      sig.style.width = '240px';
      sig.style.borderTop = '1px solid #334155';
      sig.style.paddingTop = '4px';
      sig.style.fontSize = '11px';
      sig.textContent = isAr ? 'X ____________________ التوقيع' : 'X Authorized Signature';
      appendBlock(sig);
    } else if (kind === 'object') {
      appendBlock(makeStyledBox(isAr ? 'كائن مضمّن' : 'Embedded Object', 'DzSheets_Budget.xlsx · Linked local workbook', '#475569', 'rgba(71,85,105,0.06)'));
    } else if (kind === 'equation') {
      const eq = document.createElement('div');
      eq.style.textAlign = 'center';
      eq.style.fontFamily = 'Cambria Math, Georgia, serif';
      eq.style.fontSize = '16px';
      eq.style.margin = '12px 0';
      eq.style.padding = '8px 12px';
      eq.style.background = 'rgba(43,87,154,0.04)';
      eq.style.borderRadius = '6px';
      eq.textContent = 'f(x) = ∫ₐᵇ (x² + 2x + 1) dx   ·   E = mc²';
      appendBlock(eq);
      setActiveTab('equation');
    } else if (kind === 'symbol') {
      exec('insertText', ' ± ∞ ≠ ≤ ≥ ∑ √ π Ω © ® ™ € £ ° ');
    } else if (kind === 'esignature') {
      appendBlock(
        makeStyledBox(
          isAr ? 'حقل توقيع إلكتروني (eSignature)' : 'eSignature Field',
          `${isAr ? 'الاسم:' : 'Signer:'} ________________   ${isAr ? 'التاريخ:' : 'Date:'} ${new Date().toISOString().slice(0, 10)}   ${isAr ? 'التوقيع:' : 'Sign:'} [____________]`,
          '#0f172a',
          'rgba(15,23,42,0.04)'
        )
      );
    } else if (kind === 'abstract') {
      appendBlock(makeStyledBox(isAr ? 'ملخص البحث (Abstract)' : 'Abstract', isAr ? 'اكتب ملخص الدراسة وأهدافها وأبرز نتائجها هنا...' : 'Summarize research objectives, methodology, and primary findings here...', '#0f766e', 'rgba(15,118,110,0.06)'));
    } else if (kind === 'methodology') {
      appendBlock(makeStyledBox(isAr ? 'المنهجية (Methodology)' : 'Methodology', isAr ? 'صف خطوات البحث والأدوات المستخدمة وإطار التقييم...' : 'Describe experimental setup, tools, datasets, and evaluation criteria...', '#0f766e', 'rgba(15,118,110,0.06)'));
    } else if (kind === 'footnote') {
      const count = (editorRef.current?.querySelectorAll('[data-note="footnote"]').length || 0) + 1;
      const fn = document.createElement('p');
      fn.setAttribute('data-note', 'footnote');
      fn.style.fontSize = '11px';
      fn.style.color = '#475569';
      fn.style.borderTop = '1px solid #cbd5e1';
      fn.style.paddingTop = '6px';
      fn.textContent = `[${count}] Footnote reference — edit source note here.`;
      appendBlock(fn);
    } else if (kind === 'endnote') {
      const count = (editorRef.current?.querySelectorAll('[data-note="endnote"]').length || 0) + 1;
      const en = document.createElement('p');
      en.setAttribute('data-note', 'endnote');
      en.style.fontSize = '11px';
      en.style.color = '#334155';
      en.style.fontStyle = 'italic';
      en.textContent = `[i${count}] Endnote — appended at document end.`;
      appendBlock(en);
    } else if (kind === 'caption') {
      const count = (editorRef.current?.querySelectorAll('[data-caption="figure"]').length || 0) + 1;
      const cap = document.createElement('p');
      cap.setAttribute('data-caption', 'figure');
      cap.style.fontSize = '11px';
      cap.style.fontWeight = '600';
      cap.style.color = '#475569';
      cap.style.textAlign = 'center';
      cap.textContent = isAr ? `الشكل ${count}: أضف وصف الشكل هنا.` : `Figure ${count}: Enter caption description here.`;
      appendBlock(cap);
    } else if (kind === 'tableoffigures') {
      const caps = Array.from(editorRef.current?.querySelectorAll('[data-caption="figure"]') || [])
        .map((c) => c.textContent?.trim() || '')
        .filter(Boolean);
      const box = makeStyledBox(
        isAr ? 'جدول الأشكال' : 'Table of Figures',
        caps.length ? caps.join('  •  ') : (isAr ? 'لا توجد تسميات توضيحية بعد — استخدم Insert Caption.' : 'No captions found yet — click Insert Caption first.'),
        '#0284c7',
        'rgba(2,132,199,0.06)'
      );
      appendBlock(box);
    } else if (kind === 'indexentry') {
      const sel = window.getSelection()?.toString().trim();
      exec('insertText', ` {XE "${sel || 'Index Term'}"} `);
    } else if (kind === 'index') {
      const text = editorRef.current?.innerText || '';
      const matches = Array.from(text.matchAll(/\{XE "([^"]+)"\}/g)).map((m) => m[1]);
      const unique = Array.from(new Set(matches)).sort((a, b) => a.localeCompare(b));
      appendBlock(
        makeStyledBox(
          isAr ? 'الفهرس' : 'Index',
          unique.length ? unique.map((u, i) => `${u} ... p.${i + 1}`).join('  |  ') : (isAr ? 'لا توجد إدخالات محددة بعد — استخدم Mark Entry.' : 'No marked entries yet — select text and click Mark Entry.'),
          '#059669',
          'rgba(5,150,105,0.06)'
        )
      );
    } else if (kind === 'authority') {
      const sel = window.getSelection()?.toString().trim();
      exec('insertText', ` {TA "${sel || 'Legal / Official Authority'}"} `);
    } else if (kind === 'tableofauthorities') {
      const text = editorRef.current?.innerText || '';
      const matches = Array.from(text.matchAll(/\{TA "([^"]+)"\}/g)).map((m) => m[1]);
      const unique = Array.from(new Set(matches)).sort((a, b) => a.localeCompare(b));
      appendBlock(
        makeStyledBox(
          isAr ? 'جدول المصادر الرسمية' : 'Table of Authorities',
          unique.length ? unique.join('  •  ') : (isAr ? 'لا توجد اقتباسات رسمية محددة بعد — استخدم Mark Citation.' : 'No marked authority citations yet — click Mark Citation.'),
          '#b91c1c',
          'rgba(185,28,28,0.06)'
        )
      );
    } else if (kind === 'toc') {
      const headings = Array.from(editorRef.current?.querySelectorAll('h1,h2,h3') || []).map(
        (h) => h.textContent?.trim() || ''
      ).filter(Boolean);
      const box = document.createElement('div');
      box.style.border = '1px solid #cbd5e1';
      box.style.padding = '10px 14px';
      box.style.margin = '10px 0';
      const title = document.createElement('div');
      title.style.fontWeight = '700';
      title.style.marginBottom = '4px';
      title.textContent = isAr ? 'جدول المحتويات' : 'Table of Contents';
      box.appendChild(title);
      (headings.length ? headings : ['Section 1']).forEach((h, i) => {
        const p = document.createElement('p');
        p.style.fontSize = '12px';
        p.textContent = `${i + 1}. ${h}`;
        box.appendChild(p);
      });
      appendBlock(box);
    } else if (kind === 'merge') {
      const p = document.createElement('p');
      p.textContent = 'Dear {{First_Name}} {{Last_Name}}, thank you for partnering with {{Organization}} in {{City}}.';
      appendBlock(p);
    } else if (kind === 'envelope') {
      appendBlock(
        makeStyledBox(
          isAr ? 'مغلف بريدي (DL / C5)' : 'Envelope Block (DL / 110×220 mm)',
          'From: UniSysDz · Algiers, Algeria  |  To: {{First_Name}} {{Last_Name}}, {{Organization}}, {{City}}, {{Country}}',
          '#1e293b',
          'rgba(15,23,42,0.03)'
        )
      );
    } else if (kind === 'labels') {
      appendBlock(
        makeStyledBox(
          isAr ? 'ملصق بريدي (30 per page)' : 'Mailing Label Sheet',
          '{{First_Name}} {{Last_Name}} · {{Organization}} · {{City}}, {{Country}} · {{Email}}',
          '#0284c7',
          'rgba(2,132,199,0.05)'
        )
      );
    } else if (kind === 'addressblock') {
      const ab = document.createElement('div');
      ab.style.margin = '10px 0';
      ab.style.padding = '8px 12px';
      ab.style.borderLeft = '3px solid #2b579a';
      ab.style.fontSize = '12.5px';
      ['{{First_Name}} {{Last_Name}}', '{{Organization}}', '{{City}}, {{Country}}'].forEach((line) => {
        const d = document.createElement('div');
        d.textContent = line;
        ab.appendChild(d);
      });
      appendBlock(ab);
    } else if (kind === 'greetingline') {
      const gl = document.createElement('p');
      gl.textContent = 'Dear {{First_Name}} {{Last_Name}},';
      appendBlock(gl);
    }
  };

  const handleInsertCustomTable = (
    rows: number,
    cols: number,
    variant: 'standard' | 'excel' | 'calendar' | 'matrix' = 'standard'
  ) => {
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.margin = '12px 0';

    if (variant === 'calendar') {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const thead = document.createElement('tr');
      days.forEach((d) => {
        const th = document.createElement('th');
        th.style.border = '1px solid #cbd5e1';
        th.style.background = '#2b579a';
        th.style.color = '#ffffff';
        th.style.padding = '6px';
        th.style.fontSize = '11px';
        th.textContent = d;
        thead.appendChild(th);
      });
      table.appendChild(thead);
      let dayNum = 1;
      for (let r = 0; r < 5; r++) {
        const tr = document.createElement('tr');
        for (let c = 0; c < 7; c++) {
          const td = document.createElement('td');
          td.style.border = '1px solid #cbd5e1';
          td.style.padding = '6px';
          td.style.fontSize = '11px';
          td.style.height = '32px';
          td.style.verticalAlign = 'top';
          td.textContent = dayNum <= 31 ? String(dayNum++) : '';
          tr.appendChild(td);
        }
        table.appendChild(tr);
      }
      appendBlock(table);
      showNotice(isAr ? 'تم إدراج جدول التقويم الشهري.' : 'Monthly calendar Quick Table inserted.');
      return;
    }

    if (variant === 'matrix') {
      const headers = ['Feature', 'Basic Plan', 'Pro Plan', 'Enterprise'];
      const sampleRows = [
        ['Offline Document Engine', 'Included', 'Included', 'Included'],
        ['Custom Templates & Themes', 'Standard', 'Full', 'Full + Brand'],
        ['Batch Export (HTML/MD/TXT)', 'Included', 'Included', 'Included'],
      ];
      const htr = document.createElement('tr');
      headers.forEach((h) => {
        const th = document.createElement('th');
        th.style.border = '1px solid #cbd5e1';
        th.style.background = '#f1f5f9';
        th.style.padding = '6px 8px';
        th.style.fontSize = '11.5px';
        th.style.textAlign = 'left';
        th.textContent = h;
        htr.appendChild(th);
      });
      table.appendChild(htr);
      sampleRows.forEach((row) => {
        const tr = document.createElement('tr');
        row.forEach((cellVal, idx) => {
          const td = document.createElement('td');
          td.style.border = '1px solid #cbd5e1';
          td.style.padding = '6px 8px';
          td.style.fontSize = '11.5px';
          td.style.fontWeight = idx === 0 ? '600' : '400';
          td.textContent = cellVal;
          tr.appendChild(td);
        });
        table.appendChild(tr);
      });
      appendBlock(table);
      showNotice(isAr ? 'تم إدراج جدول المقارنة السريع.' : 'Comparison Matrix Quick Table inserted.');
      return;
    }

    for (let r = 0; r < rows; r++) {
      const tr = document.createElement('tr');
      for (let c = 0; c < cols; c++) {
        const isHead = r === 0;
        const cell = document.createElement(isHead ? 'th' : 'td');
        cell.style.border = '1px solid #cbd5e1';
        cell.style.padding = '6px 8px';
        cell.style.fontSize = '12px';
        if (variant === 'excel') {
          if (isHead) {
            cell.style.background = '#217346';
            cell.style.color = '#ffffff';
            cell.textContent = String.fromCharCode(65 + (c % 26));
          } else {
            cell.style.fontFamily = 'Consolas, monospace';
            cell.textContent = c === 0 ? `Item ${r}` : String(r * 120 + c * 45);
          }
        } else {
          if (isHead) {
            cell.style.background = 'rgba(43,87,154,0.08)';
            cell.textContent = `Column ${c + 1}`;
          } else {
            cell.textContent = '';
            cell.appendChild(document.createElement('br'));
          }
        }
        tr.appendChild(cell);
      }
      table.appendChild(tr);
    }
    appendBlock(table);
    selectedTableRef.current = table;
    selectedCellRef.current = (table.querySelector('td,th') as HTMLTableCellElement | null) || null;
    setActiveTab('tableDesign');
    showNotice(
      variant === 'excel'
        ? isAr
          ? 'تم إدراج جدول بيانات Excel مضمّن.'
          : 'Embedded Excel-style spreadsheet inserted.'
        : isAr
        ? `تم إدراج جدول (${rows}×${cols}).`
        : `Inserted ${rows}×${cols} table.`
    );
  };

  // ── CONTEXTUAL TABLE DESIGN / LAYOUT HELPERS ────────────────────────────────
  const getTargetTable = (): HTMLTableElement | null => {
    if (selectedTableRef.current && selectedTableRef.current.isConnected) {
      return selectedTableRef.current;
    }
    const sel = window.getSelection();
    if (sel?.anchorNode) {
      const el = sel.anchorNode.nodeType === 1 ? (sel.anchorNode as HTMLElement) : sel.anchorNode.parentElement;
      const tbl = el?.closest('table') as HTMLTableElement | null;
      if (tbl) {
        selectedTableRef.current = tbl;
        return tbl;
      }
    }
    const first = getAllPageBodies().flatMap((b) => Array.from(b.querySelectorAll('table')))[0] as HTMLTableElement | undefined;
    if (first) {
      selectedTableRef.current = first;
      return first;
    }
    return null;
  };

  const getTargetCell = (): HTMLTableCellElement | null => {
    if (selectedCellRef.current && selectedCellRef.current.isConnected) {
      return selectedCellRef.current;
    }
    const sel = window.getSelection();
    if (sel?.anchorNode) {
      const el = sel.anchorNode.nodeType === 1 ? (sel.anchorNode as HTMLElement) : sel.anchorNode.parentElement;
      const cell = el?.closest('td,th') as HTMLTableCellElement | null;
      if (cell) {
        selectedCellRef.current = cell;
        return cell;
      }
    }
    const tbl = getTargetTable();
    return (tbl?.querySelector('td,th') as HTMLTableCellElement | null) || null;
  };

  const applyTableVisuals = (tbl: HTMLTableElement, preset: TableStylePreset, opts: TableStyleOptions) => {
    const rows = Array.from(tbl.rows);
    rows.forEach((tr, rIdx) => {
      const cells = Array.from(tr.cells);
      const isHeader = opts.headerRow && rIdx === 0;
      const isTotal = opts.totalRow && rIdx === rows.length - 1 && rows.length > 1;
      cells.forEach((cell, cIdx) => {
        const isFirstCol = opts.firstColumn && cIdx === 0;
        const isLastCol = opts.lastColumn && cIdx === cells.length - 1 && cells.length > 1;
        cell.style.backgroundColor = '';
        cell.style.color = '#0f172a';
        cell.style.fontWeight = '400';
        cell.style.borderTop = preset.horizontalBorders && preset.borderColor !== 'transparent' ? `1px solid ${preset.borderColor}` : 'none';
        cell.style.borderBottom = preset.horizontalBorders && preset.borderColor !== 'transparent' ? `1px solid ${preset.borderColor}` : 'none';
        cell.style.borderLeft = preset.verticalBorders && preset.borderColor !== 'transparent' ? `1px solid ${preset.borderColor}` : 'none';
        cell.style.borderRight = preset.verticalBorders && preset.borderColor !== 'transparent' ? `1px solid ${preset.borderColor}` : 'none';

        if (opts.bandedRows && !isHeader && !isTotal && rIdx % 2 === 1 && preset.bandBg !== 'transparent') {
          cell.style.backgroundColor = preset.bandBg;
        }
        if (opts.bandedColumns && !isHeader && cIdx % 2 === 1 && preset.bandBg !== 'transparent') {
          cell.style.backgroundColor = preset.bandBg;
        }
        if (isFirstCol && preset.firstColBg) {
          cell.style.backgroundColor = preset.firstColBg;
          cell.style.color = preset.firstColText || '#0f172a';
          cell.style.fontWeight = '600';
        } else if (isFirstCol || isLastCol) {
          cell.style.fontWeight = '600';
        }
        if (isHeader) {
          cell.style.backgroundColor = preset.headerBg === 'transparent' ? '' : preset.headerBg;
          cell.style.color = preset.headerText;
          cell.style.fontWeight = '700';
        }
        if (isTotal) {
          cell.style.borderTop = `2px solid ${preset.borderColor === 'transparent' ? '#334155' : preset.borderColor}`;
          cell.style.fontWeight = '700';
        }
      });
    });
    handleInput(activePageIdxRef.current);
  };

  const handleToggleTableOption = (key: keyof TableStyleOptions) => {
    const next = { ...tableStyleOpts, [key]: !tableStyleOpts[key] };
    setTableStyleOpts(next);
    const tbl = getTargetTable();
    if (!tbl) return;
    const preset = PLAIN_TABLE_STYLES.find((p) => p.id === activeTableStyleId) || PLAIN_TABLE_STYLES[0];
    applyTableVisuals(tbl, preset, next);
  };

  const handleApplyTableStyle = (preset: TableStylePreset) => {
    setActiveTableStyleId(preset.id);
    const tbl = getTargetTable();
    if (!tbl) {
      showNotice(isAr ? 'اختر أو أدرج جدولاً أولاً.' : 'Click inside or insert a table first.');
      return;
    }
    pushSnapshot();
    applyTableVisuals(tbl, preset, tableStyleOpts);
    showNotice(isAr ? `تم تطبيق نمط الجدول: ${preset.label}` : `Applied table style: ${preset.label}`);
  };

  const handleTableShading = (hex: string) => {
    const cell = getTargetCell();
    if (!cell) {
      showNotice(isAr ? 'انقر داخل خلية جدول أولاً.' : 'Click inside a table cell first.');
      return;
    }
    pushSnapshot();
    cell.style.backgroundColor = hex === 'transparent' ? '' : hex;
    handleInput(activePageIdxRef.current);
  };

  const handleApplyBorderPreset = (kind: BorderPresetKind) => {
    if (kind === 'hr') {
      exec('insertHorizontalRule');
      return;
    }
    const tbl = getTargetTable();
    const cell = getTargetCell();
    if (!tbl) {
      showNotice(isAr ? 'اختر جدولاً أولاً.' : 'Click inside a table first.');
      return;
    }
    pushSnapshot();
    const css = `${tablePenWidthPt}pt ${tablePenStyle} ${tablePenColor}`;
    const rows = Array.from(tbl.rows);
    if (kind === 'none') {
      rows.forEach((tr) => Array.from(tr.cells).forEach((c) => { c.style.border = 'none'; }));
    } else if (kind === 'all') {
      rows.forEach((tr) => Array.from(tr.cells).forEach((c) => { c.style.border = css; }));
    } else if (kind === 'outside') {
      rows.forEach((tr, r) =>
        Array.from(tr.cells).forEach((c, col) => {
          if (r === 0) c.style.borderTop = css;
          if (r === rows.length - 1) c.style.borderBottom = css;
          if (col === 0) c.style.borderLeft = css;
          if (col === tr.cells.length - 1) c.style.borderRight = css;
        })
      );
    } else if (kind === 'inside' || kind === 'insideH' || kind === 'insideV') {
      rows.forEach((tr, r) =>
        Array.from(tr.cells).forEach((c, col) => {
          if ((kind === 'inside' || kind === 'insideH') && r > 0) c.style.borderTop = css;
          if ((kind === 'inside' || kind === 'insideV') && col > 0) c.style.borderLeft = css;
        })
      );
    } else if (cell) {
      if (kind === 'top') cell.style.borderTop = css;
      else if (kind === 'bottom') cell.style.borderBottom = css;
      else if (kind === 'left') cell.style.borderLeft = css;
      else if (kind === 'right') cell.style.borderRight = css;
      else if (kind === 'diagDown') cell.style.backgroundImage = `linear-gradient(to top right, transparent 49%, ${tablePenColor} 49.5%, ${tablePenColor} 50.5%, transparent 51%)`;
      else if (kind === 'diagUp') cell.style.backgroundImage = `linear-gradient(to bottom right, transparent 49%, ${tablePenColor} 49.5%, ${tablePenColor} 50.5%, transparent 51%)`;
    }
    handleInput(activePageIdxRef.current);
  };

  const handleTableInsertRow = (above: boolean) => {
    const tbl = getTargetTable();
    const cell = getTargetCell();
    if (!tbl) return;
    pushSnapshot();
    const refRow = (cell?.parentElement as HTMLTableRowElement | null) || tbl.rows[tbl.rows.length - 1];
    const rIdx = above ? refRow.rowIndex : refRow.rowIndex + 1;
    const newRow = tbl.insertRow(rIdx);
    const cols = refRow.cells.length || 3;
    for (let i = 0; i < cols; i++) {
      const td = newRow.insertCell(i);
      td.style.border = '1px solid #cbd5e1';
      td.style.padding = '6px 8px';
      td.style.fontSize = '12px';
      td.appendChild(document.createElement('br'));
    }
    handleInput(activePageIdxRef.current);
  };

  const handleTableInsertCol = (left: boolean) => {
    const tbl = getTargetTable();
    const cell = getTargetCell();
    if (!tbl) return;
    pushSnapshot();
    const colIdx = cell ? cell.cellIndex + (left ? 0 : 1) : (tbl.rows[0]?.cells.length || 0);
    Array.from(tbl.rows).forEach((tr, r) => {
      const el = document.createElement(r === 0 ? 'th' : 'td');
      el.style.border = '1px solid #cbd5e1';
      el.style.padding = '6px 8px';
      el.style.fontSize = '12px';
      if (r === 0) el.textContent = 'New';
      else el.appendChild(document.createElement('br'));
      tr.insertBefore(el, tr.cells[colIdx] || null);
    });
    handleInput(activePageIdxRef.current);
  };

  const handleTableDelete = (mode: 'cells' | 'columns' | 'rows' | 'table') => {
    const tbl = getTargetTable();
    const cell = getTargetCell();
    if (!tbl) return;
    pushSnapshot();
    if (mode === 'table') {
      tbl.remove();
      selectedTableRef.current = null;
      selectedCellRef.current = null;
    } else if (mode === 'rows' && cell?.parentElement) {
      tbl.deleteRow((cell.parentElement as HTMLTableRowElement).rowIndex);
      if (tbl.rows.length === 0) tbl.remove();
    } else if (mode === 'columns' && cell) {
      const ci = cell.cellIndex;
      Array.from(tbl.rows).forEach((tr) => { if (tr.cells[ci]) tr.deleteCell(ci); });
    } else if (mode === 'cells' && cell) {
      cell.textContent = '';
      cell.appendChild(document.createElement('br'));
    }
    handleInput(activePageIdxRef.current);
  };

  const handleTableFormula = (expr: string) => {
    const tbl = getTargetTable();
    const cell = getTargetCell();
    if (!tbl || !cell) {
      showNotice(isAr ? 'انقر داخل خلية جدول لحساب الصيغة.' : 'Click inside a table cell first.');
      return;
    }
    const row = cell.parentElement as HTMLTableRowElement;
    const ci = cell.cellIndex;
    const ri = row.rowIndex;
    const vals: number[] = [];
    if (expr.toUpperCase().includes('LEFT')) {
      for (let c = 0; c < ci; c++) {
        const n = parseFloat((row.cells[c]?.textContent || '').replace(/[^0-9.-]/g, ''));
        if (!Number.isNaN(n)) vals.push(n);
      }
    } else {
      for (let r = 0; r < ri; r++) {
        const n = parseFloat((tbl.rows[r]?.cells[ci]?.textContent || '').replace(/[^0-9.-]/g, ''));
        if (!Number.isNaN(n)) vals.push(n);
      }
    }
    const upper = expr.toUpperCase();
    let res = 0;
    if (upper.includes('AVERAGE')) res = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
    else if (upper.includes('COUNT')) res = vals.length;
    else if (upper.includes('MAX')) res = vals.length ? Math.max(...vals) : 0;
    else if (upper.includes('MIN')) res = vals.length ? Math.min(...vals) : 0;
    else res = vals.reduce((a, b) => a + b, 0);
    pushSnapshot();
    cell.textContent = Number.isInteger(res) ? String(res) : res.toFixed(2);
    handleInput(activePageIdxRef.current);
    showNotice(`${expr} = ${cell.textContent}`);
  };

  // ── CONTEXTUAL PICTURE FORMAT HELPERS ───────────────────────────────────────
  const getTargetImg = (): HTMLImageElement | null => {
    if (selectedImgRef.current && selectedImgRef.current.isConnected) {
      return selectedImgRef.current;
    }
    const first = getAllPageBodies().flatMap((b) => Array.from(b.querySelectorAll('img')))[0] as HTMLImageElement | undefined;
    if (first) {
      selectedImgRef.current = first;
      setSelectedPicSrc(first.currentSrc || first.src || null);
      return first;
    }
    return null;
  };

  const applyPictureStateToEl = (img: HTMLImageElement, st: PictureFormatState) => {
    img.style.width = `${Math.round(st.widthCm * 37.8)}px`;
    img.style.height = `${Math.round(st.heightCm * 37.8)}px`;
    img.style.maxWidth = '100%';
    img.style.objectFit = st.objectFit;
    if (st.aspectRatio !== 'auto') img.style.aspectRatio = st.aspectRatio;
    else img.style.aspectRatio = '';
    img.alt = st.altText;
    img.style.opacity = String(st.opacity);

    const filterParts = [
      `brightness(${st.brightness}%)`,
      `contrast(${st.contrast}%)`,
      `saturate(${st.saturate}%)`,
      st.sepia ? `sepia(${st.sepia}%)` : '',
      st.grayscale ? `grayscale(${st.grayscale}%)` : '',
      st.hueRotate ? `hue-rotate(${st.hueRotate}deg)` : '',
      st.invert ? `invert(${st.invert}%)` : '',
      st.blurPx ? `blur(${st.blurPx}px)` : '',
    ].filter(Boolean);
    img.style.filter = filterParts.join(' ');
    img.style.mixBlendMode = st.removeBg ? 'multiply' : 'normal';

    if (st.borderStyle !== 'none' && st.borderWidthPt > 0) {
      img.style.border = `${st.borderWidthPt}pt ${st.borderStyle} ${st.borderColor}`;
    } else if (st.styleId === 'none') {
      img.style.border = 'none';
    }

    const transforms: string[] = [];
    if (st.rotationDeg) transforms.push(`rotate(${st.rotationDeg}deg)`);
    if (st.flipX) transforms.push('scaleX(-1)');
    if (st.flipY) transforms.push('scaleY(-1)');
    img.style.transform = transforms.join(' ');

    const clipMap: Record<PictureFormatState['cropShape'], string> = {
      none: '',
      rounded: 'inset(0 round 16px)',
      oval: 'ellipse(48% 46% at 50% 50%)',
      triangle: 'polygon(50% 0%, 0% 100%, 100% 100%)',
      diamond: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
      star: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
      heart: 'polygon(50% 92%, 10% 45%, 18% 18%, 38% 12%, 50% 26%, 62% 12%, 82% 18%, 90% 45%)',
      hexagon: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
    };
    img.style.clipPath = clipMap[st.cropShape] || '';

    const effectShadowMap: Record<PictureFormatState['effect'], string> = {
      none: '',
      preset: '0 4px 14px rgba(15,23,42,0.28)',
      shadow: '6px 8px 14px rgba(15,23,42,0.38)',
      reflection: '0 14px 12px -6px rgba(43,87,154,0.35)',
      glow: '0 0 18px rgba(56,189,248,0.85)',
      softEdges: '0 0 16px rgba(255,255,255,0.9)',
      bevel: 'inset 0 0 0 3px rgba(255,255,255,0.5), 0 4px 10px rgba(0,0,0,0.3)',
      rotate3d: '10px 10px 18px rgba(0,0,0,0.32)',
    };
    if (st.effect !== 'none') img.style.boxShadow = effectShadowMap[st.effect];
    if (st.effect === 'rotate3d') img.style.transform = `${img.style.transform} perspective(600px) rotateY(-12deg)`.trim();

    if (st.position === 'inline' && st.wrapMode === 'inline') {
      img.style.cssFloat = 'none';
      img.style.display = 'block';
      img.style.margin = '10px 0';
    } else if (st.position.endsWith('-left')) {
      img.style.cssFloat = 'left';
      img.style.margin = '6px 14px 6px 0';
    } else if (st.position.endsWith('-right')) {
      img.style.cssFloat = 'right';
      img.style.margin = '6px 0 6px 14px';
    } else if (st.position.endsWith('-center')) {
      img.style.cssFloat = 'none';
      img.style.display = 'block';
      img.style.margin = '10px auto';
    }
    handleInput(activePageIdxRef.current);
  };

  const handlePatchPicture = (patch: Partial<PictureFormatState>, notice?: string) => {
    const next = { ...picState, ...patch };
    setPicState(next);
    const img = getTargetImg();
    if (img) {
      pushSnapshot();
      applyPictureStateToEl(img, next);
    } else if (notice) {
      showNotice(isAr ? 'أدرج صورة أو انقر على صورة أولاً.' : 'Insert or click a picture first.');
      return;
    }
    if (notice) showNotice(notice);
  };

  const handleApplyPictureStyle = (preset: PictureStylePreset) => {
    const img = getTargetImg();
    setPicState((prev) => ({ ...prev, styleId: preset.id }));
    if (!img) {
      showNotice(isAr ? 'أدرج صورة أو انقر على صورة أولاً.' : 'Insert or click a picture first.');
      return;
    }
    pushSnapshot();
    img.style.border = preset.border;
    img.style.borderRadius = preset.borderRadius;
    img.style.boxShadow = preset.boxShadow;
    img.style.padding = preset.padding || '0px';
    img.style.backgroundColor = preset.bg || 'transparent';
    img.style.transform = preset.transform || '';
    handleInput(activePageIdxRef.current);
    showNotice(`Applied style: ${preset.label}`);
  };

  const handleOpenInsertModal = (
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
  ) => {
    if (modal === 'hyperlink') {
      setHyperlinkSeedText(window.getSelection()?.toString().trim() || '');
    }
    setActiveInsertModal(modal);
  };

  const handleInsertShape = (shapeKind: string, label: string) => {
    if (shapeKind === 'canvas') {
      const canvasBox = document.createElement('div');
      canvasBox.style.border = '1px dashed #64748b';
      canvasBox.style.borderRadius = '6px';
      canvasBox.style.padding = '18px';
      canvasBox.style.margin = '12px 0';
      canvasBox.style.background = '#f8fafc';
      canvasBox.style.textAlign = 'center';
      canvasBox.style.fontSize = '12px';
      canvasBox.style.color = '#475569';
      canvasBox.textContent = isAr ? 'لوحة رسم جديدة — أضف الأشكال أو النصوص هنا' : 'Drawing Canvas — click here to type or arrange elements';
      appendBlock(canvasBox);
      showNotice(isAr ? 'تم إدراج لوحة رسم جديدة.' : 'New Drawing Canvas inserted.');
      return;
    }

    const wrap = document.createElement('div');
    wrap.style.display = 'inline-flex';
    wrap.style.flexDirection = 'column';
    wrap.style.alignItems = 'center';
    wrap.style.gap = '4px';
    wrap.style.margin = '10px 12px 10px 0';

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 120 72');
    svg.setAttribute('width', '120');
    svg.setAttribute('height', '72');

    const makeEl = (tag: string, attrs: Record<string, string>) => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      return node;
    };

    const fill = '#dbeafe';
    const stroke = '#2b579a';

    if (shapeKind === 'textbox') {
      const box = document.createElement('div');
      box.style.border = '1.5px solid #2b579a';
      box.style.background = '#ffffff';
      box.style.padding = '10px 14px';
      box.style.margin = '10px 0';
      box.style.fontSize = '12px';
      box.textContent = isAr ? 'مربع نص — اكتب هنا...' : 'Text Box — click here to type text...';
      appendBlock(box);
      showNotice(isAr ? 'تم إدراج مربع نص.' : 'Inserted Text Box.');
      return;
    }

    if (shapeKind === 'oval') {
      svg.appendChild(makeEl('ellipse', { cx: '60', cy: '36', rx: '48', ry: '26', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'roundRect' || shapeKind === 'roundSingleRect' || shapeKind === 'roundSameRect' || shapeKind === 'roundDiagRect') {
      svg.appendChild(makeEl('rect', { x: '10', y: '10', width: '100', height: '52', rx: '12', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'snipSingleRect' || shapeKind === 'snipSameRect' || shapeKind === 'snipDiagRect' || shapeKind === 'snipRoundRect') {
      svg.appendChild(makeEl('polygon', { points: '22,10 98,10 110,22 110,62 10,62 10,22', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'triangle') {
      svg.appendChild(makeEl('polygon', { points: '60,8 108,64 12,64', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'rightTriangle') {
      svg.appendChild(makeEl('polygon', { points: '18,10 106,62 18,62', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'parallelogram') {
      svg.appendChild(makeEl('polygon', { points: '28,10 110,10 92,62 10,62', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'trapezoid') {
      svg.appendChild(makeEl('polygon', { points: '28,10 92,10 110,62 10,62', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'diamond') {
      svg.appendChild(makeEl('polygon', { points: '60,6 110,36 60,66 10,36', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'pentagon' || shapeKind === 'pentagonArrow') {
      svg.appendChild(makeEl('polygon', { points: '12,12 86,12 108,36 86,60 12,60', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'hexagon' || shapeKind === 'heptagon' || shapeKind === 'octagon' || shapeKind === 'decagon' || shapeKind === 'dodecagon') {
      svg.appendChild(makeEl('polygon', { points: '34,10 86,10 106,36 86,62 34,62 14,36', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'pie') {
      svg.appendChild(makeEl('path', { d: 'M60,36 L60,10 A26,26 0 1,1 36,48 Z', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'chord') {
      svg.appendChild(makeEl('path', { d: 'M42,14 A26,26 0 1,0 82,54 Z', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'teardrop') {
      svg.appendChild(makeEl('path', { d: 'M60,10 C82,26 90,42 82,54 A24,24 0 1,1 38,54 C30,42 38,26 60,10 Z', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'donut') {
      svg.appendChild(makeEl('circle', { cx: '60', cy: '36', r: '26', fill, stroke, 'stroke-width': '2' }));
      svg.appendChild(makeEl('circle', { cx: '60', cy: '36', r: '12', fill: '#ffffff', stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'noSymbol') {
      svg.appendChild(makeEl('circle', { cx: '60', cy: '36', r: '25', fill: '#fee2e2', stroke: '#b91c1c', 'stroke-width': '2' }));
      svg.appendChild(makeEl('line', { x1: '42', y1: '18', x2: '78', y2: '54', stroke: '#b91c1c', 'stroke-width': '3' }));
    } else if (shapeKind === 'smiley') {
      svg.appendChild(makeEl('circle', { cx: '60', cy: '36', r: '26', fill: '#fef3c7', stroke: '#d97706', 'stroke-width': '2' }));
      svg.appendChild(makeEl('circle', { cx: '50', cy: '29', r: '2.5', fill: '#d97706' }));
      svg.appendChild(makeEl('circle', { cx: '70', cy: '29', r: '2.5', fill: '#d97706' }));
      svg.appendChild(makeEl('path', { d: 'M48,44 Q60,54 72,44', fill: 'none', stroke: '#d97706', 'stroke-width': '2.2' }));
    } else if (shapeKind === 'lightning') {
      svg.appendChild(makeEl('polygon', { points: '54,8 78,8 62,32 82,32 46,66 56,40 38,40', fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': '2' }));
    } else if (shapeKind === 'sun') {
      svg.appendChild(makeEl('circle', { cx: '60', cy: '36', r: '16', fill: '#fef08a', stroke: '#d97706', 'stroke-width': '2' }));
    } else if (shapeKind === 'moon') {
      svg.appendChild(makeEl('path', { d: 'M74,12 A24,24 0 1,0 74,60 A18,18 0 1,1 74,12 Z', fill: '#fef3c7', stroke: '#d97706', 'stroke-width': '2' }));
    } else if (shapeKind === 'cloud') {
      svg.appendChild(makeEl('path', { d: 'M34,56 H86 A12,12 0 0,0 88,33 A17,17 0 0,0 56,26 A13,13 0 0,0 34,56 Z', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'rightArrow' || shapeKind === 'stripedArrow' || shapeKind === 'notchedArrow' || shapeKind === 'chevronArrow' || shapeKind === 'calloutRightArrow') {
      svg.appendChild(makeEl('polygon', { points: '12,26 74,26 74,12 108,36 74,60 74,46 12,46', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'leftArrow') {
      svg.appendChild(makeEl('polygon', { points: '108,26 46,26 46,12 12,36 46,60 46,46 108,46', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'upArrow') {
      svg.appendChild(makeEl('polygon', { points: '44,64 76,64 76,32 94,32 60,6 26,32 44,32', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'downArrow' || shapeKind === 'calloutDownArrow') {
      svg.appendChild(makeEl('polygon', { points: '44,8 76,8 76,40 94,40 60,66 26,40 44,40', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'leftRightArrow' || shapeKind === 'upDownArrow' || shapeKind === 'quadArrow' || shapeKind === 'leftRightUpArrow') {
      svg.appendChild(makeEl('polygon', { points: '12,36 34,18 34,28 86,28 86,18 108,36 86,54 86,44 34,44 34,54', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'bentArrow' || shapeKind === 'uTurnArrow' || shapeKind === 'leftUpArrow' || shapeKind === 'bentUpArrow' || shapeKind === 'curvedRightArrow' || shapeKind === 'curvedLeftArrow' || shapeKind === 'circularArrow') {
      svg.appendChild(makeEl('path', { d: 'M32,58 V28 Q32,16 44,16 H78 V8 L100,22 L78,36 V28 H48 Q44,28 44,32 V58 Z', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'star') {
      svg.appendChild(makeEl('polygon', { points: '60,6 72,26 95,28 77,43 82,66 60,54 38,66 43,43 25,28 48,26', fill: '#fef3c7', stroke: '#d97706', 'stroke-width': '2' }));
    } else if (shapeKind === 'heart') {
      svg.appendChild(makeEl('path', { d: 'M60 62 C30 44 18 28 28 16 C37 7 51 11 60 22 C69 11 83 7 92 16 C102 28 90 44 60 62 Z', fill: '#ffe4e6', stroke: '#be123c', 'stroke-width': '2' }));
    } else if (shapeKind === 'line' || shapeKind === 'arrowLine' || shapeKind === 'dblArrowLine') {
      svg.appendChild(makeEl('line', { x1: '10', y1: '56', x2: '110', y2: '16', stroke, 'stroke-width': '2.5' }));
      if (shapeKind === 'arrowLine' || shapeKind === 'dblArrowLine') {
        svg.appendChild(makeEl('polygon', { points: '110,16 96,17 104,28', fill: stroke }));
      }
      if (shapeKind === 'dblArrowLine') {
        svg.appendChild(makeEl('polygon', { points: '10,56 24,55 16,44', fill: stroke }));
      }
    } else if (shapeKind === 'elbowConn' || shapeKind === 'elbowArrowConn' || shapeKind === 'elbowDblArrow') {
      svg.appendChild(makeEl('polyline', { points: '12,16 60,16 60,56 106,56', fill: 'none', stroke, 'stroke-width': '2.2' }));
    } else if (shapeKind === 'curvedConn' || shapeKind === 'curvedArrow' || shapeKind === 'curvedDblArrow' || shapeKind === 'curve' || shapeKind === 'arc' || shapeKind === 'scribble' || shapeKind === 'freeform') {
      svg.appendChild(makeEl('path', { d: 'M14,54 C42,8 78,64 106,18', fill: 'none', stroke, 'stroke-width': '2.4' }));
    } else if (shapeKind === 'leftBrace' || shapeKind === 'rightBrace' || shapeKind === 'bracePair' || shapeKind === 'bracketPair' || shapeKind === 'leftBracket' || shapeKind === 'rightBracket') {
      const txt = makeEl('text', { x: '60', y: '48', 'text-anchor': 'middle', 'font-size': '38', 'font-weight': '500', fill: stroke });
      txt.textContent = shapeKind.includes('Bracket') ? (shapeKind === 'leftBracket' ? '[' : shapeKind === 'rightBracket' ? ']' : '[  ]') : (shapeKind === 'leftBrace' ? '{' : shapeKind === 'rightBrace' ? '}' : '{  }');
      svg.appendChild(txt);
    } else if (shapeKind === 'fcTerminator') {
      svg.appendChild(makeEl('rect', { x: '10', y: '14', width: '100', height: '44', rx: '22', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'fcDocument') {
      svg.appendChild(makeEl('path', { d: 'M14,12 H106 V52 C82,42 54,66 14,56 Z', fill, stroke, 'stroke-width': '2' }));
    } else if (shapeKind === 'fcPredefined') {
      svg.appendChild(makeEl('rect', { x: '10', y: '12', width: '100', height: '48', fill, stroke, 'stroke-width': '2' }));
      svg.appendChild(makeEl('line', { x1: '24', y1: '12', x2: '24', y2: '60', stroke, 'stroke-width': '1.6' }));
      svg.appendChild(makeEl('line', { x1: '96', y1: '12', x2: '96', y2: '60', stroke, 'stroke-width': '1.6' }));
    } else if (shapeKind.startsWith('eq')) {
      const symMap: Record<string, string> = {
        eqPlus: '+',
        eqMinus: '−',
        eqMult: '×',
        eqDiv: '÷',
        eqEqual: '=',
        eqNotEqual: '≠',
      };
      svg.appendChild(makeEl('rect', { x: '24', y: '8', width: '72', height: '56', rx: '8', fill, stroke, 'stroke-width': '2' }));
      const txt = makeEl('text', { x: '60', y: '47', 'text-anchor': 'middle', 'font-size': '32', 'font-weight': 'bold', fill: stroke });
      txt.textContent = symMap[shapeKind] || '+';
      svg.appendChild(txt);
    } else {
      svg.appendChild(makeEl('rect', { x: '10', y: '10', width: '100', height: '52', fill, stroke, 'stroke-width': '2' }));
    }

    const cap = document.createElement('span');
    cap.style.fontSize = '10.5px';
    cap.style.color = '#475569';
    cap.textContent = label;
    wrap.appendChild(svg);
    wrap.appendChild(cap);
    appendBlock(wrap);
    showNotice(isAr ? `تم إدراج الشكل: ${label}` : `Inserted shape: ${label}`);
  };

  const handleInsertChart = (spec: ChartSpec) => {
    const card = document.createElement('div');
    card.style.border = '1px solid #cbd5e1';
    card.style.borderRadius = '6px';
    card.style.padding = '12px 14px';
    card.style.margin = '12px 0';
    card.style.background = '#ffffff';

    const title = document.createElement('div');
    title.style.textAlign = 'center';
    title.style.fontWeight = '700';
    title.style.fontSize = '13px';
    title.style.color = '#1e293b';
    title.style.marginBottom = '6px';
    title.textContent = spec.title || spec.variant;
    card.appendChild(title);

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 360 150');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '150');
    const makeEl = (tag: string, attrs: Record<string, string>) => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      return node;
    };

    const catLower = spec.category.toLowerCase();
    const varLower = spec.variant.toLowerCase();

    const drawGrid = () => {
      [25, 55, 85, 115].forEach((y) => {
        svg.appendChild(makeEl('line', { x1: '36', y1: String(y), x2: '340', y2: String(y), stroke: '#e2e8f0', 'stroke-width': '1' }));
      });
      svg.appendChild(makeEl('line', { x1: '36', y1: '125', x2: '340', y2: '125', stroke: '#94a3b8', 'stroke-width': '1.2' }));
    };

    if (catLower.includes('pie')) {
      const g = makeEl('g', { transform: 'translate(180,74)' });
      g.appendChild(makeEl('path', { d: 'M0,0 L0,-50 A50,50 0 1,1 -38,32 Z', fill: '#4f81bd', stroke: '#ffffff', 'stroke-width': '1.5' }));
      g.appendChild(makeEl('path', { d: 'M0,0 L-38,32 A50,50 0 0,1 -47,-18 Z', fill: '#ed7d31', stroke: '#ffffff', 'stroke-width': '1.5' }));
      g.appendChild(makeEl('path', { d: 'M0,0 L-47,-18 A50,50 0 0,1 -22,-45 Z', fill: '#a5a5a5', stroke: '#ffffff', 'stroke-width': '1.5' }));
      g.appendChild(makeEl('path', { d: 'M0,0 L-22,-45 A50,50 0 0,1 0,-50 Z', fill: '#ffc000', stroke: '#ffffff', 'stroke-width': '1.5' }));
      if (varLower.includes('doughnut')) {
        g.appendChild(makeEl('circle', { cx: '0', cy: '0', r: '22', fill: '#ffffff' }));
      }
      svg.appendChild(g);
    } else if (catLower === 'bar') {
      svg.appendChild(makeEl('line', { x1: '72', y1: '14', x2: '72', y2: '126', stroke: '#94a3b8', 'stroke-width': '1.2' }));
      svg.appendChild(makeEl('line', { x1: '72', y1: '126', x2: '336', y2: '126', stroke: '#94a3b8', 'stroke-width': '1.2' }));
      [
        [164, 102, 74],
        [98, 170, 74],
        [136, 70, 114],
        [176, 108, 194],
      ].forEach((vals, i) => {
        const y0 = 18 + i * 26;
        const lbl = makeEl('text', { x: '64', y: String(y0 + 14), 'font-size': '9', 'text-anchor': 'end', fill: '#64748b' });
        lbl.textContent = `Category ${4 - i}`;
        svg.appendChild(lbl);
        svg.appendChild(makeEl('rect', { x: '72', y: String(y0), width: String(vals[0]), height: '6', fill: '#4f81bd' }));
        svg.appendChild(makeEl('rect', { x: '72', y: String(y0 + 7), width: String(vals[1]), height: '6', fill: '#ed7d31' }));
        svg.appendChild(makeEl('rect', { x: '72', y: String(y0 + 14), width: String(vals[2]), height: '6', fill: '#a5a5a5' }));
      });
    } else if (catLower.includes('area')) {
      drawGrid();
      svg.appendChild(makeEl('polygon', { points: '44,125 44,32 118,32 192,46 266,74 332,36 332,125', fill: '#5b9bd5', opacity: '0.9' }));
      svg.appendChild(makeEl('polygon', { points: '44,125 44,86 118,86 192,86 266,60 332,30 332,125', fill: '#ed7d31', opacity: '0.9' }));
    } else if (catLower.includes('scatter')) {
      drawGrid();
      svg.appendChild(makeEl('line', { x1: '36', y1: '18', x2: '36', y2: '125', stroke: '#94a3b8', 'stroke-width': '1.2' }));
      const bPts = [[110, 96], [186, 56], [262, 34]];
      const oPts = [[110, 34], [186, 22], [262, 92]];
      const isBubble = varLower.includes('bubble');
      if (varLower.includes('line')) {
        svg.appendChild(makeEl('polyline', { fill: 'none', stroke: '#4f81bd', 'stroke-width': '2', points: bPts.map((p) => p.join(',')).join(' ') }));
        svg.appendChild(makeEl('polyline', { fill: 'none', stroke: '#ed7d31', 'stroke-width': '2', points: oPts.map((p) => p.join(',')).join(' ') }));
      }
      bPts.forEach(([cx, cy], i) => {
        svg.appendChild(makeEl('circle', { cx: String(cx), cy: String(cy), r: String(isBubble ? 9 + i * 3 : 4), fill: '#4f81bd', opacity: isBubble ? '0.8' : '1' }));
      });
      oPts.forEach(([cx, cy], i) => {
        svg.appendChild(makeEl('circle', { cx: String(cx), cy: String(cy), r: String(isBubble ? 12 - i * 2 : 4), fill: '#ed7d31', opacity: isBubble ? '0.8' : '1' }));
      });
    } else if (catLower === 'map') {
      svg.appendChild(makeEl('path', { d: 'M50,42 L98,32 L110,56 L82,72 L58,68 Z', fill: '#2e75b6' }));
      svg.appendChild(makeEl('path', { d: 'M96,76 L118,88 L110,124 L90,110 Z', fill: '#5b9bd5' }));
      svg.appendChild(makeEl('path', { d: 'M156,32 L208,30 L212,52 L166,54 Z', fill: '#1e4e79' }));
      svg.appendChild(makeEl('path', { d: 'M162,56 L206,62 L198,112 L172,106 L154,78 Z', fill: '#4f81bd' }));
      svg.appendChild(makeEl('path', { d: 'M214,32 L288,36 L296,72 L240,78 L214,58 Z', fill: '#9dc3e6' }));
      svg.appendChild(makeEl('path', { d: 'M264,90 L298,94 L292,118 L262,110 Z', fill: '#5b9bd5' }));
      svg.appendChild(makeEl('rect', { x: '326', y: '28', width: '10', height: '16', fill: '#1e4e79' }));
      svg.appendChild(makeEl('rect', { x: '326', y: '44', width: '10', height: '16', fill: '#4f81bd' }));
      svg.appendChild(makeEl('rect', { x: '326', y: '60', width: '10', height: '16', fill: '#9dc3e6' }));
    } else if (catLower === 'stock') {
      drawGrid();
      [
        { x: 74, top: 26, mid: 76, bot: 114 },
        { x: 128, top: 24, mid: 64, bot: 108 },
        { x: 182, top: 30, mid: 68, bot: 104 },
        { x: 236, top: 22, mid: 60, bot: 110 },
        { x: 290, top: 20, mid: 42, bot: 66 },
      ].forEach((b) => {
        svg.appendChild(makeEl('line', { x1: String(b.x), y1: String(b.top), x2: String(b.x), y2: String(b.bot), stroke: '#64748b', 'stroke-width': '2' }));
        svg.appendChild(makeEl('circle', { cx: String(b.x), cy: String(b.mid), r: '3.2', fill: '#a5a5a5' }));
      });
    } else if (catLower === 'surface') {
      svg.appendChild(makeEl('line', { x1: '48', y1: '102', x2: '278', y2: '124', stroke: '#cbd5e1', 'stroke-width': '1' }));
      svg.appendChild(makeEl('polygon', { points: '54,42 138,48 208,78 134,66', fill: '#ffc000', stroke: '#475569', 'stroke-width': '0.8' }));
      svg.appendChild(makeEl('polygon', { points: '138,48 224,32 272,52 208,78', fill: '#4f81bd', stroke: '#475569', 'stroke-width': '0.8' }));
      svg.appendChild(makeEl('polygon', { points: '208,78 272,52 322,26 284,74', fill: '#1e4e79', stroke: '#475569', 'stroke-width': '0.8' }));
      svg.appendChild(makeEl('polygon', { points: '134,66 208,78 284,74 198,98', fill: '#a5a5a5', stroke: '#475569', 'stroke-width': '0.8' }));
    } else if (catLower === 'radar') {
      const cx = 180;
      const cy = 76;
      const polyPts = (rScale: number[]) =>
        rScale
          .map((r, i) => {
            const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
            return `${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`;
          })
          .join(' ');
      [16, 32, 48, 60].forEach((r) => {
        svg.appendChild(makeEl('polygon', { points: polyPts([r, r, r, r, r]), fill: 'none', stroke: '#cbd5e1', 'stroke-width': '1' }));
      });
      svg.appendChild(makeEl('polygon', { points: polyPts([50, 52, 40, 44, 30]), fill: varLower.includes('filled') ? '#4f81bd' : 'none', opacity: varLower.includes('filled') ? '0.45' : '1', stroke: '#4f81bd', 'stroke-width': '2' }));
      svg.appendChild(makeEl('polygon', { points: polyPts([26, 22, 28, 38, 44]), fill: varLower.includes('filled') ? '#ed7d31' : 'none', opacity: varLower.includes('filled') ? '0.45' : '1', stroke: '#ed7d31', 'stroke-width': '2' }));
    } else if (catLower === 'treemap') {
      [
        { x: 24, y: 12, w: 62, h: 106, c: '#5b9bd5' },
        { x: 86, y: 12, w: 50, h: 106, c: '#5b9bd5' },
        { x: 136, y: 12, w: 26, h: 66, c: '#5b9bd5' },
        { x: 24, y: 118, w: 68, h: 20, c: '#5b9bd5' },
        { x: 92, y: 118, w: 70, h: 20, c: '#5b9bd5' },
        { x: 162, y: 12, w: 94, h: 70, c: '#ed7d31' },
        { x: 162, y: 82, w: 47, h: 56, c: '#ed7d31' },
        { x: 209, y: 82, w: 47, h: 56, c: '#ed7d31' },
        { x: 256, y: 12, w: 80, h: 62, c: '#a5a5a5' },
        { x: 256, y: 74, w: 40, h: 64, c: '#a5a5a5' },
        { x: 296, y: 74, w: 40, h: 64, c: '#a5a5a5' },
      ].forEach((r) => {
        svg.appendChild(makeEl('rect', { x: String(r.x), y: String(r.y), width: String(r.w), height: String(r.h), fill: r.c, stroke: '#ffffff', 'stroke-width': '1' }));
      });
    } else if (catLower === 'sunburst') {
      const g = makeEl('g', { transform: 'translate(180,75)' });
      g.appendChild(makeEl('path', { d: 'M0,0 L0,-60 A60,60 0 1,1 -18,57 Z', fill: '#5b9bd5', stroke: '#ffffff', 'stroke-width': '1.5' }));
      g.appendChild(makeEl('path', { d: 'M0,0 L-18,57 A60,60 0 0,1 -57,-16 Z', fill: '#a5a5a5', stroke: '#ffffff', 'stroke-width': '1.5' }));
      g.appendChild(makeEl('path', { d: 'M0,0 L-57,-16 A60,60 0 0,1 0,-60 Z', fill: '#ed7d31', stroke: '#ffffff', 'stroke-width': '1.5' }));
      g.appendChild(makeEl('circle', { cx: '0', cy: '0', r: '40', fill: 'none', stroke: '#ffffff', 'stroke-width': '1.5' }));
      g.appendChild(makeEl('circle', { cx: '0', cy: '0', r: '20', fill: '#ffffff' }));
      svg.appendChild(g);
    } else if (catLower === 'histogram') {
      drawGrid();
      [32, 64, 96, 102, 52, 26].forEach((h, i) => {
        svg.appendChild(makeEl('rect', { x: String(44 + i * 48), y: String(125 - h), width: '47', height: String(h), fill: '#5b9bd5', stroke: '#ffffff', 'stroke-width': '1' }));
      });
      if (varLower.includes('pareto')) {
        svg.appendChild(makeEl('polyline', { fill: 'none', stroke: '#ed7d31', 'stroke-width': '2.4', points: '68,94 116,64 164,42 212,28 260,22 308,18' }));
      }
    } else if (catLower.includes('box')) {
      drawGrid();
      [
        { x: 74, top: 38, bot: 94, med: 70, c: '#4f81bd' },
        { x: 98, top: 50, bot: 88, med: 64, c: '#ed7d31' },
        { x: 122, top: 44, bot: 92, med: 74, c: '#a5a5a5' },
        { x: 192, top: 42, bot: 96, med: 72, c: '#4f81bd' },
        { x: 216, top: 56, bot: 82, med: 68, c: '#ed7d31' },
        { x: 240, top: 32, bot: 78, med: 52, c: '#a5a5a5' },
      ].forEach((b) => {
        svg.appendChild(makeEl('line', { x1: String(b.x + 9), y1: String(b.top - 14), x2: String(b.x + 9), y2: String(b.bot + 14), stroke: b.c, 'stroke-width': '1.4' }));
        svg.appendChild(makeEl('rect', { x: String(b.x), y: String(b.top), width: '18', height: String(b.bot - b.top), fill: b.c, opacity: '0.88' }));
        svg.appendChild(makeEl('line', { x1: String(b.x), y1: String(b.med), x2: String(b.x + 18), y2: String(b.med), stroke: '#ffffff', 'stroke-width': '1.5' }));
      });
    } else if (catLower === 'waterfall') {
      drawGrid();
      [
        { y: 66, h: 59, c: '#a5a5a5' },
        { y: 48, h: 18, c: '#5b9bd5' },
        { y: 22, h: 26, c: '#5b9bd5' },
        { y: 22, h: 24, c: '#ed7d31' },
        { y: 46, h: 79, c: '#a5a5a5' },
        { y: 46, h: 38, c: '#ed7d31' },
        { y: 52, h: 32, c: '#5b9bd5' },
        { y: 40, h: 85, c: '#a5a5a5' },
      ].forEach((w, i) => {
        svg.appendChild(makeEl('rect', { x: String(48 + i * 36), y: String(w.y), width: '24', height: String(w.h), fill: w.c }));
      });
    } else if (catLower === 'funnel') {
      [
        { w: 220, y: 18 },
        { w: 170, y: 40 },
        { w: 118, y: 62 },
        { w: 72, y: 84 },
        { w: 34, y: 106 },
      ].forEach((r) => {
        svg.appendChild(makeEl('rect', { x: String(180 - r.w / 2), y: String(r.y), width: String(r.w), height: '16', fill: '#5b9bd5', rx: '2' }));
      });
    } else if (catLower === 'combo') {
      drawGrid();
      const sColors = ['#4f81bd', '#ed7d31', '#a5a5a5'];
      const series = spec.comboSeries && spec.comboSeries.length ? spec.comboSeries : [
        { name: 'Series1', type: 'Clustered Column' as const, secondaryAxis: false },
        { name: 'Series2', type: 'Clustered Column' as const, secondaryAxis: false },
        { name: 'Series3', type: 'Line' as const, secondaryAxis: false },
      ];
      const baseHeights = [
        [68, 44, 58, 78],
        [42, 74, 38, 52],
        [52, 60, 72, 92],
      ];
      series.forEach((s, idx) => {
        const vals = baseHeights[idx % 3];
        if (s.type === 'Area') {
          const pts = vals.map((h, i) => `${74 + i * 72},${125 - h}`).join(' ');
          svg.appendChild(makeEl('polygon', { points: `74,125 ${pts} 290,125`, fill: sColors[idx], opacity: '0.45' }));
        } else if (s.type === 'Line') {
          const pts = vals.map((h, i) => `${74 + i * 72},${125 - h}`).join(' ');
          svg.appendChild(makeEl('polyline', { fill: 'none', stroke: sColors[idx], 'stroke-width': '2.5', points: pts }));
        } else {
          vals.forEach((h, i) => {
            svg.appendChild(makeEl('rect', { x: String(56 + i * 72 + idx * 14), y: String(125 - h), width: '12', height: String(h), fill: sColors[idx] }));
          });
        }
      });
    } else if (catLower.includes('line')) {
      drawGrid();
      svg.appendChild(makeEl('polyline', { points: '52,82 140,48 228,70 316,32', fill: 'none', stroke: '#4f81bd', 'stroke-width': '2.5' }));
      svg.appendChild(makeEl('polyline', { points: '52,102 140,78 228,96 316,64', fill: 'none', stroke: '#ed7d31', 'stroke-width': '2.5' }));
      svg.appendChild(makeEl('polyline', { points: '52,66 140,94 228,54 316,84', fill: 'none', stroke: '#a5a5a5', 'stroke-width': '2' }));
    } else {
      drawGrid();
      const clusters = [
        [72, 42, 34],
        [46, 78, 36],
        [62, 36, 52],
        [82, 50, 88],
      ];
      const colors = ['#4f81bd', '#ed7d31', '#a5a5a5'];
      clusters.forEach((vals, cIdx) => {
        const baseX = 52 + cIdx * 74;
        vals.forEach((h, sIdx) => {
          svg.appendChild(
            makeEl('rect', {
              x: String(baseX + sIdx * 15),
              y: String(125 - h),
              width: '12',
              height: String(h),
              fill: colors[sIdx],
            })
          );
        });
        const lbl = makeEl('text', { x: String(baseX + 20), y: '140', 'text-anchor': 'middle', 'font-size': '10', fill: '#64748b' });
        lbl.textContent = `Category ${cIdx + 1}`;
        svg.appendChild(lbl);
      });
    }

    card.appendChild(svg);
    const meta = document.createElement('div');
    meta.style.textAlign = 'center';
    meta.style.fontSize = '10.5px';
    meta.style.color = '#64748b';
    meta.style.marginTop = '4px';
    meta.textContent = `${spec.category} — ${spec.variant}  •  ■ Series 1   ■ Series 2   ■ Series 3`;
    card.appendChild(meta);
    appendBlock(card);
    showNotice(isAr ? `تم إدراج المخطط: ${spec.variant}` : `Inserted ${spec.variant} chart.`);
  };

  const handleInsertHyperlink = (displayText: string, address: string) => {
    const cleanHref =
      address.startsWith('https://') ||
      address.startsWith('http://') ||
      address.startsWith('mailto:') ||
      address.startsWith('#')
        ? address
        : `https://${address}`;
    const a = document.createElement('a');
    a.href = cleanHref;
    a.target = cleanHref.startsWith('#') ? '_self' : '_blank';
    a.rel = 'noopener noreferrer';
    a.style.color = '#2b579a';
    a.style.textDecoration = 'underline';
    a.textContent = displayText || cleanHref;
    appendBlock(a);
    showNotice(isAr ? 'تم إدراج الارتباط التشعبي.' : 'Hyperlink inserted.');
  };

  const getDocumentBookmarks = (): Array<{ id: string; name: string }> => {
    const results: Array<{ id: string; name: string }> = [];
    getAllPageBodies().forEach((body) => {
      body.querySelectorAll<HTMLElement>('[data-bookmark], [id^="bm-"]').forEach((el) => {
        const id = el.id || el.getAttribute('data-bookmark') || '';
        const name = el.getAttribute('data-bookmark') || el.textContent?.replace(/[\[\]]/g, '').trim() || id;
        if (id) results.push({ id, name });
      });
    });
    return results;
  };

  const getDocumentAnchors = (): Array<{ id: string; label: string }> => {
    const out: Array<{ id: string; label: string }> = [];
    getDocumentBookmarks().forEach((b) => out.push({ id: b.id, label: `Bookmark: ${b.name}` }));
    getAllPageBodies().forEach((body) => {
      body.querySelectorAll<HTMLElement>('h1, h2, h3').forEach((h, idx) => {
        if (!h.id) h.id = `heading-${idx + 1}`;
        out.push({ id: h.id, label: h.textContent?.trim() || `Heading ${idx + 1}` });
      });
    });
    return out;
  };

  const handleAddBookmark = (name: string) => {
    const bm = document.createElement('span');
    const safeId = `bm-${name.replace(/[^a-zA-Z0-9_-]/g, '_')}-${Date.now().toString().slice(-4)}`;
    bm.id = safeId;
    bm.setAttribute('data-bookmark', name);
    bm.style.background = '#e0f2fe';
    bm.style.color = '#0369a1';
    bm.style.padding = '1px 6px';
    bm.style.borderRadius = '4px';
    bm.style.fontSize = '11px';
    bm.textContent = `[🔖 ${name}]`;
    appendBlock(bm);
    showNotice(isAr ? `تمت إضافة الإشارة المرجعية: ${name}` : `Bookmark "${name}" added.`);
  };

  const handleDeleteBookmark = (id: string) => {
    pushSnapshot();
    getAllPageBodies().forEach((body) => {
      body.querySelectorAll(`[id="${CSS.escape(id)}"]`).forEach((el) => el.remove());
    });
    handleInput(0);
    showNotice(isAr ? 'تم حذف الإشارة المرجعية.' : 'Bookmark deleted.');
  };

  const handleGoToBookmark = (id: string) => {
    const bodies = getAllPageBodies();
    for (let i = 0; i < bodies.length; i++) {
      const target = bodies[i].querySelector<HTMLElement>(`[id="${CSS.escape(id)}"]`);
      if (target) {
        setActivePageIdx(i);
        activePageIdxRef.current = i;
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.style.outline = '2px solid #0078d7';
        setTimeout(() => {
          target.style.outline = '';
        }, 1800);
        return;
      }
    }
  };

  const handleInsertStockAsset = (item: { label: string; glyph: string; color: string; bg: string; kind: string }) => {
    const box = document.createElement('div');
    box.style.display = 'inline-flex';
    box.style.alignItems = 'center';
    box.style.gap = '10px';
    box.style.padding = '8px 12px';
    box.style.margin = '8px 0';
    box.style.borderRadius = '8px';
    box.style.border = '1px solid #cbd5e1';
    box.style.background = item.bg;
    const iconSpan = document.createElement('span');
    iconSpan.style.fontSize = '24px';
    iconSpan.style.color = item.color;
    iconSpan.textContent = item.glyph;
    const labelWrap = document.createElement('div');
    const t = document.createElement('div');
    t.style.fontWeight = '700';
    t.style.fontSize = '12px';
    t.style.color = '#1e293b';
    t.textContent = item.label;
    const sub = document.createElement('div');
    sub.style.fontSize = '10px';
    sub.style.color = '#475569';
    sub.textContent = `Stock ${item.kind}`;
    labelWrap.appendChild(t);
    labelWrap.appendChild(sub);
    box.appendChild(iconSpan);
    box.appendChild(labelWrap);
    appendBlock(box);
    showNotice(isAr ? `تم إدراج: ${item.label}` : `Inserted ${item.kind}: ${item.label}`);
  };

  const handleInsert3DModel = (modelName: string, category: string, emoji: string) => {
    const box = document.createElement('div');
    box.style.border = '1px solid #c7d2fe';
    box.style.background = 'rgba(79,70,229,0.06)';
    box.style.borderRadius = '6px';
    box.style.padding = '12px 14px';
    box.style.margin = '12px 0';
    box.style.display = 'flex';
    box.style.alignItems = 'center';
    box.style.gap = '12px';
    const icon = document.createElement('div');
    icon.style.fontSize = '30px';
    icon.textContent = emoji;
    const info = document.createElement('div');
    const title = document.createElement('div');
    title.style.fontWeight = '700';
    title.style.fontSize = '12.5px';
    title.style.color = '#312e81';
    title.textContent = `3D Model: ${modelName}`;
    const meta = document.createElement('div');
    meta.style.fontSize = '11px';
    meta.style.color = '#4338ca';
    meta.textContent = `${category} · Embedded Interactive .GLB Asset`;
    info.appendChild(title);
    info.appendChild(meta);
    box.appendChild(icon);
    box.appendChild(info);
    appendBlock(box);
    showNotice(isAr ? `تم إدراج النموذج ثلاثي الأبعاد: ${modelName}` : `Inserted 3D Model: ${modelName}`);
  };

  const handleInsertHeaderVariant = (variant: 'blank' | 'three-col' | 'austin' | 'remove') => {
    const bodies = getAllPageBodies();
    if (bodies.length === 0) return;
    pushSnapshot();
    bodies.forEach((b) => b.querySelectorAll('[data-dz-header="true"]').forEach((n) => n.remove()));
    if (variant === 'remove') {
      handleInput(0);
      showNotice(isAr ? 'تمت إزالة رأس الصفحة.' : 'Header removed.');
      return;
    }
    const hd = document.createElement('div');
    hd.setAttribute('data-dz-header', 'true');
    hd.style.marginBottom = '14px';
    hd.style.paddingBottom = '6px';
    hd.style.fontSize = '10.5px';
    if (variant === 'three-col') {
      hd.style.display = 'flex';
      hd.style.justifyContent = 'space-between';
      hd.style.borderBottom = '1px solid #cbd5e1';
      hd.style.color = '#475569';
      ['UniSysDz Suite', docTitle || 'Document Header', new Date().toLocaleDateString()].forEach((txt) => {
        const s = document.createElement('span');
        s.textContent = txt;
        hd.appendChild(s);
      });
    } else if (variant === 'austin') {
      hd.style.background = '#eef5fb';
      hd.style.borderBottom = '2px solid #2b579a';
      hd.style.padding = '6px 10px';
      hd.style.color = '#2b579a';
      hd.style.fontWeight = '700';
      hd.textContent = docTitle || 'Austin Document Title';
    } else {
      hd.style.borderBottom = '1px solid #cbd5e1';
      hd.style.color = '#64748b';
      hd.textContent = isAr ? 'رأس الصفحة — اكتب النص هنا' : 'Type here — Document Header';
    }
    bodies[0].prepend(hd);
    handleInput(0);
    showNotice(isAr ? 'تم إدراج رأس الصفحة.' : `Applied "${variant}" Header.`);
  };

  const handleInsertFooterVariant = (variant: 'blank' | 'three-col' | 'austin' | 'remove') => {
    const bodies = getAllPageBodies();
    if (bodies.length === 0) return;
    pushSnapshot();
    bodies.forEach((b) => b.querySelectorAll('[data-dz-footer="true"]').forEach((n) => n.remove()));
    if (variant === 'remove') {
      handleInput(0);
      showNotice(isAr ? 'تمت إزالة تذييل الصفحة.' : 'Footer removed.');
      return;
    }
    const ft = document.createElement('div');
    ft.setAttribute('data-dz-footer', 'true');
    ft.style.marginTop = '16px';
    ft.style.paddingTop = '6px';
    ft.style.fontSize = '10.5px';
    if (variant === 'three-col') {
      ft.style.display = 'flex';
      ft.style.justifyContent = 'space-between';
      ft.style.borderTop = '1px solid #cbd5e1';
      ft.style.color = '#475569';
      ['Confidential', 'DzOffice Writer', `Page 1 of ${bodies.length}`].forEach((txt) => {
        const s = document.createElement('span');
        s.textContent = txt;
        ft.appendChild(s);
      });
    } else if (variant === 'austin') {
      ft.style.borderTop = '2px solid #2b579a';
      ft.style.color = '#2b579a';
      ft.style.display = 'flex';
      ft.style.justifyContent = 'space-between';
      ft.style.fontWeight = '600';
      const l = document.createElement('span');
      l.textContent = 'UniSysDz · Slimani Salim';
      const r = document.createElement('span');
      r.textContent = `Page ${bodies.length}`;
      ft.appendChild(l);
      ft.appendChild(r);
    } else {
      ft.style.borderTop = '1px solid #cbd5e1';
      ft.style.color = '#64748b';
      ft.textContent = isAr ? 'تذييل الصفحة — اكتب النص هنا' : 'Type here — Document Footer';
    }
    const activeBody = pageBodyRefs.current[pageIdsRef.current[activePageIdxRef.current]] || bodies[0];
    activeBody.appendChild(ft);
    handleInput(activePageIdxRef.current);
    showNotice(isAr ? 'تم إدراج تذييل الصفحة.' : `Applied "${variant}" Footer.`);
  };

  const toRoman = (num: number): string => {
    const vals: Array<[number, string]> = [[10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']];
    let n = num;
    let out = '';
    for (const [v, sym] of vals) {
      while (n >= v) {
        out += sym;
        n -= v;
      }
    }
    return out || 'i';
  };

  const toAlpha = (num: number, upper: boolean): string => {
    const base = upper ? 65 : 97;
    return String.fromCharCode(base + ((Math.max(1, num) - 1) % 26));
  };

  const formatPageNumberLabel = (pageIdx: number, cfg: PageNumberConfig): string => {
    const n = cfg.startMode === 'startAt' ? cfg.startAt + pageIdx : pageIdx + 1;
    let core = String(n);
    if (cfg.format === '- 1 -') core = `- ${n} -`;
    else if (cfg.format === 'a, b, c, ...') core = toAlpha(n, false);
    else if (cfg.format === 'A, B, C, ...') core = toAlpha(n, true);
    else if (cfg.format === 'i, ii, iii, ...') core = toRoman(n);
    else if (cfg.format === 'I, II, III, ...') core = toRoman(n).toUpperCase();
    return cfg.includeChapter ? `1${cfg.separator}${core}` : core;
  };

  const applyPageNumbersPlacement = (
    placement:
      | 'top-left'
      | 'top-center'
      | 'top-right'
      | 'bottom-left'
      | 'bottom-center'
      | 'bottom-right'
      | 'margin-left'
      | 'margin-right'
      | 'margin-vert-left'
      | 'margin-vert-right',
    cfg: PageNumberConfig
  ) => {
    const bodies = getAllPageBodies();
    if (bodies.length === 0) return;
    lastPageNumPlacementRef.current = placement;
    pushSnapshot();
    bodies.forEach((b, idx) => {
      b.querySelectorAll('[data-dz-pagenum="true"]').forEach((n) => n.remove());
      const pn = document.createElement('div');
      pn.setAttribute('data-dz-pagenum', 'true');
      pn.style.fontSize = '10.5px';
      pn.style.color = '#475569';
      pn.style.fontWeight = '600';
      const label = formatPageNumberLabel(idx, cfg);
      if (placement.startsWith('top-')) {
        pn.style.textAlign = placement === 'top-left' ? 'left' : placement === 'top-right' ? 'right' : 'center';
        pn.style.marginBottom = '10px';
        pn.textContent = label;
        b.prepend(pn);
      } else if (placement.startsWith('margin-')) {
        const isRight = placement.includes('right');
        const isVert = placement.includes('vert');
        pn.style.textAlign = isRight ? 'right' : 'left';
        if (isRight) {
          pn.style.borderRight = '3px solid #2b579a';
          pn.style.paddingRight = '6px';
        } else {
          pn.style.borderLeft = '3px solid #2b579a';
          pn.style.paddingLeft = '6px';
        }
        pn.style.marginBottom = '8px';
        pn.textContent = isVert ? `Page | ${label}` : `Page ${label}`;
        b.prepend(pn);
      } else {
        pn.style.textAlign = placement === 'bottom-left' ? 'left' : placement === 'bottom-right' ? 'right' : 'center';
        pn.style.marginTop = '10px';
        pn.textContent = label;
        b.appendChild(pn);
      }
    });
    handleInput(0);
    showNotice(isAr ? 'تم تحديث ترقيم الصفحات.' : 'Page numbers applied across pages.');
  };

  const handleInsertPageNumberVariant = (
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
  ) => {
    const bodies = getAllPageBodies();
    if (bodies.length === 0) return;
    if (variant === 'remove') {
      pushSnapshot();
      bodies.forEach((b) => b.querySelectorAll('[data-dz-pagenum="true"]').forEach((n) => n.remove()));
      handleInput(0);
      showNotice(isAr ? 'تمت إزالة أرقام الصفحات.' : 'Page numbers removed.');
      return;
    }
    if (variant === 'current') {
      exec('insertText', ` ${formatPageNumberLabel(activePageIdxRef.current, pageNumberConfig)} `);
      showNotice(isAr ? 'تم إدراج رقم الصفحة في الموضع الحالي.' : 'Inserted page number at cursor.');
      return;
    }
    if (variant === 'format-roman') {
      const nextCfg: PageNumberConfig = { ...pageNumberConfig, format: 'i, ii, iii, ...' };
      setPageNumberConfig(nextCfg);
      applyPageNumbersPlacement(lastPageNumPlacementRef.current, nextCfg);
      return;
    }
    applyPageNumbersPlacement(variant, pageNumberConfig);
  };

  const handleInsertTextBoxVariant = (
    variant: 'simple' | 'austin-quote' | 'austin-sidebar' | 'banded-quote' | 'banded-sidebar' | 'facet-quote' | 'draw'
  ) => {
    const box = document.createElement('div');
    box.style.margin = '12px 0';
    box.style.padding = '12px 14px';
    box.style.fontSize = '12px';

    const title = document.createElement('div');
    title.style.fontWeight = '700';
    title.style.marginBottom = '4px';

    const p = document.createElement('p');
    p.style.fontSize = '12px';

    if (variant === 'austin-quote') {
      box.style.borderTop = '2px solid #2b579a';
      box.style.borderBottom = '2px solid #2b579a';
      box.style.background = '#f8fafc';
      box.style.fontStyle = 'italic';
      title.style.color = '#2b579a';
      title.textContent = 'Austin Quote';
      p.textContent = 'Grab your reader’s attention with a great quote from the document or use this space to emphasize a key point.';
    } else if (variant === 'austin-sidebar') {
      box.style.borderLeft = '4px solid #2b579a';
      box.style.background = '#eef5fb';
      box.style.maxWidth = '65%';
      title.style.color = '#1e3a8a';
      title.textContent = 'Austin Sidebar';
      p.textContent = 'Sidebar summary for key technical highlights, metrics, or definitions.';
    } else if (variant === 'banded-quote') {
      box.style.borderTop = '5px solid #2b579a';
      box.style.background = '#2b579a';
      box.style.color = '#ffffff';
      box.style.borderRadius = '2px';
      title.textContent = 'Banded Quote';
      p.textContent = '“Highlight impactful conclusions and executive takeaways directly inline.”';
    } else if (variant === 'banded-sidebar') {
      box.style.border = '1px solid #cbd5e1';
      box.style.borderTop = '8px solid #0284c7';
      box.style.background = '#f8fafc';
      title.style.color = '#0369a1';
      title.textContent = 'Banded Sidebar';
      p.textContent = 'Structured side column with high-contrast accent header band.';
    } else if (variant === 'facet-quote') {
      box.style.borderLeft = '4px solid #059669';
      box.style.background = '#ecfdf5';
      title.style.color = '#065f46';
      title.textContent = 'Facet Quote';
      p.textContent = 'Modern green accent callout box — click anywhere inside to edit text.';
    } else if (variant === 'draw') {
      box.style.border = '1.5px dashed #2b579a';
      box.style.background = '#ffffff';
      title.style.color = '#2b579a';
      title.textContent = isAr ? 'مربع نص مرسوم' : 'Drawn Text Box';
      p.textContent = isAr ? 'اكتب محتوى مربع النص هنا...' : 'Click here to enter custom text box content...';
    } else {
      box.style.border = '1px solid #475569';
      box.style.background = '#ffffff';
      title.textContent = isAr ? 'مربع نص بسيط' : 'Simple Text Box';
      p.textContent = 'Grab your reader’s attention with a great quote or emphasize a key point.';
    }

    box.appendChild(title);
    box.appendChild(p);
    appendBlock(box);
    showNotice(isAr ? 'تم إدراج مربع النص.' : 'Text Box inserted.');
  };

  const handleInsertEquationFormula = (title: string, formula: string) => {
    const eq = document.createElement('div');
    eq.style.textAlign = 'center';
    eq.style.fontFamily = 'Cambria Math, Georgia, serif';
    eq.style.fontSize = '16px';
    eq.style.margin = '12px 0';
    eq.style.padding = '8px 12px';
    eq.style.background = 'rgba(43,87,154,0.04)';
    eq.style.borderRadius = '6px';
    eq.textContent = formula;
    const cap = document.createElement('div');
    cap.style.fontSize = '10px';
    cap.style.fontFamily = 'Segoe UI, sans-serif';
    cap.style.color = '#64748b';
    cap.style.marginTop = '2px';
    cap.textContent = title;
    eq.appendChild(cap);
    appendBlock(eq);
    setActiveTab('equation');
    showNotice(isAr ? `تم إدراج المعادلة: ${title}` : `Inserted equation: ${title}`);
  };

  const applyMergeTokensToText = (text: string, rec: MailRecipient) =>
    text
      .split('{{First_Name}}').join(rec.firstName)
      .split('{{Last_Name}}').join(rec.lastName)
      .split('{{Name}}').join(`${rec.firstName} ${rec.lastName}`)
      .split('{{Organization}}').join(rec.organization)
      .split('{{City}}').join(rec.city)
      .split('{{Country}}').join(rec.country)
      .split('{{Email}}').join(rec.email)
      .split('{{Date}}').join(new Date().toLocaleDateString(isAr ? 'ar-DZ' : 'en-GB'));

  const renderMailPreviewRecord = (idx: number) => {
    const rec = mailRecipients[idx];
    if (!rec || !mergeTemplateHtmlRef.current) return;
    restoreSanitizedHtml(mergeTemplateHtmlRef.current);
    requestAnimationFrame(() => {
      getAllPageBodies().forEach((el) => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let node: Node | null;
        while ((node = walker.nextNode())) {
          if (node.textContent && node.textContent.includes('{{')) {
            node.textContent = applyMergeTokensToText(node.textContent, rec);
          }
        }
      });
    });
  };

  const handleTogglePreviewMergeResults = () => {
    if (getAllPageBodies().length === 0 || mailRecipients.length === 0) return;
    if (!previewMergeResults) {
      mergeTemplateHtmlRef.current = getDocHtml();
      renderMailPreviewRecord(activeRecipientIdx);
      setPreviewMergeResults(true);
      showNotice(isAr ? 'تم تفعيل معاينة نتائج الدمج.' : 'Previewing merged recipient data.');
    } else {
      if (mergeTemplateHtmlRef.current !== null) {
        restoreSanitizedHtml(mergeTemplateHtmlRef.current);
        mergeTemplateHtmlRef.current = null;
      }
      setPreviewMergeResults(false);
    }
  };

  const handleChangeRecipientIdx = (idx: number) => {
    const clamped = Math.max(0, Math.min(Math.max(0, mailRecipients.length - 1), idx));
    setActiveRecipientIdx(clamped);
    if (previewMergeResults) {
      renderMailPreviewRecord(clamped);
    }
  };

  const handleToggleHighlightMergeFields = () => {
    if (getAllPageBodies().length === 0) return;
    const next = !highlightMergeFields;
    setHighlightMergeFields(next);
    if (next) {
      const tokens = (getDocInnerText().match(/\{\{[^}]+\}\}/g) || []).length;
      showNotice(isAr ? `تم تمييز ${tokens} حقل دمج في المستند.` : `Highlighted ${tokens} merge field(s) in document.`);
    }
  };

  const handleStartMailMerge = (kind: 'letters' | 'email' | 'envelopes' | 'labels' | 'directory') => {
    if (kind === 'envelopes') handleInsertSnippet('envelope');
    else if (kind === 'labels') handleInsertSnippet('labels');
    else if (kind === 'letters' || kind === 'email') {
      handleInsertSnippet('addressblock');
      handleInsertSnippet('greetingline');
    }
    showNotice(isAr ? `بدأ دمج المراسلات (${kind}).` : `Started Mail Merge (${kind}).`);
  };

  const handleCheckMergeErrors = () => {
    const text = getDocInnerText();
    const tokens = text.match(/\{\{[^}]+\}\}/g) || [];
    showNotice(
      mailRecipients.length === 0
        ? isAr ? 'تحذير: قائمة المستلمين فارغة.' : 'Warning: recipient list is empty.'
        : isAr
        ? `فحص الدمج سليم: ${mailRecipients.length} مستلم و ${tokens.length} حقل دمج.`
        : `No merge errors found: ${mailRecipients.length} recipients, ${tokens.length} merge field(s).`
    );
  };

  const handleFinishMerge = (mode: 'edit-doc' | 'print' | 'export-html') => {
    if (mailRecipients.length === 0) return;
    if (mode === 'print') {
      window.print();
      return;
    }
    const baseText = getDocInnerText();
    if (mode === 'edit-doc') {
      if (previewMergeResults && mergeTemplateHtmlRef.current) {
        restoreSanitizedHtml(mergeTemplateHtmlRef.current);
        mergeTemplateHtmlRef.current = null;
        setPreviewMergeResults(false);
      }
      const box = document.createElement('div');
      box.style.marginTop = '16px';
      mailRecipients.forEach((rec, i) => {
        const card = document.createElement('div');
        card.style.borderTop = '2px dashed #94a3b8';
        card.style.padding = '12px 0';
        card.style.marginTop = '8px';
        const hdr = document.createElement('div');
        hdr.style.fontSize = '10px';
        hdr.style.color = '#2b579a';
        hdr.style.fontWeight = '700';
        hdr.textContent = `Merged Copy #${i + 1} — ${rec.firstName} ${rec.lastName}`;
        const body = document.createElement('p');
        body.style.fontSize = '12px';
        body.style.whiteSpace = 'pre-wrap';
        body.textContent = applyMergeTokensToText(baseText, rec);
        card.appendChild(hdr);
        card.appendChild(body);
        box.appendChild(card);
      });
      appendBlock(box);
      showNotice(isAr ? `تم دمج ${mailRecipients.length} مستندات في المحرر.` : `Merged ${mailRecipients.length} personalized documents.`);
    } else if (mode === 'export-html') {
      const wrap = document.createElement('div');
      mailRecipients.forEach((rec, i) => {
        const sec = document.createElement('section');
        sec.style.borderBottom = '1px solid #cbd5e1';
        sec.style.padding = '16px 0';
        const h = document.createElement('h3');
        h.textContent = `Recipient ${i + 1}: ${rec.firstName} ${rec.lastName}`;
        const pre = document.createElement('pre');
        pre.style.fontFamily = 'sans-serif';
        pre.style.whiteSpace = 'pre-wrap';
        pre.textContent = applyMergeTokensToText(baseText, rec);
        sec.appendChild(h);
        sec.appendChild(pre);
        wrap.appendChild(sec);
      });
      downloadBlob(
        'DzOffice_Merged.html',
        `<!doctype html><html><head><meta charset="utf-8"><title>Merged Mailings</title></head><body>${wrap.innerHTML}</body></html>`,
        'text/html;charset=utf-8'
      );
      showNotice(isAr ? 'تم تصدير جميع المستندات المدمجة.' : 'Exported all merged recipient documents (.html).');
    }
  };

  const handleFindReplace = () => {
    if (!findText) return;
    const bodies = getAllPageBodies();
    if (bodies.length === 0) return;
    pushSnapshot();
    bodies.forEach((el) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        if (node.textContent && node.textContent.includes(findText)) {
          node.textContent = node.textContent.split(findText).join(replaceText);
        }
      }
    });
    handleInput(0);
  };

  const handleInsertCitation = (style: 'APA' | 'IEEE' | 'MLA' | 'Chicago' | 'Harvard') => {
    const r = refs[0];
    if (!r) return;
    const last = r.author.split(',')[0];
    const text =
      style === 'APA'
        ? `(${r.author}, ${r.year})`
        : style === 'IEEE'
        ? `[1]`
        : style === 'Chicago'
        ? `(${last} ${r.year}, p. 1)`
        : style === 'Harvard'
        ? `(${last}, ${r.year})`
        : `(${last} ${r.year})`;
    exec('insertText', ` ${text} `);
  };

  const handleNextFootnote = () => {
    const notes = getAllPageBodies().flatMap((b) =>
      Array.from(b.querySelectorAll('[data-note="footnote"], [data-note="endnote"]')) as HTMLElement[]
    );
    const note = notes[0];
    if (note) {
      note.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showNotice(isAr ? 'تم الانتقال إلى الحاشية.' : 'Jumped to note.');
    } else {
      showNotice(isAr ? 'لا توجد حواشٍ سفلية بعد.' : 'No footnotes or endnotes in this document yet.');
    }
  };

  const handleShowNotes = () => {
    const notes = getAllPageBodies().flatMap((b) =>
      Array.from(b.querySelectorAll('[data-note="footnote"], [data-note="endnote"]')) as HTMLElement[]
    );
    if (notes.length > 0) {
      notes[notes.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
      showNotice(isAr ? `تم العثور على ${notes.length} حاشية.` : `Showing ${notes.length} note(s) at document bottom.`);
    } else {
      showNotice(isAr ? 'لا توجد حواشٍ لعرضها.' : 'No notes yet — click Insert Footnote first.');
    }
  };

  const handleInsertBibliography = () => {
    const box = document.createElement('div');
    box.style.marginTop = '16px';
    box.style.borderTop = '1px solid #cbd5e1';
    box.style.paddingTop = '10px';
    const heading = document.createElement('h2');
    heading.style.fontSize = '15px';
    heading.style.fontWeight = '700';
    heading.textContent = isAr ? 'المراجع' : 'References';
    box.appendChild(heading);
    refs.forEach((r, idx) => {
      const p = document.createElement('p');
      p.style.fontSize = '12px';
      p.style.marginTop = '4px';
      p.textContent = `[${idx + 1}] ${r.author} (${r.year}). ${r.title}. ${r.venue}.`;
      box.appendChild(p);
    });
    appendBlock(box);
  };

  const refreshComments = () => {
    const nodes = getAllPageBodies().flatMap((b) =>
      Array.from(b.querySelectorAll('[data-comment="true"]'))
    );
    setCommentList(nodes.map((n) => (n.textContent || '').trim()));
  };

  const handleAddComment = () => {
    const note = document.createElement('span');
    note.setAttribute('data-comment', 'true');
    note.style.background = '#fef08a';
    note.style.padding = '1px 6px';
    note.style.borderRadius = '4px';
    note.style.fontSize = '11px';
    note.style.marginLeft = '6px';
    note.textContent = isAr ? ' [تعليق: للمراجعة] ' : ' [Comment: Review needed] ';
    appendBlock(note);
    refreshComments();
    refreshOutline();
  };

  const handleDeleteComment = () => {
    const nodes = getAllPageBodies().flatMap((b) =>
      Array.from(b.querySelectorAll('[data-comment="true"]'))
    );
    if (nodes.length === 0) {
      showNotice(isAr ? 'لا توجد تعليقات لحذفها.' : 'No comments to delete.');
      return;
    }
    pushSnapshot();
    nodes[nodes.length - 1].remove();
    handleInput(0);
    refreshComments();
    showNotice(isAr ? 'تم حذف آخر تعليق.' : 'Deleted most recent comment.');
  };

  const handleNavComment = (dir: 'prev' | 'next') => {
    const nodes = getAllPageBodies().flatMap((b) =>
      Array.from(b.querySelectorAll('[data-comment="true"]')) as HTMLElement[]
    );
    if (nodes.length === 0) {
      showNotice(isAr ? 'لا توجد تعليقات للتنقل بينها.' : 'No comments in document yet.');
      return;
    }
    const nextIdx =
      dir === 'next'
        ? (activeCommentIdx + 1) % nodes.length
        : (activeCommentIdx - 1 + nodes.length) % nodes.length;
    setActiveCommentIdx(nextIdx);
    nodes[nextIdx].scrollIntoView({ behavior: 'smooth', block: 'center' });
    showNotice(isAr ? `التعليق ${nextIdx + 1} من ${nodes.length}` : `Comment ${nextIdx + 1} of ${nodes.length}`);
  };

  const handleToggleReadAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showNotice(isAr ? 'القراءة الصوتية غير مدعومة في هذا المتصفح.' : 'Speech synthesis unavailable.');
      return;
    }
    if (isReadingAloud) {
      window.speechSynthesis.cancel();
      setIsReadingAloud(false);
      return;
    }
    const selText = window.getSelection()?.toString().trim();
    const spoken = selText || getDocInnerText().trim();
    if (!spoken) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(spoken.slice(0, 1200));
    utt.lang = rtl ? 'ar-SA' : 'en-US';
    utt.onend = () => setIsReadingAloud(false);
    utt.onerror = () => setIsReadingAloud(false);
    setIsReadingAloud(true);
    window.speechSynthesis.speak(utt);
  };

  const handleLookupThesaurus = () => {
    const word = (window.getSelection()?.toString() || '').trim().toLowerCase();
    const map: Record<string, string[]> = {
      good: ['excellent', 'strong', 'reliable', 'solid'],
      fast: ['rapid', 'swift', 'responsive', 'lightweight'],
      system: ['architecture', 'platform', 'environment', 'kernel'],
      document: ['manuscript', 'report', 'record', 'brief'],
      clean: ['clear', 'polished', 'structured', 'minimal'],
      build: ['compile', 'construct', 'assemble', 'create'],
    };
    if (word && map[word]) {
      showNotice(`Thesaurus (${word}): ${map[word].join(', ')}`);
    } else if (word) {
      showNotice(isAr ? `المرادفات لكلمة "${word}": اختر كلمة شائعة أو عدّلها مباشرة.` : `Thesaurus lookup for "${word}": clear, concise, structured`);
    } else {
      showNotice(isAr ? 'حدد كلمة في المحرر لعرض مرادفاتها.' : 'Select a word in the document to look up synonyms.');
    }
  };

  const handleCompareSaved = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HTML) || '';
      const savedTextLen = saved.replace(/<[^>]+>/g, '').trim().length;
      const diff = charCount - savedTextLen;
      showNotice(
        diff === 0
          ? isAr ? 'المستند مطابق لآخر نسخة محفوظة.' : 'Compare: Document matches last saved workspace copy.'
          : isAr
          ? `مقارنة: ${diff > 0 ? `+${diff}` : diff} حرف مقارنة بالنسخة المحفوظة.`
          : `Compare: ${diff > 0 ? `+${diff}` : diff} characters vs last saved version.`
      );
    } catch {
      showNotice('Compare ready after saving a local copy.');
    }
  };

  // Freehand ink canvas handlers
  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = rect.width;
    canvas.height = rect.height;
    ctx.strokeStyle = drawColor;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    drawingRef.current = true;
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawMode || !drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const endDraw = () => {
    drawingRef.current = false;
  };

  const clearDrawing = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const pageColorClass = (PAGE_COLORS.find((c) => c.id === pageBg) || PAGE_COLORS[0]).bgClass;
  const pageBorderDef = PAGE_BORDERS.find((b) => b.id === designState.pageBorderId) || PAGE_BORDERS[0];
  const effectDef = DESIGN_EFFECTS.find((e) => e.id === designState.effectId) || DESIGN_EFFECTS[0];
  const marginDef = MARGIN_OPTIONS.find((m) => m.id === layoutState.margins) || MARGIN_OPTIONS[0];
  const pageSizeDef = PAGE_SIZE_OPTIONS.find((s) => s.id === layoutState.pageSize) || PAGE_SIZE_OPTIONS[0];
  const pageWidthPx = layoutState.orientation === 'landscape' ? pageSizeDef.landscapeWidth : pageSizeDef.portraitWidth;
  const pageHeightPx = layoutState.orientation === 'landscape' ? pageSizeDef.landscapeHeight : pageSizeDef.portraitHeight;
  const maxContentHeightPx = Math.max(200, pageHeightPx - marginDef.padTop - marginDef.padBottom);
  layoutDimsRef.current = { maxContentHeightPx, viewMode };

  useEffect(() => {
    if (viewMode === 'print') {
      const raf = requestAnimationFrame(() => reflowAllPages());
      return () => cancelAnimationFrame(raf);
    }
  }, [layoutState.pageSize, layoutState.orientation, layoutState.margins, viewMode, lineSpacing]);

  const handleNewBlank = () => {
    pushSnapshot();
    const firstId = 'page-1';
    manualBreakPageIdsRef.current.clear();
    pageIdsRef.current = [firstId];
    setPageIds([firstId]);
    activePageIdxRef.current = 0;
    setActivePageIdx(0);
    const el = pageBodyRefs.current[firstId];
    if (el) {
      el.textContent = '';
      const p = document.createElement('p');
      p.textContent = isAr ? 'ابدأ الكتابة هنا...' : 'Start typing your document...';
      el.appendChild(p);
      editorRef.current = el;
    }
    updateMetrics();
  };

  const persistRecentDocs = (next: RecentWorkspaceDoc[]) => {
    setRecentDocs(next);
    try {
      localStorage.setItem(STORAGE_KEY_RECENT_DOCS, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleApplyTemplateId = (templateId: string, docTitleOverride?: string) => {
    pushSnapshot();
    const firstId = 'page-1';
    manualBreakPageIdsRef.current.clear();
    pageIdsRef.current = [firstId];
    setPageIds([firstId]);
    activePageIdxRef.current = 0;
    setActivePageIdx(0);
    const el = pageBodyRefs.current[firstId];
    if (!el) return;
    populateTemplateIntoElement(templateId, el, isAr);
    editorRef.current = el;
    if (docTitleOverride) {
      setDocTitle(docTitleOverride);
      const entry: RecentWorkspaceDoc = {
        id: `doc-${Date.now()}`,
        title: `${docTitleOverride}.docx`,
        location: 'UniSysDz Workspace',
        modifiedLabel: 'Just now',
        timestamp: Date.now(),
        pinned: false,
      };
      persistRecentDocs([entry, ...recentDocs.filter((d) => d.title !== entry.title)].slice(0, 12));
    }
    requestAnimationFrame(() => {
      reflowAllPages();
      updateMetrics();
      refreshOutline();
    });
  };

  const handleTogglePinRecent = (id: string) => {
    persistRecentDocs(recentDocs.map((d) => (d.id === id ? { ...d, pinned: !d.pinned } : d)));
  };

  const handleOpenRecentDoc = (doc: RecentWorkspaceDoc) => {
    setDocTitle(doc.title.replace(/\.[^.]+$/, ''));
    showNotice(isAr ? `تم فتح: ${doc.title}` : `Opened recent document: ${doc.title}`);
  };

  const handleOpenLocalFile = (content: string, isHtml: boolean, filename: string) => {
    pushSnapshot();
    setDocTitle(filename.replace(/\.[^.]+$/, '') || 'Opened_Document');
    if (isHtml) {
      restoreSanitizedHtml(content);
    } else {
      const firstId = 'page-1';
      pageIdsRef.current = [firstId];
      setPageIds([firstId]);
      activePageIdxRef.current = 0;
      setActivePageIdx(0);
      const el = pageBodyRefs.current[firstId];
      if (el) {
        el.textContent = '';
        content.split(/\r?\n/).forEach((line) => {
          const p = document.createElement('p');
          p.style.marginBottom = '6px';
          p.textContent = line;
          el.appendChild(p);
        });
        requestAnimationFrame(() => {
          reflowAllPages();
          updateMetrics();
        });
      }
    }
    showNotice(isAr ? `تم فتح الملف: ${filename}` : `Opened local file: ${filename}`);
  };

  return (
    <div className="relative flex flex-col flex-1 min-h-0 overflow-hidden bg-[#e8e8e8] dark:bg-slate-950">
      {backstageOpen && (
        <FileBackstageView
          lang={lang}
          docTitle={docTitle}
          onDocTitle={setDocTitle}
          wordCount={wordCount}
          charCount={charCount}
          undoCount={undoStack.length}
          autoSave={autoSave}
          onToggleAutoSave={() => setAutoSave((v) => !v)}
          showRuler={showRuler}
          onToggleRuler={() => setShowRuler((v) => !v)}
          showMarks={showMarks}
          onToggleMarks={() => setShowMarks((v) => !v)}
          rtl={rtl}
          onSetRtl={setRtl}
          onCloseBackstage={() => setBackstageOpen(false)}
          onNewBlank={handleNewBlank}
          onApplyTemplateId={handleApplyTemplateId}
          onOpenLocalFile={handleOpenLocalFile}
          onSaveNow={saveNow}
          onUndo={handleUndo}
          onExportMd={(fname) =>
            downloadBlob(fname || `${docTitle}.md`, getDocInnerText(), 'text/markdown;charset=utf-8')
          }
          onExportHtml={(fname) =>
            downloadBlob(
              fname || `${docTitle}.html`,
              `<!doctype html><html><head><meta charset="utf-8"><title>${docTitle}</title></head><body>${getDocHtml()}</body></html>`,
              'text/html;charset=utf-8'
            )
          }
          onExportTxt={(fname) =>
            downloadBlob(fname || `${docTitle}.txt`, getDocInnerText(), 'text/plain;charset=utf-8')
          }
          onPrint={() => window.print()}
          onCopyPlainText={() => {
            navigator.clipboard?.writeText(getDocInnerText()).catch(() => {});
          }}
          userName={wordOptions.userName}
          onOpenWordOptions={() => setShowOptionsModal(true)}
          recentDocs={recentDocs}
          onTogglePinRecent={handleTogglePinRecent}
          onOpenRecentDoc={handleOpenRecentDoc}
          currentDocPlainText={getDocInnerText()}
        />
      )}
      {showParagraphModal && (
        <ParagraphModal
          lang={lang}
          layout={layoutState}
          rtl={rtl}
          onApply={(nextLayout, nextRtl, saveAsDefault) => {
            setRtl(nextRtl);
            if (nextLayout.lineSpacingAt) {
              setLineSpacing(nextLayout.lineSpacingAt);
            }
            handleUpdateLayout(
              nextLayout,
              saveAsDefault
                ? isAr
                  ? 'تم حفظ إعدادات الفقرة كافتراضي.'
                  : 'Paragraph settings saved as default.'
                : isAr
                ? 'تم تطبيق تنسيق الفقرة.'
                : 'Paragraph formatting applied.'
            );
            if (saveAsDefault) {
              try {
                localStorage.setItem('dzoffice_default_paragraph_v1', JSON.stringify(nextLayout));
              } catch {
                // ignore storage errors
              }
            }
          }}
          onClose={() => setShowParagraphModal(false)}
        />
      )}
      {showOptionsModal && (
        <WordOptionsModal
          lang={lang}
          options={wordOptions}
          showRuler={showRuler}
          showMarks={showMarks}
          autoSave={autoSave}
          rtl={rtl}
          lineNumbers={layoutState.lineNumbers}
          hyphenation={layoutState.hyphenation}
          onSave={(nextOpts, flags) => {
            setWordOptions(nextOpts);
            try {
              localStorage.setItem(STORAGE_KEY_WORD_OPTIONS, JSON.stringify(nextOpts));
            } catch {
              // ignore storage errors
            }
            setShowRuler(flags.showRuler);
            setShowMarks(flags.showMarks);
            setAutoSave(flags.autoSave);
            setRtl(flags.rtl);
            handleUpdateLayout({ lineNumbers: flags.lineNumbers, hyphenation: flags.hyphenation });
            showNotice(isAr ? 'تم تطبيق وحفظ خيارات Word.' : 'Word Options saved and applied.');
          }}
          onClose={() => setShowOptionsModal(false)}
        />
      )}
      {activeInsertModal === 'customTable' && (
        <CustomTableModal
          lang={lang}
          onInsert={(rows, cols) => handleInsertCustomTable(rows, cols, 'standard')}
          onClose={() => setActiveInsertModal(null)}
        />
      )}
      {activeInsertModal === 'chart' && (
        <InsertChartModal
          lang={lang}
          onInsert={handleInsertChart}
          onClose={() => setActiveInsertModal(null)}
        />
      )}
      {activeInsertModal === 'hyperlink' && (
        <InsertHyperlinkModal
          lang={lang}
          initialText={hyperlinkSeedText}
          docAnchors={getDocumentAnchors()}
          onInsert={handleInsertHyperlink}
          onOpenBookmarkPicker={() => setActiveInsertModal('bookmark')}
          onClose={() => setActiveInsertModal(null)}
        />
      )}
      {activeInsertModal === 'bookmark' && (
        <BookmarkModal
          lang={lang}
          bookmarks={getDocumentBookmarks()}
          onAdd={handleAddBookmark}
          onDelete={handleDeleteBookmark}
          onGoTo={handleGoToBookmark}
          onClose={() => setActiveInsertModal(null)}
        />
      )}
      {(activeInsertModal === 'stockImages' || activeInsertModal === 'stockIcons') && (
        <StockImagesModal
          lang={lang}
          initialTab={activeInsertModal === 'stockIcons' ? 'Icons' : 'Images'}
          onInsert={handleInsertStockAsset}
          onClose={() => setActiveInsertModal(null)}
        />
      )}
      {activeInsertModal === 'models3d' && (
        <Models3DModal
          lang={lang}
          onInsert={handleInsert3DModel}
          onClose={() => setActiveInsertModal(null)}
        />
      )}
      {activeInsertModal === 'moreSymbols' && (
        <MoreSymbolsModal
          lang={lang}
          onInsertSymbol={(sym) => {
            exec('insertText', sym);
            showNotice(isAr ? `تم إدراج الرمز ${sym}` : `Inserted symbol ${sym}`);
          }}
          onClose={() => setActiveInsertModal(null)}
        />
      )}
      {activeInsertModal === 'pageNumFormat' && (
        <PageNumberFormatModal
          lang={lang}
          initialConfig={pageNumberConfig}
          onApply={(cfg) => {
            setPageNumberConfig(cfg);
            applyPageNumbersPlacement(lastPageNumPlacementRef.current, cfg);
          }}
          onClose={() => setActiveInsertModal(null)}
        />
      )}
      {activeInsertModal === 'inkEquation' && (
        <InkEquationModal
          lang={lang}
          onInsert={handleInsertEquationFormula}
          onClose={() => setActiveInsertModal(null)}
        />
      )}
      {showAltTextModal && (
        <AltTextModal
          lang={lang}
          initialText={picState.altText}
          onSave={(text) => handlePatchPicture({ altText: text }, 'Alt Text saved.')}
          onClose={() => setShowAltTextModal(false)}
        />
      )}
      {showFormulaModal && (
        <TableFormulaModal
          lang={lang}
          onInsert={handleTableFormula}
          onClose={() => setShowFormulaModal(false)}
        />
      )}
      {showTablePropsModal && (
        <TablePropertiesModal
          lang={lang}
          initialWidthPct={100}
          initialPaddingPx={6}
          initialAlign="left"
          onApply={(w, p, a) => {
            const tbl = getTargetTable();
            if (!tbl) return;
            pushSnapshot();
            tbl.style.width = `${w}%`;
            tbl.style.marginLeft = a === 'center' || a === 'right' ? 'auto' : '0';
            tbl.style.marginRight = a === 'center' || a === 'left' ? 'auto' : '0';
            tbl.querySelectorAll('td,th').forEach((c) => {
              (c as HTMLElement).style.padding = `${p}px`;
            });
            handleInput(activePageIdxRef.current);
            showNotice(isAr ? 'تم تحديث خصائص الجدول.' : 'Table properties updated.');
          }}
          onClose={() => setShowTablePropsModal(false)}
        />
      )}
      {!focusMode && (
      <WriterRibbon
        lang={lang}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === 'file') {
            setBackstageOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        fontFamily={fontFamily}
        onFontFamily={handleFontFamily}
        fontSize={fontSize}
        onFontSize={handleFontSize}
        fontColor={fontColor}
        onFontColor={(c) => {
          setFontColor(c);
          exec('foreColor', c);
        }}
        highlightColor={highlightColor}
        onHighlightColor={(c) => {
          setHighlightColor(c);
          exec('hiliteColor', c);
        }}
        lineSpacing={lineSpacing}
        onLineSpacing={setLineSpacing}
        rtl={rtl}
        onSetRtl={setRtl}
        showMarks={showMarks}
        onToggleMarks={() => setShowMarks((v) => !v)}
        showRuler={showRuler}
        onToggleRuler={() => setShowRuler((v) => !v)}
        showFind={showFind}
        onToggleFind={() => setShowFind((v) => !v)}
        drawMode={drawMode}
        onToggleDrawMode={() => setDrawMode((v) => !v)}
        drawColor={drawColor}
        onDrawColor={setDrawColor}
        onClearDrawing={clearDrawing}
        pageBg={pageBg}
        onPageBg={setPageBg}
        watermark={watermark}
        onWatermark={setWatermark}
        designState={designState}
        onApplyTheme={handleApplyTheme}
        onApplyStyleSet={handleApplyStyleSet}
        onApplyColorScheme={handleApplyColorScheme}
        onApplyFontPairing={handleApplyFontPairing}
        onApplyParagraphSpacing={handleApplyParagraphSpacing}
        onApplyEffect={handleApplyEffect}
        onApplyPageBorder={handleApplyPageBorder}
        onSetDesignDefault={handleSetDesignDefault}
        layoutState={layoutState}
        onUpdateLayout={handleUpdateLayout}
        showSelectionPane={showSelectionPane}
        onToggleSelectionPane={() => {
          refreshOutline();
          setShowSelectionPane((v) => !v);
        }}
        onInsertBreak={handleInsertBreak}
        zoom={zoom}
        onZoom={setZoom}
        autoSave={autoSave}
        onToggleAutoSave={() => setAutoSave((v) => !v)}
        canUndo={undoStack.length > 0}
        canRedo={redoStack.length > 0}
        savedFlash={savedFlash}
        onSaveNow={saveNow}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onExec={exec}
        onChangeCase={handleChangeCase}
        onSortLines={handleSortLines}
        onApplyStyle={handleApplyStyle}
        onInsertSnippet={handleInsertSnippet}
        onInsertPicture={() => fileInputRef.current?.click()}
        onRunToolAction={handleRunToolAction}
        onNewDoc={handleNewBlank}
        onExportMd={() =>
          downloadBlob('DzOffice_Doc.md', getDocInnerText(), 'text/markdown;charset=utf-8')
        }
        onExportHtml={() =>
          downloadBlob(
            'DzOffice_Doc.html',
            `<!doctype html><html><head><meta charset="utf-8"><title>DzOffice Document</title></head><body>${getDocHtml()}</body></html>`,
            'text/html;charset=utf-8'
          )
        }
        onExportTxt={() =>
          downloadBlob('DzOffice_Doc.txt', getDocInnerText(), 'text/plain;charset=utf-8')
        }
        onPrint={() => window.print()}
        onToggleZotero={() => setShowZotero((v) => !v)}
        onInsertCitation={handleInsertCitation}
        citationStyle={citationStyle}
        onCitationStyle={setCitationStyle}
        citationProvider={citationProvider}
        onCitationProvider={(p) => {
          setCitationProvider(p);
          showNotice(isAr ? `مزود المراجع الحالي: ${p}` : `Citation provider set to ${p}`);
        }}
        onInsertBibliography={handleInsertBibliography}
        onOpenMendeley={() => {
          setCitationProvider('Mendeley');
          setShowZotero(true);
        }}
        onNextFootnote={handleNextFootnote}
        onShowNotes={handleShowNotes}
        onToggleRustPanel={onToggleRustPanel}
        onFormatPainter={() => setFormatPainterActive((v) => !v)}
        formatPainterActive={formatPainterActive}
        onAddComment={handleAddComment}
        mailRecipientsCount={mailRecipients.length}
        onStartMailMerge={handleStartMailMerge}
        onToggleRecipients={() => setShowRecipientsPane((v) => !v)}
        onLoadSampleRecipients={() => {
          setMailRecipients(INITIAL_RECIPIENTS);
          setActiveRecipientIdx(0);
          showNotice(isAr ? 'تم تحميل قائمة المستلمين التجريبية.' : 'Sample UniSysDz recipient list loaded.');
        }}
        onClearRecipients={() => {
          setMailRecipients([]);
          setPreviewMergeResults(false);
          showNotice(isAr ? 'تم مسح قائمة المستلمين.' : 'Recipient list cleared.');
        }}
        highlightMergeFields={highlightMergeFields}
        onToggleHighlightMergeFields={handleToggleHighlightMergeFields}
        previewMergeResults={previewMergeResults}
        onTogglePreviewMergeResults={handleTogglePreviewMergeResults}
        activeRecipientIdx={activeRecipientIdx}
        onChangeRecipientIdx={handleChangeRecipientIdx}
        onCheckMergeErrors={handleCheckMergeErrors}
        onFinishMerge={handleFinishMerge}
        onMailNotice={showNotice}
        collapseRibbon={wordOptions.collapseRibbon}
        showAddinTabs={wordOptions.showAddinTabs}
        hiddenRibbonTabs={wordOptions.hiddenRibbonTabs}
        showQat={wordOptions.showQat}
        isReadingAloud={isReadingAloud}
        onToggleReadAloud={handleToggleReadAloud}
        showComments={showComments}
        onToggleShowComments={() => setShowComments((v) => !v)}
        onDeleteComment={handleDeleteComment}
        onNavComment={handleNavComment}
        markupMode={markupMode}
        onMarkupMode={(m) => {
          setMarkupMode(m);
          showNotice(`Markup view: ${m}`);
        }}
        showReviewingPane={showReviewingPane}
        onToggleReviewingPane={() => {
          refreshComments();
          setShowReviewingPane((v) => !v);
        }}
        trackChanges={trackChanges}
        onToggleTrackChanges={() => {
          setTrackChanges((v) => !v);
          showNotice(trackChanges ? 'Track Changes: Off' : 'Track Changes: Recording edits');
        }}
        docProtected={docProtected}
        onToggleProtectDoc={() => {
          setDocProtected((v) => !v);
          showNotice(docProtected ? 'Editing unlocked' : 'Document protected (Read-only)');
        }}
        hideInk={hideInk}
        onToggleHideInk={() => setHideInk((v) => !v)}
        onLookupThesaurus={handleLookupThesaurus}
        onCompareSaved={handleCompareSaved}
        viewMode={viewMode}
        onViewMode={(m) => {
          setViewMode(m);
          if (m === 'outline') {
            refreshOutline();
            setShowNavPane(true);
          } else if (m === 'read') {
            setZoom(110);
          } else if (m === 'print') {
            setZoom(100);
          }
        }}
        focusMode={focusMode}
        onToggleFocusMode={() => setFocusMode((v) => !v)}
        immersiveReader={immersiveReader}
        onToggleImmersiveReader={() => {
          setImmersiveReader((v) => !v);
          showNotice(immersiveReader ? 'Exited Immersive Reader' : 'Immersive Reader active');
        }}
        pageMovement={pageMovement}
        onPageMovement={(p) => setPageMovement(p)}
        showGridlines={showGridlines}
        onToggleGridlines={() => setShowGridlines((v) => !v)}
        showNavPane={showNavPane}
        onToggleNavPane={() => {
          refreshOutline();
          setShowNavPane((v) => !v);
        }}
        splitWindow={splitWindow}
        onToggleSplitWindow={() => setSplitWindow((v) => !v)}
        onInsertTimestampMacro={() => {
          exec('insertText', ` [UniSysDz Macro · ${new Date().toLocaleString()}] `);
        }}
        onOpenDocProperties={() => setBackstageOpen(true)}
        onOpenHelpPane={(sec) => setHelpSection((prev) => (prev === sec ? null : sec))}
        onOpenParagraphDialog={() => setShowParagraphModal(true)}
        onInsertCustomTable={handleInsertCustomTable}
        onOpenInsertModal={handleOpenInsertModal}
        onInsertShape={handleInsertShape}
        onInsertHeaderVariant={handleInsertHeaderVariant}
        onInsertFooterVariant={handleInsertFooterVariant}
        onInsertPageNumberVariant={handleInsertPageNumberVariant}
        onInsertTextBoxVariant={handleInsertTextBoxVariant}
        onInsertEquationFormula={handleInsertEquationFormula}
        tableDesignProps={{
          lang,
          styleOptions: tableStyleOpts,
          activeStyleId: activeTableStyleId,
          penColor: tablePenColor,
          penWidthPt: tablePenWidthPt,
          penStyle: tablePenStyle,
          borderPainterActive,
          onToggleOption: handleToggleTableOption,
          onApplyStyle: handleApplyTableStyle,
          onClearStyle: () => {
            const tbl = getTargetTable();
            if (!tbl) return;
            pushSnapshot();
            tbl.querySelectorAll('td,th').forEach((c) => {
              const el = c as HTMLElement;
              el.style.backgroundColor = '';
              el.style.border = '1px solid #cbd5e1';
              el.style.color = '#0f172a';
            });
            handleInput(activePageIdxRef.current);
            showNotice(isAr ? 'تم مسح تنسيق الجدول.' : 'Table style cleared.');
          },
          onShading: handleTableShading,
          onPenColor: setTablePenColor,
          onPenWidth: setTablePenWidthPt,
          onPenStyle: setTablePenStyle,
          onApplyBorderPreset: handleApplyBorderPreset,
          onToggleBorderPainter: () => {
            setBorderPainterActive((v) => !v);
            showNotice(borderPainterActive ? 'Border Painter off.' : 'Border Painter active — click table cells to paint borders.');
          },
          onDrawTable: () => handleInsertCustomTable(3, 3, 'standard'),
          onToggleGridlines: () => setShowGridlines((v) => !v),
          onOpenTableProps: () => setShowTablePropsModal(true),
        }}
        tableLayoutProps={{
          lang,
          cellHeightCm: tableCellHeightCm,
          cellWidthCm: tableCellWidthCm,
          showGridlines,
          onSelect: (mode) => {
            const tbl = getTargetTable();
            const cell = getTargetCell();
            if (!tbl) return;
            const range = document.createRange();
            if (mode === 'table') range.selectNode(tbl);
            else if (mode === 'row' && cell?.parentElement) range.selectNodeContents(cell.parentElement);
            else if (mode === 'cell' && cell) range.selectNodeContents(cell);
            else range.selectNodeContents(tbl);
            const sel = window.getSelection();
            sel?.removeAllRanges();
            sel?.addRange(range);
          },
          onToggleGridlines: () => setShowGridlines((v) => !v),
          onOpenProperties: () => setShowTablePropsModal(true),
          onDrawTable: () => handleInsertCustomTable(3, 3, 'standard'),
          onEraser: () => {
            const cell = getTargetCell();
            if (!cell) return;
            pushSnapshot();
            cell.style.border = 'none';
            handleInput(activePageIdxRef.current);
          },
          onDelete: handleTableDelete,
          onInsertRowAbove: () => handleTableInsertRow(true),
          onInsertRowBelow: () => handleTableInsertRow(false),
          onInsertColLeft: () => handleTableInsertCol(true),
          onInsertColRight: () => handleTableInsertCol(false),
          onMergeCells: () => {
            const cell = getTargetCell();
            const next = cell?.nextElementSibling as HTMLTableCellElement | null;
            if (!cell || !next) {
              showNotice(isAr ? 'اختر خلية بجانبها خلية أخرى للدمج.' : 'Place cursor in a cell with a right neighbor to merge.');
              return;
            }
            pushSnapshot();
            cell.textContent = `${(cell.textContent || '').trim()} ${(next.textContent || '').trim()}`.trim();
            cell.colSpan = (cell.colSpan || 1) + (next.colSpan || 1);
            next.remove();
            handleInput(activePageIdxRef.current);
          },
          onSplitCells: () => {
            const cell = getTargetCell();
            if (!cell || cell.colSpan <= 1) {
              showNotice(isAr ? 'الخلية غير مدمجة للتقسيم.' : 'Select a merged cell to split.');
              return;
            }
            pushSnapshot();
            const span = cell.colSpan;
            cell.colSpan = 1;
            for (let i = 1; i < span; i++) {
              const td = document.createElement(cell.tagName.toLowerCase());
              td.style.border = '1px solid #cbd5e1';
              td.style.padding = '6px 8px';
              td.appendChild(document.createElement('br'));
              cell.after(td);
            }
            handleInput(activePageIdxRef.current);
          },
          onSplitTable: () => {
            const tbl = getTargetTable();
            const cell = getTargetCell();
            if (!tbl || !cell?.parentElement) return;
            const splitRowIdx = (cell.parentElement as HTMLTableRowElement).rowIndex;
            if (splitRowIdx <= 0) return;
            pushSnapshot();
            const newTbl = tbl.cloneNode(false) as HTMLTableElement;
            const rowsToMove = Array.from(tbl.rows).slice(splitRowIdx);
            rowsToMove.forEach((r) => newTbl.appendChild(r));
            const spacer = document.createElement('p');
            spacer.appendChild(document.createElement('br'));
            tbl.after(spacer, newTbl);
            handleInput(activePageIdxRef.current);
          },
          onCellHeight: (cm) => {
            setTableCellHeightCm(cm);
            const cell = getTargetCell();
            if (cell?.parentElement) {
              (cell.parentElement as HTMLElement).style.height = `${Math.round(cm * 37.8)}px`;
              handleInput(activePageIdxRef.current);
            }
          },
          onCellWidth: (cm) => {
            setTableCellWidthCm(cm);
            const cell = getTargetCell();
            if (cell) {
              cell.style.width = `${Math.round(cm * 37.8)}px`;
              handleInput(activePageIdxRef.current);
            }
          },
          onDistributeRows: () => {
            const tbl = getTargetTable();
            if (!tbl) return;
            tbl.querySelectorAll('tr').forEach((r) => { (r as HTMLElement).style.height = '32px'; });
            handleInput(activePageIdxRef.current);
          },
          onDistributeCols: () => {
            const tbl = getTargetTable();
            if (!tbl) return;
            tbl.style.tableLayout = 'fixed';
            const cols = tbl.rows[0]?.cells.length || 1;
            Array.from(tbl.rows).forEach((tr) => {
              Array.from(tr.cells).forEach((c) => { c.style.width = `${(100 / cols).toFixed(1)}%`; });
            });
            handleInput(activePageIdxRef.current);
          },
          onAutoFit: (mode) => {
            const tbl = getTargetTable();
            if (!tbl) return;
            if (mode === 'contents') { tbl.style.width = 'auto'; tbl.style.tableLayout = 'auto'; }
            else if (mode === 'window') { tbl.style.width = '100%'; tbl.style.tableLayout = 'auto'; }
            else { tbl.style.width = '100%'; tbl.style.tableLayout = 'fixed'; }
            handleInput(activePageIdxRef.current);
          },
          onAlignCell: (h, v) => {
            const cell = getTargetCell();
            if (!cell) return;
            cell.style.textAlign = h;
            cell.style.verticalAlign = v;
            handleInput(activePageIdxRef.current);
          },
          onCycleTextDir: () => {
            const cell = getTargetCell();
            if (!cell) return;
            const cur = cell.style.writingMode;
            cell.style.writingMode = cur === 'vertical-rl' ? 'vertical-lr' : cur === 'vertical-lr' ? 'horizontal-tb' : 'vertical-rl';
            handleInput(activePageIdxRef.current);
          },
          onCycleCellMargins: () => {
            const tbl = getTargetTable();
            if (!tbl) return;
            const cur = (tbl.querySelector('td,th') as HTMLElement | null)?.style.padding || '6px';
            const next = cur.startsWith('6') ? '12px' : cur.startsWith('12') ? '3px' : '6px';
            tbl.querySelectorAll('td,th').forEach((c) => { (c as HTMLElement).style.padding = next; });
            handleInput(activePageIdxRef.current);
          },
          onSortTable: () => {
            const tbl = getTargetTable();
            if (!tbl || tbl.rows.length < 3) return;
            pushSnapshot();
            const bodyRows = Array.from(tbl.rows).slice(1);
            bodyRows.sort((a, b) => (a.cells[0]?.textContent || '').localeCompare(b.cells[0]?.textContent || ''));
            bodyRows.forEach((r) => tbl.appendChild(r));
            handleInput(activePageIdxRef.current);
          },
          onRepeatHeader: () => {
            const tbl = getTargetTable();
            if (!tbl || !tbl.rows[0]) return;
            if (!tbl.tHead) {
              const th = tbl.createTHead();
              th.appendChild(tbl.rows[0]);
            }
            showNotice(isAr ? 'تم تفعيل تكرار صف الرأس.' : 'Header row marked to repeat across pages.');
          },
          onConvertToText: () => {
            const tbl = getTargetTable();
            if (!tbl) return;
            pushSnapshot();
            const lines = Array.from(tbl.rows).map((r) => Array.from(r.cells).map((c) => (c.textContent || '').trim()).join('\t'));
            const pre = document.createElement('p');
            pre.textContent = lines.join(' | ');
            tbl.replaceWith(pre);
            selectedTableRef.current = null;
            handleInput(activePageIdxRef.current);
          },
          onOpenFormula: () => setShowFormulaModal(true),
        }}
        pictureFormatProps={{
          lang,
          state: picState,
          selectedSrc: selectedPicSrc,
          onPatch: handlePatchPicture,
          onApplyStyle: handleApplyPictureStyle,
          onReset: (withSize) => {
            const next = withSize
              ? { ...DEFAULT_PICTURE_STATE, altText: picState.altText }
              : { ...DEFAULT_PICTURE_STATE, widthCm: picState.widthCm, heightCm: picState.heightCm, altText: picState.altText };
            setPicState(next);
            const img = getTargetImg();
            if (img) {
              pushSnapshot();
              applyPictureStateToEl(img, next);
              img.style.borderRadius = '6px';
              img.style.boxShadow = 'none';
              img.style.padding = '0';
              if (withSize) { img.style.width = 'auto'; img.style.height = 'auto'; }
              handleInput(activePageIdxRef.current);
            }
            showNotice(withSize ? 'Picture and size reset.' : 'Picture formatting reset.');
          },
          onChangePicture: (src) => {
            if (src === 'device') fileInputRef.current?.click();
            else if (src === 'stock' || src === 'online') setActiveInsertModal('stockImages');
            else if (src === 'icons') setActiveInsertModal('stockIcons');
            else showNotice(isAr ? 'استخدم Ctrl+V للصق صورة من الحافظة.' : 'Press Ctrl+V to paste an image from clipboard.');
          },
          onApplyLayout: (layoutName) => {
            const img = getTargetImg();
            if (!img) return;
            pushSnapshot();
            const wrap = document.createElement('div');
            wrap.style.border = '1px solid #cbd5e1';
            wrap.style.borderRadius = '8px';
            wrap.style.padding = '10px';
            wrap.style.margin = '12px 0';
            wrap.style.background = '#f8fafc';
            wrap.style.textAlign = 'center';
            const clone = img.cloneNode(true) as HTMLImageElement;
            const cap = document.createElement('div');
            cap.style.fontSize = '11px';
            cap.style.color = '#475569';
            cap.style.marginTop = '6px';
            cap.style.fontWeight = '600';
            cap.textContent = `${layoutName} — ${img.alt || 'Picture Caption'}`;
            wrap.appendChild(clone);
            wrap.appendChild(cap);
            img.replaceWith(wrap);
            selectedImgRef.current = clone;
            handleInput(activePageIdxRef.current);
            showNotice(`Applied Picture Layout: ${layoutName}`);
          },
          onOpenAltText: () => setShowAltTextModal(true),
          onBringForward: () => {
            const img = getTargetImg();
            if (img) { img.style.position = 'relative'; img.style.zIndex = '20'; }
          },
          onSendBackward: () => {
            const img = getTargetImg();
            if (img) { img.style.position = 'relative'; img.style.zIndex = '1'; }
          },
          onToggleSelectionPane: () => {
            refreshOutline();
            setShowSelectionPane((v) => !v);
          },
          onAlignImage: (mode) => {
            if (mode === 'left') handlePatchPicture({ position: 'top-left' }, 'Aligned Left');
            else if (mode === 'center' || mode === 'page' || mode === 'margin') handlePatchPicture({ position: 'top-center' }, 'Aligned Center');
            else if (mode === 'right') handlePatchPicture({ position: 'top-right' }, 'Aligned Right');
          },
          onToggleGridlines: () => setShowGridlines((v) => !v),
        }}
      />
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInsertPictureFile}
        className="hidden"
      />

      {toolMessage && (
        <div className="px-3 py-1 bg-[#2b579a] text-white text-[11px] flex items-center justify-between shrink-0">
          <span>{toolMessage}</span>
          <button type="button" onClick={() => setToolMessage(null)} className="cursor-pointer opacity-80 hover:opacity-100">
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Optional Find & Replace Strip */}
      {showFind && (
        <div className="flex flex-wrap items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs shrink-0">
          <input
            type="text"
            value={findText}
            onChange={(e) => setFindText(e.target.value)}
            placeholder={isAr ? 'بحث عن...' : 'Find text...'}
            className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
          />
          <input
            type="text"
            value={replaceText}
            onChange={(e) => setReplaceText(e.target.value)}
            placeholder={isAr ? 'استبدال بـ...' : 'Replace with...'}
            className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
          />
          <button
            type="button"
            onClick={handleFindReplace}
            className="px-2.5 py-1 rounded bg-[#2b579a] text-white text-[11px] font-medium cursor-pointer"
          >
            {isAr ? 'استبدال الكل' : 'Replace All'}
          </button>
          <button type="button" onClick={() => setShowFind(false)} className="ml-auto p-1 cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Horizontal Ruler with Tab-Stop Corner Box */}
      {showRuler && !focusMode && viewMode === 'print' && (
        <div className="h-5 bg-[#f3f3f3] dark:bg-slate-900 border-b border-slate-300 dark:border-slate-800 flex items-center shrink-0 select-none">
          {/* Corner Tab Stop Selector Box (matches vertical ruler width w-6) */}
          <button
            type="button"
            title={isAr ? 'تبديل نوع علامة الجدولة' : `Tab Stop Mode: ${rulerTabMode} (click to cycle)`}
            onClick={() =>
              setRulerTabMode((m) => (m === 'L' ? '⊥' : m === '⊥' ? '⅃' : m === '⅃' ? '⊥.' : 'L'))
            }
            className="w-6 h-full border-r border-slate-300 dark:border-slate-700 bg-[#f3f3f3] dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer"
          >
            {rulerTabMode}
          </button>

          <div className="flex-1 flex justify-center overflow-hidden px-4">
            <div
              style={{ width: `${pageWidthPx}px` }}
              className="relative h-3.5 bg-[#e6e6e6] dark:bg-slate-800 border border-slate-300/70 dark:border-slate-700 max-w-full flex items-center overflow-hidden"
            >
              {/* Shaded Left Margin */}
              <div
                style={{ width: `${Math.min(18, 7 + layoutState.indentLeftCm * 2)}%` }}
                className="h-full bg-[#e4e4e4] dark:bg-slate-800 shrink-0"
              />
              {/* Active White Text Zone */}
              <div className="flex-1 h-full bg-white dark:bg-slate-950 relative flex items-center justify-between px-1">
                {/* Left Indent Hourglass Marker */}
                <button
                  type="button"
                  title="Left Indent (+0.5cm on click, Shift+Click resets)"
                  onClick={(e) => {
                    const nextVal = e.shiftKey ? 0 : layoutState.indentLeftCm >= 2.5 ? 0 : Number((layoutState.indentLeftCm + 0.5).toFixed(1));
                    handleUpdateLayout({ indentLeftCm: nextVal });
                  }}
                  className="absolute -left-1.5 top-0 bottom-0 w-3 flex flex-col items-center justify-between pointer-events-auto cursor-ew-resize"
                >
                  <span className="w-2 h-1.5 bg-slate-400/70 border border-slate-600/80 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                  <span className="w-2 h-1.5 bg-slate-400/70 border border-slate-600/80 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
                </button>

                {/* Cm Tick Marks 1..14 */}
                {Array.from({ length: 14 }).map((_, idx) => (
                  <div key={idx} className="flex-1 flex items-center justify-between text-[8.5px] font-sans text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="h-1.5 w-px bg-slate-400/70" />
                    <span className="h-0.5 w-px bg-slate-400/60" />
                    <span>{idx + 1}</span>
                    <span className="h-0.5 w-px bg-slate-400/60" />
                  </div>
                ))}

                {/* Right Indent House Marker */}
                <button
                  type="button"
                  title="Right Indent (+0.5cm on click, Shift+Click resets)"
                  onClick={(e) => {
                    const nextVal = e.shiftKey ? 0 : layoutState.indentRightCm >= 2.5 ? 0 : Number((layoutState.indentRightCm + 0.5).toFixed(1));
                    handleUpdateLayout({ indentRightCm: nextVal });
                  }}
                  className="absolute -right-1.5 bottom-0 w-3 h-2.5 flex items-end justify-center cursor-ew-resize"
                >
                  <span className="w-2 h-2 bg-slate-400/70 border border-slate-600/80 [clip-path:polygon(50%_0,100%_45%,100%_100%,0_100%,0_45%)]" />
                </button>
              </div>
              {/* Shaded Right Margin */}
              <div
                style={{ width: `${Math.min(18, 7 + layoutState.indentRightCm * 2)}%` }}
                className="h-full bg-[#e4e4e4] dark:bg-slate-800 shrink-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Workspace (+ Vertical Ruler / Navigation Pane / Zotero / Reviewing Pane) */}
      <div className={`flex flex-1 min-h-0 overflow-hidden ${focusMode ? 'bg-slate-900/95' : ''}`}>
        {/* Vertical Ruler */}
        {showRuler && !focusMode && viewMode === 'print' && (
          <div className="w-6 shrink-0 bg-[#f3f3f3] dark:bg-slate-900 border-r border-slate-300 dark:border-slate-800 flex flex-col items-center py-5 select-none overflow-hidden">
            <div className="w-3.5 flex-1 max-h-[420px] bg-[#e4e4e4] dark:bg-slate-800 border border-slate-300/70 dark:border-slate-700 flex flex-col">
              <div className="h-8 bg-[#e4e4e4] dark:bg-slate-800 border-b border-slate-300/50" />
              <div className="flex-1 bg-white dark:bg-slate-950 flex flex-col items-center justify-between py-1 text-[8px] font-sans text-slate-500 dark:text-slate-400 tabular-nums">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center leading-none">
                    <span className="w-1.5 h-px bg-slate-400/70 mb-0.5" />
                    <span className="-rotate-90">{idx + 1}</span>
                  </div>
                ))}
              </div>
              <div className="h-6 bg-[#e4e4e4] dark:bg-slate-800 border-t border-slate-300/50" />
            </div>
          </div>
        )}

        {showNavPane && !focusMode && (
          <aside className="w-52 shrink-0 border-r border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col gap-2 overflow-y-auto text-xs">
            <div className="flex items-center justify-between font-semibold text-[#2b579a] dark:text-sky-300">
              <span>{isAr ? 'جزء التنقل' : 'Navigation'}</span>
              <button type="button" onClick={() => setShowNavPane(false)} className="cursor-pointer">
                <X className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
            <div className="text-[10px] text-slate-500">
              {isAr ? 'العناوين والفقرات' : 'Headings & Blocks'}
            </div>
            <div className="space-y-1 flex-1 overflow-y-auto">
              {outlineItems.map((it) => (
                <button
                  key={`nav-${it.tag}-${it.idx}`}
                  type="button"
                  onClick={() => {
                    const allNodes = getAllPageBodies().flatMap((b) => Array.from(b.children) as HTMLElement[]);
                    allNodes[it.idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="w-full text-left px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 truncate cursor-pointer text-[11px]"
                >
                  <span className="font-mono text-[9.5px] uppercase text-[#2b579a] mr-1">{it.tag}</span>
                  <span>{it.label}</span>
                </button>
              ))}
            </div>
          </aside>
        )}

        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="flex-1 overflow-auto py-5 px-4 flex justify-center items-start">
            <div
              style={{
                transform: `scale(${zoom / 100})`,
                transformOrigin: 'top center',
              }}
              className={
                pageMovement === 'side' && viewMode === 'print'
                  ? 'flex flex-wrap justify-center items-start gap-6 max-w-full'
                  : 'flex flex-col items-center gap-5 max-w-full w-full'
              }
            >
              {pageIds.map((pid, pIdx) => (
                <div
                  key={pid}
                  onClick={(e) => {
                    activePageIdxRef.current = pIdx;
                    setActivePageIdx(pIdx);
                    const b = pageBodyRefs.current[pid];
                    if (b) {
                      editorRef.current = b;
                      if (e.target === e.currentTarget) {
                        b.focus();
                        if (b.lastChild) placeCaretInNode(b.lastChild, true);
                      }
                    }
                  }}
                  style={{
                    width: viewMode === 'web' ? '100%' : `${pageWidthPx}px`,
                    height: viewMode === 'print' ? `${pageHeightPx}px` : undefined,
                    minHeight: viewMode === 'web' ? `${pageHeightPx}px` : undefined,
                    padding: marginDef.paddingCss,
                    border: viewMode === 'web' ? 'none' : pageBorderDef.style,
                    backgroundColor: immersiveReader ? '#fbf3e0' : undefined,
                    backgroundImage: showGridlines
                      ? 'linear-gradient(to right, rgba(43,87,154,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(43,87,154,0.08) 1px, transparent 1px)'
                      : undefined,
                    backgroundSize: showGridlines ? '20px 20px' : undefined,
                    boxShadow:
                      viewMode === 'web'
                        ? 'none'
                        : designState.pageBorderId === 'shadow'
                        ? '6px 6px 0 rgba(51,65,85,0.28)'
                        : effectDef.cardShadow,
                  }}
                  className={`relative max-w-full transition-all overflow-hidden shrink-0 ${pageColorClass}`}
                >
                  {watermark && (
                    <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden">
                      <span className="text-5xl font-bold tracking-widest -rotate-24 opacity-[0.07]">
                        {watermark}
                      </span>
                    </div>
                  )}

                  {layoutState.lineNumbers && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute top-10 bottom-10 left-2 w-6 flex flex-col gap-3 text-[9px] font-mono text-slate-400 text-right pr-1 border-r border-slate-200/70"
                    >
                      {Array.from({ length: 20 }).map((_, idx) => (
                        <span key={idx}>{idx + 1}</span>
                      ))}
                    </div>
                  )}

                  <div
                    ref={getPageBodyRefCallback(pid)}
                    contentEditable={!docProtected}
                    suppressContentEditableWarning
                    spellCheck={wordOptions.spellCheck}
                    dir={rtl ? 'rtl' : 'ltr'}
                    onFocus={() => {
                      activePageIdxRef.current = pIdx;
                      setActivePageIdx(pIdx);
                      editorRef.current = pageBodyRefs.current[pid] || null;
                      try {
                        document.execCommand('defaultParagraphSeparator', false, 'p');
                      } catch {
                        // ignore
                      }
                    }}
                    onMouseDown={(e) => {
                      const target = e.target as HTMLElement | null;
                      if (!target) return;
                      if (target.tagName === 'IMG') {
                        const img = target as HTMLImageElement;
                        selectedImgRef.current = img;
                        setSelectedPicSrc(img.currentSrc || img.src || null);
                        const rect = img.getBoundingClientRect();
                        if (rect.width > 0 && rect.height > 0) {
                          setPicState((prev) => ({
                            ...prev,
                            widthCm: Math.max(1, Number((rect.width / 37.8).toFixed(2))),
                            heightCm: Math.max(1, Number((rect.height / 37.8).toFixed(2))),
                            altText: img.alt || '',
                          }));
                        }
                        setActiveTab('pictureFormat');
                        return;
                      }
                      const cell = target.closest('td,th') as HTMLTableCellElement | null;
                      const tbl = target.closest('table') as HTMLTableElement | null;
                      if (tbl) {
                        selectedTableRef.current = tbl;
                        if (cell) {
                          selectedCellRef.current = cell;
                          if (borderPainterActive) {
                            cell.style.border = `${tablePenWidthPt}pt ${tablePenStyle} ${tablePenColor}`;
                            handleInput(pIdx);
                          }
                        }
                        if (activeTab !== 'tableDesign' && activeTab !== 'tableLayout') {
                          setActiveTab('tableDesign');
                        }
                      }
                    }}
                    onKeyDown={(e) => {
                      const body = pageBodyRefs.current[pid];
                      if (!body) return;
                      if (e.key === 'Backspace' && pIdx > 0) {
                        const empty = (body.innerText || '').replace(/\u200B/g, '').trim() === '' && body.children.length <= 1;
                        if (empty) {
                          e.preventDefault();
                          const prevId = pageIdsRef.current[pIdx - 1];
                          const prevBody = pageBodyRefs.current[prevId];
                          manualBreakPageIdsRef.current.delete(pid);
                          delete pageRefHandlersRef.current[pid];
                          const trimmed = pageIdsRef.current.filter((id) => id !== pid);
                          pageIdsRef.current = trimmed;
                          setPageIds(trimmed);
                          activePageIdxRef.current = pIdx - 1;
                          setActivePageIdx(pIdx - 1);
                          if (prevBody) {
                            editorRef.current = prevBody;
                            prevBody.focus();
                            if (prevBody.lastChild) placeCaretInNode(prevBody.lastChild, true);
                          }
                          updateMetrics();
                        }
                      }
                    }}
                    onInput={() => handleInput(pIdx)}
                    style={{
                      fontFamily: fontFamily.replace(' (Body)', ''),
                      lineHeight: immersiveReader ? 2.0 : lineSpacing,
                      fontSize: immersiveReader ? '15.5px' : undefined,
                      columnCount: layoutState.columns,
                      columnGap: layoutState.columns > 1 ? '28px' : undefined,
                      hyphens: layoutState.hyphenation ? 'auto' : 'none',
                      paddingLeft: layoutState.lineNumbers ? '22px' : undefined,
                    }}
                    className={`relative z-10 w-full focus:outline-none text-[13.5px] ${
                      !showComments || markupMode === 'none' || markupMode === 'original'
                        ? '[&_[data-comment="true"]]:hidden'
                        : ''
                    } ${
                      wordOptions.highContrastFocus ? 'focus:ring-2 focus:ring-[#2b579a] rounded-sm' : ''
                    } ${
                      showMarks ? '[&>p]:after:content-["¶"] [&>p]:after:text-sky-500 [&>p]:after:ml-1 [&>p]:after:opacity-60' : ''
                    }`}
                  />

                  {pIdx === 0 && !hideInk && (
                    <canvas
                      ref={canvasRef}
                      onPointerDown={startDraw}
                      onPointerMove={moveDraw}
                      onPointerUp={endDraw}
                      onPointerLeave={endDraw}
                      className={`absolute inset-0 w-full h-full z-20 ${
                        drawMode ? 'pointer-events-auto cursor-crosshair' : 'pointer-events-none'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {splitWindow && (
            <div className="h-32 shrink-0 border-t-2 border-[#2b579a] bg-slate-50 dark:bg-slate-900 p-3 overflow-y-auto text-[11px] text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between font-semibold text-[#2b579a] mb-1">
                <span>{isAr ? 'معاينة القسم المقسوم' : 'Split Window View (Read-Only Reference)'}</span>
                <button type="button" onClick={() => setSplitWindow(false)} className="cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="whitespace-pre-wrap leading-relaxed">
                {getDocInnerText()}
              </div>
            </div>
          )}
        </div>

        {/* Zotero Citations Side Drawer */}
        {showZotero && (
          <aside className="w-64 shrink-0 border-l border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col gap-2.5 overflow-y-auto text-xs">
            <div className="flex items-center justify-between font-semibold text-[#cc2936]">
              <span className="flex items-center gap-1.5">
                <BookMarked className="w-4 h-4" />
                <span>Zotero</span>
              </span>
              <button type="button" onClick={() => setShowZotero(false)} className="cursor-pointer">
                <X className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
            <div className="space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-2.5">
              <input
                type="text"
                value={newRefAuthor}
                onChange={(e) => setNewRefAuthor(e.target.value)}
                placeholder="Author (e.g. Benali, A.)"
                className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
              />
              <input
                type="text"
                value={newRefTitle}
                onChange={(e) => setNewRefTitle(e.target.value)}
                placeholder="Reference title"
                className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
              />
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={newRefYear}
                  onChange={(e) => setNewRefYear(e.target.value)}
                  className="w-16 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newRefAuthor.trim() || !newRefTitle.trim()) return;
                    setRefs((prev) => [
                      ...prev,
                      {
                        id: `ref-${Date.now()}`,
                        author: newRefAuthor.trim(),
                        year: newRefYear.trim() || '2026',
                        title: newRefTitle.trim(),
                        venue: 'External Source',
                      },
                    ]);
                    setNewRefAuthor('');
                    setNewRefTitle('');
                  }}
                  className="flex-1 flex items-center justify-center gap-1 px-2 py-1 rounded bg-[#cc2936] text-white text-[11px] font-medium cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add</span>
                </button>
              </div>
            </div>
            <div className="space-y-2 flex-1 overflow-y-auto">
              {refs.map((r, i) => (
                <div key={r.id} className="p-2 rounded border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="font-semibold text-[11px] leading-snug">{r.title}</div>
                  <div className="text-[10px] text-slate-500">{r.author} · {r.year}</div>
                  <div className="flex items-center justify-between pt-0.5">
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => exec('insertText', ` [${i + 1}] (${r.author}, ${r.year}) `)}
                      className="text-[10px] text-[#2b579a] dark:text-sky-400 hover:underline cursor-pointer"
                    >
                      Cite
                    </button>
                    <button
                      type="button"
                      onClick={() => setRefs((prev) => prev.filter((x) => x.id !== r.id))}
                      className="text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Selection Pane Side Drawer */}
        {showSelectionPane && (
          <aside className="w-56 shrink-0 border-l border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col gap-2 overflow-y-auto text-xs">
            <div className="flex items-center justify-between font-semibold text-[#2b579a] dark:text-sky-300">
              <span>{isAr ? 'جزء التحديد' : 'Selection Pane'}</span>
              <button type="button" onClick={() => setShowSelectionPane(false)} className="cursor-pointer">
                <X className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
            <div className="text-[10px] text-slate-500">
              {isAr ? 'عناصر المستند الحالية:' : 'Document elements:'}
            </div>
            <div className="space-y-1 flex-1 overflow-y-auto">
              {outlineItems.map((it) => (
                <button
                  key={`${it.tag}-${it.idx}`}
                  type="button"
                  onClick={() => {
                    const allNodes = getAllPageBodies().flatMap((b) => Array.from(b.children) as HTMLElement[]);
                    allNodes[it.idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="w-full text-left px-2 py-1.5 rounded border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <span className="font-mono text-[9.5px] uppercase text-[#2b579a] mr-1.5">{it.tag}</span>
                  <span className="text-[10.5px] text-slate-700 dark:text-slate-200">{it.label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={refreshOutline}
              className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10.5px] cursor-pointer"
            >
              {isAr ? 'تحديث القائمة' : 'Refresh Elements'}
            </button>
          </aside>
        )}

        {/* Mailings Recipient List Side Drawer */}
        {showRecipientsPane && (
          <aside className="w-64 shrink-0 border-l border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col gap-2 overflow-y-auto text-xs">
            <div className="flex items-center justify-between font-semibold text-[#2b579a] dark:text-sky-300">
              <span>{isAr ? 'قائمة المستلمين' : 'Recipient List'}</span>
              <button type="button" onClick={() => setShowRecipientsPane(false)} className="cursor-pointer">
                <X className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
            <input
              type="text"
              value={recSearch}
              onChange={(e) => setRecSearch(e.target.value)}
              placeholder={isAr ? 'بحث بالاسم أو المدينة...' : 'Filter recipients...'}
              className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
            />
            <div className="space-y-1 border-b border-slate-200 dark:border-slate-800 pb-2">
              <div className="flex gap-1">
                <input
                  type="text"
                  value={newRecFirst}
                  onChange={(e) => setNewRecFirst(e.target.value)}
                  placeholder="First name"
                  className="w-1/2 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[10.5px]"
                />
                <input
                  type="text"
                  value={newRecLast}
                  onChange={(e) => setNewRecLast(e.target.value)}
                  placeholder="Last name"
                  className="w-1/2 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[10.5px]"
                />
              </div>
              <input
                type="text"
                value={newRecOrg}
                onChange={(e) => setNewRecOrg(e.target.value)}
                placeholder="Organization"
                className="w-full px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[10.5px]"
              />
              <div className="flex gap-1">
                <input
                  type="text"
                  value={newRecCity}
                  onChange={(e) => setNewRecCity(e.target.value)}
                  placeholder="City"
                  className="w-1/2 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[10.5px]"
                />
                <input
                  type="text"
                  value={newRecEmail}
                  onChange={(e) => setNewRecEmail(e.target.value)}
                  placeholder="Email"
                  className="w-1/2 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[10.5px]"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!newRecFirst.trim()) return;
                  setMailRecipients((prev) => [
                    ...prev,
                    {
                      id: `rec-${Date.now()}`,
                      firstName: newRecFirst.trim(),
                      lastName: newRecLast.trim(),
                      organization: newRecOrg.trim() || 'UniSysDz Partner',
                      city: newRecCity.trim() || 'Algiers',
                      country: 'Algeria',
                      email: newRecEmail.trim() || 'contact@example.dz',
                    },
                  ]);
                  setNewRecFirst('');
                  setNewRecLast('');
                  setNewRecOrg('');
                  setNewRecCity('');
                  setNewRecEmail('');
                }}
                className="w-full flex items-center justify-center gap-1 px-2 py-1 rounded bg-[#2b579a] text-white text-[11px] font-medium cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>{isAr ? 'إضافة مستلم' : 'Add Recipient'}</span>
              </button>
            </div>
            <div className="space-y-1.5 flex-1 overflow-y-auto">
              {mailRecipients
                .filter((r) => {
                  const q = recSearch.trim().toLowerCase();
                  if (!q) return true;
                  return (
                    `${r.firstName} ${r.lastName} ${r.organization} ${r.city}`.toLowerCase().includes(q)
                  );
                })
                .map((r, i) => (
                  <div
                    key={r.id}
                    onClick={() => handleChangeRecipientIdx(i)}
                    className={`p-2 rounded border space-y-0.5 cursor-pointer ${
                      activeRecipientIdx === i
                        ? 'border-[#2b579a] bg-[#2b579a]/5'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="font-semibold text-[11px] flex items-center justify-between">
                      <span>{r.firstName} {r.lastName}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMailRecipients((prev) => prev.filter((x) => x.id !== r.id));
                        }}
                        className="text-slate-400 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-[10px] text-slate-500">{r.organization} · {r.city}</div>
                    <div className="text-[9.5px] font-mono text-slate-400 truncate">{r.email}</div>
                  </div>
                ))}
            </div>
          </aside>
        )}

        {/* Reviewing Pane Side Drawer */}
        {showReviewingPane && (
          <aside className="w-60 shrink-0 border-l border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col gap-2 overflow-y-auto text-xs">
            <div className="flex items-center justify-between font-semibold text-[#2b579a] dark:text-sky-300">
              <span>{isAr ? 'جزء المراجعة' : 'Reviewing Pane'}</span>
              <button type="button" onClick={() => setShowReviewingPane(false)} className="cursor-pointer">
                <X className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
            <div className="text-[10.5px] text-slate-500 border-b border-slate-200 dark:border-slate-800 pb-1.5">
              {commentList.length} {isAr ? 'تعليق' : 'comment(s)'} · Markup: {markupMode} · Track Changes: {trackChanges ? 'On' : 'Off'}
            </div>
            <div className="space-y-1.5 flex-1 overflow-y-auto">
              {commentList.length === 0 ? (
                <div className="text-[11px] text-slate-400">
                  {isAr ? 'لا توجد تعليقات بعد. اضغط New Comment لإضافة تعليق.' : 'No comments yet. Click New Comment to annotate.'}
                </div>
              ) : (
                commentList.map((txt, idx) => (
                  <div key={idx} className="p-2 rounded border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/20 text-[11px]">
                    <div className="font-semibold text-amber-800 dark:text-amber-300 text-[10px]">
                      {wordOptions.userName} #{idx + 1}
                    </div>
                    <div>{txt}</div>
                  </div>
                ))
              )}
            </div>
          </aside>
        )}

        {/* Help & About Side Drawer */}
        {helpSection && (
          <aside className="w-64 shrink-0 border-l border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 flex flex-col gap-2.5 overflow-y-auto text-xs">
            <div className="flex items-center justify-between font-semibold text-[#0284c7]">
              <span className="flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                <span>{isAr ? 'مساعدة DzOffice' : 'DzOffice Help'}</span>
              </span>
              <button type="button" onClick={() => setHelpSection(null)} className="cursor-pointer">
                <X className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>

            <div className="p-2.5 rounded border border-[#2b579a]/25 bg-sky-50/70 dark:bg-slate-950 space-y-0.5">
              <div className="font-semibold text-[#2b579a] dark:text-sky-400">
                Developed by Slimani Salim
              </div>
              <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                DzOffice Suite (Rust) · UniSysDz Workstation
              </div>
            </div>

            <div className="flex flex-wrap gap-1 border-b border-slate-200 dark:border-slate-800 pb-2 text-[10.5px]">
              {(
                [
                  { id: 'overview', label: 'Help' },
                  { id: 'support', label: 'Support' },
                  { id: 'feedback', label: 'Feedback' },
                  { id: 'training', label: 'Training' },
                  { id: 'mobile', label: 'Mobile' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setHelpSection(t.id)}
                  className={`px-2 py-0.5 rounded border cursor-pointer ${
                    helpSection === t.id
                      ? 'bg-[#2b579a] text-white border-[#2b579a]'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {helpSection === 'overview' && (
              <div className="space-y-2 text-[11px]">
                <div className="font-semibold text-slate-800 dark:text-slate-200">
                  {isAr ? 'اختصارات لوحة المفاتيح' : 'Essential Keyboard Shortcuts'}
                </div>
                <div className="space-y-1 font-mono text-[10.5px] text-slate-600 dark:text-slate-400">
                  <div>Ctrl+B · Bold text</div>
                  <div>Ctrl+I · Italic text</div>
                  <div>Ctrl+U · Underline text</div>
                  <div>Ctrl+Z / Ctrl+Y · Undo / Redo</div>
                </div>
                <button
                  type="button"
                  onClick={onToggleRustPanel}
                  className="w-full px-2.5 py-1.5 rounded bg-slate-900 text-white hover:bg-slate-800 text-[11px] cursor-pointer"
                >
                  {isAr ? 'عرض ملفات Rust المصدرية' : 'Inspect Rust Source Package'}
                </button>
              </div>
            )}

            {helpSection === 'support' && (
              <div className="space-y-2 text-[11px] text-slate-600 dark:text-slate-300">
                <div className="font-semibold text-slate-900 dark:text-white">UniSysDz Support</div>
                <p>Package: <span className="font-mono">unisysdz-apps/apps/dz-office/</span></p>
                <p>Maintainer: Slimani Salim</p>
                <p>All documents stay local inside your UniSysDz browser workspace.</p>
              </div>
            )}

            {helpSection === 'feedback' && (
              <div className="space-y-2 text-[11px]">
                <div className="font-semibold">{isAr ? 'إرسال ملاحظة' : 'Send Local Feedback'}</div>
                <textarea
                  rows={4}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder={isAr ? 'اكتب اقتراحك أو ملاحظتك هنا...' : 'Write your suggestion or bug note...'}
                  className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!feedbackText.trim()) return;
                    try {
                      const prev = JSON.parse(localStorage.getItem('dzoffice_feedback_v1') || '[]') as string[];
                      localStorage.setItem('dzoffice_feedback_v1', JSON.stringify([...prev, feedbackText.trim()]));
                    } catch {
                      // ignore storage errors
                    }
                    setFeedbackText('');
                    showNotice(isAr ? 'شكراً لك! تم حفظ الملاحظة.' : 'Thank you! Feedback saved locally.');
                  }}
                  className="w-full px-3 py-1.5 rounded bg-[#2b579a] text-white font-medium cursor-pointer"
                >
                  {isAr ? 'إرسال الملاحظة' : 'Submit Feedback'}
                </button>
              </div>
            )}

            {helpSection === 'training' && (
              <div className="space-y-2 text-[11px] text-slate-600 dark:text-slate-300">
                <div className="font-semibold text-slate-900 dark:text-white">Quick Guides</div>
                <div className="p-2 rounded border border-slate-200 dark:border-slate-800 space-y-0.5">
                  <div className="font-medium text-slate-800 dark:text-slate-200">1. Design & Styles</div>
                  <div>Pick ready typography pairings and borders under the Design tab.</div>
                </div>
                <div className="p-2 rounded border border-slate-200 dark:border-slate-800 space-y-0.5">
                  <div className="font-medium text-slate-800 dark:text-slate-200">2. Mail Merge</div>
                  <div>Insert tokens like {'{{First_Name}}'} and toggle Preview Results in Mailings.</div>
                </div>
                <div className="p-2 rounded border border-slate-200 dark:border-slate-800 space-y-0.5">
                  <div className="font-medium text-slate-800 dark:text-slate-200">3. Citations</div>
                  <div>Manage references in Zotero and insert APA, IEEE, or MLA citations.</div>
                </div>
              </div>
            )}

            {helpSection === 'mobile' && (
              <div className="space-y-2 text-[11px] text-slate-600 dark:text-slate-300">
                <div className="font-semibold text-slate-900 dark:text-white">DzOffice Mobile Companion</div>
                <p>Export any document cleanly as HTML or Markdown from File → Export to read on any mobile browser or UniSysDz handheld screen.</p>
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      `${docTitle || 'DzOffice_Mobile'}.html`,
                      `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${docTitle}</title></head><body style="font-family:sans-serif;max-width:680px;margin:24px auto;padding:0 16px">${getDocHtml()}</body></html>`,
                      'text/html;charset=utf-8'
                    )
                  }
                  className="w-full px-3 py-1.5 rounded bg-[#0284c7] text-white font-medium cursor-pointer"
                >
                  {isAr ? 'تصدير نسخة متجاوبة للجوال' : 'Export Mobile-Ready HTML'}
                </button>
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Bottom Status Bar (matching Microsoft Word screenshot) */}
      <div className="px-3 py-1 bg-[#f3f3f3] dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-700 dark:text-slate-300 shrink-0 select-none overflow-x-auto gap-3">
        <div className="flex items-center gap-3.5 shrink-0">
          <span className="whitespace-nowrap tabular-nums">
            Page {Math.min(activePageIdx + 1, pageIds.length)} of {pageIds.length}
          </span>
          <button
            type="button"
            onClick={() => handleRunToolAction('check-stats')}
            className="tabular-nums hover:text-[#2b579a] cursor-pointer whitespace-nowrap"
          >
            {wordCount} words
          </button>
          <button
            type="button"
            title={isAr ? 'تدقيق إملائي ونحوي' : 'Proofing check'}
            onClick={() => handleRunToolAction('citation-audit')}
            className="hover:text-[#2b579a] cursor-pointer flex items-center"
          >
            <BookCheck className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            title={isAr ? 'تبديل اتجاه ولغة التحرير' : 'Switch authoring language / direction'}
            onClick={() => setRtl((v) => !v)}
            className="hover:text-[#2b579a] cursor-pointer whitespace-nowrap"
          >
            {rtl ? 'Arabic (Algeria)' : 'English (United States)'}
          </button>
          <button
            type="button"
            title={isAr ? 'تشغيل / تسجيل ماكرو' : 'Record / Insert Macro'}
            onClick={() => {
              setMacroRecording((v) => !v);
              exec('insertText', ` [UniSysDz Macro · ${new Date().toLocaleString()}] `);
            }}
            className={`p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer flex items-center ${
              macroRecording ? 'text-[#2b579a]' : ''
            }`}
          >
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 stroke-current fill-none" strokeWidth="1.2">
              <rect x="1.5" y="2" width="11" height="9" rx="0.8" />
              <path d="M1.5 5H12.5" />
              <circle cx="11.5" cy="11.5" r="3" fill="white" className="dark:fill-slate-950" />
              <circle cx="11.5" cy="11.5" r="1.2" fill="currentColor" stroke="none" />
            </svg>
          </button>
          {wordOptions.showAccessibilityStatus !== false && (
            <button
              type="button"
              onClick={() =>
                showNotice(
                  isAr
                    ? 'فحص سهولة الوصول: المستند جاهز ومتوافق.'
                    : 'Accessibility Checker: No issues found — Good to go.'
                )
              }
              className="flex items-center gap-1 hover:text-[#2b579a] cursor-pointer whitespace-nowrap"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Accessibility: Good to go</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {drawMode && <span className="text-[#2b579a] font-semibold text-[10.5px]">Pen Mode</span>}

          <button
            type="button"
            onClick={() => setFocusMode((v) => !v)}
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
              focusMode ? 'bg-[#2b579a] text-white' : 'hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Scan className="w-3.5 h-3.5" />
            <span>Focus</span>
          </button>

          <div className="flex items-center gap-0.5 border-l border-r border-slate-300 dark:border-slate-700 px-1.5">
            <button
              type="button"
              title="Read Mode"
              onClick={() => {
                setViewMode('read');
                setZoom(110);
              }}
              className={`p-1 rounded cursor-pointer ${
                viewMode === 'read' ? 'bg-slate-200 dark:bg-slate-800 text-[#2b579a]' : 'hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              title="Print Layout"
              onClick={() => {
                setViewMode('print');
                setZoom(100);
              }}
              className={`p-1 rounded cursor-pointer ${
                viewMode === 'print' ? 'bg-slate-200 dark:bg-slate-800 text-[#2b579a]' : 'hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              title="Web Layout"
              onClick={() => setViewMode('web')}
              className={`p-1 rounded cursor-pointer ${
                viewMode === 'web' ? 'bg-slate-200 dark:bg-slate-800 text-[#2b579a]' : 'hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              title="Zoom Out"
              onClick={() => setZoom((z) => Math.max(50, z - 10))}
              className="p-0.5 hover:text-[#2b579a] cursor-pointer"
            >
              <Minus className="w-3 h-3" />
            </button>
            <input
              type="range"
              min={50}
              max={200}
              step={10}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              aria-label="Document Zoom"
              className="w-20 h-1 accent-slate-600 dark:accent-slate-300 cursor-pointer"
            />
            <button
              type="button"
              title="Zoom In"
              onClick={() => setZoom((z) => Math.min(200, z + 10))}
              className="p-0.5 hover:text-[#2b579a] cursor-pointer"
            >
              <Plus className="w-3 h-3" />
            </button>
            <span className="tabular-nums w-9 text-right">{zoom}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
