import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Play,
  Plus,
  Presentation,
  Trash2,
  X,
} from 'lucide-react';
import { Language } from '../../types/os';
import { COLS, evaluateCell, ROW_COUNT, SheetCells } from './dzoffice/sheetFormula';
import { WriterView } from './dzoffice/WriterView';

interface DzOfficeAppProps {
  lang: Language;
}

type OfficeModule = 'writer' | 'sheets' | 'slides';
type SlideTheme = 'emerald' | 'slate' | 'blue' | 'coral';
interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  bullets: string;
  notes: string;
  theme: SlideTheme;
}

const RUST_SOURCE_FILES = [
  { file: 'apps/dz-office/Cargo.toml', desc: 'clap, serde, zip, quick-xml, calamine, rust_xlsxwriter' },
  { file: 'apps/dz-office/src/main.rs', desc: 'CLI commands: writer, sheets, slides, info' },
  { file: 'apps/dz-office/src/writer.rs', desc: 'Rich text Document model, RTL/LTR, Markdown export' },
  { file: 'apps/dz-office/src/sheets.rs', desc: 'Workbook grid & SUM/AVG/MIN/MAX/COUNT formula engine' },
  { file: 'apps/dz-office/src/slides.rs', desc: 'Presentation deck, themes & speaker notes model' },
  { file: 'apps/dz-office/src/ooxml.rs', desc: '.docx / .xlsx / .pptx container format registry' },
];

const INITIAL_SHEET: SheetCells = {
  A1: 'Item',
  B1: 'Qty',
  C1: 'Unit (DZD)',
  D1: 'Total',
  A2: 'USB Boot Drives',
  B2: '10',
  C2: '1200',
  D2: '=B2*C2',
  A3: 'Build Runners',
  B3: '4',
  C3: '4500',
  D3: '=B3*C3',
  A4: 'Domain & Mirrors',
  B4: '1',
  C4: '3600',
  D4: '=B4*C4',
  A5: 'Testing Devices',
  B5: '2',
  C5: '15000',
  D5: '=B5*C5',
  A6: 'Total Budget',
  D6: '=SUM(D2:D5)',
  A7: 'Average Line',
  D7: '=AVG(D2:D5)',
  A8: 'Highest Cost',
  D8: '=MAX(D2:D5)',
};

const INITIAL_SLIDES: SlideData[] = [
  {
    id: 'sl-1',
    title: 'UniSysDz OS',
    subtitle: 'Independent Algerian OS · Linux 6.12 LTS + Pure Rust',
    bullets: 'Memory-safe Rust userland\nStandalone GitHub App Library (unisysdz-apps)\nDzOffice Suite & DzFox Browser',
    notes: 'Welcome slide introducing the modular OS and external GitHub repository.',
    theme: 'emerald',
  },
  {
    id: 'sl-2',
    title: 'DzOffice Suite (Rust)',
    subtitle: 'Writer · Sheets · Slides in one native .dzpkg',
    bullets: 'OOXML design (.docx, .xlsx, .pptx)\nReal formula engine for spreadsheets\nFull Arabic RTL & English LTR support',
    notes: 'Demo Writer formatting, live SUM formula in Sheets, and Presenter mode.',
    theme: 'blue',
  },
  {
    id: 'sl-3',
    title: 'External Distribution',
    subtitle: 'Zero bloat in base ISO · Install on demand',
    bullets: 'Hosted inside unisysdz-apps on GitHub\nInstall with dzpkg install --from-github dz-office\nSafe temporary preview on Live USB',
    notes: 'Close by emphasizing clean separation between core OS and community apps.',
    theme: 'slate',
  },
];

const THEME_STYLES: Record<SlideTheme, string> = {
  emerald: 'from-emerald-900 via-emerald-800 to-teal-900 text-white',
  slate: 'from-slate-900 via-slate-800 to-zinc-900 text-white',
  blue: 'from-blue-950 via-blue-900 to-indigo-900 text-white',
  coral: 'from-orange-800 via-rose-800 to-red-900 text-white',
};

const STORAGE_KEY_SHEET = 'dzoffice_preview_sheet_v1';
const STORAGE_KEY_SLIDES = 'dzoffice_preview_slides_v1';

function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

