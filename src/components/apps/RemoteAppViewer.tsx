import React, { useState } from 'react';
import {
  Archive,
  BookOpen,
  Box,
  Calculator,
  Check,
  FileSpreadsheet,
  FileText,
  Flame,
  Headphones,
  Palette,
  Pause,
  Play,
  Shield,
  SkipBack,
  SkipForward,
  Terminal,
  Trash2,
} from 'lucide-react';
import { Language, RemoteRepoApp } from '../../types/os';
import { DzFoxBrowserApp } from './DzFoxBrowserApp';
import { DzOfficeApp } from './DzOfficeApp';

interface RemoteAppViewerProps {
  lang: Language;
  app: RemoteRepoApp;
  onUninstall: (appId: string) => void;
}

const QURAN_SURAHS = [
  {
    name: 'سورة الفاتحة',
    verses:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
  },
  {
    name: 'سورة الإخلاص',
    verses:
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
  },
];

const MEDIA_TRACKS = [
  { title: 'Tassili Night Ambient', artist: 'UniSysDz Studio', duration: '03:42' },
  { title: 'Algiers Harbor Lo-Fi', artist: 'Open Audio Collective', duration: '04:18' },
  { title: 'Sahara Synthwave', artist: 'CC-BY Community', duration: '05:06' },
];

const INITIAL_FIREWALL_RULES = [
  { id: 'ssh', port: '22/tcp', label: 'OpenSSH Remote', allowed: false },
  { id: 'http', port: '80,443/tcp', label: 'HTTP / HTTPS Outbound', allowed: true },
  { id: 'mdns', port: '5353/udp', label: 'mDNS Local Discovery', allowed: true },
  { id: 'smb', port: '445/tcp', label: 'SMB File Sharing', allowed: false },
  { id: 'flatpak', port: 'sandbox', label: 'Flatpak Portal Bridge', allowed: true },
];

const INITIAL_BOXES = [
  { id: 'ubuntu', name: 'ubuntu-24.04', pkg: 'apt / dpkg', running: true },
  { id: 'fedora', name: 'fedora-41', pkg: 'dnf / rpm', running: false },
  { id: 'arch', name: 'arch-rolling', pkg: 'pacman', running: false },
  { id: 'alpine', name: 'alpine-3.20', pkg: 'apk (musl)', running: true },
];

const INITIAL_CHESS = [
  ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
  ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
  ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'],
];

const PIECE_GLYPHS: Record<string, string> = {
  r: '♜', n: '♞', b: '♝', q: '♛', k: '♚', p: '♟',
  R: '♖', N: '♘', B: '♗', Q: '♕', K: '♔', P: '♙',
};

