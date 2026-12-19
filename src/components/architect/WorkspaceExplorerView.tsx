import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, Folder } from 'lucide-react';
import { REPO_FILES } from '../../data/rustlinuxRepo';
import { Language, RepoFile } from '../../types/os';

interface WorkspaceExplorerViewProps {
  lang: Language;
  onDownloadStarterKit: () => void;
}

const REPO_FOLDERS = [
  'init/',
  'compositor/',
  'boot/',
  'kernel-config/',
  'system/',
  'services/',
  'desktop/',
  'shell/',
  'window-manager/',
  'file-manager/',
  'settings/',
  'applications/',
  'security/',
  'package-manager/',
  'compat/',
  'installer/',
  'live-usb/',
  'themes/',
  'scripts/',
  'tests/',
  'documentation/',
  'build/',
];

export const WorkspaceExplorerView: React.FC<WorkspaceExplorerViewProps> = ({
  lang,
  onDownloadStarterKit,
}) => {
  const isAr = lang === 'ar';
  const [selectedFile, setSelectedFile] = useState<RepoFile>(REPO_FILES[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectedFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const handleDownloadSingle = () => {
    const blob = new Blob([selectedFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = selectedFile.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-[calc(100vh-57px)] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="text-2xl font-semibold">
              {isAr ? 'هيكل مشروع Cargo Workspace وملفات النظام' : 'UniSysDz Cargo Workspace & Source Tree'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isAr
                ? 'الكود الفعلي لمشرف الإقلاع PID 1 ومؤلف Smithay ومدير الحزم dzpkg وبناء SquashFS ISO المستقل.'
                : 'Standalone Rust workspace for PID 1 init, Smithay Wayland compositor, dzpkg, GRUB UEFI/BIOS, and SquashFS ISO scripts.'}
            </p>
          </div>
          <button
            onClick={onDownloadStarterKit}
            className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-amber-600 text-white hover:bg-amber-700 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isAr ? 'تنزيل سكربت تهيئة المشروع (.sh)' : 'Download Bootstrap Script (.sh)'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Tree */}
          <aside className="lg:col-span-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
            <div>
              <div className="text-xs font-semibold mb-2">
                {isAr ? 'ملفات الكود الجاهزة' : 'Implemented Workspace Files'}
              </div>
              <div className="space-y-1">
                {REPO_FILES.map((file) => {
                  const active = selectedFile.path === file.path;
                  return (
                    <button
                      key={file.path}
                      onClick={() => setSelectedFile(file)}
                      dir="ltr"
                      className={`w-full flex items-center gap-2 px-2.5 py-2 text-xs font-mono rounded-md text-left transition-colors ${
                        active
                          ? 'bg-amber-600 text-white font-medium'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{file.path}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold mb-2">
                {isAr ? 'بنية المجلدات المعيارية (unisysdz/)' : 'Modular Directory Map (unisysdz/)'}
              </div>
              <div dir="ltr" className="grid grid-cols-2 gap-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {REPO_FOLDERS.map((folder) => (
                  <div key={folder} className="flex items-center gap-1.5 py-0.5">
                    <Folder className="w-3 h-3 text-amber-600/80 shrink-0" />
                    <span className="truncate">{folder}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Code Viewer */}
          <div className="lg:col-span-8 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-100/80 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-0">
                <div dir="ltr" className="text-xs font-mono font-semibold truncate">
                  unisysdz/{selectedFile.path}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr ? selectedFile.summaryAr : selectedFile.summaryEn}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-200/60 dark:hover:bg-slate-800"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
                </button>
                <button
                  onClick={handleDownloadSingle}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تحميل' : 'Save File'}</span>
                </button>
              </div>
            </div>

            <pre
              dir="ltr"
              className="p-5 overflow-x-auto bg-slate-950 text-slate-200 font-mono text-xs leading-relaxed max-h-[600px]"
            >
              <code>{selectedFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
