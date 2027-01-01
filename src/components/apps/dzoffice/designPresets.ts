export type DesignThemeId =
  | 'office'
  | 'facet'
  | 'integral'
  | 'ion'
  | 'organic'
  | 'retrospect'
  | 'slice'
  | 'wisp';

export type StyleSetId =
  | 'basic'
  | 'title-caps'
  | 'clean-blue'
  | 'minimal-light'
  | 'formal'
  | 'centered'
  | 'numbered'
  | 'compact'
  | 'editorial-blue'
  | 'framed';

export type ColorSchemeId =
  | 'office'
  | 'blue-warm'
  | 'green'
  | 'red-orange'
  | 'violet'
  | 'grayscale';

export type FontPairingId =
  | 'calibri'
  | 'arial-segoe'
  | 'georgia-calibri'
  | 'cambria-corbel'
  | 'garamond-arial'
  | 'times-calibri';

export type ParagraphSpacingId =
  | 'default'
  | 'none'
  | 'compact'
  | 'tight'
  | 'open'
  | 'relaxed'
  | 'double';

export type DesignEffectId = 'office' | 'subtle' | 'intense' | 'glossy' | 'flat';

export type PageBorderId =
  | 'none'
  | 'thin'
  | 'thick'
  | 'double'
  | 'shadow'
  | 'dashed'
  | 'accent';

export type PageBgId = 'white' | 'sepia' | 'sky' | 'slate' | 'mint' | 'amber' | 'rose';

export interface ColorSchemeDef {
  id: ColorSchemeId;
  label: string;
  labelAr: string;
  primary: string;
  secondary: string;
  accent: string;
  muted: string;
}

export interface StyleSetDef {
  id: StyleSetId;
  label: string;
  titleText: string;
  titleClass: string;
  headingText: string;
  headingClass: string;
  bodyClass: string;
  uppercaseTitle?: boolean;
  centered?: boolean;
  borderedTitle?: boolean;
  headingColor?: string;
  fontFamily: string;
  lineSpacing: number;
  paragraphGapPx: number;
}

export interface ThemeDef {
  id: DesignThemeId;
  label: string;
  colors: ColorSchemeId;
  fonts: FontPairingId;
  styleSet: StyleSetId;
  swatches: [string, string, string, string];
}

export const COLOR_SCHEMES: ColorSchemeDef[] = [
  { id: 'office', label: 'Office', labelAr: 'أوفيس', primary: '#2b579a', secondary: '#4472c4', accent: '#ed7d31', muted: '#a5a5a5' },
  { id: 'blue-warm', label: 'Blue Warm', labelAr: 'أزرق دافئ', primary: '#1f4e79', secondary: '#5b9bd5', accent: '#2e75b6', muted: '#9dc3e6' },
  { id: 'green', label: 'Green', labelAr: 'أخضر', primary: '#1e6b52', secondary: '#2f9e73', accent: '#70ad47', muted: '#a9d18e' },
  { id: 'red-orange', label: 'Red Orange', labelAr: 'أحمر برتقالي', primary: '#a61c1c', secondary: '#d9534f', accent: '#e67e22', muted: '#f0b27a' },
  { id: 'violet', label: 'Violet', labelAr: 'بنفسجي', primary: '#5b2c6f', secondary: '#8e44ad', accent: '#3498db', muted: '#c39bd3' },
  { id: 'grayscale', label: 'Grayscale', labelAr: 'تدرج رمادي', primary: '#1e293b', secondary: '#475569', accent: '#64748b', muted: '#cbd5e1' },
];

export const FONT_PAIRINGS: Array<{
  id: FontPairingId;
  label: string;
  headingFont: string;
  bodyFont: string;
}> = [
  { id: 'calibri', label: 'Calibri', headingFont: 'Calibri, sans-serif', bodyFont: 'Calibri (Body)' },
  { id: 'arial-segoe', label: 'Arial / Segoe UI', headingFont: 'Arial, sans-serif', bodyFont: 'Segoe UI' },
  { id: 'georgia-calibri', label: 'Georgia / Calibri', headingFont: 'Georgia, serif', bodyFont: 'Calibri (Body)' },
  { id: 'cambria-corbel', label: 'Cambria / Arial', headingFont: 'Cambria, Georgia, serif', bodyFont: 'Arial' },
  { id: 'garamond-arial', label: 'Times / Segoe UI', headingFont: 'Times New Roman, serif', bodyFont: 'Segoe UI' },
  { id: 'times-calibri', label: 'Cairo / Arial', headingFont: 'Cairo, sans-serif', bodyFont: 'Cairo' },
];

