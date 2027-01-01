import React, { useEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDownAZ,
  ChevronDown,
  ChevronRight,
  Columns,
  Crop,
  Eraser,
  FlipHorizontal2,
  FlipVertical2,
  Grid,
  Image as ImageIcon,
  Layers,
  Merge,
  PaintBucket,
  Paintbrush,
  PenTool,
  RotateCcw,
  RotateCw,
  Rows,
  SlidersHorizontal,
  Sparkles,
  Split,
  Table2,
  Trash2,
  X,
} from 'lucide-react';
import { Language } from '../../../types/os';

// ──────────────────────────────────────────────────────────────────────────────
// SHARED WORD COLOR PALETTE (Theme Colors 10×6 + Standard Colors 10)
// ──────────────────────────────────────────────────────────────────────────────
export const THEME_BASE_COLORS = [
  '#ffffff', '#000000', '#e7e6e6', '#44546a', '#5b9bd5',
  '#ed7d31', '#a5a5a5', '#ffc000', '#4472c4', '#70ad47',
];

export const THEME_SHADE_ROWS: string[][] = [
  ['#f2f2f2', '#7f7f7f', '#d0cece', '#d6dce4', '#deebf6', '#fbe5d5', '#ededed', '#fff2cc', '#d9e2f3', '#e2efd9'],
  ['#d8d8d8', '#595959', '#aeabab', '#adb9ca', '#bdd7ee', '#f7cbac', '#dbdbdb', '#fee599', '#b4c6e7', '#c5e0b3'],
  ['#bfbfbf', '#3f3f3f', '#757070', '#8496b0', '#9cc3e5', '#f4b183', '#c9c9c9', '#ffd965', '#8eaadb', '#a8d08d'],
  ['#a5a5a5', '#262626', '#3a3838', '#323f4f', '#2e75b5', '#c55a11', '#7b7b7b', '#bf9000', '#2f5496', '#538135'],
  ['#7f7f7f', '#0c0c0c', '#171616', '#222a35', '#1e4e79', '#833c0b', '#525252', '#7f6000', '#1f3864', '#375623'],
];

export const STANDARD_COLORS = [
  '#c00000', '#ff0000', '#ffc000', '#ffff00', '#92d050',
  '#00b050', '#00b0f0', '#0070c0', '#002060', '#7030a0',
];

// ──────────────────────────────────────────────────────────────────────────────
// TABLE DESIGN TYPES & PRESETS
// ──────────────────────────────────────────────────────────────────────────────
export interface TableStyleOptions {
  headerRow: boolean;
  firstColumn: boolean;
  totalRow: boolean;
  lastColumn: boolean;
  bandedRows: boolean;
  bandedColumns: boolean;
}

export interface TableStylePreset {
  id: string;
  label: string;
  group: 'plain' | 'grid';
  headerBg: string;
  headerText: string;
  bandBg: string;
  borderColor: string;
  firstColBg?: string;
  firstColText?: string;
  outerBorderWidth?: string;
  verticalBorders: boolean;
  horizontalBorders: boolean;
}

export type BorderPresetKind =
  | 'bottom'
  | 'top'
  | 'left'
  | 'right'
  | 'none'
  | 'all'
  | 'outside'
  | 'inside'
  | 'insideH'
  | 'insideV'
  | 'diagDown'
  | 'diagUp'
  | 'hr';

export const PLAIN_TABLE_STYLES: TableStylePreset[] = [
  { id: 'plain-grid', label: 'Table Grid', group: 'plain', headerBg: 'transparent', headerText: '#0f172a', bandBg: 'transparent', borderColor: '#334155', verticalBorders: true, horizontalBorders: true },
  { id: 'plain-grid-light', label: 'Table Grid Light', group: 'plain', headerBg: 'transparent', headerText: '#0f172a', bandBg: 'transparent', borderColor: '#cbd5e1', verticalBorders: true, horizontalBorders: true },
  { id: 'plain-1', label: 'Plain Table 1', group: 'plain', headerBg: '#f8fafc', headerText: '#0f172a', bandBg: '#f1f5f9', borderColor: '#cbd5e1', verticalBorders: true, horizontalBorders: true },
  { id: 'plain-2', label: 'Plain Table 2', group: 'plain', headerBg: 'transparent', headerText: '#0f172a', bandBg: 'transparent', borderColor: '#94a3b8', verticalBorders: false, horizontalBorders: true },
  { id: 'plain-3', label: 'Plain Table 3', group: 'plain', headerBg: 'transparent', headerText: '#0f172a', bandBg: '#f1f5f9', borderColor: '#94a3b8', verticalBorders: false, horizontalBorders: true },
  { id: 'plain-4', label: 'Plain Table 4', group: 'plain', headerBg: 'transparent', headerText: '#0f172a', bandBg: '#e2e8f0', borderColor: 'transparent', verticalBorders: false, horizontalBorders: false },
  { id: 'plain-5', label: 'Plain Table 5', group: 'plain', headerBg: 'transparent', headerText: '#0f172a', bandBg: '#f1f5f9', borderColor: '#64748b', verticalBorders: false, horizontalBorders: true },
];

const GRID_ACCENTS: Array<{ name: string; main: string; light: string; band: string; border: string }> = [
  { name: 'Dark', main: '#1e293b', light: '#e2e8f0', band: '#f1f5f9', border: '#64748b' },
  { name: 'Blue', main: '#2e75b5', light: '#deebf6', band: '#edf4fb', border: '#9cc3e5' },
  { name: 'Orange', main: '#ed7d31', light: '#fbe5d5', band: '#fdf2ea', border: '#f4b183' },
  { name: 'Gray', main: '#7f7f7f', light: '#e7e6e6', band: '#f3f4f6', border: '#bfbfbf' },
  { name: 'Gold', main: '#ffc000', light: '#fff2cc', band: '#fff9e6', border: '#ffd965' },
  { name: 'Royal', main: '#4472c4', light: '#d9e2f3', band: '#edf2fa', border: '#8eaadb' },
  { name: 'Green', main: '#70ad47', light: '#e2efd9', band: '#f1f7ec', border: '#a8d08d' },
];

export const GRID_TABLE_STYLES: TableStylePreset[] = [
  // Row 1: Light Grid
  ...GRID_ACCENTS.map((a) => ({
    id: `grid1-${a.name}`,
    label: `Grid Table 1 Light - ${a.name}`,
    group: 'grid' as const,
    headerBg: '#ffffff',
    headerText: '#0f172a',
    bandBg: 'transparent',
    borderColor: a.border,
    verticalBorders: true,
    horizontalBorders: true,
  })),
  // Row 2: Light Banded
  ...GRID_ACCENTS.map((a) => ({
    id: `grid2-${a.name}`,
    label: `Grid Table 2 - ${a.name}`,
    group: 'grid' as const,
    headerBg: a.light,
    headerText: '#0f172a',
    bandBg: a.band,
    borderColor: a.border,
    verticalBorders: true,
    horizontalBorders: true,
  })),
  // Row 3: Accent First Column
  ...GRID_ACCENTS.map((a) => ({
    id: `grid3-${a.name}`,
    label: `Grid Table 3 - ${a.name}`,
    group: 'grid' as const,
    headerBg: '#ffffff',
    headerText: a.main,
    bandBg: a.band,
    firstColBg: a.light,
    firstColText: '#0f172a',
    borderColor: a.border,
    verticalBorders: true,
    horizontalBorders: true,
  })),
  // Row 4: Solid Header
  ...GRID_ACCENTS.map((a) => ({
    id: `grid4-${a.name}`,
    label: `Grid Table 4 - ${a.name}`,
    group: 'grid' as const,
    headerBg: a.main,
    headerText: '#ffffff',
    bandBg: a.light,
    borderColor: a.border,
    verticalBorders: true,
    horizontalBorders: true,
  })),
  // Row 5: Solid Header + First Column
  ...GRID_ACCENTS.map((a) => ({
    id: `grid5-${a.name}`,
    label: `Grid Table 5 Dark - ${a.name}`,
    group: 'grid' as const,
    headerBg: a.main,
    headerText: '#ffffff',
    firstColBg: a.main,
    firstColText: '#ffffff',
    bandBg: a.light,
    borderColor: '#ffffff',
    verticalBorders: true,
    horizontalBorders: true,
  })),
  // Row 6: Colorful Soft
  ...GRID_ACCENTS.map((a) => ({
    id: `grid6-${a.name}`,
    label: `Grid Table 6 Colorful - ${a.name}`,
    group: 'grid' as const,
    headerBg: a.light,
    headerText: a.main,
    bandBg: a.band,
    borderColor: a.main,
    verticalBorders: false,
    horizontalBorders: true,
  })),
];

const TableStyleThumb: React.FC<{ preset: TableStylePreset; active?: boolean }> = ({ preset, active }) => (
  <div
    className={`w-[58px] h-[42px] p-0.5 rounded-[2px] bg-white border ${
      active ? 'border-[#0078d7] ring-1 ring-[#0078d7]/40' : 'border-slate-300 hover:border-[#0078d7]'
    } flex flex-col justify-between overflow-hidden`}
  >
    {[0, 1, 2, 3, 4].map((r) => (
      <div
        key={r}
        className="flex-1 flex"
        style={{
          backgroundColor:
            r === 0 ? preset.headerBg : r % 2 === 1 ? preset.bandBg : '#ffffff',
          borderTop: r > 0 && preset.horizontalBorders ? `1px solid ${preset.borderColor}` : undefined,
        }}
      >
        {[0, 1, 2, 3].map((c) => (
          <div
            key={c}
            className="flex-1 flex items-center justify-center"
            style={{
              backgroundColor: r > 0 && c === 0 && preset.firstColBg ? preset.firstColBg : undefined,
              borderLeft: c > 0 && preset.verticalBorders ? `1px solid ${preset.borderColor}` : undefined,
            }}
          >
            <div
              className="w-2 h-[1px]"
              style={{
                backgroundColor:
                  r === 0
                    ? preset.headerText
                    : r > 0 && c === 0 && preset.firstColText
                    ? preset.firstColText
                    : '#475569',
                opacity: 0.7,
              }}
            />
          </div>
        ))}
      </div>
    ))}
  </div>
);

