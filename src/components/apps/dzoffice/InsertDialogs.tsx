import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Box,
  Check,
  FileCode2,
  FileText,
  Folder,
  Globe,
  Image as ImageIcon,
  Layers,
  Link2,
  Mail,
  Search,
  Sparkles,
  Sticker,
  Table2,
  User,
  X,
} from 'lucide-react';
import { Language } from '../../../types/os';

export interface ComboSeriesConfig {
  name: string;
  type: 'Clustered Column' | 'Line' | 'Area';
  secondaryAxis: boolean;
}

export interface ChartSpec {
  category: string;
  variant: string;
  title: string;
  comboSeries?: ComboSeriesConfig[];
}

export interface PageNumberConfig {
  format: '1, 2, 3, ...' | '- 1 -' | 'a, b, c, ...' | 'A, B, C, ...' | 'i, ii, iii, ...' | 'I, II, III, ...';
  includeChapter: boolean;
  chapterStyle: 'Heading 1' | 'Heading 2' | 'Heading 3';
  separator: '-' | '.' | ':';
  startMode: 'continue' | 'startAt';
  startAt: number;
}

const DEFAULT_COMBO_SERIES: ComboSeriesConfig[] = [
  { name: 'Series1', type: 'Clustered Column', secondaryAxis: false },
  { name: 'Series2', type: 'Clustered Column', secondaryAxis: false },
  { name: 'Series3', type: 'Line', secondaryAxis: false },
];

const CHART_CATEGORIES: Array<{
  id: string;
  label: string;
  variants: string[];
}> = [
  { id: 'recent', label: 'Recent', variants: ['Clustered Column', 'Line', 'Pie'] },
  { id: 'templates', label: 'Templates', variants: ['Standard Report Chart'] },
  { id: 'column', label: 'Column', variants: ['Clustered Column', 'Stacked Column', '100% Stacked Column', '3-D Clustered Column', '3-D Stacked Column'] },
  { id: 'line', label: 'Line', variants: ['Line', 'Stacked Line', '100% Stacked Line', 'Line with Markers', '3-D Line'] },
  { id: 'pie', label: 'Pie', variants: ['Pie', '3-D Pie', 'Pie of Pie', 'Bar of Pie', 'Doughnut'] },
  { id: 'bar', label: 'Bar', variants: ['Clustered Bar', 'Stacked Bar', '100% Stacked Bar', '3-D Clustered Bar', '3-D Stacked Bar'] },
  { id: 'area', label: 'Area', variants: ['Area', 'Stacked Area', '100% Stacked Area', '3-D Area', '3-D Stacked Area'] },
  { id: 'scatter', label: 'X Y (Scatter)', variants: ['Scatter', 'Scatter with Smooth Lines and Markers', 'Scatter with Smooth Lines', 'Scatter with Straight Lines', 'Bubble', '3-D Bubble'] },
  { id: 'map', label: 'Map', variants: ['Filled Map'] },
  { id: 'stock', label: 'Stock', variants: ['High-Low-Close', 'Open-High-Low-Close', 'Volume-High-Low-Close', 'Volume-Open-High-Low-Close'] },
  { id: 'surface', label: 'Surface', variants: ['3-D Surface', 'Wireframe 3-D Surface', 'Contour', 'Wireframe Contour'] },
  { id: 'radar', label: 'Radar', variants: ['Radar', 'Radar with Markers', 'Filled Radar'] },
  { id: 'treemap', label: 'Treemap', variants: ['Treemap'] },
  { id: 'sunburst', label: 'Sunburst', variants: ['Sunburst'] },
  { id: 'histogram', label: 'Histogram', variants: ['Histogram', 'Pareto'] },
  { id: 'box', label: 'Box & Whisker', variants: ['Box and Whisker'] },
  { id: 'waterfall', label: 'Waterfall', variants: ['Waterfall'] },
  { id: 'funnel', label: 'Funnel', variants: ['Funnel'] },
  { id: 'combo', label: 'Combo', variants: ['Clustered Column - Line', 'Clustered Column - Line on Secondary Axis', 'Stacked Area - Clustered Column', 'Custom Combination'] },
];

