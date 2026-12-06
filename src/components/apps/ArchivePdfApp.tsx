import React, { useState } from 'react';
import { Archive, FileText, PackagePlus } from 'lucide-react';
import { Language, VfsNode } from '../../types/os';

interface ArchivePdfAppProps {
  lang: Language;
  vfs: VfsNode[];
  onCreateArchive: (archiveName: string, fileNames: string[]) => void;
}

export const ArchivePdfApp: React.FC<ArchivePdfAppProps> = ({
  lang,
  vfs,
  onCreateArchive,
}) => {
  const isAr = lang === 'ar';
  const [mode, setMode] = useState<'pdf' | 'archive'>('pdf');

  const docs = vfs.filter(
    (n) =>
      !n.inTrash &&
      n.type === 'file' &&
      (n.name.endsWith('.pdf') || n.name.endsWith('.md') || n.name.endsWith('.txt'))
  );
  const [selectedDocId, setSelectedDocId] = useState<string>(
    docs.find((d) => d.name.endsWith('.pdf'))?.id || docs[0]?.id || ''
  );

  const archivableFiles = vfs.filter((n) => !n.inTrash && n.type === 'file');
  const [checkedIds, setCheckedIds] = useState<string[]>(
    archivableFiles.slice(0, 2).map((f) => f.id)
  );
  const [archiveName, setArchiveName] = useState('unisysdz-backup.tar.zst');
  const [archiveDone, setArchiveDone] = useState(false);

  const activeDoc = docs.find((d) => d.id === selectedDocId) || docs[0];

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleBuildArchive = (e: React.FormEvent) => {
    e.preventDefault();
    if (!archiveName.trim() || checkedIds.length === 0) return;
    const names = archivableFiles
      .filter((f) => checkedIds.includes(f.id))
      .map((f) => f.name);
    onCreateArchive(archiveName.trim(), names);
    setArchiveDone(true);
    setTimeout(() => setArchiveDone(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      {/* Mode Switch */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800">
          <button
            onClick={() => setMode('pdf')}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              mode === 'pdf'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{isAr ? 'عارض PDF والوثائق' : 'PDF & Document Viewer'}</span>
          </button>
          <button
            onClick={() => setMode('archive')}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              mode === 'archive'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Archive className="w-3.5 h-3.5" />
            <span>{isAr ? 'مدير الأرشيف (tar.zst / zip)' : 'Archive Manager'}</span>
          </button>
        </div>
      </div>

      {mode === 'pdf' ? (
        <div className="flex flex-1 min-h-0">
          <aside className="w-52 shrink-0 border-r border-slate-200 dark:border-slate-800 p-2 space-y-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/40">
            {docs.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedDocId(d.id)}
                className={`w-full flex items-center gap-2 px-2.5 py-2 text-xs rounded-md text-left ${
                  activeDoc?.id === d.id
                    ? 'bg-emerald-600 text-white font-medium'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{d.name}</span>
              </button>
            ))}
          </aside>

          <div className="flex-1 overflow-y-auto p-6 bg-slate-100 dark:bg-slate-950">
            {activeDoc ? (
              <div className="max-w-xl mx-auto p-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                    {activeDoc.name}
                  </span>
                  <span>Page 1 / 1</span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeDoc.content}
                </pre>
              </div>
            ) : (
              <div className="text-xs text-slate-500">No documents found.</div>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleBuildArchive} className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold">
                {isAr ? 'ضغط وأرشفة الملفات' : 'Create Compressed Archive'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'اختر الملفات المراد ضغطها وحفظها في /home/live/Downloads'
                  : 'Select files to compress into /home/live/Downloads using zstd / zip'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={archiveName}
                onChange={(e) => setArchiveName(e.target.value)}
                className="px-3 py-1.5 text-xs font-mono rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
              />
              <button
                type="submit"
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <PackagePlus className="w-3.5 h-3.5" />
                <span>{isAr ? 'إنشاء الأرشيف' : 'Compress Archive'}</span>
              </button>
            </div>
          </div>

          {archiveDone && (
            <div className="px-3 py-2 text-xs rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
              {isAr
                ? `تم إنشاء الأرشيف ${archiveName} في مجلد Downloads.`
                : `Created ${archiveName} in /home/live/Downloads.`}
            </div>
          )}

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
            {archivableFiles.map((file) => (
              <label
                key={file.id}
                className="flex items-center justify-between px-3.5 py-2.5 text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40"
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checkedIds.includes(file.id)}
                    onChange={() => toggleCheck(file.id)}
                    className="accent-emerald-600"
                  />
                  <span className="font-medium">{file.name}</span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  {file.sizeBytes ? `${Math.round(file.sizeBytes / 1024)} KB` : '—'}
                </span>
              </label>
            ))}
          </div>
        </form>
      )}
    </div>
  );
};