// ──────────────────────────────────────────────────────────────────────────────
// PICTURE FORMAT TYPES & PRESETS
// ──────────────────────────────────────────────────────────────────────────────
export interface PictureFormatState {
  widthCm: number;
  heightCm: number;
  altText: string;
  styleId: string;
  brightness: number; // %
  contrast: number; // %
  blurPx: number;
  saturate: number; // %
  sepia: number; // %
  grayscale: number; // %
  hueRotate: number; // deg
  invert: number; // %
  opacity: number; // 0..1
  removeBg: boolean;
  borderColor: string;
  borderWidthPt: number;
  borderStyle: 'none' | 'solid' | 'dashed' | 'dotted' | 'double';
  effect: 'none' | 'preset' | 'shadow' | 'reflection' | 'glow' | 'softEdges' | 'bevel' | 'rotate3d';
  position: 'inline' | 'top-left' | 'top-center' | 'top-right' | 'mid-left' | 'mid-center' | 'mid-right' | 'bot-left' | 'bot-center' | 'bot-right';
  wrapMode: 'inline' | 'square' | 'tight' | 'behind' | 'front';
  rotationDeg: number;
  flipX: boolean;
  flipY: boolean;
  cropShape: 'none' | 'rounded' | 'oval' | 'triangle' | 'diamond' | 'star' | 'heart' | 'hexagon';
  aspectRatio: 'auto' | '1/1' | '4/3' | '16/9' | '3/4';
  objectFit: 'contain' | 'cover';
  cropMode: boolean;
}

export const DEFAULT_PICTURE_STATE: PictureFormatState = {
  widthCm: 12.0,
  heightCm: 8.0,
  altText: '',
  styleId: 'none',
  brightness: 100,
  contrast: 100,
  blurPx: 0,
  saturate: 100,
  sepia: 0,
  grayscale: 0,
  hueRotate: 0,
  invert: 0,
  opacity: 1,
  removeBg: false,
  borderColor: '#000000',
  borderWidthPt: 0,
  borderStyle: 'none',
  effect: 'none',
  position: 'inline',
  wrapMode: 'inline',
  rotationDeg: 0,
  flipX: false,
  flipY: false,
  cropShape: 'none',
  aspectRatio: 'auto',
  objectFit: 'contain',
  cropMode: false,
};

export interface PictureStylePreset {
  id: string;
  label: string;
  border: string;
  borderRadius: string;
  boxShadow: string;
  padding?: string;
  bg?: string;
  transform?: string;
  outline?: string;
}

export const PICTURE_STYLES: PictureStylePreset[] = [
  { id: 'simple-white', label: 'Simple Frame, White', border: '3px solid #ffffff', borderRadius: '0px', boxShadow: '0 1px 4px rgba(0,0,0,0.22)' },
  { id: 'matte-white', label: 'Matte, White', border: '4px solid #f8fafc', borderRadius: '0px', boxShadow: '0 0 0 1px #cbd5e1' },
  { id: 'metal-frame', label: 'Metal Frame', border: '5px solid #cbd5e1', borderRadius: '0px', boxShadow: 'inset 0 0 0 1px #64748b, 0 2px 6px rgba(0,0,0,0.2)' },
  { id: 'drop-shadow', label: 'Drop Shadow Rectangle', border: '1px solid #e2e8f0', borderRadius: '0px', boxShadow: '4px 5px 10px rgba(0,0,0,0.3)' },
  { id: 'reflected-rect', label: 'Reflected Rectangle', border: '1px solid #e2e8f0', borderRadius: '0px', boxShadow: '0 8px 0 -4px rgba(59,130,246,0.22)' },
  { id: 'soft-round', label: 'Soft Edge Rounded', border: '2px solid rgba(255,255,255,0.8)', borderRadius: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.18)' },
  { id: 'double-black', label: 'Double Frame, Black', border: '4px double #0f172a', borderRadius: '0px', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' },
  { id: 'thick-black', label: 'Thick Matte, Black', border: '6px solid #0f172a', borderRadius: '0px', boxShadow: '3px 4px 8px rgba(0,0,0,0.25)' },
  { id: 'simple-black', label: 'Simple Frame, Black', border: '2px solid #0f172a', borderRadius: '0px', boxShadow: '0 2px 6px rgba(0,0,0,0.18)' },
  { id: 'metal-oval', label: 'Metal Oval', border: '3px solid #0f172a', borderRadius: '9999px', boxShadow: '0 6px 10px rgba(0,0,0,0.22)' },
  { id: 'compound-black', label: 'Compound Frame, Black', border: '3px solid #0f172a', borderRadius: '0px', padding: '2px', bg: '#ffffff', boxShadow: '0 0 0 1px #0f172a' },
  { id: 'moderate-black', label: 'Moderate Frame, Black', border: '3px solid #1e293b', borderRadius: '0px', boxShadow: '0 3px 8px rgba(0,0,0,0.2)' },
  { id: 'center-shadow', label: 'Center Shadow Rectangle', border: 'none', borderRadius: '0px', boxShadow: '0 0 12px rgba(0,0,0,0.38)' },
  { id: 'round-white', label: 'Rounded Diagonal Corner, White', border: '3px solid #ffffff', borderRadius: '14px 4px 14px 4px', boxShadow: '0 2px 8px rgba(0,0,0,0.22)' },
  { id: 'snipped-white', label: 'Bevel Frame, White', border: '4px solid #f1f5f9', borderRadius: '2px', boxShadow: 'inset 0 0 0 1px #94a3b8, 0 3px 8px rgba(0,0,0,0.2)' },
  { id: 'polaroid', label: 'Simple Frame White Shadow', border: '4px solid #ffffff', borderRadius: '0px', boxShadow: '0 3px 8px rgba(0,0,0,0.22)' },
  { id: 'rotated-white', label: 'Rotated, White', border: '4px solid #ffffff', borderRadius: '0px', boxShadow: '2px 4px 10px rgba(0,0,0,0.26)', transform: 'rotate(-4deg)' },
  { id: 'shadow-lift', label: 'Perspective Shadow, White', border: '3px solid #ffffff', borderRadius: '0px', boxShadow: '-5px 6px 8px rgba(0,0,0,0.22)' },
  { id: 'relaxed-persp', label: 'Relaxed Perspective, White', border: '3px solid #ffffff', borderRadius: '0px', boxShadow: '0 6px 12px rgba(0,0,0,0.25)', transform: 'perspective(380px) rotateX(10deg)' },
  { id: 'soft-oval', label: 'Soft Edge Oval', border: '2px solid rgba(255,255,255,0.7)', borderRadius: '9999px', boxShadow: '0 0 12px rgba(59,130,246,0.35)' },
  { id: 'bevel-round', label: 'Beveled Matte, White', border: '3px solid #e2e8f0', borderRadius: '6px', boxShadow: '0 3px 6px rgba(0,0,0,0.18)' },
  { id: 'persp-right', label: 'Bevel Perspective', border: '3px solid #94a3b8', borderRadius: '6px', boxShadow: '3px 5px 8px rgba(0,0,0,0.25)', transform: 'perspective(380px) rotateY(-12deg) rotateX(8deg)' },
  { id: 'persp-left', label: 'Perspective Left', border: '2px solid #cbd5e1', borderRadius: '0px', boxShadow: '-4px 5px 10px rgba(0,0,0,0.24)', transform: 'perspective(380px) rotateY(14deg)' },
  { id: 'persp-tilt', label: 'Perspective Right', border: '2px solid #cbd5e1', borderRadius: '0px', boxShadow: '4px 5px 10px rgba(0,0,0,0.24)', transform: 'perspective(380px) rotateY(-16deg)' },
  { id: 'refl-black', label: 'Reflected Black', border: '2px solid #0f172a', borderRadius: '0px', boxShadow: '0 10px 0 -4px rgba(15,23,42,0.25)' },
  { id: 'refl-soft', label: 'Reflected Rounded', border: '1px solid #cbd5e1', borderRadius: '6px', boxShadow: '0 8px 0 -3px rgba(59,130,246,0.2)' },
  { id: 'thick-round-gray', label: 'Metal Rounded Rectangle', border: '5px solid #cbd5e1', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' },
  { id: 'metal-oval-thick', label: 'Metal Frame Oval', border: '5px solid #cbd5e1', borderRadius: '9999px', boxShadow: 'inset 0 0 0 1px #64748b, 0 2px 6px rgba(0,0,0,0.2)' },
];

export const ARTISTIC_EFFECTS: Array<{ id: string; label: string; filter: string }> = [
  { id: 'none', label: 'None', filter: 'none' },
  { id: 'marker', label: 'Marker', filter: 'contrast(1.35) saturate(1.4)' },
  { id: 'pencil-gray', label: 'Pencil Grayscale', filter: 'grayscale(1) contrast(1.6) brightness(1.08)' },
  { id: 'pencil-sketch', label: 'Pencil Sketch', filter: 'grayscale(1) contrast(2.4) brightness(1.2)' },
  { id: 'line-drawing', label: 'Line Drawing', filter: 'grayscale(1) brightness(1.3) contrast(3)' },
  { id: 'chalk', label: 'Chalk Sketch', filter: 'grayscale(1) contrast(1.8) brightness(0.9)' },
  { id: 'paint-strokes', label: 'Paint Strokes', filter: 'saturate(1.7) contrast(1.25) blur(0.6px)' },
  { id: 'paint-brush', label: 'Paint Brush', filter: 'contrast(1.15) saturate(1.5) brightness(1.06)' },
  { id: 'glow-diffused', label: 'Glow Diffused', filter: 'brightness(1.22) contrast(0.92) blur(1px)' },
  { id: 'blur', label: 'Blur', filter: 'blur(2.4px)' },
  { id: 'light-screen', label: 'Light Screen', filter: 'brightness(1.28) saturate(0.85) contrast(0.88)' },
  { id: 'watercolor', label: 'Watercolor Sponge', filter: 'saturate(1.6) brightness(1.05) contrast(1.15) blur(0.5px)' },
  { id: 'film-grain', label: 'Film Grain', filter: 'contrast(1.18) sepia(0.22) saturate(0.9)' },
  { id: 'mosaic', label: 'Mosaic Bubbles', filter: 'contrast(1.4) hue-rotate(15deg) saturate(1.3)' },
  { id: 'glass', label: 'Glass', filter: 'brightness(1.1) contrast(1.1) blur(0.8px) saturate(1.2)' },
  { id: 'cement', label: 'Cement', filter: 'grayscale(0.6) contrast(1.3) brightness(0.95)' },
  { id: 'texturizer', label: 'Texturizer', filter: 'sepia(0.35) contrast(1.25)' },
  { id: 'crisscross', label: 'Crisscross Etching', filter: 'grayscale(0.4) contrast(1.5)' },
  { id: 'pastels', label: 'Pastels Smooth', filter: 'saturate(1.4) brightness(1.15) contrast(0.9)' },
  { id: 'plastic', label: 'Plastic Wrap', filter: 'contrast(1.3) brightness(1.08) saturate(1.35)' },
];

export const TRANSPARENCY_LEVELS = [1, 0.85, 0.7, 0.5, 0.35, 0.2, 0.05];

// Tiny vector mountain landscape used inside Picture Format previews (zero external URLs!)
const MiniLandscapeSvg: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = 'w-9 h-7', style }) => (
  <svg viewBox="0 0 48 34" className={className} style={style}>
    <rect x="0" y="0" width="48" height="34" fill="#d9ecff" />
    <path d="M6,18 Q9,10 17,12 Q23,5 32,11 Q40,9 42,18 Z" fill="#ffffff" stroke="#0b66b3" strokeWidth="1.6" />
    <path d="M0,25 Q12,18 22,22 Q34,15 48,21 L48,34 L0,34 Z" fill="#95d196" stroke="#2d7a31" strokeWidth="1.2" />
    <rect x="0" y="27" width="48" height="7" fill="#63b3ed" />
  </svg>
);