export const PARAGRAPH_SPACINGS: Array<{
  id: ParagraphSpacingId;
  label: string;
  labelAr: string;
  lineHeight: number;
  marginBottomPx: number;
}> = [
  { id: 'default', label: 'Default', labelAr: 'افتراضي', lineHeight: 1.5, marginBottomPx: 10 },
  { id: 'none', label: 'No Paragraph Space', labelAr: 'بدون تباعد', lineHeight: 1.05, marginBottomPx: 0 },
  { id: 'compact', label: 'Compact', labelAr: 'مضغوط', lineHeight: 1.15, marginBottomPx: 4 },
  { id: 'tight', label: 'Tight', labelAr: 'ضيق', lineHeight: 1.25, marginBottomPx: 6 },
  { id: 'open', label: 'Open', labelAr: 'مفتوح', lineHeight: 1.45, marginBottomPx: 12 },
  { id: 'relaxed', label: 'Relaxed', labelAr: 'مريح', lineHeight: 1.65, marginBottomPx: 14 },
  { id: 'double', label: 'Double', labelAr: 'مزدوج', lineHeight: 2.0, marginBottomPx: 16 },
];

export const DESIGN_EFFECTS: Array<{
  id: DesignEffectId;
  label: string;
  labelAr: string;
  cardShadow: string;
}> = [
  { id: 'office', label: 'Office', labelAr: 'أوفيس', cardShadow: '0 8px 24px rgba(15,23,42,0.12)' },
  { id: 'subtle', label: 'Subtle Solids', labelAr: 'خفيف', cardShadow: '0 2px 6px rgba(15,23,42,0.08)' },
  { id: 'intense', label: 'Intense Effect', labelAr: 'قوي', cardShadow: '0 14px 34px rgba(15,23,42,0.24)' },
  { id: 'glossy', label: 'Glossy', labelAr: 'لامع', cardShadow: '0 10px 26px rgba(43,87,154,0.22)' },
  { id: 'flat', label: 'Flat', labelAr: 'مسطح', cardShadow: 'none' },
];

export const PAGE_BORDERS: Array<{
  id: PageBorderId;
  label: string;
  labelAr: string;
  style: string;
}> = [
  { id: 'none', label: 'None', labelAr: 'بدون', style: '1px solid rgba(203,213,225,0.8)' },
  { id: 'thin', label: 'Box (Thin)', labelAr: 'إطار رفيع', style: '1.5px solid #334155' },
  { id: 'thick', label: 'Box (Thick)', labelAr: 'إطار سميك', style: '4px solid #1e293b' },
  { id: 'double', label: 'Double Line', labelAr: 'إطار مزدوج', style: '4px double #2b579a' },
  { id: 'shadow', label: 'Shadow Frame', labelAr: 'إطار بظل', style: '2px solid #475569' },
  { id: 'dashed', label: 'Dashed', labelAr: 'متقطع', style: '2px dashed #64748b' },
  { id: 'accent', label: 'Accent Border', labelAr: 'إطار ملون', style: '3px solid #ed7d31' },
];

export const PAGE_COLORS: Array<{
  id: PageBgId;
  label: string;
  labelAr: string;
  swatch: string;
  bgClass: string;
}> = [
  { id: 'white', label: 'White', labelAr: 'أبيض', swatch: '#ffffff', bgClass: 'bg-white text-slate-900' },
  { id: 'sepia', label: 'Soft Cream', labelAr: 'كريمي', swatch: '#f4ecd8', bgClass: 'bg-[#f4ecd8] text-[#3b2f1e]' },
  { id: 'sky', label: 'Pale Blue', labelAr: 'أزرق فاتح', swatch: '#eff6ff', bgClass: 'bg-[#eff6ff] text-slate-900' },
  { id: 'mint', label: 'Pale Green', labelAr: 'أخضر فاتح', swatch: '#ecfdf5', bgClass: 'bg-[#ecfdf5] text-slate-900' },
  { id: 'amber', label: 'Soft Amber', labelAr: 'عنبري فاتح', swatch: '#fffbeb', bgClass: 'bg-[#fffbeb] text-slate-900' },
  { id: 'rose', label: 'Soft Rose', labelAr: 'وردي فاتح', swatch: '#fff1f2', bgClass: 'bg-[#fff1f2] text-slate-900' },
  { id: 'slate', label: 'Dark Slate', labelAr: 'داكن', swatch: '#0f172a', bgClass: 'bg-slate-900 text-slate-100' },
];