export const DzOfficeApp: React.FC<DzOfficeAppProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [module, setModule] = useState<OfficeModule>('writer');
  const [showRustPanel, setShowRustPanel] = useState(false);

  // Sheets state
  const [cells, setCells] = useState<SheetCells>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SHEET);
      return saved ? (JSON.parse(saved) as SheetCells) : INITIAL_SHEET;
    } catch {
      return INITIAL_SHEET;
    }
  });
  const [selectedCell, setSelectedCell] = useState('D6');

  // Slides state
  const [slides, setSlides] = useState<SlideData[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SLIDES);
      return saved ? (JSON.parse(saved) as SlideData[]) : INITIAL_SLIDES;
    } catch {
      return INITIAL_SLIDES;
    }
  });
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [presenting, setPresenting] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SHEET, JSON.stringify(cells));
    } catch {
      // ignore storage quota errors
    }
  }, [cells]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SLIDES, JSON.stringify(slides));
    } catch {
      // ignore storage quota errors
    }
  }, [slides]);

  // Presenter keyboard controls
  useEffect(() => {
    if (!presenting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPresenting(false);
      else if (e.key === 'ArrowRight' || e.key === ' ') {
        setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveSlideIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [presenting, slides.length]);

  const activeSlide = slides[Math.min(activeSlideIdx, slides.length - 1)] || slides[0];

  const updateActiveSlide = (patch: Partial<SlideData>) => {
    setSlides((prev) =>
      prev.map((s, idx) => (idx === activeSlideIdx ? { ...s, ...patch } : s))
    );
  };

  const addSlide = () => {
    const newSlide: SlideData = {
      id: `sl-${Date.now()}`,
      title: isAr ? 'عنوان الشريحة' : 'New Slide Title',
      subtitle: isAr ? 'عنوان فرعي' : 'Subtitle goes here',
      bullets: isAr ? 'نقطة رئيسية أولى\nنقطة رئيسية ثانية' : 'First key point\nSecond key point',
      notes: '',
      theme: activeSlide.theme,
    };
    setSlides((prev) => [...prev, newSlide]);
    setActiveSlideIdx(slides.length);
  };

  const duplicateSlide = () => {
    const copy: SlideData = { ...activeSlide, id: `sl-${Date.now()}` };
    setSlides((prev) => [
      ...prev.slice(0, activeSlideIdx + 1),
      copy,
      ...prev.slice(activeSlideIdx + 1),
    ]);
    setActiveSlideIdx((i) => i + 1);
  };

  const deleteSlide = () => {
    if (slides.length <= 1) return;
    setSlides((prev) => prev.filter((_, idx) => idx !== activeSlideIdx));
    setActiveSlideIdx((i) => Math.max(0, i - 1));
  };

  const exportCsv = () => {
    const lines: string[] = [];
    for (let r = 1; r <= ROW_COUNT; r++) {
      const row = COLS.map((c) => {
        const val = evaluateCell(`${c}${r}`, cells).replace(/"/g, '""');
        return val.includes(',') || val.includes('\n') ? `"${val}"` : val;
      });
      lines.push(row.join(','));
    }
    downloadTextFile('DzSheets_Export.csv', lines.join('\n'), 'text/csv;charset=utf-8');
  };

  const headerAccent =
    module === 'writer'
      ? 'bg-[#2b579a]'
      : module === 'sheets'
      ? 'bg-[#217346]'
      : 'bg-[#d24726]';

  if (presenting) {
    return (
      <div className={`relative w-full h-full flex flex-col justify-center px-10 py-8 bg-gradient-to-br ${THEME_STYLES[activeSlide.theme]}`}>
        <div className="max-w-3xl space-y-5">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{activeSlide.title}</h1>
          <p className="text-lg opacity-85">{activeSlide.subtitle}</p>
          <ul className="space-y-2.5 text-base opacity-95 list-disc pl-6">
            {activeSlide.bullets
              .split('\n')
              .filter((b) => b.trim())
              .map((b, i) => (
                <li key={i}>{b}</li>
              ))}
          </ul>
        </div>
        <div className="absolute bottom-4 right-5 left-5 flex items-center justify-between text-xs opacity-80">
          <span className="font-mono tabular-nums">
            {activeSlideIdx + 1} / {slides.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSlideIdx((i) => Math.max(0, i - 1))}
              className="p-1.5 rounded bg-white/15 hover:bg-white/25 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1))}
              className="p-1.5 rounded bg-white/15 hover:bg-white/25 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPresenting(false)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/20 hover:bg-white/30 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{isAr ? 'إنهاء العرض' : 'Exit'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative">
      {/* Office Top Suite Bar */}
      <div className={`${headerAccent} text-white px-3 py-1.5 flex items-center justify-between gap-2 shrink-0`}>
        <div className="flex items-center gap-1">
          {[
            { id: 'writer' as const, label: isAr ? 'المستندات (Writer)' : 'Writer', icon: FileText },
            { id: 'sheets' as const, label: isAr ? 'الجداول (Sheets)' : 'Sheets', icon: FileSpreadsheet },
            { id: 'slides' as const, label: isAr ? 'العروض (Slides)' : 'Slides', icon: Presentation },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = module === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setModule(tab.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'bg-white text-slate-900 shadow-sm' : 'text-white/90 hover:bg-white/15'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-[10px] font-mono opacity-80">
            DzOffice v0.9 · Rust
          </span>
          <button
            type="button"
            onClick={() => setShowRustPanel((v) => !v)}
            title="Rust Source Inspector"
            className={`p-1 rounded cursor-pointer ${showRustPanel ? 'bg-white/25' : 'hover:bg-white/15'}`}
          >
            <Code2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Rust Source Popover */}
      {showRustPanel && (
        <div className="absolute right-3 top-10 z-50 w-80 p-3 rounded-lg bg-slate-950 text-slate-100 border border-slate-700 shadow-xl space-y-2 text-xs">
          <div className="flex items-center justify-between font-semibold text-emerald-400">
            <span>unisysdz-apps/apps/dz-office/</span>
            <span className="text-[10px] font-mono text-slate-400">Rust 2021</span>
          </div>
          <div className="space-y-1.5">
            {RUST_SOURCE_FILES.map((item) => (
              <div key={item.file} className="border-b border-slate-800 pb-1 last:border-0">
                <div className="font-mono text-[11px] text-sky-400">{item.file}</div>
                <div className="text-[10px] text-slate-400">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WRITER MODULE (Full 12-Tab Word Ribbon) */}
      {module === 'writer' && (
        <WriterView lang={lang} onToggleRustPanel={() => setShowRustPanel((v) => !v)} />
      )}

      {/* SHEETS MODULE */}
      {module === 'sheets' && (
        <>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs shrink-0">
            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono font-semibold text-[11px] w-12 text-center">
              {selectedCell}
            </span>
            <span className="font-mono italic text-[#217346] dark:text-emerald-400 font-semibold">fx</span>
            <input
              type="text"
              dir="ltr"
              value={cells[selectedCell] ?? ''}
              onChange={(e) => setCells((prev) => ({ ...prev, [selectedCell]: e.target.value }))}
              placeholder="Value or formula (=SUM(D2:D5), =B2*C2, =AVG(...))"
              className="flex-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-[11px] focus:outline-none focus:border-[#217346]"
            />
            <button
              type="button"
              onClick={exportCsv}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#217346] text-white hover:bg-[#1a5c38] text-[11px] font-medium shrink-0 cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>CSV</span>
            </button>
          </div>

          <div className="flex-1 overflow-auto bg-white dark:bg-slate-900">
            <table className="border-collapse w-full text-[11px] font-mono">
              <thead className="sticky top-0 z-10 bg-slate-100 dark:bg-slate-950">
                <tr>
                  <th className="w-9 border border-slate-200 dark:border-slate-800 py-1 text-slate-500">#</th>
                  {COLS.map((c) => (
                    <th key={c} className="min-w-[100px] border border-slate-200 dark:border-slate-800 py-1 font-semibold text-slate-600 dark:text-slate-300">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: ROW_COUNT }).map((_, ri) => {
                  const r = ri + 1;
                  return (
                    <tr key={r}>
                      <td className="border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-center text-slate-500">
                        {r}
                      </td>
                      {COLS.map((c) => {
                        const ref = `${c}${r}`;
                        const active = selectedCell === ref;
                        const raw = cells[ref] ?? '';
                        const display = active ? raw : evaluateCell(ref, cells);
                        const isFormula = raw.startsWith('=');
                        return (
                          <td
                            key={ref}
                            className={`border p-0 ${
                              active
                                ? 'border-[#217346] ring-1 ring-inset ring-[#217346]'
                                : 'border-slate-200 dark:border-slate-800'
                            }`}
                          >
                            <input
                              type="text"
                              dir="ltr"
                              value={display}
                              onFocus={() => setSelectedCell(ref)}
                              onChange={(e) =>
                                setCells((prev) => ({ ...prev, [ref]: e.target.value }))
                              }
                              className={`w-full px-1.5 py-1 bg-transparent focus:outline-none ${
                                isFormula && !active
                                  ? 'text-[#217346] dark:text-emerald-400 font-semibold'
                                  : ''
                              }`}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-3 py-1 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500 shrink-0">
            <span>Sheet1 · Supports =SUM, =AVG, =MIN, =MAX, =COUNT, +, -, *, /</span>
            <span>Value: {evaluateCell(selectedCell, cells) || '—'}</span>
          </div>
        </>
      )}

      {/* SLIDES MODULE */}
      {module === 'slides' && (
        <>
          <div className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs shrink-0">
            <button
              type="button"
              onClick={addSlide}
              className="flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAr ? 'شريحة جديدة' : 'Add Slide'}</span>
            </button>
            <button
              type="button"
              onClick={duplicateSlide}
              className="p-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title="Duplicate Slide"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={deleteSlide}
              disabled={slides.length <= 1}
              className="p-1.5 rounded border border-slate-200 dark:border-slate-700 hover:text-rose-600 disabled:opacity-40 cursor-pointer"
              title="Delete Slide"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-1" />
            {(['emerald', 'blue', 'slate', 'coral'] as SlideTheme[]).map((th) => (
              <button
                key={th}
                type="button"
                onClick={() => updateActiveSlide({ theme: th })}
                className={`px-2 py-0.5 rounded capitalize text-[11px] border cursor-pointer ${
                  activeSlide.theme === th
                    ? 'border-[#d24726] bg-[#d24726]/10 text-[#d24726] dark:text-orange-400 font-semibold'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                {th}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPresenting(true)}
              className="ml-auto flex items-center gap-1 px-3 py-1 rounded bg-[#d24726] text-white hover:bg-[#b53a1d] text-[11px] font-medium cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>{isAr ? 'بدء العرض' : 'Present'}</span>
            </button>
          </div>

          <div className="flex-1 flex min-h-0 overflow-hidden">
            {/* Thumbnails */}
            <aside className="w-36 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2 space-y-2 overflow-y-auto">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`w-full text-left rounded-lg overflow-hidden border transition-all cursor-pointer ${
                    idx === activeSlideIdx
                      ? 'border-[#d24726] ring-1 ring-[#d24726]'
                      : 'border-slate-200 dark:border-slate-800 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className={`aspect-video p-1.5 bg-gradient-to-br ${THEME_STYLES[s.theme]} flex flex-col justify-center`}>
                    <div className="text-[8px] font-bold truncate">{s.title}</div>
                    <div className="text-[6px] opacity-80 truncate">{s.subtitle}</div>
                  </div>
                  <div className="px-1.5 py-0.5 text-[9px] font-mono text-slate-500 bg-white dark:bg-slate-900">
                    {idx + 1}
                  </div>
                </button>
              ))}
            </aside>

            {/* Editor */}
            <div className="flex-1 flex flex-col p-4 gap-3 overflow-y-auto">
              <div className={`w-full max-w-2xl mx-auto aspect-video rounded-xl p-6 bg-gradient-to-br ${THEME_STYLES[activeSlide.theme]} shadow-lg flex flex-col justify-center gap-2.5`}>
                <input
                  type="text"
                  value={activeSlide.title}
                  onChange={(e) => updateActiveSlide({ title: e.target.value })}
                  className="bg-transparent text-2xl font-bold focus:outline-none placeholder:text-white/50"
                  placeholder="Slide Title"
                />
                <input
                  type="text"
                  value={activeSlide.subtitle}
                  onChange={(e) => updateActiveSlide({ subtitle: e.target.value })}
                  className="bg-transparent text-sm opacity-90 focus:outline-none placeholder:text-white/50"
                  placeholder="Subtitle"
                />
                <textarea
                  value={activeSlide.bullets}
                  onChange={(e) => updateActiveSlide({ bullets: e.target.value })}
                  rows={4}
                  className="bg-white/10 rounded-lg p-2.5 text-xs leading-relaxed focus:outline-none resize-none placeholder:text-white/50"
                  placeholder="One bullet per line..."
                />
              </div>

              <div className="w-full max-w-2xl mx-auto">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  {isAr ? 'ملاحظات المتحدث' : 'Speaker Notes'}
                </label>
                <input
                  type="text"
                  value={activeSlide.notes}
                  onChange={(e) => updateActiveSlide({ notes: e.target.value })}
                  placeholder={isAr ? 'أضف ملاحظاتك لهذه الشريحة...' : 'Add presenter notes for this slide...'}
                  className="mt-1 w-full px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-[#d24726]"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