// ──────────────────────────────────────────────────────────────────────────────
// SHARED FLOATING POPOVER & COLOR GRID
// ──────────────────────────────────────────────────────────────────────────────
const useFloatingPopover = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [pos, setPos] = useState<{ left: number; top: number }>({ left: 16, top: 140 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openId) return;
    const onDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenId(null);
      }
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [openId]);

  const toggle = (id: string, e: React.MouseEvent<HTMLElement>, popW = 240) => {
    e.stopPropagation();
    if (openId === id) {
      setOpenId(null);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const maxLeft = Math.max(8, window.innerWidth - popW - 12);
    setPos({
      left: Math.min(Math.max(8, r.left), maxLeft),
      top: Math.min(r.bottom + 3, window.innerHeight - 160),
    });
    setOpenId(id);
  };

  return { openId, setOpenId, pos, toggle, containerRef };
};

const GroupLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="text-[10px] text-slate-500 dark:text-slate-400 text-center leading-none pt-1 select-none">
    {children}
  </div>
);

const WordColorPalette: React.FC<{
  noneLabel: string;
  onPick: (hex: string) => void;
  extraItems?: React.ReactNode;
}> = ({ noneLabel, onPick, extraItems }) => {
  const [highContrastOnly, setHighContrastOnly] = useState(false);
  return (
    <div className="w-[228px] p-2 space-y-2 text-[11px] text-slate-800 dark:text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1.5">
        <span className="text-[11px]">High-contrast only</span>
        <button
          type="button"
          onClick={() => setHighContrastOnly((v) => !v)}
          className={`w-9 h-4.5 rounded-full relative transition-colors cursor-pointer ${
            highContrastOnly ? 'bg-[#0078d7]' : 'bg-slate-400/70'
          }`}
        >
          <span
            className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white transition-all ${
              highContrastOnly ? 'left-[20px]' : 'left-0.5'
            }`}
          />
        </button>
      </div>
      <div>
        <div className="text-[10.5px] font-semibold bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 mb-1 rounded-xs">
          Theme Colors
        </div>
        <div className="grid grid-cols-10 gap-1">
          {THEME_BASE_COLORS.map((hex) => (
            <button
              key={hex}
              type="button"
              title={hex}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onPick(hex)}
              style={{ backgroundColor: hex }}
              className="w-4 h-4 border border-slate-300 dark:border-slate-600 hover:scale-110 hover:border-[#0078d7] cursor-pointer"
            />
          ))}
        </div>
        {!highContrastOnly && (
          <div className="mt-1.5 space-y-[2px]">
            {THEME_SHADE_ROWS.map((row, ri) => (
              <div key={ri} className="grid grid-cols-10 gap-1">
                {row.map((hex) => (
                  <button
                    key={`${ri}-${hex}`}
                    type="button"
                    title={hex}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => onPick(hex)}
                    style={{ backgroundColor: hex }}
                    className="w-4 h-3.5 border border-slate-200/70 hover:scale-110 hover:border-[#0078d7] cursor-pointer"
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
      <div>
        <div className="text-[10.5px] font-semibold bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 mb-1 rounded-xs">
          Standard Colors
        </div>
        <div className="grid grid-cols-10 gap-1">
          {STANDARD_COLORS.map((hex) => (
            <button
              key={hex}
              type="button"
              title={hex}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onPick(hex)}
              style={{ backgroundColor: hex }}
              className="w-4 h-4 border border-slate-300 dark:border-slate-600 hover:scale-110 hover:border-[#0078d7] cursor-pointer"
            />
          ))}
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-700 pt-1 space-y-0.5">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onPick('transparent')}
          className="w-full flex items-center gap-2 px-1.5 py-1 rounded-xs hover:bg-[#e5f1fb] dark:hover:bg-slate-800 cursor-pointer"
        >
          <span className="w-3.5 h-3.5 border border-slate-300 bg-white inline-block" />
          <span>{noneLabel}</span>
        </button>
        <label className="w-full flex items-center gap-2 px-1.5 py-1 rounded-xs hover:bg-[#e5f1fb] dark:hover:bg-slate-800 cursor-pointer">
          <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-rose-500 via-amber-400 to-sky-500 inline-block" />
          <span>More Colors...</span>
          <input
            type="color"
            className="sr-only"
            onChange={(e) => onPick(e.target.value)}
          />
        </label>
        {extraItems}
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// TABLE DESIGN RIBBON (matches image_b246ed84, image_c8bdc5cb, image_52841f31, image_9290bc5d)
// ──────────────────────────────────────────────────────────────────────────────
export interface TableDesignRibbonProps {
  lang: Language;
  styleOptions: TableStyleOptions;
  activeStyleId: string;
  penColor: string;
  penWidthPt: string;
  penStyle: 'solid' | 'dashed' | 'dotted' | 'double';
  borderPainterActive: boolean;
  onToggleOption: (key: keyof TableStyleOptions) => void;
  onApplyStyle: (preset: TableStylePreset) => void;
  onClearStyle: () => void;
  onShading: (hex: string) => void;
  onPenColor: (hex: string) => void;
  onPenWidth: (pt: string) => void;
  onPenStyle: (st: 'solid' | 'dashed' | 'dotted' | 'double') => void;
  onApplyBorderPreset: (kind: BorderPresetKind) => void;
  onToggleBorderPainter: () => void;
  onDrawTable: () => void;
  onToggleGridlines: () => void;
  onOpenTableProps: () => void;
}

export const TableDesignRibbon: React.FC<TableDesignRibbonProps> = (props) => {
  const isAr = props.lang === 'ar';
  const pop = useFloatingPopover();
  const [borderSub, setBorderSub] = useState<'none' | 'weight' | 'dashes'>('none');
  void borderSub;

  return (
    <div ref={pop.containerRef} className="flex items-stretch gap-2.5 min-w-max text-[11px]">
      {/* Table Style Options */}
      <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-2 gap-x-3 gap-y-1 pt-0.5">
          {(
            [
              { key: 'headerRow', en: 'Header Row', ar: 'صف الرأس' },
              { key: 'firstColumn', en: 'First Column', ar: 'العمود الأول' },
              { key: 'totalRow', en: 'Total Row', ar: 'صف الإجمالي' },
              { key: 'lastColumn', en: 'Last Column', ar: 'العمود الأخير' },
              { key: 'bandedRows', en: 'Banded Rows', ar: 'صفوف ذات تنسيق' },
              { key: 'bandedColumns', en: 'Banded Columns', ar: 'أعمدة ذات تنسيق' },
            ] as const
          ).map((opt) => (
            <label key={opt.key} className="flex items-center gap-1.5 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={props.styleOptions[opt.key]}
                onChange={() => props.onToggleOption(opt.key)}
                className="accent-[#0078d7] w-3.5 h-3.5"
              />
              <span>{isAr ? opt.ar : opt.en}</span>
            </label>
          ))}
        </div>
        <GroupLabel>{isAr ? 'خيارات أنماط الجدول' : 'Table Style Options'}</GroupLabel>
      </div>

      {/* Table Styles Gallery + Shading */}
      <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <div className="flex items-stretch border border-slate-300 dark:border-slate-700 rounded-xs bg-white dark:bg-slate-950 overflow-hidden">
            <div className="flex items-center gap-1 p-1">
              {PLAIN_TABLE_STYLES.slice(0, 7).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  title={st.label}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onApplyStyle(st)}
                  className="cursor-pointer"
                >
                  <TableStyleThumb preset={st} active={props.activeStyleId === st.id} />
                </button>
              ))}
            </div>
            <button
              type="button"
              title={isAr ? 'المزيد من أنماط الجدول' : 'More Table Styles'}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('styles', e, 470)}
              className="w-5 border-l border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
            >
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => pop.toggle('shading', e, 232)}
            className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <PaintBucket className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            <span className="mt-0.5">{isAr ? 'تظليل' : 'Shading'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>
        </div>
        <GroupLabel>{isAr ? 'أنماط الجدول' : 'Table Styles'}</GroupLabel>
      </div>

      {/* Borders Group */}
      <div className="flex flex-col justify-between">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => pop.toggle('borderStyles', e, 200)}
            className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <span className="w-7 h-5 flex items-center justify-center">
              <span className="w-6 border-t-2 border-slate-700 dark:border-slate-200 inline-block" />
            </span>
            <span className="text-center leading-tight">{isAr ? 'أنماط\nالحدود' : 'Border\nStyles'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>

          <div className="flex flex-col gap-1">
            <select
              value={props.penStyle}
              onChange={(e) => props.onPenStyle(e.target.value as TableDesignRibbonProps['penStyle'])}
              className="h-5 w-24 px-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-xs text-[10.5px]"
            >
              <option value="solid">───────</option>
              <option value="dashed">- - - - -</option>
              <option value="dotted">· · · · · ·</option>
              <option value="double">═══════</option>
            </select>
            <select
              value={props.penWidthPt}
              onChange={(e) => props.onPenWidth(e.target.value)}
              className="h-5 w-24 px-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-xs text-[10.5px]"
            >
              {['0.5', '1', '1.5', '2.25', '3', '4.5', '6'].map((w) => (
                <option key={w} value={w}>{w} pt</option>
              ))}
            </select>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('penColor', e, 232)}
              className="flex items-center gap-1 px-1 py-0.5 rounded-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-[10.5px]"
            >
              <span className="w-3 h-3 rounded-xs border border-slate-400" style={{ backgroundColor: props.penColor }} />
              <span>{isAr ? 'لون القلم' : 'Pen Color'}</span>
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
          </div>

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => pop.toggle('bordersMenu', e, 224)}
            className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Grid className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            <span className="mt-0.5">{isAr ? 'الحدود' : 'Borders'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={props.onToggleBorderPainter}
            className={`flex flex-col items-center justify-center px-2 py-1 rounded cursor-pointer ${
              props.borderPainterActive ? 'bg-[#cce4f7] dark:bg-[#2b579a]/40 border border-[#0078d7]' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Paintbrush className="w-5 h-5 text-[#2b579a]" />
            <span className="mt-0.5 leading-tight text-center">{isAr ? 'ناسخ\nالحدود' : 'Border\nPainter'}</span>
          </button>
        </div>
        <GroupLabel>{isAr ? 'الحدود' : 'Borders'}</GroupLabel>
      </div>

      {/* Fixed Popovers */}
      {pop.openId && (
        <div
          style={{ left: pop.pos.left, top: pop.pos.top }}
          className="fixed z-[120] rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl text-[11.5px]"
        >
          {pop.openId === 'styles' && (
            <div className="w-[462px] max-h-[430px] overflow-y-auto p-2 space-y-2">
              <div className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xs">
                Plain Tables
              </div>
              <div className="grid grid-cols-7 gap-1">
                {PLAIN_TABLE_STYLES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    title={st.label}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      props.onApplyStyle(st);
                      pop.setOpenId(null);
                    }}
                    className="cursor-pointer"
                  >
                    <TableStyleThumb preset={st} active={props.activeStyleId === st.id} />
                  </button>
                ))}
              </div>
              <div className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xs">
                Grid Tables
              </div>
              <div className="grid grid-cols-7 gap-1">
                {GRID_TABLE_STYLES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    title={st.label}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      props.onApplyStyle(st);
                      pop.setOpenId(null);
                    }}
                    className="cursor-pointer"
                  >
                    <TableStyleThumb preset={st} active={props.activeStyleId === st.id} />
                  </button>
                ))}
              </div>
              <div className="border-t border-slate-200 dark:border-slate-700 pt-1 space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    props.onOpenTableProps();
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
                >
                  Modify Table Style...
                </button>
                <button
                  type="button"
                  onClick={() => {
                    props.onClearStyle();
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => {
                    props.onOpenTableProps();
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
                >
                  New Table Style...
                </button>
              </div>
            </div>
          )}

          {pop.openId === 'shading' && (
            <WordColorPalette
              noneLabel="No Color"
              onPick={(hex) => {
                props.onShading(hex);
                pop.setOpenId(null);
              }}
            />
          )}

          {pop.openId === 'penColor' && (
            <WordColorPalette
              noneLabel="No Color"
              onPick={(hex) => {
                props.onPenColor(hex === 'transparent' ? '#000000' : hex);
                pop.setOpenId(null);
              }}
            />
          )}

          {pop.openId === 'borderStyles' && (
            <div className="w-[190px] p-1.5 space-y-1">
              {[
                { label: 'Single ½ pt Black', w: '0.5', st: 'solid' as const, c: '#000000' },
                { label: 'Single 1½ pt Blue', w: '1.5', st: 'solid' as const, c: '#2e75b5' },
                { label: 'Double 2¼ pt Dark', w: '2.25', st: 'double' as const, c: '#1e293b' },
                { label: 'Dashed 1 pt Slate', w: '1', st: 'dashed' as const, c: '#475569' },
                { label: 'Dotted 1½ pt Orange', w: '1.5', st: 'dotted' as const, c: '#ed7d31' },
                { label: 'Heavy 3 pt Royal', w: '3', st: 'solid' as const, c: '#4472c4' },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onPenColor(b.c);
                    props.onPenWidth(b.w);
                    props.onPenStyle(b.st);
                    props.onApplyBorderPreset('all');
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded-xs hover:bg-[#e5f1fb] dark:hover:bg-slate-800 cursor-pointer"
                >
                  <div className="h-2 mb-1" style={{ borderBottom: `${b.w}px ${b.st} ${b.c}` }} />
                  <div className="text-[10.5px]">{b.label}</div>
                </button>
              ))}
            </div>
          )}

          {pop.openId === 'bordersMenu' && (
            <div className="w-[216px] p-1 space-y-0.5">
              {(
                [
                  { id: 'bottom', label: 'Bottom Border' },
                  { id: 'top', label: 'Top Border' },
                  { id: 'left', label: 'Left Border' },
                  { id: 'right', label: 'Right Border' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onApplyBorderPreset(item.id);
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <div className="border-t border-slate-200 dark:border-slate-700 my-0.5" />
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  props.onApplyBorderPreset('none');
                  pop.setOpenId(null);
                }}
                className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
              >
                No Border
              </button>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  props.onApplyBorderPreset('all');
                  pop.setOpenId(null);
                }}
                className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer font-medium"
              >
                All Borders
              </button>
              {(
                [
                  { id: 'outside', label: 'Outside Borders' },
                  { id: 'inside', label: 'Inside Borders' },
                  { id: 'insideH', label: 'Inside Horizontal Border' },
                  { id: 'insideV', label: 'Inside Vertical Border' },
                  { id: 'diagDown', label: 'Diagonal Down Border' },
                  { id: 'diagUp', label: 'Diagonal Up Border' },
                  { id: 'hr', label: 'Horizontal Line' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onApplyBorderPreset(item.id);
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <div className="border-t border-slate-200 dark:border-slate-700 my-0.5" />
              <button
                type="button"
                onClick={() => {
                  props.onDrawTable();
                  pop.setOpenId(null);
                }}
                className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
              >
                Draw Table
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onToggleGridlines();
                  pop.setOpenId(null);
                }}
                className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
              >
                View Gridlines
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onOpenTableProps();
                  pop.setOpenId(null);
                }}
                className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
              >
                Borders and Shading...
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// TABLE LAYOUT RIBBON (matches image_85869dbd, image_ce1356ff)
// ──────────────────────────────────────────────────────────────────────────────
export interface TableLayoutRibbonProps {
  lang: Language;
  cellHeightCm: number;
  cellWidthCm: number;
  showGridlines: boolean;
  onSelect: (mode: 'cell' | 'column' | 'row' | 'table') => void;
  onToggleGridlines: () => void;
  onOpenProperties: () => void;
  onDrawTable: () => void;
  onEraser: () => void;
  onDelete: (mode: 'cells' | 'columns' | 'rows' | 'table') => void;
  onInsertRowAbove: () => void;
  onInsertRowBelow: () => void;
  onInsertColLeft: () => void;
  onInsertColRight: () => void;
  onMergeCells: () => void;
  onSplitCells: () => void;
  onSplitTable: () => void;
  onCellHeight: (cm: number) => void;
  onCellWidth: (cm: number) => void;
  onDistributeRows: () => void;
  onDistributeCols: () => void;
  onAutoFit: (mode: 'contents' | 'window' | 'fixed') => void;
  onAlignCell: (h: 'left' | 'center' | 'right', v: 'top' | 'middle' | 'bottom') => void;
  onCycleTextDir: () => void;
  onCycleCellMargins: () => void;
  onSortTable: () => void;
  onRepeatHeader: () => void;
  onConvertToText: () => void;
  onOpenFormula: () => void;
}

export const TableLayoutRibbon: React.FC<TableLayoutRibbonProps> = (props) => {
  const isAr = props.lang === 'ar';
  const pop = useFloatingPopover();

  return (
    <div ref={pop.containerRef} className="flex items-stretch gap-2.5 min-w-max text-[11px]">
      {/* Table */}
      <div className="flex flex-col justify-between pr-2 border-r border-slate-200 dark:border-slate-800">
        <div className="flex flex-col gap-0.5">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => pop.toggle('select', e, 160)}
            className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Table2 className="w-3.5 h-3.5 text-[#2b579a]" />
            <span>{isAr ? 'تحديد' : 'Select'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={props.onToggleGridlines}
            className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded cursor-pointer ${
              props.showGridlines ? 'bg-[#cce4f7] dark:bg-[#2b579a]/40' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Grid className="w-3.5 h-3.5 text-[#2b579a]" />
            <span>{isAr ? 'خطوط الشبكة' : 'View Gridlines'}</span>
          </button>
          <button
            type="button"
            onClick={props.onOpenProperties}
            className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-600" />
            <span>{isAr ? 'خصائص' : 'Properties'}</span>
          </button>
        </div>
        <GroupLabel>{isAr ? 'جدول' : 'Table'}</GroupLabel>
      </div>

      {/* Draw */}
      <div className="flex flex-col justify-between pr-2 border-r border-slate-200 dark:border-slate-800">
        <div className="flex flex-col gap-1 pt-0.5">
          <button
            type="button"
            onClick={props.onDrawTable}
            className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <PenTool className="w-3.5 h-3.5 text-[#2b579a]" />
            <span>{isAr ? 'رسم جدول' : 'Draw Table'}</span>
          </button>
          <button
            type="button"
            onClick={props.onEraser}
            className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5 text-purple-600" />
            <span>{isAr ? 'ممحاة' : 'Eraser'}</span>
          </button>
        </div>
        <GroupLabel>{isAr ? 'رسم' : 'Draw'}</GroupLabel>
      </div>

      {/* Rows & Columns */}
      <div className="flex flex-col justify-between pr-2 border-r border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => pop.toggle('delete', e, 175)}
            className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Trash2 className="w-5 h-5 text-rose-600" />
            <span>{isAr ? 'حذف' : 'Delete'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={props.onInsertRowAbove}
            className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Rows className="w-4 h-4 text-[#2b579a]" />
            <span className="text-[10px] leading-tight text-center mt-0.5">{isAr ? 'صف\nلأعلى' : 'Insert Row\nAbove'}</span>
          </button>
          <div className="flex flex-col gap-0.5">
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={props.onInsertRowBelow}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Rows className="w-3 h-3 text-[#2b579a]" />
              <span>{isAr ? 'إدراج صف لأسفل' : 'Insert Row Below'}</span>
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={props.onInsertColLeft}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Columns className="w-3 h-3 text-[#2b579a]" />
              <span>{isAr ? 'إدراج عمود لليسار' : 'Insert Column Left'}</span>
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={props.onInsertColRight}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Columns className="w-3 h-3 text-[#2b579a]" />
              <span>{isAr ? 'إدراج عمود لليمين' : 'Insert Column Right'}</span>
            </button>
          </div>
        </div>
        <GroupLabel>{isAr ? 'صفوف وأعمدة' : 'Rows & Columns'}</GroupLabel>
      </div>

      {/* Merge */}
      <div className="flex flex-col justify-between pr-2 border-r border-slate-200 dark:border-slate-800">
        <div className="flex flex-col gap-0.5">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={props.onMergeCells}
            className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <Merge className="w-3.5 h-3.5 text-slate-600" />
            <span>{isAr ? 'دمج الخلايا' : 'Merge Cells'}</span>
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={props.onSplitCells}
            className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <Split className="w-3.5 h-3.5 text-slate-600" />
            <span>{isAr ? 'تقسيم الخلايا' : 'Split Cells'}</span>
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={props.onSplitTable}
            className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <Table2 className="w-3.5 h-3.5 text-[#2b579a]" />
            <span>{isAr ? 'تقسيم الجدول' : 'Split Table'}</span>
          </button>
        </div>
        <GroupLabel>{isAr ? 'دمج' : 'Merge'}</GroupLabel>
      </div>

      {/* Cell Size */}
      <div className="flex flex-col justify-between pr-2 border-r border-slate-200 dark:border-slate-800">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1">
            <input
              type="number"
              step={0.1}
              min={0.4}
              max={10}
              value={props.cellHeightCm}
              onChange={(e) => props.onCellHeight(Math.max(0.4, Number(e.target.value) || 0.5))}
              className="w-16 h-5 px-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums text-[10.5px]"
            />
            <span className="text-[9.5px] text-slate-500">cm</span>
            <button
              type="button"
              title="Distribute Rows"
              onClick={props.onDistributeRows}
              className="p-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Rows className="w-3.5 h-3.5 text-[#2b579a]" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            <input
              type="number"
              step={0.2}
              min={1}
              max={20}
              value={props.cellWidthCm}
              onChange={(e) => props.onCellWidth(Math.max(1, Number(e.target.value) || 3))}
              className="w-16 h-5 px-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums text-[10.5px]"
            />
            <span className="text-[9.5px] text-slate-500">cm</span>
            <button
              type="button"
              title="Distribute Columns"
              onClick={props.onDistributeCols}
              className="p-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Columns className="w-3.5 h-3.5 text-[#2b579a]" />
            </button>
          </div>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => pop.toggle('autofit', e, 180)}
            className="flex items-center gap-1 px-1 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-[10.5px]"
          >
            <span>{isAr ? 'احتواء تلقائي' : 'AutoFit'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>
        </div>
        <GroupLabel>{isAr ? 'حجم الخلية' : 'Cell Size'}</GroupLabel>
      </div>

      {/* Alignment */}
      <div className="flex flex-col justify-between pr-2 border-r border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <div className="grid grid-cols-3 gap-0.5">
            {(['top', 'middle', 'bottom'] as const).map((v) =>
              (['left', 'center', 'right'] as const).map((h) => (
                <button
                  key={`${v}-${h}`}
                  type="button"
                  title={`Align ${v} ${h}`}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onAlignCell(h, v)}
                  className="w-5 h-5 border border-slate-300 dark:border-slate-700 hover:bg-[#cce4f7] hover:border-[#0078d7] flex items-center justify-center rounded-[2px] cursor-pointer"
                >
                  {h === 'left' ? <AlignLeft className="w-3 h-3" /> : h === 'center' ? <AlignCenter className="w-3 h-3" /> : <AlignRight className="w-3 h-3" />}
                </button>
              ))
            )}
          </div>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={props.onCycleTextDir}
            className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <span className="font-semibold text-[13px] text-[#2b579a]">A→</span>
            <span className="text-[10px] text-center leading-tight">{isAr ? 'اتجاه\nالنص' : 'Text\nDirection'}</span>
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={props.onCycleCellMargins}
            className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Grid className="w-4 h-4 text-[#2b579a]" />
            <span className="text-[10px] text-center leading-tight mt-0.5">{isAr ? 'هوامش\nالخلية' : 'Cell\nMargins'}</span>
          </button>
        </div>
        <GroupLabel>{isAr ? 'محاذاة' : 'Alignment'}</GroupLabel>
      </div>

      {/* Data */}
      <div className="flex flex-col justify-between">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={props.onSortTable}
            className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ArrowDownAZ className="w-5 h-5 text-[#2b579a]" />
            <span className="mt-0.5">{isAr ? 'فرز' : 'Sort'}</span>
          </button>
          <div className="flex flex-col gap-0.5">
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={props.onRepeatHeader}
              className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <span>{isAr ? 'تكرار صف الرأس' : 'Repeat Header Rows'}</span>
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={props.onConvertToText}
              className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <span>{isAr ? 'تحويل إلى نص' : 'Convert to Text'}</span>
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={props.onOpenFormula}
              className="flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <span className="font-serif italic font-semibold text-[#2b579a]">fₓ</span>
              <span>{isAr ? 'صيغة' : 'Formula'}</span>
            </button>
          </div>
        </div>
        <GroupLabel>{isAr ? 'بيانات' : 'Data'}</GroupLabel>
      </div>

      {/* Popovers */}
      {pop.openId && (
        <div
          style={{ left: pop.pos.left, top: pop.pos.top }}
          className="fixed z-[120] rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl p-1 text-[11.5px]"
        >
          {pop.openId === 'select' && (
            <div className="w-[155px] space-y-0.5">
              {(['cell', 'column', 'row', 'table'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    props.onSelect(m);
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer capitalize"
                >
                  Select {m}
                </button>
              ))}
            </div>
          )}
          {pop.openId === 'delete' && (
            <div className="w-[170px] space-y-0.5">
              {(
                [
                  { id: 'cells', label: 'Delete Cells...' },
                  { id: 'columns', label: 'Delete Columns' },
                  { id: 'rows', label: 'Delete Rows' },
                  { id: 'table', label: 'Delete Table' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onDelete(item.id);
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1.5 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
          {pop.openId === 'autofit' && (
            <div className="w-[175px] space-y-0.5">
              {(
                [
                  { id: 'contents', label: 'AutoFit Contents' },
                  { id: 'window', label: 'AutoFit Window' },
                  { id: 'fixed', label: 'Fixed Column Width' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onAutoFit(item.id);
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1.5 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// PICTURE FORMAT RIBBON (matches image_c1bd3b45 + all 11 Picture Format menus)
// ──────────────────────────────────────────────────────────────────────────────
export interface PictureFormatRibbonProps {
  lang: Language;
  state: PictureFormatState;
  selectedSrc: string | null;
  onPatch: (patch: Partial<PictureFormatState>, notice?: string) => void;
  onApplyStyle: (preset: PictureStylePreset) => void;
  onReset: (withSize: boolean) => void;
  onChangePicture: (source: 'device' | 'stock' | 'online' | 'icons' | 'clipboard') => void;
  onApplyLayout: (layoutName: string) => void;
  onOpenAltText: () => void;
  onBringForward: () => void;
  onSendBackward: () => void;
  onToggleSelectionPane: () => void;
  onAlignImage: (mode: string) => void;
  onToggleGridlines: () => void;
}

export const PictureFormatRibbon: React.FC<PictureFormatRibbonProps> = (props) => {
  const isAr = props.lang === 'ar';
  const pop = useFloatingPopover();
  const [borderSub, setBorderSub] = useState<'none' | 'weight' | 'dashes'>('none');
  const [cropSub, setCropSub] = useState<'none' | 'shape' | 'aspect'>('none');

  const renderThumbImg = (filter: string, opacity = 1) =>
    props.selectedSrc ? (
      <img
        src={props.selectedSrc}
        alt=""
        style={{ filter, opacity }}
        className="w-11 h-11 object-cover rounded-[2px] border border-slate-300"
      />
    ) : (
      <div className="w-11 h-11 flex items-center justify-center rounded-[2px] border border-slate-300 overflow-hidden">
        <MiniLandscapeSvg className="w-11 h-11" style={{ filter, opacity }} />
      </div>
    );

  return (
    <div ref={pop.containerRef} className="flex items-stretch gap-2.5 min-w-max text-[11px]">
      {/* Adjust */}
      <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() =>
              props.onPatch(
                { removeBg: !props.state.removeBg },
                props.state.removeBg ? 'Background restored.' : 'Background blend removal applied.'
              )
            }
            className={`flex flex-col items-center justify-center px-1.5 py-1 rounded cursor-pointer ${
              props.state.removeBg ? 'bg-[#cce4f7] border border-[#0078d7]' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <ImageIcon className="w-5 h-5 text-emerald-600" />
            <span className="leading-tight text-center mt-0.5 text-[10px]">
              {isAr ? 'إزالة\nالخلفية' : 'Remove\nBackground'}
            </span>
          </button>

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => pop.toggle('corrections', e, 310)}
            className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full bg-amber-400/20 border border-amber-500 flex items-center justify-center text-amber-600 font-bold text-[12px]">☀</span>
            <span className="text-[10px] mt-0.5">{isAr ? 'تصحيحات' : 'Corrections'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>

          <div className="flex flex-col gap-0.5">
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('color', e, 385)}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>{isAr ? 'اللون' : 'Color'}</span>
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('artistic', e, 310)}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Paintbrush className="w-3.5 h-3.5 text-teal-600" />
              <span>{isAr ? 'تأثيرات فنية' : 'Artistic Effects'}</span>
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('transparency', e, 385)}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 text-slate-600" />
              <span>{isAr ? 'شفافية' : 'Transparency'}</span>
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
          </div>

          <div className="flex flex-col gap-0.5 pl-1">
            <button
              type="button"
              title="Compress Pictures"
              onClick={() => props.onPatch({ opacity: props.state.opacity }, 'Pictures optimized for document sharing.')}
              className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Crop className="w-3.5 h-3.5 text-[#2b579a]" />
            </button>
            <button
              type="button"
              title="Change Picture"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('changePic', e, 200)}
              className="flex items-center p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#2b579a]" />
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
            <button
              type="button"
              title="Reset Picture"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('resetPic', e, 190)}
              className="flex items-center p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#2b579a]" />
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
          </div>
        </div>
        <GroupLabel>{isAr ? 'ضبط' : 'Adjust'}</GroupLabel>
      </div>

      {/* Picture Styles */}
      <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <div className="flex items-stretch border border-slate-300 dark:border-slate-700 rounded-xs bg-white dark:bg-slate-950 overflow-hidden">
            <div className="flex items-center gap-1.5 p-1">
              {PICTURE_STYLES.slice(0, 4).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  title={st.label}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => props.onApplyStyle(st)}
                  className={`p-0.5 rounded-xs cursor-pointer ${
                    props.state.styleId === st.id ? 'bg-[#cce4f7]' : 'hover:bg-slate-100'
                  }`}
                >
                  <MiniLandscapeSvg
                    className="w-10 h-7"
                    style={{
                      border: st.border,
                      borderRadius: st.borderRadius,
                      boxShadow: st.boxShadow,
                    }}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              title="More Picture Styles"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('picStyles', e, 310)}
              className="w-5 border-l border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
            >
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>

          <div className="flex flex-col gap-0.5">
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                setBorderSub('none');
                pop.toggle('picBorder', e, 240);
              }}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <span className="w-3 h-3 border-2 border-[#2b579a] inline-block" />
              <span>{isAr ? 'حدود الصورة' : 'Picture Border'}</span>
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('picEffects', e, 195)}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3 h-3 text-slate-600" />
              <span>{isAr ? 'تأثيرات الصورة' : 'Picture Effects'}</span>
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('picLayout', e, 340)}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Grid className="w-3 h-3 text-emerald-600" />
              <span>{isAr ? 'تخطيط الصورة' : 'Picture Layout'}</span>
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
          </div>
        </div>
        <GroupLabel>{isAr ? 'أنماط الصورة' : 'Picture Styles'}</GroupLabel>
      </div>

      {/* Accessibility */}
      <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={props.onOpenAltText}
          className="flex flex-col items-center justify-center px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ImageIcon className="w-5 h-5 text-slate-600" />
          <span className="leading-tight text-center mt-0.5">{isAr ? 'نص\nبديل' : 'Alt\nText'}</span>
        </button>
        <GroupLabel>{isAr ? 'إمكانية الوصول' : 'Accessibility'}</GroupLabel>
      </div>

      {/* Arrange */}
      <div className="flex flex-col justify-between pr-2.5 border-r border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => pop.toggle('position', e, 220)}
            className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Grid className="w-5 h-5 text-[#2b579a]" />
            <span className="text-[10px] mt-0.5">{isAr ? 'موضع' : 'Position'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => pop.toggle('wrap', e, 180)}
            className="flex flex-col items-center justify-center px-1.5 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Layers className="w-5 h-5 text-[#2b579a]" />
            <span className="text-[10px] leading-tight text-center mt-0.5">{isAr ? 'التفاف\nالنص' : 'Wrap\nText'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>

          <div className="flex flex-col gap-0.5">
            <button
              type="button"
              onClick={props.onBringForward}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <span>{isAr ? 'إحضار للأمام' : 'Bring Forward'}</span>
            </button>
            <button
              type="button"
              onClick={props.onSendBackward}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <span>{isAr ? 'إرسال للخلف' : 'Send Backward'}</span>
            </button>
            <button
              type="button"
              onClick={props.onToggleSelectionPane}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <span>{isAr ? 'جزء التحديد' : 'Selection Pane'}</span>
            </button>
          </div>

          <div className="flex flex-col gap-1 pl-0.5">
            <button
              type="button"
              title="Align Objects"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('align', e, 210)}
              className="flex items-center gap-0.5 p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <AlignLeft className="w-3.5 h-3.5 text-slate-600" />
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
            <button
              type="button"
              title="Rotate Objects"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => pop.toggle('rotate', e, 200)}
              className="flex items-center gap-0.5 p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#2b579a]" />
              <ChevronDown className="w-2.5 h-2.5 opacity-60" />
            </button>
          </div>
        </div>
        <GroupLabel>{isAr ? 'ترتيب' : 'Arrange'}</GroupLabel>
      </div>

      {/* Size */}
      <div className="flex flex-col justify-between">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => {
              setCropSub('none');
              pop.toggle('crop', e, 195);
            }}
            className={`flex flex-col items-center justify-center px-1.5 py-1 rounded cursor-pointer ${
              props.state.cropMode ? 'bg-[#cce4f7] border border-[#0078d7]' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Crop className="w-5 h-5 text-slate-700 dark:text-slate-200" />
            <span className="text-[10px] mt-0.5">{isAr ? 'قص' : 'Crop'}</span>
            <ChevronDown className="w-2.5 h-2.5 opacity-60" />
          </button>
          <div className="flex flex-col gap-1">
            <label className="flex items-center gap-1 text-[10px]">
              <span className="w-3 text-slate-500">↕</span>
              <input
                type="number"
                step={0.5}
                min={1}
                max={30}
                value={Number(props.state.heightCm.toFixed(2))}
                onChange={(e) => props.onPatch({ heightCm: Math.max(1, Number(e.target.value) || 4) })}
                className="w-16 h-5 px-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
              />
              <span className="text-slate-500">cm</span>
            </label>
            <label className="flex items-center gap-1 text-[10px]">
              <span className="w-3 text-slate-500">↔</span>
              <input
                type="number"
                step={0.5}
                min={1}
                max={25}
                value={Number(props.state.widthCm.toFixed(2))}
                onChange={(e) => props.onPatch({ widthCm: Math.max(1, Number(e.target.value) || 6) })}
                className="w-16 h-5 px-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
              />
              <span className="text-slate-500">cm</span>
            </label>
          </div>
        </div>
        <GroupLabel>{isAr ? 'الحجم' : 'Size'}</GroupLabel>
      </div>

      {/* Popovers */}
      {pop.openId && (
        <div
          style={{ left: pop.pos.left, top: pop.pos.top }}
          className="fixed z-[120] rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl text-[11.5px]"
        >
          {pop.openId === 'corrections' && (
            <div className="w-[300px] p-2 space-y-2">
              <div className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xs">
                Sharpen/Soften
              </div>
              <div className="grid grid-cols-5 gap-1">
                {[
                  { lbl: 'Soften 50%', blur: 1.8, con: 95 },
                  { lbl: 'Soften 25%', blur: 0.9, con: 98 },
                  { lbl: 'Normal', blur: 0, con: 100 },
                  { lbl: 'Sharpen 25%', blur: 0, con: 118 },
                  { lbl: 'Sharpen 50%', blur: 0, con: 138 },
                ].map((c) => (
                  <button
                    key={c.lbl}
                    type="button"
                    title={c.lbl}
                    onClick={() => {
                      props.onPatch({ blurPx: c.blur, contrast: c.con }, c.lbl);
                      pop.setOpenId(null);
                    }}
                    className="p-0.5 rounded-xs hover:bg-[#cce4f7] cursor-pointer flex justify-center"
                  >
                    {renderThumbImg(`blur(${c.blur}px) contrast(${c.con}%)`)}
                  </button>
                ))}
              </div>
              <div className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xs">
                Brightness/Contrast
              </div>
              <div className="grid grid-cols-5 gap-1">
                {[80, 90, 100, 115, 130].flatMap((b) =>
                  [80, 100, 120, 140].map((c) => (
                    <button
                      key={`${b}-${c}`}
                      type="button"
                      title={`Brightness ${b}% · Contrast ${c}%`}
                      onClick={() => {
                        props.onPatch({ brightness: b, contrast: c }, `Brightness ${b}%, Contrast ${c}%`);
                        pop.setOpenId(null);
                      }}
                      className="p-0.5 rounded-xs hover:bg-[#cce4f7] cursor-pointer flex justify-center"
                    >
                      {renderThumbImg(`brightness(${b}%) contrast(${c}%)`)}
                    </button>
                  ))
                ).slice(0, 20)}
              </div>
            </div>
          )}

          {pop.openId === 'color' && (
            <div className="w-[376px] p-2 space-y-2 max-h-[420px] overflow-y-auto">
              <div className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xs">
                Color Saturation
              </div>
              <div className="grid grid-cols-7 gap-1">
                {[0, 33, 66, 100, 150, 200, 300].map((sat) => (
                  <button
                    key={sat}
                    type="button"
                    title={`Saturation ${sat}%`}
                    onClick={() => {
                      props.onPatch({ saturate: sat, grayscale: 0 }, `Saturation ${sat}%`);
                      pop.setOpenId(null);
                    }}
                    className="p-0.5 rounded-xs hover:bg-[#cce4f7] cursor-pointer flex justify-center"
                  >
                    {renderThumbImg(`saturate(${sat}%)`)}
                  </button>
                ))}
              </div>
              <div className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xs">
                Color Tone
              </div>
              <div className="grid grid-cols-7 gap-1">
                {[-20, -12, -5, 0, 8, 16, 26].map((h) => (
                  <button
                    key={h}
                    type="button"
                    title={`Tone ${h}°`}
                    onClick={() => {
                      props.onPatch({ hueRotate: h }, `Color Tone adjusted`);
                      pop.setOpenId(null);
                    }}
                    className="p-0.5 rounded-xs hover:bg-[#cce4f7] cursor-pointer flex justify-center"
                  >
                    {renderThumbImg(`hue-rotate(${h}deg)`)}
                  </button>
                ))}
              </div>
              <div className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xs">
                Recolor
              </div>
              <div className="grid grid-cols-7 gap-1">
                {[
                  { lbl: 'No Recolor', patch: { grayscale: 0, sepia: 0, hueRotate: 0, saturate: 100, invert: 0 }, f: 'none' },
                  { lbl: 'Grayscale', patch: { grayscale: 100, sepia: 0 }, f: 'grayscale(1)' },
                  { lbl: 'Sepia', patch: { sepia: 90, grayscale: 0 }, f: 'sepia(0.9)' },
                  { lbl: 'Washout', patch: { brightness: 138, contrast: 78 }, f: 'brightness(1.38) contrast(0.78)' },
                  { lbl: 'B&W 75%', patch: { grayscale: 100, contrast: 280, brightness: 120 }, f: 'grayscale(1) contrast(2.8) brightness(1.2)' },
                  { lbl: 'B&W 50%', patch: { grayscale: 100, contrast: 240 }, f: 'grayscale(1) contrast(2.4)' },
                  { lbl: 'B&W 25%', patch: { grayscale: 100, contrast: 320, brightness: 85 }, f: 'grayscale(1) contrast(3.2) brightness(0.85)' },
                  { lbl: 'Blue Accent', patch: { sepia: 70, hueRotate: 175, saturate: 190 }, f: 'sepia(0.7) hue-rotate(175deg) saturate(1.9)' },
                  { lbl: 'Orange Accent', patch: { sepia: 80, hueRotate: -15, saturate: 220 }, f: 'sepia(0.8) hue-rotate(-15deg) saturate(2.2)' },
                  { lbl: 'Gold Accent', patch: { sepia: 90, hueRotate: 10, saturate: 250 }, f: 'sepia(0.9) hue-rotate(10deg) saturate(2.5)' },
                  { lbl: 'Royal Blue', patch: { sepia: 80, hueRotate: 195, saturate: 210 }, f: 'sepia(0.8) hue-rotate(195deg) saturate(2.1)' },
                  { lbl: 'Green Accent', patch: { sepia: 80, hueRotate: 65, saturate: 190 }, f: 'sepia(0.8) hue-rotate(65deg) saturate(1.9)' },
                  { lbl: 'Purple Tint', patch: { sepia: 75, hueRotate: 240, saturate: 180 }, f: 'sepia(0.75) hue-rotate(240deg) saturate(1.8)' },
                  { lbl: 'Invert Colors', patch: { invert: 100 }, f: 'invert(1)' },
                ].map((rc) => (
                  <button
                    key={rc.lbl}
                    type="button"
                    title={rc.lbl}
                    onClick={() => {
                      props.onPatch(rc.patch, rc.lbl);
                      pop.setOpenId(null);
                    }}
                    className="p-0.5 rounded-xs hover:bg-[#cce4f7] cursor-pointer flex justify-center"
                  >
                    {renderThumbImg(rc.f)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {pop.openId === 'artistic' && (
            <div className="w-[300px] p-2 space-y-2 max-h-[380px] overflow-y-auto">
              <div className="grid grid-cols-5 gap-1">
                {ARTISTIC_EFFECTS.map((ef) => (
                  <button
                    key={ef.id}
                    type="button"
                    title={ef.label}
                    onClick={() => {
                      if (ef.id === 'none') props.onPatch({ grayscale: 0, sepia: 0, blurPx: 0, contrast: 100, brightness: 100, saturate: 100, hueRotate: 0, invert: 0 }, 'Artistic effect cleared');
                      else if (ef.id === 'blur') props.onPatch({ blurPx: 2.4 }, ef.label);
                      else if (ef.id.includes('pencil') || ef.id === 'line-drawing' || ef.id === 'chalk') props.onPatch({ grayscale: 100, contrast: 180, brightness: 112 }, ef.label);
                      else if (ef.id === 'texturizer' || ef.id === 'film-grain') props.onPatch({ sepia: 35, contrast: 125 }, ef.label);
                      else if (ef.id === 'mosaic') props.onPatch({ contrast: 140, hueRotate: 15, saturate: 140 }, ef.label);
                      else props.onPatch({ saturate: 165, contrast: 122, brightness: 108 }, ef.label);
                      pop.setOpenId(null);
                    }}
                    className="p-0.5 rounded-xs hover:bg-[#cce4f7] cursor-pointer flex justify-center"
                  >
                    {renderThumbImg(ef.filter)}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => pop.setOpenId(null)}
                className="w-full text-left px-2 py-1 border-t border-slate-200 dark:border-slate-700 hover:bg-[#e5f1fb] text-[11px] cursor-pointer"
              >
                Artistic Effects Options...
              </button>
            </div>
          )}

          {pop.openId === 'transparency' && (
            <div className="w-[376px] p-2 space-y-2">
              <div className="grid grid-cols-7 gap-1">
                {TRANSPARENCY_LEVELS.map((op) => (
                  <button
                    key={op}
                    type="button"
                    title={`Transparency ${Math.round((1 - op) * 100)}%`}
                    onClick={() => {
                      props.onPatch({ opacity: op }, `Transparency ${Math.round((1 - op) * 100)}%`);
                      pop.setOpenId(null);
                    }}
                    className="p-0.5 rounded-xs hover:bg-[#cce4f7] cursor-pointer flex flex-col items-center gap-0.5"
                  >
                    {renderThumbImg('none', op)}
                    <span className="text-[9px] text-slate-500">{Math.round((1 - op) * 100)}%</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => pop.setOpenId(null)}
                className="w-full text-left px-2 py-1 border-t border-slate-200 dark:border-slate-700 hover:bg-[#e5f1fb] text-[11px] cursor-pointer"
              >
                Picture Transparency Options...
              </button>
            </div>
          )}

          {pop.openId === 'changePic' && (
            <div className="w-[195px] p-1 space-y-0.5">
              {(
                [
                  { id: 'device', label: 'This Device...' },
                  { id: 'stock', label: 'From Stock Images...' },
                  { id: 'online', label: 'From Online Sources...' },
                  { id: 'icons', label: 'From Icons...' },
                  { id: 'clipboard', label: 'From Clipboard...' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    props.onChangePicture(item.id);
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1.5 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {pop.openId === 'resetPic' && (
            <div className="w-[185px] p-1 space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  props.onReset(false);
                  pop.setOpenId(null);
                }}
                className="w-full text-left px-2.5 py-1.5 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
              >
                Reset Picture
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onReset(true);
                  pop.setOpenId(null);
                }}
                className="w-full text-left px-2.5 py-1.5 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
              >
                Reset Picture &amp; Size
              </button>
            </div>
          )}

          {pop.openId === 'picStyles' && (
            <div className="w-[300px] p-2 max-h-[380px] overflow-y-auto grid grid-cols-5 gap-2">
              {PICTURE_STYLES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  title={st.label}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    props.onApplyStyle(st);
                    pop.setOpenId(null);
                  }}
                  className="p-1 rounded hover:bg-[#e5f1fb] flex items-center justify-center cursor-pointer"
                >
                  <MiniLandscapeSvg
                    className="w-10 h-7"
                    style={{
                      border: st.border,
                      borderRadius: st.borderRadius,
                      boxShadow: st.boxShadow,
                      transform: st.transform,
                    }}
                  />
                </button>
              ))}
            </div>
          )}

          {pop.openId === 'picBorder' && (
            <div className="flex">
              <WordColorPalette
                noneLabel="No Outline"
                onPick={(hex) => {
                  if (hex === 'transparent') {
                    props.onPatch({ borderStyle: 'none', borderWidthPt: 0 }, 'Picture border removed.');
                  } else {
                    props.onPatch({
                      borderColor: hex,
                      borderStyle: props.state.borderStyle === 'none' ? 'solid' : props.state.borderStyle,
                      borderWidthPt: props.state.borderWidthPt || 1.5,
                    });
                  }
                  pop.setOpenId(null);
                }}
                extraItems={
                  <>
                    <button
                      type="button"
                      onMouseEnter={() => setBorderSub('weight')}
                      onClick={() => setBorderSub('weight')}
                      className="w-full flex items-center justify-between px-1.5 py-1 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                    >
                      <span>Weight</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        props.onPatch({ borderStyle: 'dashed', borderWidthPt: 2 }, 'Sketched border applied.');
                        pop.setOpenId(null);
                      }}
                      className="w-full flex items-center justify-between px-1.5 py-1 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                    >
                      <span>Sketched</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onMouseEnter={() => setBorderSub('dashes')}
                      onClick={() => setBorderSub('dashes')}
                      className="w-full flex items-center justify-between px-1.5 py-1 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                    >
                      <span>Dashes</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </>
                }
              />
              {borderSub === 'weight' && (
                <div className="w-28 border-l border-slate-200 dark:border-slate-700 p-1 space-y-0.5">
                  {[0.5, 1, 1.5, 2.25, 3, 4.5, 6].map((pt) => (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => {
                        props.onPatch({ borderWidthPt: pt, borderStyle: 'solid' }, `Border ${pt} pt`);
                        pop.setOpenId(null);
                      }}
                      className="w-full text-left px-2 py-1 hover:bg-[#e5f1fb] rounded-xs cursor-pointer flex items-center justify-between"
                    >
                      <span>{pt} pt</span>
                      <span className="w-8 inline-block bg-slate-800" style={{ height: Math.max(1, pt * 0.8) }} />
                    </button>
                  ))}
                </div>
              )}
              {borderSub === 'dashes' && (
                <div className="w-28 border-l border-slate-200 dark:border-slate-700 p-1 space-y-0.5">
                  {(['solid', 'dashed', 'dotted', 'double'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        props.onPatch({ borderStyle: st, borderWidthPt: props.state.borderWidthPt || 2 }, `Border ${st}`);
                        pop.setOpenId(null);
                      }}
                      className="w-full text-left px-2 py-1 hover:bg-[#e5f1fb] rounded-xs cursor-pointer capitalize"
                    >
                      {st}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {pop.openId === 'picEffects' && (
            <div className="w-[185px] p-1 space-y-0.5">
              {(
                [
                  { id: 'none', label: 'No Effect' },
                  { id: 'preset', label: 'Preset' },
                  { id: 'shadow', label: 'Shadow' },
                  { id: 'reflection', label: 'Reflection' },
                  { id: 'glow', label: 'Glow' },
                  { id: 'softEdges', label: 'Soft Edges' },
                  { id: 'bevel', label: 'Bevel' },
                  { id: 'rotate3d', label: '3-D Rotation' },
                ] as const
              ).map((ef) => (
                <button
                  key={ef.id}
                  type="button"
                  onClick={() => {
                    props.onPatch({ effect: ef.id }, `Picture Effect: ${ef.label}`);
                    pop.setOpenId(null);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 hover:bg-[#e5f1fb] dark:hover:bg-slate-800 rounded-xs cursor-pointer"
                >
                  <span>{ef.label}</span>
                  {ef.id !== 'none' && <ChevronRight className="w-3 h-3 opacity-60" />}
                </button>
              ))}
            </div>
          )}

          {pop.openId === 'picLayout' && (
            <div className="w-[330px] p-2">
              <div className="text-[10.5px] font-semibold text-slate-600 mb-1.5">SmartArt Picture Layouts</div>
              <div className="grid grid-cols-6 gap-1.5">
                {[
                  'Caption Card', 'Circle Accent', 'Picture Grid', 'Snapshot', 'Titling Matrix', 'Block List',
                  'Frame Strip', 'Alternating Row', 'Bending List', 'Stacked Tiles', 'Tab Card', 'Square Grid',
                  'Bubble Grid', 'Process Row', 'Staircase', 'Venn Picture', 'Cycle List', 'Pillar Frame',
                  'Split Banner', 'Callout Box', 'Hexagon Cluster', 'Radial Focus', 'Hierarchy Tree', 'Card Trio',
                  'Carousel Bar', 'List Blocks', 'Circle Stack', 'Diamond Trio', 'Vertical Tabs', 'Arrow Flow',
                  'Profile Row', 'Dual Pills', 'Triple Cards', 'Badge Grid', 'Mini Columns', 'Feature List',
                ].map((name, i) => (
                  <button
                    key={name}
                    type="button"
                    title={name}
                    onClick={() => {
                      props.onApplyLayout(name);
                      pop.setOpenId(null);
                    }}
                    className="h-10 border border-slate-200 dark:border-slate-700 rounded-xs hover:bg-[#e5f1fb] hover:border-[#0078d7] flex items-center justify-center p-1 cursor-pointer"
                  >
                    <div className="w-full h-full flex items-center justify-center gap-0.5">
                      <span className={`w-2.5 h-2.5 bg-slate-400/70 border border-slate-500 ${i % 3 === 1 ? 'rounded-full' : 'rounded-[1px]'}`} />
                      <span className={`w-2.5 h-2.5 bg-slate-300/70 border border-slate-500 ${i % 2 === 0 ? 'rounded-full' : 'rounded-[1px]'}`} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {pop.openId === 'position' && (
            <div className="w-[216px] p-2 space-y-2">
              <div className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xs">
                In Line with Text
              </div>
              <button
                type="button"
                onClick={() => {
                  props.onPatch({ position: 'inline', wrapMode: 'inline' }, 'In Line with Text');
                  pop.setOpenId(null);
                }}
                className={`p-1.5 border rounded-xs cursor-pointer hover:border-[#0078d7] ${
                  props.state.position === 'inline' ? 'border-[#0078d7] bg-[#e5f1fb]' : 'border-slate-300'
                }`}
              >
                <div className="w-10 h-12 flex flex-col justify-between p-1 bg-white">
                  <div className="h-[2px] bg-slate-400" />
                  <MiniLandscapeSvg className="w-8 h-5" />
                  <div className="h-[2px] bg-slate-400" />
                </div>
              </button>
              <div className="text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-xs">
                With Text Wrapping
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {([
                  ['top-left', 'items-start justify-start'],
                  ['top-center', 'items-start justify-center'],
                  ['top-right', 'items-start justify-end'],
                  ['mid-left', 'items-center justify-start'],
                  ['mid-center', 'items-center justify-center'],
                  ['mid-right', 'items-center justify-end'],
                  ['bot-left', 'items-end justify-start'],
                  ['bot-center', 'items-end justify-center'],
                  ['bot-right', 'items-end justify-end'],
                ] as const).map(([id, cls]) => (
                  <button
                    key={id}
                    type="button"
                    title={id}
                    onClick={() => {
                      props.onPatch({ position: id, wrapMode: 'square' }, `Position: ${id}`);
                      pop.setOpenId(null);
                    }}
                    className={`w-12 h-14 border rounded-xs p-1 flex ${cls} bg-white hover:border-[#0078d7] cursor-pointer ${
                      props.state.position === id ? 'border-[#0078d7] bg-[#e5f1fb]' : 'border-slate-300'
                    }`}
                  >
                    <MiniLandscapeSvg className="w-6 h-4" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {pop.openId === 'wrap' && (
            <div className="w-[170px] p-1 space-y-0.5">
              {(
                [
                  { id: 'inline', label: 'In Line with Text' },
                  { id: 'square', label: 'Square' },
                  { id: 'tight', label: 'Tight' },
                  { id: 'behind', label: 'Behind Text' },
                  { id: 'front', label: 'In Front of Text' },
                ] as const
              ).map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    props.onPatch({ wrapMode: w.id }, `Wrap Text: ${w.label}`);
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                >
                  {w.label}
                </button>
              ))}
            </div>
          )}

          {pop.openId === 'align' && (
            <div className="w-[205px] p-1 space-y-0.5">
              {[
                { id: 'left', label: 'Align Left' },
                { id: 'center', label: 'Align Center' },
                { id: 'right', label: 'Align Right' },
                { id: 'top', label: 'Align Top' },
                { id: 'middle', label: 'Align Middle' },
                { id: 'bottom', label: 'Align Bottom' },
                { id: 'dist-h', label: 'Distribute Horizontally' },
                { id: 'dist-v', label: 'Distribute Vertically' },
                { id: 'page', label: 'Align to Page' },
                { id: 'margin', label: '✓ Align to Margin' },
              ].map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    props.onAlignImage(a.id);
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                >
                  {a.label}
                </button>
              ))}
              <div className="border-t border-slate-200 dark:border-slate-700 my-0.5" />
              <button
                type="button"
                onClick={() => {
                  props.onToggleGridlines();
                  pop.setOpenId(null);
                }}
                className="w-full text-left px-2.5 py-1 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
              >
                View Gridlines
              </button>
            </div>
          )}

          {pop.openId === 'rotate' && (
            <div className="w-[195px] p-1 space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  props.onPatch({ rotationDeg: (props.state.rotationDeg + 90) % 360 }, 'Rotated Right 90°');
                  pop.setOpenId(null);
                }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5 text-[#2b579a]" />
                <span>Rotate Right 90°</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onPatch({ rotationDeg: (props.state.rotationDeg + 270) % 360 }, 'Rotated Left 90°');
                  pop.setOpenId(null);
                }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#2b579a]" />
                <span>Rotate Left 90°</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onPatch({ flipY: !props.state.flipY }, 'Flipped Vertical');
                  pop.setOpenId(null);
                }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
              >
                <FlipVertical2 className="w-3.5 h-3.5 text-slate-600" />
                <span>Flip Vertical</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  props.onPatch({ flipX: !props.state.flipX }, 'Flipped Horizontal');
                  pop.setOpenId(null);
                }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
              >
                <FlipHorizontal2 className="w-3.5 h-3.5 text-slate-600" />
                <span>Flip Horizontal</span>
              </button>
            </div>
          )}

          {pop.openId === 'crop' && (
            <div className="flex">
              <div className="w-[180px] p-1 space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    props.onPatch({ cropMode: !props.state.cropMode }, props.state.cropMode ? 'Crop closed' : 'Crop mode active');
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                >
                  Crop
                </button>
                <button
                  type="button"
                  onMouseEnter={() => setCropSub('shape')}
                  onClick={() => setCropSub('shape')}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                >
                  <span>Crop to Shape</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onMouseEnter={() => setCropSub('aspect')}
                  onClick={() => setCropSub('aspect')}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                >
                  <span>Aspect Ratio</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
                <div className="border-t border-slate-200 dark:border-slate-700 my-0.5" />
                <button
                  type="button"
                  onClick={() => {
                    props.onPatch({ objectFit: 'cover' }, 'Picture set to Fill');
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                >
                  Fill
                </button>
                <button
                  type="button"
                  onClick={() => {
                    props.onPatch({ objectFit: 'contain' }, 'Picture set to Fit');
                    pop.setOpenId(null);
                  }}
                  className="w-full text-left px-2.5 py-1.5 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                >
                  Fit
                </button>
              </div>
              {cropSub === 'shape' && (
                <div className="w-36 border-l border-slate-200 dark:border-slate-700 p-1 space-y-0.5">
                  {(['none', 'rounded', 'oval', 'triangle', 'diamond', 'star', 'heart', 'hexagon'] as const).map((sh) => (
                    <button
                      key={sh}
                      type="button"
                      onClick={() => {
                        props.onPatch({ cropShape: sh }, `Cropped to ${sh}`);
                        pop.setOpenId(null);
                      }}
                      className="w-full text-left px-2 py-1 hover:bg-[#e5f1fb] rounded-xs cursor-pointer capitalize"
                    >
                      {sh === 'none' ? 'Rectangle' : sh}
                    </button>
                  ))}
                </div>
              )}
              {cropSub === 'aspect' && (
                <div className="w-28 border-l border-slate-200 dark:border-slate-700 p-1 space-y-0.5">
                  {(['auto', '1/1', '4/3', '16/9', '3/4'] as const).map((ar) => (
                    <button
                      key={ar}
                      type="button"
                      onClick={() => {
                        props.onPatch({ aspectRatio: ar, objectFit: ar === 'auto' ? 'contain' : 'cover' }, `Aspect Ratio ${ar}`);
                        pop.setOpenId(null);
                      }}
                      className="w-full text-left px-2 py-1 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
                    >
                      {ar.replace('/', ':')}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// SMALL CLEAN MODALS (Alt Text, Table Properties, Formula)
// ──────────────────────────────────────────────────────────────────────────────
export const AltTextModal: React.FC<{
  lang: Language;
  initialText: string;
  onSave: (text: string) => void;
  onClose: () => void;
}> = ({ lang, initialText, onSave, onClose }) => {
  const isAr = lang === 'ar';
  const [val, setVal] = useState(initialText);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[380px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl text-[12px] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold">{isAr ? 'النص البديل للصورة' : 'Alt Text'}</span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 cursor-pointer"><X className="w-4 h-4 text-slate-500" /></button>
        </div>
        <div className="p-4 space-y-2">
          <div className="text-[11px] text-slate-500">
            {isAr ? 'صف الصورة لمساعدة قارئات الشاشة:' : 'How would you describe this object and its context to someone who is blind?'}
          </div>
          <textarea
            rows={4}
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder={isAr ? 'وصف الصورة...' : 'Enter description...'}
            className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-xs bg-white dark:bg-slate-950"
          />
        </div>
        <div className="flex justify-end gap-2 px-4 py-2.5 bg-[#f0f0f0] dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => { onSave(val); onClose(); }} className="px-4 py-1 border-2 border-[#0078d7] bg-white rounded-xs font-medium cursor-pointer">OK</button>
          <button type="button" onClick={onClose} className="px-4 py-1 border border-slate-300 bg-white rounded-xs cursor-pointer">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export const TableFormulaModal: React.FC<{
  lang: Language;
  onInsert: (expr: string) => void;
  onClose: () => void;
}> = ({ lang, onInsert, onClose }) => {
  const isAr = lang === 'ar';
  const [expr, setExpr] = useState('=SUM(ABOVE)');
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[360px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl text-[12px] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold">{isAr ? 'صيغة الجدول' : 'Formula'}</span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 cursor-pointer"><X className="w-4 h-4 text-slate-500" /></button>
        </div>
        <div className="p-4 space-y-2.5">
          <label className="block space-y-1">
            <span className="text-[11px] font-medium">Formula:</span>
            <input
              type="text"
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              className="w-full h-7 px-2 border border-slate-300 dark:border-slate-700 font-mono"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {['=SUM(ABOVE)', '=AVERAGE(ABOVE)', '=COUNT(ABOVE)', '=MAX(ABOVE)', '=MIN(ABOVE)', '=SUM(LEFT)'].map((f) => (
              <button key={f} type="button" onClick={() => setExpr(f)} className="px-2 py-0.5 text-[10.5px] border border-slate-300 rounded-xs hover:bg-[#e5f1fb] font-mono cursor-pointer">{f}</button>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-2 px-4 py-2.5 bg-[#f0f0f0] dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => { onInsert(expr); onClose(); }} className="px-4 py-1 border-2 border-[#0078d7] bg-white rounded-xs font-medium cursor-pointer">OK</button>
          <button type="button" onClick={onClose} className="px-4 py-1 border border-slate-300 bg-white rounded-xs cursor-pointer">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export const TablePropertiesModal: React.FC<{
  lang: Language;
  initialWidthPct: number;
  initialPaddingPx: number;
  initialAlign: 'left' | 'center' | 'right';
  onApply: (widthPct: number, paddingPx: number, align: 'left' | 'center' | 'right') => void;
  onClose: () => void;
}> = ({ lang, initialWidthPct, initialPaddingPx, initialAlign, onApply, onClose }) => {
  const isAr = lang === 'ar';
  const [w, setW] = useState(initialWidthPct);
  const [p, setP] = useState(initialPaddingPx);
  const [a, setA] = useState<'left' | 'center' | 'right'>(initialAlign);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[360px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl text-[12px] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold">{isAr ? 'خصائص الجدول' : 'Table Properties'}</span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 cursor-pointer"><X className="w-4 h-4 text-slate-500" /></button>
        </div>
        <div className="p-4 space-y-3">
          <label className="flex items-center justify-between">
            <span>{isAr ? 'عرض الجدول (%):' : 'Preferred width (%):'}</span>
            <input type="number" min={25} max={100} value={w} onChange={(e) => setW(Math.max(25, Math.min(100, Number(e.target.value) || 100)))} className="w-20 h-6 px-2 border border-slate-300 tabular-nums" />
          </label>
          <label className="flex items-center justify-between">
            <span>{isAr ? 'هامش الخلية (px):' : 'Cell padding (px):'}</span>
            <input type="number" min={2} max={24} value={p} onChange={(e) => setP(Math.max(2, Math.min(24, Number(e.target.value) || 6)))} className="w-20 h-6 px-2 border border-slate-300 tabular-nums" />
          </label>
          <div className="space-y-1">
            <span>{isAr ? 'محاذاة الجدول:' : 'Alignment:'}</span>
            <div className="flex gap-2">
              {(['left', 'center', 'right'] as const).map((al) => (
                <button key={al} type="button" onClick={() => setA(al)} className={`flex-1 py-1 border rounded-xs capitalize cursor-pointer ${a === al ? 'border-[#0078d7] bg-[#e5f1fb] font-medium' : 'border-slate-300'}`}>{al}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 px-4 py-2.5 bg-[#f0f0f0] dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => { onApply(w, p, a); onClose(); }} className="px-4 py-1 border-2 border-[#0078d7] bg-white rounded-xs font-medium cursor-pointer">OK</button>
          <button type="button" onClick={onClose} className="px-4 py-1 border border-slate-300 bg-white rounded-xs cursor-pointer">Cancel</button>
        </div>
      </div>
    </div>
  );
};