export const STYLE_SETS: StyleSetDef[] = [
  {
    id: 'basic',
    label: 'Basic (Elegant)',
    titleText: 'Title',
    titleClass: 'text-[11px] font-semibold tracking-tight text-slate-900',
    headingText: 'Heading 1',
    headingClass: 'text-[7px] font-semibold text-[#2b579a]',
    bodyClass: 'text-[4.5px] leading-[1.25] text-slate-600',
    fontFamily: 'Calibri (Body)',
    lineSpacing: 1.5,
    paragraphGapPx: 10,
  },
  {
    id: 'title-caps',
    label: 'Modern Caps',
    titleText: 'TITLE',
    titleClass: 'text-[11px] font-normal tracking-wider text-[#2f5597]',
    headingText: 'Heading 1',
    headingClass: 'text-[7px] font-semibold text-[#2f5597]',
    bodyClass: 'text-[4.5px] leading-[1.25] text-slate-600',
    uppercaseTitle: true,
    fontFamily: 'Segoe UI',
    lineSpacing: 1.4,
    paragraphGapPx: 8,
  },
  {
    id: 'clean-blue',
    label: 'Clean Blue',
    titleText: 'Title',
    titleClass: 'text-[11px] font-light text-[#2e75b6]',
    headingText: 'Heading 1',
    headingClass: 'text-[7px] font-medium text-[#2e75b6]',
    bodyClass: 'text-[4.5px] leading-[1.2] text-slate-600',
    fontFamily: 'Calibri (Body)',
    lineSpacing: 1.35,
    paragraphGapPx: 6,
  },
  {
    id: 'minimal-light',
    label: 'Minimal Light',
    titleText: 'Title',
    titleClass: 'text-[13px] font-light leading-none text-slate-800',
    headingText: 'Heading 1',
    headingClass: 'text-[7px] font-medium text-[#548235]',
    bodyClass: 'text-[4.5px] leading-[1.25] text-slate-600',
    headingColor: '#548235',
    fontFamily: 'Segoe UI',
    lineSpacing: 1.55,
    paragraphGapPx: 12,
  },
  {
    id: 'formal',
    label: 'Formal Classic',
    titleText: 'TITLE',
    titleClass: 'text-[10.5px] font-light tracking-widest text-slate-800',
    headingText: 'HEADING 1',
    headingClass: 'text-[6.5px] font-bold tracking-wide text-slate-900',
    bodyClass: 'text-[4.5px] leading-[1.25] text-slate-600',
    uppercaseTitle: true,
    fontFamily: 'Georgia',
    lineSpacing: 1.5,
    paragraphGapPx: 10,
  },
  {
    id: 'centered',
    label: 'Centered Editorial',
    titleText: 'Title',
    titleClass: 'text-[10px] font-bold text-center text-slate-900',
    headingText: 'HEADING 1',
    headingClass: 'text-[6.5px] font-bold tracking-wide text-slate-900 border-b border-slate-400',
    bodyClass: 'text-[4.5px] leading-[1.2] text-slate-600',
    centered: true,
    fontFamily: 'Georgia',
    lineSpacing: 1.6,
    paragraphGapPx: 12,
  },
  {
    id: 'numbered',
    label: 'Numbered Academic',
    titleText: 'Title',
    titleClass: 'text-[10px] font-semibold text-slate-900',
    headingText: '1  HEADING 1',
    headingClass: 'text-[6.5px] font-bold text-slate-900 border-b border-slate-300',
    bodyClass: 'text-[4.5px] leading-[1.2] text-slate-600',
    fontFamily: 'Times New Roman',
    lineSpacing: 1.5,
    paragraphGapPx: 8,
  },
  {
    id: 'compact',
    label: 'Compact Serif',
    titleText: 'Title',
    titleClass: 'text-[10px] font-serif font-semibold text-slate-900',
    headingText: 'Heading 1',
    headingClass: 'text-[6.5px] font-serif font-semibold text-slate-800',
    bodyClass: 'text-[4.5px] leading-[1.15] text-slate-600',
    fontFamily: 'Times New Roman',
    lineSpacing: 1.25,
    paragraphGapPx: 5,
  },
  {
    id: 'editorial-blue',
    label: 'Editorial Blue',
    titleText: 'Title',
    titleClass: 'text-[11px] font-light text-[#4472c4]',
    headingText: 'Heading 1',
    headingClass: 'text-[6.5px] font-medium text-[#2f5597] border-b border-[#8faadc]',
    bodyClass: 'text-[4.5px] leading-[1.2] text-slate-600',
    fontFamily: 'Arial',
    lineSpacing: 1.45,
    paragraphGapPx: 9,
  },
  {
    id: 'framed',
    label: 'Lines Framed',
    titleText: 'TITLE',
    titleClass: 'text-[10.5px] font-normal tracking-wider text-center text-[#1f4e79] border-t border-b border-slate-400 py-0.5',
    headingText: 'Heading 1',
    headingClass: 'text-[6.5px] font-semibold text-center text-[#1f4e79]',
    bodyClass: 'text-[4.5px] leading-[1.2] text-slate-600 text-center',
    uppercaseTitle: true,
    centered: true,
    borderedTitle: true,
    fontFamily: 'Georgia',
    lineSpacing: 1.55,
    paragraphGapPx: 11,
  },
];