export const RemoteAppViewer: React.FC<RemoteAppViewerProps> = ({
  lang,
  app,
  onUninstall,
}) => {
  const isAr = lang === 'ar';

  // Stateful demos for interactive exploration
  const [noteText, setNoteText] = useState(
    '# UniSysDz Scratchpad\n\nTemporarily installed from the standalone GitHub library (unisysdz-apps).\nYou can edit this note or remove the app anytime from Software Center.'
  );
  const [noteSaved, setNoteSaved] = useState(false);

  const [boxes, setBoxes] = useState(INITIAL_BOXES);
  const [rules, setRules] = useState(INITIAL_FIREWALL_RULES);
  const [surahIdx, setSurahIdx] = useState(0);
  const [quranSize, setQuranSize] = useState(22);

  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const [calcInput, setCalcInput] = useState('sqrt(144) + 2^5');
  const [calcResult, setCalcResult] = useState('44');

  const [tiles, setTiles] = useState<number[]>([0, 3, 5, 10, 12, 15, 18, 21]);
  const [paintColor, setPaintColor] = useState('#059669');

  const [pdfPage, setPdfPage] = useState(1);
  const [sshHost, setSshHost] = useState('edge-dz-01.local');
  const [sshConnected, setSshConnected] = useState(false);

  const [board, setBoard] = useState(INITIAL_CHESS);
  const [selectedSq, setSelectedSq] = useState<[number, number] | null>(null);

  const evaluateCalc = () => {
    try {
      const normalized = calcInput
        .replace(/sqrt\(/g, 'Math.sqrt(')
        .replace(/pi/gi, 'Math.PI')
        .replace(/\^/g, '**');
      if (!/^[0-9+\-*/().,\sMathsqrtPI*]+$/.test(normalized)) {
        setCalcResult('Invalid syntax');
        return;
      }
      // Safe math-only evaluation after strict allowlist check
      const out = Function(`"use strict"; return (${normalized});`)();
      setCalcResult(Number.isFinite(out) ? String(Number(out.toFixed(6))) : 'NaN');
    } catch {
      setCalcResult('Error');
    }
  };

  const renderIcon = () => {
    switch (app.id) {
      case 'dz-fox': return <Flame className="w-4 h-4 text-orange-500" />;
      case 'dz-office': return <FileSpreadsheet className="w-4 h-4 text-blue-600 dark:text-sky-400" />;
      case 'dz-notes': return <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'dz-devbox': return <Box className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'dz-netguard': return <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'dz-quran-reader': return <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'dz-media-deck':
      case 'dz-podcast-fm': return <Headphones className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'dz-archive-pro': return <Archive className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'dz-science-calc': return <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'dz-paint-vector': return <Palette className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'dz-remote-ssh': return <Terminal className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      default: return <Box className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const renderBody = () => {
    switch (app.id) {
      case 'dz-fox':
        return <DzFoxBrowserApp lang={lang} />;
      case 'dz-office':
        return <DzOfficeApp lang={lang} />;
      case 'dz-notes':
        return (
          <div className="flex flex-col h-full p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="tabular-nums">{noteText.length} chars · {noteText.trim().split(/\s+/).filter(Boolean).length} words</span>
              <button
                onClick={() => {
                  setNoteSaved(true);
                  setTimeout(() => setNoteSaved(false), 1400);
                }}
                className="flex items-center gap-1 px-3 py-1 rounded bg-emerald-600 text-white hover:bg-emerald-700"
              >
                {noteSaved ? <Check className="w-3 h-3" /> : null}
                <span>{noteSaved ? (isAr ? 'تم الحفظ' : 'Saved') : (isAr ? 'حفظ محلياً' : 'Save Note')}</span>
              </button>
            </div>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="flex-1 w-full p-3 text-xs font-mono leading-relaxed rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-600 resize-none"
            />
          </div>
        );

      case 'dz-devbox':
        return (
          <div className="p-4 space-y-3 overflow-y-auto h-full">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr
                ? 'إدارة حاويات التوزيعات المعزولة (dzbox) دون تعديل النظام الأساسي.'
                : 'Manage rootless Linux distro containers (dzbox) without modifying the base OS.'}
            </p>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {boxes.map((b) => (
                <div key={b.id} className="flex items-center justify-between py-3">
                  <div>
                    <div className="text-sm font-semibold font-mono">{b.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {b.pkg} · {b.running ? (isAr ? 'يعمل' : 'Running') : (isAr ? 'متوقف' : 'Stopped')}
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setBoxes((prev) =>
                        prev.map((x) => (x.id === b.id ? { ...x, running: !x.running } : x))
                      )
                    }
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      b.running
                        ? 'border border-slate-300 dark:border-slate-700 hover:bg-rose-500/10 hover:text-rose-600'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    {b.running ? (isAr ? 'إيقاف' : 'Stop') : (isAr ? 'تشغيل' : 'Start')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'dz-netguard':
        return (
          <div className="p-4 space-y-3 overflow-y-auto h-full">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr ? 'قواعد جدار الحماية nftables للتطبيقات والحاويات.' : 'Interactive nftables firewall profile for Live USB and dzbox apps.'}
            </p>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {rules.map((r) => (
                <div key={r.id} className="flex items-center justify-between py-3">
                  <div>
                    <div className="text-sm font-medium">{r.label}</div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">{r.port}</div>
                  </div>
                  <button
                    onClick={() =>
                      setRules((prev) =>
                        prev.map((x) => (x.id === r.id ? { ...x, allowed: !x.allowed } : x))
                      )
                    }
                    className={`px-3 py-1 text-xs font-medium rounded-md ${
                      r.allowed
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {r.allowed ? 'Allow' : 'Block'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'dz-quran-reader':
        return (
          <div className="flex flex-col h-full p-5 space-y-4 overflow-y-auto">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {QURAN_SURAHS.map((s, idx) => (
                  <button
                    key={s.name}
                    onClick={() => setSurahIdx(idx)}
                    className={`px-3 py-1 text-xs font-medium rounded-md ${
                      surahIdx === idx
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500">Aa</span>
                <input
                  type="range"
                  min={16}
                  max={34}
                  value={quranSize}
                  onChange={(e) => setQuranSize(Number(e.target.value))}
                  className="w-24 accent-emerald-600"
                />
              </div>
            </div>
            <div
              dir="rtl"
              style={{ fontSize: quranSize }}
              className="flex-1 p-6 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 leading-[2.2] text-center font-medium text-slate-900 dark:text-slate-100"
            >
              {QURAN_SURAHS[surahIdx].verses}
            </div>
          </div>
        );

      case 'dz-media-deck':
      case 'dz-podcast-fm': {
        const track = MEDIA_TRACKS[trackIdx];
        return (
          <div className="p-5 flex flex-col justify-between h-full space-y-4">
            <div className="space-y-1">
              <div className="text-base font-semibold">{track.title}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {track.artist} · <span className="font-mono tabular-nums">{track.duration}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setTrackIdx((i) => (i - 1 + MEDIA_TRACKS.length) % MEDIA_TRACKS.length)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsPlaying((v) => !v)}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-2 text-xs font-medium"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? (isAr ? 'إيقاف مؤقت' : 'Pause') : (isAr ? 'تشغيل' : 'Play')}</span>
              </button>
              <button
                onClick={() => setTrackIdx((i) => (i + 1) % MEDIA_TRACKS.length)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 pt-2">
              {MEDIA_TRACKS.map((t, i) => (
                <button
                  key={t.title}
                  onClick={() => {
                    setTrackIdx(i);
                    setIsPlaying(true);
                  }}
                  className={`w-full flex items-center justify-between py-2.5 px-2 text-left text-xs rounded ${
                    i === trackIdx ? 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-300 font-medium' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <span>{t.title}</span>
                  <span className="font-mono tabular-nums text-slate-500">{t.duration}</span>
                </button>
              ))}
            </div>
          </div>
        );
      }

      case 'dz-science-calc':
        return (
          <div className="p-5 space-y-4">
            <label className="block text-xs text-slate-500 dark:text-slate-400">
              {isAr ? 'أدخل تعبيراً رياضياً (يدعم sqrt, pi, ^)' : 'Enter math expression (supports sqrt, pi, ^)'}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                dir="ltr"
                value={calcInput}
                onChange={(e) => setCalcInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && evaluateCalc()}
                className="flex-1 px-3 py-2 text-sm font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-600"
              />
              <button
                onClick={evaluateCalc}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
              >
                =
              </button>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[11px] text-slate-500">Result</div>
              <div className="text-2xl font-mono font-semibold tabular-nums mt-1">{calcResult}</div>
            </div>
          </div>
        );

      case 'dz-paint-vector':
        return (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {['#059669', '#d97706', '#0284c7', '#e11d48', '#475569'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setPaintColor(c)}
                    style={{ backgroundColor: c }}
                    className={`w-6 h-6 rounded-full ${paintColor === c ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-white' : ''}`}
                    aria-label={c}
                  />
                ))}
              </div>
              <button
                onClick={() => setTiles([])}
                className="text-xs px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {isAr ? 'مسح' : 'Clear'}
              </button>
            </div>
            <div className="grid grid-cols-8 gap-1.5 max-w-[360px]">
              {Array.from({ length: 32 }).map((_, i) => {
                const active = tiles.includes(i);
                return (
                  <button
                    key={i}
                    onClick={() =>
                      setTiles((prev) =>
                        prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
                      )
                    }
                    style={{ backgroundColor: active ? paintColor : undefined }}
                    className={`aspect-square rounded border border-slate-200 dark:border-slate-700 transition-colors ${
                      active ? '' : 'bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        );

      case 'dz-pdf-studio':
        return (
          <div className="p-5 flex flex-col h-full space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono">UniSysDz_Spec_v1.2.pdf · Page {pdfPage}/3</span>
              <div className="flex gap-1.5">
                {[1, 2, 3].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPdfPage(p)}
                    className={`px-2.5 py-1 rounded ${
                      pdfPage === p
                        ? 'bg-emerald-600 text-white'
                        : 'border border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 p-5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs leading-relaxed">
              {pdfPage === 1 && (
                <>
                  <h4 className="text-sm font-semibold">1. Independent Rust Architecture</h4>
                  <p>UniSysDz boots upstream Linux 6.12 LTS directly into unisysdz-init (PID 1 in pure Rust) and Smithay Wayland.</p>
                </>
              )}
              {pdfPage === 2 && (
                <>
                  <h4 className="text-sm font-semibold">2. Universal Linux Compatibility</h4>
                  <p>Dual-ABI musl + glibc 2.40 runtime and rootless dzbox containers let you run .deb, .rpm, Arch, Alpine, Flatpak, AppImage, and Snap apps.</p>
                </>
              )}
              {pdfPage === 3 && (
                <>
                  <h4 className="text-sm font-semibold">3. External GitHub App Library</h4>
                  <p>Third-party applications live outside the base ISO in unisysdz-apps and are installed on demand into /mnt/usb-persist.</p>
                </>
              )}
            </div>
          </div>
        );

      case 'dz-remote-ssh':
        return (
          <div className="p-4 space-y-3 h-full flex flex-col">
            <div className="flex gap-2">
              <input
                type="text"
                dir="ltr"
                value={sshHost}
                onChange={(e) => setSshHost(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs font-mono rounded bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
              />
              <button
                onClick={() => setSshConnected((v) => !v)}
                className={`px-3 py-1.5 text-xs font-medium rounded ${
                  sshConnected ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                }`}
              >
                {sshConnected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
            <pre dir="ltr" className="flex-1 p-3 rounded-lg bg-slate-950 text-emerald-400 font-mono text-[11px] overflow-auto">
              {sshConnected
                ? `ssh live@${sshHost}\nAuthenticated via Ed25519 key\nLinux 6.12.0-unisysdz x86_64\nLast login: Mon Dec 21 11:28:04 2026\nlive@${sshHost}:~$ uname -sro\nGNU/Linux 6.12.0-unisysdz`
                : `Ready to connect to ${sshHost}:22\nSelect Connect to preview an encrypted Ed25519 SSH session.`}
            </pre>
          </div>
        );

      case 'dz-chess-engine':
        return (
          <div className="p-4 flex flex-col items-center space-y-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {isAr ? 'اضغط على أي قطعة ثم مربع الوجهة لتحريكها' : 'Click any piece then a target square to move'}
            </div>
            <div className="grid grid-cols-8 border border-slate-400 dark:border-slate-600 rounded overflow-hidden">
              {board.map((row, r) =>
                row.map((cell, c) => {
                  const isDark = (r + c) % 2 === 1;
                  const isSel = selectedSq && selectedSq[0] === r && selectedSq[1] === c;
                  return (
                    <button
                      key={`${r}-${c}`}
                      onClick={() => {
                        if (!selectedSq) {
                          if (cell) setSelectedSq([r, c]);
                        } else {
                          const [sr, sc] = selectedSq;
                          if (sr === r && sc === c) {
                            setSelectedSq(null);
                            return;
                          }
                          const next = board.map((line) => [...line]);
                          next[r][c] = next[sr][sc];
                          next[sr][sc] = '';
                          setBoard(next);
                          setSelectedSq(null);
                        }
                      }}
                      className={`w-9 h-9 flex items-center justify-center text-xl leading-none ${
                        isSel
                          ? 'bg-emerald-500/60'
                          : isDark
                          ? 'bg-slate-600/70 dark:bg-slate-700'
                          : 'bg-slate-100 dark:bg-slate-300/80'
                      }`}
                    >
                      <span className={cell && cell === cell.toUpperCase() ? 'text-slate-950' : 'text-slate-900'}>
                        {cell ? PIECE_GLYPHS[cell] : ''}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        );

      default:
        return (
          <div className="p-5 space-y-4">
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {isAr ? app.descriptionAr : app.descriptionEn}
            </p>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1 text-xs font-mono">
              <div>Package: {app.assetFile}</div>
              <div>Format: {app.format} · Size: {app.sizeMb} MB</div>
              <div>License: {app.license} · Version: v{app.version}</div>
              <div className="truncate text-slate-500">SHA-256: {app.sha256}</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-semibold">{isAr ? 'الصلاحيات المصرّح بها' : 'Declared Permissions'}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {app.permissions.join(' · ')}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      {/* Top App Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
        <div className="flex items-center gap-2 min-w-0">
          {renderIcon()}
          <div className="min-w-0">
            <div className="text-xs font-semibold truncate">{app.name}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
              v{app.version} · {app.format} · {isAr ? 'مثبت مؤقتاً من GitHub' : 'Temporary GitHub Install'}
            </div>
          </div>
        </div>
        <button
          onClick={() => onUninstall(app.id)}
          className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded border border-rose-500/40 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 shrink-0"
        >
          <Trash2 className="w-3 h-3" />
          <span>{isAr ? 'إزالة مؤقتة' : 'Remove'}</span>
        </button>
      </div>

      {/* Main App Content */}
      <div className="flex-1 min-h-0 overflow-hidden">{renderBody()}</div>

      {/* Subtle Footer */}
      <div className="px-4 py-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate bg-slate-50/50 dark:bg-slate-950/40">
        Source: unisysdz-apps/{app.manifestPath} · /mnt/usb-persist
      </div>
    </div>
  );
};