const ChartVisualSvg: React.FC<{
  catId: string;
  variant: string;
  comboSeries: ComboSeriesConfig[];
}> = ({ catId, variant, comboSeries }) => {
  const effectiveCat = catId === 'recent' || catId === 'templates' ? 'column' : catId;

  if (effectiveCat === 'pie') {
    const isDoughnut = variant.toLowerCase().includes('doughnut');
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        <g transform="translate(160,64)">
          <path d="M0,0 L0,-46 A46,46 0 1,1 -35,29 Z" fill="#4f81bd" stroke="#fff" strokeWidth="1.5" />
          <path d="M0,0 L-35,29 A46,46 0 0,1 -43,-16 Z" fill="#ed7d31" stroke="#fff" strokeWidth="1.5" />
          <path d="M0,0 L-43,-16 A46,46 0 0,1 -20,-41 Z" fill="#a5a5a5" stroke="#fff" strokeWidth="1.5" />
          <path d="M0,0 L-20,-41 A46,46 0 0,1 0,-46 Z" fill="#ffc000" stroke="#fff" strokeWidth="1.5" />
          {isDoughnut && <circle cx="0" cy="0" r="20" fill="#ffffff" />}
        </g>
      </svg>
    );
  }

  if (effectiveCat === 'bar') {
    const rows = [
      [148, 92, 68],
      [88, 152, 68],
      [120, 62, 102],
      [154, 96, 170],
    ];
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        <line x1="62" y1="12" x2="62" y2="112" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="62" y1="112" x2="300" y2="112" stroke="#cbd5e1" strokeWidth="1" />
        {[110, 165, 220, 275].map((x) => (
          <line key={x} x1={x} y1="12" x2={x} y2="112" stroke="#f1f5f9" strokeWidth="1" />
        ))}
        {rows.map((vals, i) => {
          const y0 = 16 + i * 24;
          return (
            <g key={i}>
              <text x="56" y={y0 + 13} fontSize="7.5" textAnchor="end" fill="#64748b">
                Category {4 - i}
              </text>
              <rect x="62" y={y0} width={vals[0]} height="5" fill="#4f81bd" />
              <rect x="62" y={y0 + 6} width={vals[1]} height="5" fill="#ed7d31" />
              <rect x="62" y={y0 + 12} width={vals[2]} height="5" fill="#a5a5a5" />
            </g>
          );
        })}
      </svg>
    );
  }

  if (effectiveCat === 'area') {
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        {[28, 52, 76, 100].map((y) => (
          <line key={y} x1="32" y1={y} x2="296" y2={y} stroke="#f1f5f9" strokeWidth="1" />
        ))}
        <line x1="32" y1="110" x2="296" y2="110" stroke="#cbd5e1" strokeWidth="1" />
        <polygon points="36,110 36,24 102,24 168,36 234,64 294,28 294,110" fill="#5b9bd5" opacity="0.92" />
        <polygon points="36,110 36,74 102,74 168,74 234,50 294,24 294,110" fill="#ed7d31" opacity="0.92" />
        {['1/5/2002', '1/6/2002', '1/7/2002', '1/8/2002', '1/9/2002'].map((d, i) => (
          <text key={d} x={42 + i * 62} y="122" fontSize="6.5" textAnchor="middle" fill="#64748b">{d}</text>
        ))}
      </svg>
    );
  }

  if (effectiveCat === 'scatter') {
    const bluePts = [[98, 88], [164, 52], [230, 32]];
    const orgPts = [[98, 30], [164, 18], [230, 86]];
    const isBubble = variant.toLowerCase().includes('bubble');
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        {[25, 48, 71, 94].map((y) => (
          <line key={y} x1="32" y1={y} x2="296" y2={y} stroke="#f1f5f9" strokeWidth="1" />
        ))}
        {[98, 164, 230].map((x) => (
          <line key={x} x1={x} y1="12" x2={x} y2="112" stroke="#f1f5f9" strokeWidth="1" />
        ))}
        <line x1="32" y1="12" x2="32" y2="112" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="32" y1="112" x2="296" y2="112" stroke="#cbd5e1" strokeWidth="1" />
        {variant.toLowerCase().includes('line') && (
          <>
            <polyline fill="none" stroke="#4f81bd" strokeWidth="1.8" points={bluePts.map((p) => p.join(',')).join(' ')} />
            <polyline fill="none" stroke="#ed7d31" strokeWidth="1.8" points={orgPts.map((p) => p.join(',')).join(' ')} />
          </>
        )}
        {bluePts.map(([cx, cy], i) => (
          <circle key={`b-${i}`} cx={cx} cy={cy} r={isBubble ? 8 + i * 3 : 3.2} fill="#4f81bd" opacity={isBubble ? 0.78 : 1} />
        ))}
        {orgPts.map(([cx, cy], i) => (
          <circle key={`o-${i}`} cx={cx} cy={cy} r={isBubble ? 11 - i * 2 : 3.2} fill="#ed7d31" opacity={isBubble ? 0.78 : 1} />
        ))}
      </svg>
    );
  }

  if (effectiveCat === 'map') {
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        <defs>
          <linearGradient id="mapScale" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e4e79" />
            <stop offset="100%" stopColor="#bdd7ee" />
          </linearGradient>
        </defs>
        <path d="M44,36 L88,28 L98,48 L72,62 L52,58 Z" fill="#2e75b6" />
        <path d="M84,66 L104,76 L96,108 L80,96 Z" fill="#5b9bd5" />
        <path d="M138,28 L184,26 L188,46 L146,48 Z" fill="#1e4e79" />
        <path d="M142,50 L182,54 L174,98 L152,92 L136,68 Z" fill="#4f81bd" />
        <path d="M188,28 L254,32 L262,62 L212,68 L188,52 Z" fill="#9dc3e6" />
        <path d="M234,80 L264,84 L258,104 L232,98 Z" fill="#5b9bd5" />
        <text x="294" y="20" fontSize="6.5" textAnchor="middle" fill="#64748b">Series1</text>
        <rect x="290" y="26" width="8" height="44" fill="url(#mapScale)" rx="1" />
        <text x="302" y="32" fontSize="6.5" fill="#64748b">12</text>
        <text x="302" y="70" fontSize="6.5" fill="#64748b">6</text>
      </svg>
    );
  }

  if (effectiveCat === 'stock') {
    const bars = [
      { x: 64, top: 24, mid: 68, bot: 102 },
      { x: 112, top: 22, mid: 56, bot: 96 },
      { x: 160, top: 28, mid: 60, bot: 92 },
      { x: 208, top: 20, mid: 54, bot: 98 },
      { x: 256, top: 18, mid: 38, bot: 58 },
    ];
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        {[24, 48, 72, 96].map((y) => (
          <line key={y} x1="30" y1={y} x2="294" y2={y} stroke="#f1f5f9" strokeWidth="1" />
        ))}
        <line x1="30" y1="112" x2="294" y2="112" stroke="#cbd5e1" strokeWidth="1" />
        {bars.map((b, i) => (
          <g key={i}>
            <line x1={b.x} y1={b.top} x2={b.x} y2={b.bot} stroke="#64748b" strokeWidth="1.8" />
            <circle cx={b.x} cy={b.mid} r="2.8" fill="#a5a5a5" />
            <text x={b.x} y="123" fontSize="6.5" textAnchor="middle" fill="#64748b">
              1/{5 + i}/2002
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (effectiveCat === 'surface') {
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        <line x1="44" y1="90" x2="246" y2="108" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="246" y1="108" x2="292" y2="82" stroke="#cbd5e1" strokeWidth="1" />
        <polygon points="48,36 122,42 184,68 118,58" fill="#ffc000" stroke="#475569" strokeWidth="0.6" />
        <polygon points="122,42 198,28 242,46 184,68" fill="#4f81bd" stroke="#475569" strokeWidth="0.6" />
        <polygon points="184,68 242,46 286,22 252,64" fill="#1e4e79" stroke="#475569" strokeWidth="0.6" />
        <polygon points="118,58 184,68 252,64 176,86" fill="#a5a5a5" stroke="#475569" strokeWidth="0.6" />
      </svg>
    );
  }

  if (effectiveCat === 'radar') {
    const cx = 160;
    const cy = 68;
    const rings = [14, 28, 42, 54];
    const polyPts = (rScale: number[]) =>
      rScale
        .map((r, i) => {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          return `${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`;
        })
        .join(' ');
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        {rings.map((r) => (
          <polygon key={r} points={polyPts([r, r, r, r, r])} fill="none" stroke="#cbd5e1" strokeWidth="1" />
        ))}
        <polygon
          points={polyPts([44, 46, 36, 40, 26])}
          fill={variant.includes('Filled') ? 'rgba(79,129,189,0.45)' : 'none'}
          stroke="#4f81bd"
          strokeWidth="2"
        />
        <polygon
          points={polyPts([22, 18, 24, 34, 40])}
          fill={variant.includes('Filled') ? 'rgba(237,125,49,0.45)' : 'none'}
          stroke="#ed7d31"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (effectiveCat === 'treemap') {
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        <rect x="20" y="10" width="54" height="94" fill="#5b9bd5" stroke="#fff" strokeWidth="1" />
        <rect x="74" y="10" width="44" height="94" fill="#5b9bd5" stroke="#fff" strokeWidth="1" />
        <rect x="118" y="10" width="22" height="58" fill="#5b9bd5" stroke="#fff" strokeWidth="1" />
        <rect x="20" y="104" width="60" height="18" fill="#5b9bd5" stroke="#fff" strokeWidth="1" />
        <rect x="80" y="104" width="60" height="18" fill="#5b9bd5" stroke="#fff" strokeWidth="1" />
        <rect x="140" y="10" width="84" height="62" fill="#ed7d31" stroke="#fff" strokeWidth="1" />
        <rect x="140" y="72" width="42" height="50" fill="#ed7d31" stroke="#fff" strokeWidth="1" />
        <rect x="182" y="72" width="42" height="50" fill="#ed7d31" stroke="#fff" strokeWidth="1" />
        <rect x="224" y="10" width="76" height="54" fill="#a5a5a5" stroke="#fff" strokeWidth="1" />
        <rect x="224" y="64" width="38" height="58" fill="#a5a5a5" stroke="#fff" strokeWidth="1" />
        <rect x="262" y="64" width="38" height="58" fill="#a5a5a5" stroke="#fff" strokeWidth="1" />
        <text x="24" y="21" fontSize="6.5" fill="#fff">Branch 1</text>
        <text x="144" y="21" fontSize="6.5" fill="#fff">Branch 2</text>
        <text x="228" y="21" fontSize="6.5" fill="#fff">Branch 3</text>
      </svg>
    );
  }

  if (effectiveCat === 'sunburst') {
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        <g transform="translate(160,66)">
          <path d="M0,0 L0,-54 A54,54 0 1,1 -16,52 Z" fill="#5b9bd5" stroke="#fff" strokeWidth="1.5" />
          <path d="M0,0 L-16,52 A54,54 0 0,1 -52,-14 Z" fill="#a5a5a5" stroke="#fff" strokeWidth="1.5" />
          <path d="M0,0 L-52,-14 A54,54 0 0,1 0,-54 Z" fill="#ed7d31" stroke="#fff" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="36" fill="none" stroke="#fff" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="18" fill="#ffffff" />
        </g>
      </svg>
    );
  }

  if (effectiveCat === 'histogram') {
    const bins = [28, 56, 86, 92, 46, 22];
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        {[28, 54, 80].map((y) => (
          <line key={y} x1="30" y1={y} x2="296" y2={y} stroke="#f1f5f9" strokeWidth="1" />
        ))}
        <line x1="30" y1="110" x2="296" y2="110" stroke="#cbd5e1" strokeWidth="1" />
        {bins.map((h, i) => (
          <rect key={i} x={34 + i * 43} y={110 - h} width="42" height={h} fill="#5b9bd5" stroke="#fff" strokeWidth="1" />
        ))}
        {variant === 'Pareto' && (
          <polyline fill="none" stroke="#ed7d31" strokeWidth="2.2" points="55,84 98,56 141,36 184,24 227,18 270,15" />
        )}
      </svg>
    );
  }

  if (effectiveCat === 'box') {
    const boxes = [
      { x: 66, top: 34, bot: 84, med: 62, c: '#4f81bd' },
      { x: 88, top: 44, bot: 78, med: 58, c: '#ed7d31' },
      { x: 110, top: 40, bot: 82, med: 66, c: '#a5a5a5' },
      { x: 168, top: 38, bot: 86, med: 64, c: '#4f81bd' },
      { x: 190, top: 50, bot: 72, med: 60, c: '#ed7d31' },
      { x: 212, top: 28, bot: 70, med: 46, c: '#a5a5a5' },
    ];
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        {[30, 56, 82].map((y) => (
          <line key={y} x1="30" y1={y} x2="296" y2={y} stroke="#f1f5f9" strokeWidth="1" />
        ))}
        <line x1="30" y1="108" x2="296" y2="108" stroke="#cbd5e1" strokeWidth="1" />
        {boxes.map((b, i) => (
          <g key={i}>
            <line x1={b.x + 8} y1={b.top - 14} x2={b.x + 8} y2={b.bot + 14} stroke={b.c} strokeWidth="1.2" />
            <rect x={b.x} y={b.top} width="16" height={b.bot - b.top} fill={b.c} opacity="0.88" />
            <line x1={b.x} y1={b.med} x2={b.x + 16} y2={b.med} stroke="#fff" strokeWidth="1.4" />
          </g>
        ))}
      </svg>
    );
  }

  if (effectiveCat === 'waterfall') {
    const wf = [
      { y: 58, h: 52, c: '#a5a5a5', lbl: '100' },
      { y: 44, h: 14, c: '#5b9bd5', lbl: '20' },
      { y: 20, h: 24, c: '#5b9bd5', lbl: '50' },
      { y: 20, h: 22, c: '#ed7d31', lbl: '-40' },
      { y: 42, h: 68, c: '#a5a5a5', lbl: '130' },
      { y: 42, h: 34, c: '#ed7d31', lbl: '-60' },
      { y: 46, h: 30, c: '#5b9bd5', lbl: '70' },
      { y: 36, h: 74, c: '#a5a5a5', lbl: '140' },
    ];
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        <line x1="28" y1="110" x2="298" y2="110" stroke="#cbd5e1" strokeWidth="1" />
        {wf.map((b, i) => (
          <g key={i}>
            <rect x={36 + i * 32} y={b.y} width="22" height={b.h} fill={b.c} />
            <text x={47 + i * 32} y={b.y - 4} fontSize="7" textAnchor="middle" fill="#64748b">{b.lbl}</text>
          </g>
        ))}
      </svg>
    );
  }

  if (effectiveCat === 'funnel') {
    const stages = [
      { w: 220, lbl: '5000' },
      { w: 176, lbl: '4000' },
      { w: 132, lbl: '3000' },
      { w: 54, lbl: '1000' },
      { w: 18, lbl: '250' },
    ];
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        {stages.map((s, i) => (
          <g key={i}>
            <text x="48" y={28 + i * 21} fontSize="7" textAnchor="end" fill="#64748b">
              Category {i + 1}
            </text>
            <rect x={174 - s.w / 2} y={16 + i * 21} width={s.w} height="16" fill="#5b9bd5" />
            <text x="174" y={27 + i * 21} fontSize="7" textAnchor="middle" fill="#fff">
              {s.lbl}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (effectiveCat === 'combo') {
    const s3Line = comboSeries[2]?.type === 'Line';
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        {[30, 55, 80].map((y) => (
          <line key={y} x1="28" y1={y} x2="296" y2={y} stroke="#f1f5f9" strokeWidth="1" />
        ))}
        <line x1="28" y1="105" x2="296" y2="105" stroke="#cbd5e1" strokeWidth="1" />
        {[0, 1, 2, 3].map((grp) => {
          const x0 = 48 + grp * 66;
          const h1 = [66, 38, 52, 68][grp];
          const h2 = [36, 68, 28, 42][grp];
          return (
            <g key={grp}>
              <rect x={x0} y={105 - h1} width="16" height={h1} fill="#4f81bd" />
              <rect x={x0 + 20} y={105 - h2} width="16" height={h2} fill="#ed7d31" />
              <text x={x0 + 18} y="118" fontSize="7.5" textAnchor="middle" fill="#64748b">
                Category {grp + 1}
              </text>
            </g>
          );
        })}
        {s3Line && (
          <polyline fill="none" stroke="#a5a5a5" strokeWidth="2.4" points="66,76 132,76 198,60 264,26" />
        )}
      </svg>
    );
  }

  if (effectiveCat === 'line') {
    return (
      <svg viewBox="0 0 320 132" className="w-full h-36">
        {[30, 55, 80].map((y) => (
          <line key={y} x1="28" y1={y} x2="305" y2={y} stroke="#f1f5f9" strokeWidth="1" />
        ))}
        <line x1="28" y1="105" x2="305" y2="105" stroke="#cbd5e1" strokeWidth="1" />
        <polyline fill="none" stroke="#4f81bd" strokeWidth="2.5" points="48,45 115,68 182,35 255,48" />
        <polyline fill="none" stroke="#ed7d31" strokeWidth="2.5" points="48,75 115,42 182,78 255,55" />
        <polyline fill="none" stroke="#a5a5a5" strokeWidth="2" points="48,88 115,72 182,64 255,32" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 132" className="w-full h-36">
      <line x1="28" y1="15" x2="28" y2="105" stroke="#cbd5e1" strokeWidth="1" />
      <line x1="28" y1="105" x2="305" y2="105" stroke="#cbd5e1" strokeWidth="1" />
      {[30, 55, 80].map((y) => (
        <line key={y} x1="28" y1={y} x2="305" y2={y} stroke="#f1f5f9" strokeWidth="1" />
      ))}
      {[0, 1, 2, 3].map((grp) => {
        const x0 = 44 + grp * 66;
        const heights = [
          [58, 36, 30],
          [38, 62, 28],
          [48, 25, 42],
          [60, 40, 68],
        ][grp];
        return (
          <g key={grp}>
            <rect x={x0} y={105 - heights[0]} width="13" height={heights[0]} fill="#4f81bd" />
            <rect x={x0 + 16} y={105 - heights[1]} width="13" height={heights[1]} fill="#ed7d31" />
            <rect x={x0 + 32} y={105 - heights[2]} width="13" height={heights[2]} fill="#a5a5a5" />
            <text x={x0 + 22} y="118" fontSize="8" textAnchor="middle" fill="#64748b">
              Category {grp + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const InsertChartModal: React.FC<{
  lang: Language;
  onInsert: (spec: ChartSpec) => void;
  onClose: () => void;
}> = ({ lang, onInsert, onClose }) => {
  const isAr = lang === 'ar';
  const [catId, setCatId] = useState('column');
  const [variantIdx, setVariantIdx] = useState(0);
  const [chartTitle, setChartTitle] = useState('Chart Title');
  const [comboSeries, setComboSeries] = useState<ComboSeriesConfig[]>(DEFAULT_COMBO_SERIES);

  const activeCat = CHART_CATEGORIES.find((c) => c.id === catId) || CHART_CATEGORIES[0];
  const activeVariant = activeCat.variants[variantIdx] || activeCat.variants[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[650px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-[#f0f0f0] dark:bg-slate-900 shadow-2xl text-[12px] text-slate-800 dark:text-slate-100 select-none overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold text-[13px]">{isAr ? 'إدراج مخطط' : 'Insert Chart'}</span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="px-4 pt-2 pb-1 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <span className="inline-block px-2 py-0.5 border border-dotted border-slate-400 text-[11px] font-medium">
            {isAr ? 'كافة المخططات' : 'All Charts'}
          </span>
        </div>

        <div className="grid grid-cols-[175px_1fr] h-[410px] bg-white dark:bg-slate-900">
          {/* Categories List */}
          <div className="border-r border-slate-200 dark:border-slate-800 overflow-y-auto py-1">
            {CHART_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCatId(cat.id);
                  setVariantIdx(0);
                }}
                className={`w-full flex items-center gap-2 px-3 py-1.5 text-left text-[11.5px] cursor-pointer ${
                  catId === cat.id
                    ? 'bg-[#cce4f7] dark:bg-[#2b579a]/40 text-slate-900 dark:text-white font-medium'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5 text-[#2b579a] shrink-0" />
                <span className="truncate">{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Variants & Preview */}
          <div className="p-4 flex flex-col gap-3 overflow-y-auto">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 shrink-0">
              {activeCat.variants.map((v, idx) => (
                <button
                  key={v}
                  type="button"
                  title={v}
                  onClick={() => setVariantIdx(idx)}
                  className={`w-12 h-11 shrink-0 rounded border flex items-end justify-center gap-0.5 p-1.5 cursor-pointer ${
                    variantIdx === idx
                      ? 'bg-[#cce4f7]/70 border-[#2b579a] ring-1 ring-[#2b579a]'
                      : 'border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="w-2 bg-[#4f81bd]" style={{ height: `${12 + ((idx * 5) % 16)}px` }} />
                  <span className="w-2 bg-[#ed7d31]" style={{ height: `${18 + ((idx * 7) % 12)}px` }} />
                  <span className="w-2 bg-[#94a3b8]" style={{ height: `${14 + ((idx * 3) % 14)}px` }} />
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="text-[14px] font-semibold text-slate-800 dark:text-slate-100">{activeVariant}</div>
              <input
                type="text"
                value={chartTitle}
                onChange={(e) => setChartTitle(e.target.value)}
                placeholder="Chart Title"
                className="px-2 py-1 text-[11px] rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 w-40"
              />
            </div>

            {/* Live Chart Preview Card */}
            <div className="border-2 border-[#9dc3e6] bg-white dark:bg-slate-950 p-3 rounded-sm flex flex-col items-center">
              <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 mb-1">{chartTitle || 'Chart Title'}</div>
              <ChartVisualSvg catId={catId} variant={activeVariant} comboSeries={comboSeries} />
              <div className="flex items-center gap-4 text-[9.5px] text-slate-500 mt-1">
                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-[#4f81bd] inline-block" />Series1</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-[#ed7d31] inline-block" />Series2</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-[#a5a5a5] inline-block" />Series3</span>
              </div>
            </div>

            {catId === 'combo' && (
              <div className="space-y-1.5 text-[11px]">
                <div className="text-slate-700 dark:text-slate-200 font-medium">
                  Choose the chart type and axis for your data series:
                </div>
                <div className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 divide-y divide-slate-200 dark:divide-slate-800">
                  <div className="grid grid-cols-[1fr_150px_90px] px-2 py-1 bg-slate-50 dark:bg-slate-900 font-semibold text-[10.5px]">
                    <span>Series Name</span>
                    <span>Chart Type</span>
                    <span>Secondary Axis</span>
                  </div>
                  {comboSeries.map((ser, idx) => (
                    <div key={ser.name} className="grid grid-cols-[1fr_150px_90px] items-center px-2 py-1">
                      <span className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-3 inline-block"
                          style={{ backgroundColor: idx === 0 ? '#4f81bd' : idx === 1 ? '#ed7d31' : '#a5a5a5' }}
                        />
                        <span>{ser.name}</span>
                      </span>
                      <select
                        value={ser.type}
                        onChange={(e) => {
                          const next = [...comboSeries];
                          next[idx] = { ...ser, type: e.target.value as ComboSeriesConfig['type'] };
                          setComboSeries(next);
                        }}
                        className="h-6 px-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[10.5px]"
                      >
                        <option value="Clustered Column">Clustered Column</option>
                        <option value="Line">Line</option>
                        <option value="Area">Area</option>
                      </select>
                      <div className="flex justify-center">
                        <input
                          type="checkbox"
                          checked={ser.secondaryAxis}
                          onChange={(e) => {
                            const next = [...comboSeries];
                            next[idx] = { ...ser, secondaryAxis: e.target.checked };
                            setComboSeries(next);
                          }}
                          className="accent-[#0078d7]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 px-4 py-2.5 bg-[#f0f0f0] dark:bg-slate-950 border-t border-slate-300 dark:border-slate-800">
          <button
            type="button"
            onClick={() => {
              onInsert({
                category: catId,
                variant: activeVariant,
                title: chartTitle || 'Chart Title',
                comboSeries: catId === 'combo' ? comboSeries : undefined,
              });
              onClose();
            }}
            className="px-6 py-1 rounded-xs bg-white dark:bg-slate-800 border-2 border-[#0078d7] text-slate-900 dark:text-white font-medium hover:bg-[#e5f1fb] cursor-pointer"
          >
            {isAr ? 'موافق' : 'OK'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-1 rounded-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            {isAr ? 'إلغاء' : 'Cancel'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const InsertHyperlinkModal: React.FC<{
  lang: Language;
  initialText: string;
  docAnchors: Array<{ id: string; label: string }>;
  onInsert: (displayText: string, address: string) => void;
  onOpenBookmarkPicker: () => void;
  onClose: () => void;
}> = ({ lang, initialText, docAnchors, onInsert, onOpenBookmarkPicker, onClose }) => {
  const isAr = lang === 'ar';
  const [linkMode, setLinkMode] = useState<'web' | 'place' | 'new' | 'email'>('web');
  const [subFilter, setSubFilter] = useState<'current' | 'browsed' | 'recent'>('current');
  const [displayText, setDisplayText] = useState(initialText || '');
  const [address, setAddress] = useState('');
  const [screenTip, setScreenTip] = useState('');
  const [showTipInput, setShowTipInput] = useState(false);

  const workspaceEntries = [
    { name: 'Custom Office Templates', type: 'folder', href: '#custom-office-templates' },
    { name: 'Default Project', type: 'folder', href: '#default-project' },
    { name: 'UniSysDz Technical Brief.docx', type: 'doc', href: 'https://github.com/slimanisalim/unisysdz-apps' },
    { name: 'monthly_revenue.png', type: 'img', href: '#asset-monthly-revenue' },
    { name: 'my_plot.pdf', type: 'pdf', href: '#asset-my-plot-pdf' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[690px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-[#f0f0f0] dark:bg-slate-900 shadow-2xl text-[12px] text-slate-800 dark:text-slate-100 select-none overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold text-[13px]">{isAr ? 'إدراج ارتباط تشعبي' : 'Insert Hyperlink'}</span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="p-3.5 grid grid-cols-[96px_1fr_110px] gap-3">
          {/* Left Link To Column */}
          <div className="space-y-1">
            <div className="text-[11px] text-slate-600 dark:text-slate-400 mb-1">{isAr ? 'ربط بـ:' : 'Link to:'}</div>
            <div className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 flex flex-col">
              {(
                [
                  { id: 'web', label: isAr ? 'ملف أو صفحة ويب' : 'Existing File or Web Page', icon: Globe },
                  { id: 'place', label: isAr ? 'مكان في هذا المستند' : 'Place in This Document', icon: FileText },
                  { id: 'new', label: isAr ? 'إنشاء مستند جديد' : 'Create New Document', icon: FileCode2 },
                  { id: 'email', label: isAr ? 'عنوان بريد إلكتروني' : 'E-mail Address', icon: Mail },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLinkMode(item.id)}
                    className={`px-2 py-3 flex flex-col items-center justify-center text-center gap-1 border-b last:border-b-0 border-slate-200 dark:border-slate-800 cursor-pointer text-[10.5px] leading-tight ${
                      linkMode === item.id
                        ? 'bg-[#cce4f7] dark:bg-[#2b579a]/40 border-l-2 border-l-[#0078d7] font-medium'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-[#2b579a]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Form */}
          <div className="flex flex-col gap-2.5 min-w-0">
            <label className="flex items-center gap-2">
              <span className="w-24 shrink-0 text-[11px]">{isAr ? 'النص المعروض:' : 'Text to display:'}</span>
              <input
                type="text"
                value={displayText}
                onChange={(e) => setDisplayText(e.target.value)}
                placeholder={isAr ? 'أدخل النص...' : 'Display text...'}
                className="flex-1 h-6 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[11.5px]"
              />
            </label>

            {showTipInput && (
              <label className="flex items-center gap-2">
                <span className="w-24 shrink-0 text-[11px]">ScreenTip:</span>
                <input
                  type="text"
                  value={screenTip}
                  onChange={(e) => setScreenTip(e.target.value)}
                  placeholder="Optional hover tooltip..."
                  className="flex-1 h-6 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[11.5px]"
                />
              </label>
            )}

            {linkMode === 'web' && (
              <>
                <div className="flex items-center gap-2">
                  <span className="w-24 shrink-0 text-[11px]">{isAr ? 'البحث في:' : 'Look in:'}</span>
                  <div className="flex-1 h-6 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 flex items-center gap-1.5 text-[11px]">
                    <Folder className="w-3.5 h-3.5 text-amber-500" />
                    <span>Documents</span>
                  </div>
                </div>
                <div className="flex border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 h-44 overflow-hidden">
                  <div className="w-24 border-r border-slate-200 dark:border-slate-800 bg-[#f8f9fa] dark:bg-slate-900 flex flex-col">
                    {(
                      [
                        { id: 'current', label: 'Current Folder' },
                        { id: 'browsed', label: 'Browsed Pages' },
                        { id: 'recent', label: 'Recent Files' },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSubFilter(s.id)}
                        className={`px-2 py-3 text-[10.5px] text-center border-b border-slate-200 dark:border-slate-800 cursor-pointer ${
                          subFilter === s.id ? 'bg-[#cce4f7] dark:bg-[#2b579a]/40 font-medium' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex-1 overflow-y-auto p-1 space-y-0.5">
                    {workspaceEntries.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => {
                          setAddress(item.href);
                          if (!displayText) setDisplayText(item.name);
                        }}
                        className={`w-full flex items-center gap-2 px-2 py-1 text-left rounded-xs cursor-pointer text-[11.5px] ${
                          address === item.href ? 'bg-[#cce4f7] dark:bg-[#2b579a]/40' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {item.type === 'folder' ? (
                          <Folder className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        ) : (
                          <FileText className="w-3.5 h-3.5 text-[#2b579a] shrink-0" />
                        )}
                        <span className="truncate">{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {linkMode === 'place' && (
              <div className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 h-52 overflow-y-auto p-2 space-y-1">
                <div className="text-[10.5px] font-semibold text-slate-500 mb-1">
                  {isAr ? 'اختر موضعاً في هذا المستند:' : 'Select a place in this document:'}
                </div>
                {docAnchors.length === 0 ? (
                  <div className="text-[11px] text-slate-400">No headings or bookmarks found yet.</div>
                ) : (
                  docAnchors.map((anc) => (
                    <button
                      key={anc.id}
                      type="button"
                      onClick={() => {
                        setAddress(`#${anc.id}`);
                        if (!displayText) setDisplayText(anc.label);
                      }}
                      className={`w-full text-left px-2 py-1 rounded-xs cursor-pointer text-[11.5px] ${
                        address === `#${anc.id}` ? 'bg-[#cce4f7] dark:bg-[#2b579a]/40 font-medium' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      #{anc.id} — {anc.label}
                    </button>
                  ))
                )}
              </div>
            )}

            {linkMode === 'email' && (
              <div className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 h-52 p-3 space-y-2">
                <div className="text-[11px] font-medium">Enter E-mail recipient address:</div>
                <input
                  type="email"
                  value={address.replace(/^mailto:/, '')}
                  onChange={(e) => setAddress(`mailto:${e.target.value}`)}
                  placeholder="contact@unisysdz.dz"
                  className="w-full h-7 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
            )}

            {linkMode === 'new' && (
              <div className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 h-52 p-3 space-y-2">
                <div className="text-[11px] font-medium">Name of new document:</div>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="New_Report.docx"
                  className="w-full h-7 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
            )}

            <label className="flex items-center gap-2">
              <span className="w-24 shrink-0 text-[11px]">{isAr ? 'العنوان:' : 'Address:'}</span>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="https://..."
                className="flex-1 h-6 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[11.5px]"
              />
            </label>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-col justify-between">
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => setShowTipInput((v) => !v)}
                className="w-full py-1 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 rounded-xs text-[11px] cursor-pointer"
              >
                ScreenTip...
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBookmarkPicker();
                }}
                className="w-full py-1 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 rounded-xs text-[11px] cursor-pointer"
              >
                Bookmark...
              </button>
              <button
                type="button"
                onClick={() => setAddress((a) => a || 'https://github.com/slimanisalim/unisysdz-apps')}
                className="w-full py-1 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 rounded-xs text-[11px] cursor-pointer"
              >
                Target Frame...
              </button>
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                disabled={!address.trim()}
                onClick={() => {
                  onInsert(displayText.trim() || address.trim(), address.trim());
                  onClose();
                }}
                className="w-full py-1 px-2 border-2 border-[#0078d7] bg-white dark:bg-slate-800 disabled:opacity-45 font-medium rounded-xs cursor-pointer"
              >
                OK
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-1 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 rounded-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const BookmarkModal: React.FC<{
  lang: Language;
  bookmarks: Array<{ id: string; name: string }>;
  onAdd: (name: string) => void;
  onDelete: (id: string) => void;
  onGoTo: (id: string) => void;
  onClose: () => void;
}> = ({ lang, bookmarks, onAdd, onDelete, onGoTo, onClose }) => {
  const isAr = lang === 'ar';
  const [bmName, setBmName] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(bookmarks[0]?.id || null);
  const [sortBy, setSortBy] = useState<'name' | 'location'>('name');
  const [showHidden, setShowHidden] = useState(true);

  const sortedBookmarks = useMemo(() => {
    const list = showHidden ? bookmarks : bookmarks.filter((b) => !b.name.startsWith('_'));
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [bookmarks, sortBy, showHidden]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[460px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-[#f0f0f0] dark:bg-slate-900 shadow-2xl text-[12px] text-slate-800 dark:text-slate-100 select-none overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold text-[13px]">{isAr ? 'إشارة مرجعية' : 'Bookmark'}</span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="p-4 grid grid-cols-[1fr_92px] gap-3">
          <div className="space-y-2">
            <div className="text-[11.5px]">{isAr ? 'اسم الإشارة المرجعية:' : 'Bookmark name:'}</div>
            <input
              type="text"
              value={bmName}
              onChange={(e) => setBmName(e.target.value)}
              placeholder={isAr ? 'اكتب اسماً بدون مسافات...' : 'Enter bookmark name...'}
              className="w-full h-6 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
            <div className="h-44 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 overflow-y-auto p-1 space-y-0.5">
              {sortedBookmarks.length === 0 ? (
                <div className="text-[11px] text-slate-400 p-2">
                  {isAr ? 'لا توجد إشارات مرجعية بعد.' : 'No bookmarks added yet.'}
                </div>
              ) : (
                sortedBookmarks.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(b.id);
                      setBmName(b.name);
                    }}
                    className={`w-full text-left px-2 py-1 text-[11.5px] rounded-xs cursor-pointer ${
                      selectedId === b.id ? 'bg-[#cce4f7] dark:bg-[#2b579a]/40 font-medium' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {b.name}
                  </button>
                ))
              )}
            </div>

            <div className="flex items-start gap-4 pt-1 text-[11px]">
              <span>Sort by:</span>
              <div className="space-y-1">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" checked={sortBy === 'name'} onChange={() => setSortBy('name')} className="accent-[#0078d7]" />
                  <span>Name</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" checked={sortBy === 'location'} onChange={() => setSortBy('location')} className="accent-[#0078d7]" />
                  <span>Location</span>
                </label>
              </div>
            </div>

            <label className="flex items-center gap-1.5 text-[11px] cursor-pointer">
              <input type="checkbox" checked={showHidden} onChange={(e) => setShowHidden(e.target.checked)} className="accent-[#0078d7]" />
              <span>Hidden bookmarks</span>
            </label>
          </div>

          <div className="flex flex-col justify-between pt-5">
            <div className="space-y-1.5">
              <button
                type="button"
                disabled={!bmName.trim()}
                onClick={() => {
                  onAdd(bmName.trim().replace(/\s+/g, '_'));
                  setBmName('');
                }}
                className="w-full py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 disabled:opacity-45 rounded-xs cursor-pointer"
              >
                Add
              </button>
              <button
                type="button"
                disabled={!selectedId}
                onClick={() => {
                  if (selectedId) {
                    onDelete(selectedId);
                    setSelectedId(null);
                  }
                }}
                className="w-full py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 disabled:opacity-45 rounded-xs cursor-pointer"
              >
                Delete
              </button>
              <button
                type="button"
                disabled={!selectedId}
                onClick={() => {
                  if (selectedId) {
                    onGoTo(selectedId);
                    onClose();
                  }
                }}
                className="w-full py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 disabled:opacity-45 rounded-xs cursor-pointer"
              >
                Go To
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-1 border-2 border-[#0078d7] bg-white dark:bg-slate-800 hover:bg-[#e5f1fb] rounded-xs cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StockAssetItem {
  id: string;
  tab: 'Images' | 'Icons' | 'Cutout People' | 'Stickers' | 'Illustrations' | 'Cartoon People';
  category: string;
  label: string;
  glyph: string;
  color: string;
  bg: string;
}

const STOCK_ITEMS: StockAssetItem[] = [
  { id: 'img-1', tab: 'Images', category: 'Technology', label: 'Algiers Workstation', glyph: '💻', color: '#1d4ed8', bg: '#dbeafe' },
  { id: 'img-2', tab: 'Images', category: 'Business', label: 'Analytics Workspace', glyph: '📊', color: '#047857', bg: '#d1fae5' },
  { id: 'img-3', tab: 'Images', category: 'Education', label: 'University Campus', glyph: '🏛️', color: '#b45309', bg: '#fef3c7' },
  { id: 'img-4', tab: 'Images', category: 'Medical', label: 'Lab Research', glyph: '🔬', color: '#0f766e', bg: '#ccfbf1' },
  { id: 'ico-1', tab: 'Icons', category: 'Business', label: 'Briefcase Brief', glyph: '💼', color: '#1e293b', bg: '#f1f5f9' },
  { id: 'ico-2', tab: 'Icons', category: 'Music', label: 'Audio Studio', glyph: '🎵', color: '#4338ca', bg: '#e0e7ff' },
  { id: 'ico-3', tab: 'Icons', category: 'Medical', label: 'Healthcare Cross', glyph: '⚕️', color: '#be123c', bg: '#ffe4e6' },
  { id: 'ico-4', tab: 'Icons', category: 'Education', label: 'Academic Book', glyph: '📖', color: '#0369a1', bg: '#e0f2fe' },
  { id: 'ico-5', tab: 'Icons', category: 'Signs & Symbols', label: 'Verified Badge', glyph: '✓', color: '#15803d', bg: '#dcfce7' },
  { id: 'ico-6', tab: 'Icons', category: 'Faces', label: 'Team Morale', glyph: '☺', color: '#b45309', bg: '#fef9c3' },
  { id: 'ico-7', tab: 'Icons', category: 'Technology', label: 'Cloud Server', glyph: '☁', color: '#0284c7', bg: '#e0f2fe' },
  { id: 'ico-8', tab: 'Icons', category: 'Technology', label: 'Planet Globe', glyph: '🌍', color: '#0f766e', bg: '#ccfbf1' },
  { id: 'cut-1', tab: 'Cutout People', category: 'Business', label: 'Lead Architect', glyph: '👩‍💻', color: '#334155', bg: '#e2e8f0' },
  { id: 'cut-2', tab: 'Cutout People', category: 'Education', label: 'Research Fellow', glyph: '👨‍🏫', color: '#1e40af', bg: '#dbeafe' },
  { id: 'stk-1', tab: 'Stickers', category: 'Signs & Symbols', label: 'Approved Stamp', glyph: '⭐', color: '#b45309', bg: '#fef3c7' },
  { id: 'stk-2', tab: 'Stickers', category: 'Business', label: 'Target Hit', glyph: '🎯', color: '#be123c', bg: '#ffe4e6' },
  { id: 'ill-1', tab: 'Illustrations', category: 'Technology', label: 'System Kernel', glyph: '⚙️', color: '#0369a1', bg: '#e0f2fe' },
  { id: 'ill-2', tab: 'Illustrations', category: 'Education', label: 'Thesis Blueprint', glyph: '📐', color: '#6d28d9', bg: '#ede9fe' },
  { id: 'crt-1', tab: 'Cartoon People', category: 'Faces', label: 'Engineering Team', glyph: '🧑‍🚀', color: '#0f766e', bg: '#ccfbf1' },
];

export const StockImagesModal: React.FC<{
  lang: Language;
  initialTab?: StockAssetItem['tab'];
  onInsert: (item: { label: string; glyph: string; color: string; bg: string; kind: string }) => void;
  onClose: () => void;
}> = ({ lang, initialTab = 'Icons', onInsert, onClose }) => {
  const isAr = lang === 'ar';
  const [tab, setTab] = useState<StockAssetItem['tab']>(initialTab);
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const tabs: Array<{ id: StockAssetItem['tab']; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'Images', icon: ImageIcon },
    { id: 'Icons', icon: Sparkles },
    { id: 'Cutout People', icon: User },
    { id: 'Stickers', icon: Sticker },
    { id: 'Illustrations', icon: Layers },
    { id: 'Cartoon People', icon: User },
  ];

  const categories = ['All', 'Business', 'Music', 'Medical', 'Education', 'Signs & Symbols', 'Faces', 'Technology'];

  const filtered = STOCK_ITEMS.filter((it) => {
    const matchTab = it.tab === tab;
    const matchCat = catFilter === 'All' || it.category === catFilter;
    const q = query.trim().toLowerCase();
    const matchQ = !q || it.label.toLowerCase().includes(q) || it.category.toLowerCase().includes(q);
    return matchTab && matchCat && matchQ;
  });

  const selectedItem = STOCK_ITEMS.find((i) => i.id === selectedId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-[740px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl text-[12px] text-slate-800 dark:text-slate-100 select-none overflow-hidden">
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <h3 className="text-[20px] font-semibold text-[#2b579a] dark:text-sky-400">
            {isAr ? 'مكتبة الصور والأيقونات' : 'Stock Images'}
          </h3>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        {/* Category Navigation Strip */}
        <div className="flex items-center gap-5 px-5 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setSelectedId(null);
              }}
              className={`py-2 text-[12px] whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                tab === t.id
                  ? 'border-[#2b579a] text-slate-950 dark:text-white font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {t.id}
            </button>
          ))}
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex-1 flex items-center gap-2 px-3 h-8 border border-slate-300 dark:border-slate-700 rounded-xs bg-white dark:bg-slate-950">
              <Search className="w-3.5 h-3.5 text-[#2b579a]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search "Planet"'
                className="flex-1 bg-transparent focus:outline-none text-[12px]"
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCatFilter(c)}
                className={`px-3 py-1.5 rounded-xs text-[11px] font-medium whitespace-nowrap cursor-pointer ${
                  catFilter === c
                    ? 'bg-[#2b579a] text-white'
                    : 'bg-[#737373] text-white/95 hover:bg-[#595959]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-3 h-56 overflow-y-auto p-1">
            {filtered.map((item) => {
              const active = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`relative rounded border p-3 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                    active
                      ? 'border-[#2b579a] ring-2 ring-[#2b579a]/30 bg-sky-50/40 dark:bg-slate-800'
                      : 'border-slate-200 dark:border-slate-700 hover:border-[#2b579a]'
                  }`}
                >
                  {active && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#2b579a] text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                  )}
                  <span
                    style={{ backgroundColor: item.bg, color: item.color }}
                    className="w-12 h-12 rounded-md flex items-center justify-center text-2xl"
                  >
                    {item.glyph}
                  </span>
                  <div className="text-[11px] font-medium text-center leading-tight">{item.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between px-5 py-3 bg-[#f3f3f3] dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-[11px]">
          <span className="text-slate-500">
            {isAr ? 'مكتبة العناصر المحلية المدمجة في UniSysDz' : 'Local creative content library ready offline.'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!selectedItem}
              onClick={() => {
                if (!selectedItem) return;
                onInsert({
                  label: selectedItem.label,
                  glyph: selectedItem.glyph,
                  color: selectedItem.color,
                  bg: selectedItem.bg,
                  kind: selectedItem.tab,
                });
                onClose();
              }}
              className="px-5 py-1.5 rounded-xs bg-[#2b579a] text-white disabled:opacity-40 font-medium cursor-pointer"
            >
              {isAr ? 'إدراج' : 'Insert'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-1.5 rounded-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 cursor-pointer"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const MODEL_CATEGORIES = [
  { id: 'animated', label: 'All Animated Models', emoji: '🦖', color: '#475569', items: ['T-Rex Skeleton', 'Orbiting Satellite', 'Wind Turbine'] },
  { id: 'animals', label: 'Animated Animals', emoji: '🐠', color: '#0369a1', items: ['Coral Reef Fish', 'Desert Fennec', 'Golden Eagle'] },
  { id: 'edu', label: 'Animated for Education', emoji: '🌋', color: '#9a3412', items: ['Tectonic Volcano', 'Solar System', 'DNA Helix'] },
  { id: 'emoji', label: 'Emoji', emoji: '😍', color: '#a16207', items: ['Smiling Badge', 'Rocket Launch', 'Lightbulb Idea'] },
  { id: 'chem', label: 'Chemistry', emoji: '⚛️', color: '#334155', items: ['Benzene Ring', 'Water Molecule (H₂O)', 'Carbon Lattice'] },
  { id: 'anatomy', label: 'Anatomy', emoji: '🫀', color: '#881337', items: ['Human Heart', 'Digestive Tract', 'Skeletal Spine'] },
  { id: 'clothing', label: 'Clothing', emoji: '👟', color: '#9f1239', items: ['Safety Helmet', 'Lab Coat', 'Sport Sneaker'] },
  { id: 'furniture', label: 'Furniture', emoji: '🪑', color: '#3f6212', items: ['Studio Chair', 'Drafting Desk', 'Reading Lamp'] },
  { id: 'industrial', label: 'Industrial', emoji: '⚙️', color: '#4b5563', items: ['Gate Valve', 'Hydraulic Pump', 'Planetary Gear'] },
  { id: 'tools', label: 'Tools', emoji: '🔧', color: '#0f766e', items: ['Angle Grinder', 'Digital Caliper', 'Torque Wrench'] },
];

export const Models3DModal: React.FC<{
  lang: Language;
  onInsert: (modelName: string, category: string, emoji: string) => void;
  onClose: () => void;
}> = ({ lang, onInsert, onClose }) => {
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string | null>(null);

  const activeCategory = MODEL_CATEGORIES.find((c) => c.id === selectedCat);
  const filteredCats = MODEL_CATEGORIES.filter((c) =>
    !query.trim() || c.label.toLowerCase().includes(query.trim().toLowerCase()) || c.items.some((it) => it.toLowerCase().includes(query.trim().toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-[740px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl text-[12px] text-slate-800 dark:text-slate-100 select-none overflow-hidden">
        <div className="flex items-center justify-between px-5 pt-4 pb-2 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Box className="w-5 h-5 text-[#2b579a]" />
            <h3 className="text-[19px] font-semibold text-[#2b579a] dark:text-sky-400">
              {activeCategory ? activeCategory.label : isAr ? 'نماذج ثلاثية الأبعاد' : 'Online 3D Models'}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {activeCategory && (
              <button
                type="button"
                onClick={() => setSelectedCat(null)}
                className="px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px] hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isAr ? '← كل الفئات' : '← All Categories'}
              </button>
            )}
            <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-center gap-2 px-3 h-8 border border-slate-300 dark:border-slate-700 rounded-xs bg-white dark:bg-slate-950">
            <Search className="w-3.5 h-3.5 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? 'بحث في النماذج ثلاثية الأبعاد...' : 'Search 3D Models'}
              className="flex-1 bg-transparent focus:outline-none text-[12px]"
            />
          </div>

          {!activeCategory ? (
            <div className="grid grid-cols-5 gap-2.5 max-h-72 overflow-y-auto">
              {filteredCats.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(cat.id)}
                  style={{ backgroundColor: cat.color }}
                  className="h-28 rounded-sm p-2 text-white flex flex-col items-center justify-center gap-1.5 hover:brightness-110 transition-all cursor-pointer shadow-sm"
                >
                  <span className="text-3xl">{cat.emoji}</span>
                  <span className="text-[11px] font-semibold text-center leading-tight">{cat.label}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3 max-h-72 overflow-y-auto">
              {activeCategory.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    onInsert(item, activeCategory.label, activeCategory.emoji);
                    onClose();
                  }}
                  className="p-4 rounded border border-slate-200 dark:border-slate-700 hover:border-[#2b579a] hover:bg-sky-50/40 dark:hover:bg-slate-800 flex flex-col items-center gap-2 cursor-pointer"
                >
                  <span className="text-4xl">{activeCategory.emoji}</span>
                  <span className="font-semibold text-[12px] text-center">{item}</span>
                  <span className="text-[10px] text-[#2b579a]">Click to Insert (.glb)</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const MoreSymbolsModal: React.FC<{
  lang: Language;
  onInsertSymbol: (sym: string) => void;
  onClose: () => void;
}> = ({ lang, onInsertSymbol, onClose }) => {
  const isAr = lang === 'ar';
  const groups = [
    { label: 'Currency & Legal', chars: ['€', '£', '¥', '¢', '$', '©', '®', '™', '§', '¶', '†', '‡', '‰', '°'] },
    { label: 'Math & Logic', chars: ['±', '×', '÷', '≠', '≤', '≥', '≈', '≡', '∞', '∑', '∏', '√', '∫', '∂', '∇', '∈', '∉', '⊂', '∪', '∩'] },
    { label: 'Greek Letters', chars: ['α', 'β', 'γ', 'δ', 'ε', 'θ', 'λ', 'μ', 'π', 'ρ', 'σ', 'φ', 'ψ', 'ω', 'Δ', 'Σ', 'Φ', 'Ω'] },
    { label: 'Arrows & Marks', chars: ['←', '→', '↑', '↓', '↔', '⇒', '⇔', '✓', '✕', '★', '◆', '•', '…', '—'] },
  ];
  const [selected, setSelected] = useState('Ω');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[480px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-[#f0f0f0] dark:bg-slate-900 shadow-2xl text-[12px] text-slate-800 dark:text-slate-100 select-none overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold text-[13px]">{isAr ? 'المزيد من الرموز' : 'Symbol'}</span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="p-4 space-y-3 max-h-80 overflow-y-auto bg-white dark:bg-slate-900">
          {groups.map((g) => (
            <div key={g.label} className="space-y-1">
              <div className="text-[10.5px] font-semibold text-slate-500">{g.label}</div>
              <div className="grid grid-cols-10 gap-1">
                {g.chars.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setSelected(ch)}
                    onDoubleClick={() => {
                      onInsertSymbol(ch);
                      onClose();
                    }}
                    className={`h-8 border rounded-xs text-[15px] font-serif flex items-center justify-center cursor-pointer ${
                      selected === ch
                        ? 'bg-[#cce4f7] dark:bg-[#2b579a]/40 border-[#0078d7] font-bold'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 bg-[#f0f0f0] dark:bg-slate-950 border-t border-slate-300 dark:border-slate-800">
          <span className="text-[11px] text-slate-500">
            Selected: <strong className="text-base text-slate-900 dark:text-white ml-1">{selected}</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onInsertSymbol(selected);
              }}
              className="px-4 py-1 border-2 border-[#0078d7] bg-white dark:bg-slate-800 rounded-xs font-medium cursor-pointer"
            >
              {isAr ? 'إدراج' : 'Insert'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xs cursor-pointer"
            >
              {isAr ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CustomTableModal: React.FC<{
  lang: Language;
  onInsert: (rows: number, cols: number) => void;
  onClose: () => void;
}> = ({ lang, onInsert, onClose }) => {
  const isAr = lang === 'ar';
  const [cols, setCols] = useState(5);
  const [rows, setRows] = useState(3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[300px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-[#f0f0f0] dark:bg-slate-900 shadow-2xl text-[12px] text-slate-800 dark:text-slate-100 select-none overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold flex items-center gap-1.5">
            <Table2 className="w-3.5 h-3.5 text-[#2b579a]" />
            <span>{isAr ? 'إدراج جدول' : 'Insert Table'}</span>
          </span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <X className="w-3.5 h-3.5 text-slate-500" />
          </button>
        </div>

        <div className="p-4 space-y-2.5 bg-white dark:bg-slate-900">
          <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">Table size</div>
          <label className="flex items-center justify-between gap-2">
            <span>{isAr ? 'عدد الأعمدة:' : 'Number of columns:'}</span>
            <input
              type="number"
              min={1}
              max={12}
              value={cols}
              onChange={(e) => setCols(Math.max(1, Math.min(12, Number(e.target.value) || 1)))}
              className="w-16 h-6 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
            />
          </label>
          <label className="flex items-center justify-between gap-2">
            <span>{isAr ? 'عدد الصفوف:' : 'Number of rows:'}</span>
            <input
              type="number"
              min={1}
              max={20}
              value={rows}
              onChange={(e) => setRows(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
              className="w-16 h-6 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
            />
          </label>
        </div>

        <div className="flex items-center justify-end gap-2 px-4 py-2.5 bg-[#f0f0f0] dark:bg-slate-950 border-t border-slate-300 dark:border-slate-800">
          <button
            type="button"
            onClick={() => {
              onInsert(rows, cols);
              onClose();
            }}
            className="px-4 py-1 border-2 border-[#0078d7] bg-white dark:bg-slate-800 rounded-xs font-medium cursor-pointer"
          >
            OK
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xs cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export const PageNumberFormatModal: React.FC<{
  lang: Language;
  initialConfig: PageNumberConfig;
  onApply: (config: PageNumberConfig) => void;
  onClose: () => void;
}> = ({ lang, initialConfig, onApply, onClose }) => {
  const isAr = lang === 'ar';
  const [cfg, setCfg] = useState<PageNumberConfig>(initialConfig);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[360px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-[#f0f0f0] dark:bg-slate-900 shadow-2xl text-[12px] text-slate-800 dark:text-slate-100 select-none overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold text-[13px]">{isAr ? 'تنسيق أرقام الصفحات' : 'Page Number Format'}</span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="p-4 space-y-3.5 bg-[#f4f4f4] dark:bg-slate-900">
          <label className="flex items-center justify-between gap-3">
            <span className="shrink-0">{isAr ? 'تنسيق الرقم:' : 'Number format:'}</span>
            <select
              value={cfg.format}
              onChange={(e) => setCfg({ ...cfg, format: e.target.value as PageNumberConfig['format'] })}
              className="flex-1 h-7 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            >
              <option value="1, 2, 3, ...">1, 2, 3, ...</option>
              <option value="- 1 -">- 1 -, - 2 -, - 3 -, ...</option>
              <option value="a, b, c, ...">a, b, c, ...</option>
              <option value="A, B, C, ...">A, B, C, ...</option>
              <option value="i, ii, iii, ...">i, ii, iii, ...</option>
              <option value="I, II, III, ...">I, II, III, ...</option>
            </select>
          </label>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={cfg.includeChapter}
              onChange={(e) => setCfg({ ...cfg, includeChapter: e.target.checked })}
              className="accent-[#0078d7]"
            />
            <span>{isAr ? 'تضمين رقم الفصل' : 'Include chapter number'}</span>
          </label>

          <div className={`pl-5 space-y-2 ${cfg.includeChapter ? '' : 'opacity-50 pointer-events-none'}`}>
            <label className="flex items-center justify-between gap-2">
              <span className="text-[11px]">Chapter starts with style:</span>
              <select
                value={cfg.chapterStyle}
                onChange={(e) => setCfg({ ...cfg, chapterStyle: e.target.value as PageNumberConfig['chapterStyle'] })}
                className="w-32 h-6 px-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="Heading 1">Heading 1</option>
                <option value="Heading 2">Heading 2</option>
                <option value="Heading 3">Heading 3</option>
              </select>
            </label>
            <label className="flex items-center justify-between gap-2">
              <span className="text-[11px]">Use separator:</span>
              <select
                value={cfg.separator}
                onChange={(e) => setCfg({ ...cfg, separator: e.target.value as PageNumberConfig['separator'] })}
                className="w-32 h-6 px-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="-">- (hyphen)</option>
                <option value=".">. (period)</option>
                <option value=":">: (colon)</option>
              </select>
            </label>
            <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400">
              <span>Examples:</span>
              <span className="w-32">1{cfg.separator}1, 1{cfg.separator}A</span>
            </div>
          </div>

          <div className="pt-1 space-y-1.5">
            <div className="font-medium text-[11.5px] border-b border-slate-300 dark:border-slate-700 pb-0.5">
              {isAr ? 'ترقيم الصفحات' : 'Page numbering'}
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={cfg.startMode === 'continue'}
                onChange={() => setCfg({ ...cfg, startMode: 'continue' })}
                className="accent-[#0078d7]"
              />
              <span>{isAr ? 'متابعة من المقطع السابق' : 'Continue from previous section'}</span>
            </label>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={cfg.startMode === 'startAt'}
                  onChange={() => setCfg({ ...cfg, startMode: 'startAt' })}
                  className="accent-[#0078d7]"
                />
                <span>{isAr ? 'بدء الترقيم بـ:' : 'Start at:'}</span>
              </label>
              <input
                type="number"
                min={1}
                max={999}
                value={cfg.startAt}
                onChange={(e) => setCfg({ ...cfg, startMode: 'startAt', startAt: Math.max(1, Number(e.target.value) || 1) })}
                className="w-20 h-6 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 px-4 py-2.5 bg-[#f0f0f0] dark:bg-slate-950 border-t border-slate-300 dark:border-slate-800">
          <button
            type="button"
            onClick={() => {
              onApply(cfg);
              onClose();
            }}
            className="px-6 py-1 border-2 border-[#0078d7] bg-white dark:bg-slate-800 hover:bg-[#e5f1fb] rounded-xs font-medium cursor-pointer"
          >
            OK
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 rounded-xs cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export const InkEquationModal: React.FC<{
  lang: Language;
  onInsert: (title: string, formula: string) => void;
  onClose: () => void;
}> = ({ lang, onInsert, onClose }) => {
  const isAr = lang === 'ar';
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const drawingRef = React.useRef(false);
  const [formula, setFormula] = useState('∫₀^∞ e^(−x²) dx = √π / 2');

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !canvasRef.current) return;
    const r = canvasRef.current.getBoundingClientRect();
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(e.clientX - r.left, e.clientY - r.top);
    drawingRef.current = true;
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    const r = canvasRef.current.getBoundingClientRect();
    ctx.lineTo(e.clientX - r.left, e.clientY - r.top);
    ctx.stroke();
  };

  const clearPad = () => {
    const c = canvasRef.current;
    if (!c) return;
    c.getContext('2d')?.clearRect(0, 0, c.width, c.height);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
      <div className="w-[460px] max-w-full rounded-md border border-slate-300 dark:border-slate-700 bg-[#f0f0f0] dark:bg-slate-900 shadow-2xl text-[12px] text-slate-800 dark:text-slate-100 select-none overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <span className="font-semibold text-[13px]">{isAr ? 'معادلة بالحبر (Math Input)' : 'Math Input Control'}</span>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="p-4 space-y-3 bg-white dark:bg-slate-900">
          <div className="p-2.5 border border-slate-200 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-950 text-center font-serif text-[18px] text-[#2b579a] dark:text-sky-300">
            {formula}
          </div>
          <canvas
            ref={canvasRef}
            width={420}
            height={140}
            onPointerDown={startDraw}
            onPointerMove={moveDraw}
            onPointerUp={() => { drawingRef.current = false; }}
            onPointerLeave={() => { drawingRef.current = false; }}
            className="w-full h-[140px] border border-slate-300 dark:border-slate-700 rounded bg-[#fffef5] cursor-crosshair touch-none"
          />
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              className="flex-1 h-7 px-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-serif text-[13px]"
            />
            <button
              type="button"
              onClick={clearPad}
              className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 rounded-xs hover:bg-slate-100 cursor-pointer text-[11px]"
            >
              Clear
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {['∑_{i=1}^n i = n(n+1)/2', 'a² + b² = c²', 'ΔG = ΔH − TΔS', 'lim_{n→∞} (1 + 1/n)ⁿ = e'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setFormula(preset)}
                className="px-2 py-0.5 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-800 font-serif cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 px-4 py-2.5 bg-[#f0f0f0] dark:bg-slate-950 border-t border-slate-300 dark:border-slate-800">
          <button
            type="button"
            onClick={() => {
              onInsert('Ink Equation', formula);
              onClose();
            }}
            className="px-5 py-1 border-2 border-[#0078d7] bg-white dark:bg-slate-800 hover:bg-[#e5f1fb] rounded-xs font-medium cursor-pointer"
          >
            {isAr ? 'إدراج' : 'Insert'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xs cursor-pointer"
          >
            {isAr ? 'إلغاء' : 'Cancel'}
          </button>
        </div>
      </div>
    </div>
  );
};