export const DESIGN_THEMES: ThemeDef[] = [
  { id: 'office', label: 'Office', colors: 'office', fonts: 'calibri', styleSet: 'basic', swatches: ['#4472c4', '#ed7d31', '#a5a5a5', '#ffc000'] },
  { id: 'facet', label: 'Facet', colors: 'green', fonts: 'arial-segoe', styleSet: 'clean-blue', swatches: ['#90c226', '#54a021', '#e6b91e', '#e76618'] },
  { id: 'integral', label: 'Integral', colors: 'blue-warm', fonts: 'georgia-calibri', styleSet: 'title-caps', swatches: ['#1cade4', '#2683c6', '#27ced7', '#42ba97'] },
  { id: 'ion', label: 'Ion', colors: 'violet', fonts: 'arial-segoe', styleSet: 'editorial-blue', swatches: ['#b01513', '#ea6312', '#e6b729', '#6aac90'] },
  { id: 'organic', label: 'Organic', colors: 'green', fonts: 'garamond-arial', styleSet: 'minimal-light', swatches: ['#83992a', '#3c9770', '#44709d', '#a23c33'] },
  { id: 'retrospect', label: 'Retrospect', colors: 'red-orange', fonts: 'cambria-corbel', styleSet: 'formal', swatches: ['#e48312', '#bd582c', '#865640', '#9b8357'] },
  { id: 'slice', label: 'Slice', colors: 'blue-warm', fonts: 'calibri', styleSet: 'framed', swatches: ['#0f6fc6', '#009dd9', '#0bd0d9', '#10cf9b'] },
  { id: 'wisp', label: 'Wisp', colors: 'grayscale', fonts: 'times-calibri', styleSet: 'centered', swatches: ['#759aa5', '#a5b592', '#f3a447', '#e7bc29'] },
];

export const WATERMARK_OPTIONS = ['', 'CONFIDENTIAL', 'DRAFT', 'DO NOT COPY', 'SAMPLE', 'UniSysDz'];

export const STORAGE_KEY_DESIGN_DEFAULT = 'dzoffice_design_default_v1';

export interface DesignState {
  themeId: DesignThemeId;
  styleSetId: StyleSetId;
  colorSchemeId: ColorSchemeId;
  fontPairingId: FontPairingId;
  paragraphSpacingId: ParagraphSpacingId;
  effectId: DesignEffectId;
  pageBorderId: PageBorderId;
  pageBg: PageBgId;
  watermark: string;
}

export type MarginId = 'normal' | 'narrow' | 'moderate' | 'wide' | 'mirrored';
export type PageSizeId = 'a4' | 'letter' | 'legal' | 'a5' | 'b5';
export type ColumnPresetId = 1 | 2 | 3;
export type WrapModeId = 'inline' | 'square' | 'tight' | 'behind';

export interface LayoutState {
  margins: MarginId;
  orientation: 'portrait' | 'landscape';
  pageSize: PageSizeId;
  columns: ColumnPresetId;
  lineNumbers: boolean;
  hyphenation: boolean;
  indentLeftCm: number;
  indentRightCm: number;
  spaceBeforePt: number;
  spaceAfterPt: number;
  wrapMode: WrapModeId;
  alignment: 'left' | 'center' | 'right' | 'justify';
  outlineLevel: 'body' | '1' | '2' | '3';
  collapsedByDefault: boolean;
  specialIndent: 'none' | 'firstline' | 'hanging';
  specialByCm: number;
  mirrorIndents: boolean;
  lineSpacingMode: 'single' | '1.5' | 'double' | 'atleast' | 'exactly' | 'multiple';
  lineSpacingAt: number;
  dontAddSpaceSameStyle: boolean;
  widowOrphan: boolean;
  keepWithNext: boolean;
  keepLinesTogether: boolean;
  pageBreakBefore: boolean;
  suppressLineNumbers: boolean;
  dontHyphenate: boolean;
  tightWrap: 'none' | 'all' | 'topBottom' | 'left' | 'right';
}

export const MARGIN_OPTIONS: Array<{
  id: MarginId;
  label: string;
  labelAr: string;
  detail: string;
  paddingCss: string;
  padTop: number;
  padBottom: number;
}> = [
  { id: 'normal', label: 'Normal', labelAr: 'عادي', detail: '2.54 cm all sides', paddingCss: '40px', padTop: 40, padBottom: 40 },
  { id: 'narrow', label: 'Narrow', labelAr: 'ضيق', detail: '1.27 cm all sides', paddingCss: '20px', padTop: 20, padBottom: 20 },
  { id: 'moderate', label: 'Moderate', labelAr: 'متوسط', detail: '2.54 / 1.91 cm', paddingCss: '34px 28px', padTop: 34, padBottom: 34 },
  { id: 'wide', label: 'Wide', labelAr: 'واسع', detail: '2.54 / 5.08 cm', paddingCss: '40px 64px', padTop: 40, padBottom: 40 },
  { id: 'mirrored', label: 'Mirrored', labelAr: 'معكوس', detail: 'Inside 3.18 / Outside 2.54 cm', paddingCss: '40px 44px 40px 52px', padTop: 40, padBottom: 40 },
];

export const PAGE_SIZE_OPTIONS: Array<{
  id: PageSizeId;
  label: string;
  dim: string;
  portraitWidth: number;
  landscapeWidth: number;
  portraitHeight: number;
  landscapeHeight: number;
  minHeight: number;
}> = [
  { id: 'a4', label: 'A4', dim: '21 × 29.7 cm', portraitWidth: 680, landscapeWidth: 860, portraitHeight: 760, landscapeHeight: 540, minHeight: 760 },
  { id: 'letter', label: 'Letter', dim: '21.6 × 27.9 cm', portraitWidth: 700, landscapeWidth: 840, portraitHeight: 730, landscapeHeight: 560, minHeight: 730 },
  { id: 'legal', label: 'Legal', dim: '21.6 × 35.6 cm', portraitWidth: 700, landscapeWidth: 920, portraitHeight: 920, landscapeHeight: 610, minHeight: 920 },
  { id: 'a5', label: 'A5', dim: '14.8 × 21 cm', portraitWidth: 500, landscapeWidth: 680, portraitHeight: 580, landscapeHeight: 420, minHeight: 580 },
  { id: 'b5', label: 'B5 (JIS)', dim: '18.2 × 25.7 cm', portraitWidth: 600, landscapeWidth: 780, portraitHeight: 690, landscapeHeight: 490, minHeight: 690 },
];

export const DEFAULT_LAYOUT: LayoutState = {
  margins: 'normal',
  orientation: 'portrait',
  pageSize: 'a4',
  columns: 1,
  lineNumbers: false,
  hyphenation: false,
  indentLeftCm: 0,
  indentRightCm: 0,
  spaceBeforePt: 0,
  spaceAfterPt: 8,
  wrapMode: 'inline',
  alignment: 'left',
  outlineLevel: 'body',
  collapsedByDefault: false,
  specialIndent: 'none',
  specialByCm: 1.27,
  mirrorIndents: false,
  lineSpacingMode: 'multiple',
  lineSpacingAt: 1.16,
  dontAddSpaceSameStyle: false,
  widowOrphan: true,
  keepWithNext: false,
  keepLinesTogether: false,
  pageBreakBefore: false,
  suppressLineNumbers: false,
  dontHyphenate: false,
  tightWrap: 'none',
};

export interface MailRecipient {
  id: string;
  firstName: string;
  lastName: string;
  organization: string;
  city: string;
  country: string;
  email: string;
}

export const INITIAL_RECIPIENTS: MailRecipient[] = [
  {
    id: 'rec-1',
    firstName: 'Salim',
    lastName: 'Slimani',
    organization: 'UniSysDz Core Lab',
    city: 'Algiers',
    country: 'Algeria',
    email: 'salim@unisysdz.local',
  },
  {
    id: 'rec-2',
    firstName: 'Amina',
    lastName: 'Benali',
    organization: 'Constantine Tech Institute',
    city: 'Constantine',
    country: 'Algeria',
    email: 'amina.benali@example.dz',
  },
  {
    id: 'rec-3',
    firstName: 'Karim',
    lastName: 'Mansouri',
    organization: 'Oran Systems Guild',
    city: 'Oran',
    country: 'Algeria',
    email: 'karim.m@example.dz',
  },
];


