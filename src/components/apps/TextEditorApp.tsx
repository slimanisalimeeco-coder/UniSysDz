import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { Language, VfsNode } from '../../types/os';

interface TextEditorAppProps {
  lang: Language;
  vfs: VfsNode[];
  fileId?: string;
  onSaveFile: (fileId: string, content: string) => void;
}

export const TextEditorApp: React.FC<TextEditorAppProps> = ({
  lang,
  vfs,
  fileId,
  onSaveFile,
}) => {
  const editableFiles = vfs.filter((n) => n.type === 'file' && !n.inTrash && !n.readonly);
  const [activeId, setActiveId] = useState<string>(
    fileId && editableFiles.some((f) => f.id === fileId)
      ? fileId
      : editableFiles[0]?.id || ''
  );

  const activeFile = editableFiles.find((f) => f.id === activeId);
  const [draft, setDraft] = useState(activeFile?.content || '');
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    if (fileId && editableFiles.some((f) => f.id === fileId)) {
      setActiveId(fileId);
    }
  }, [fileId]);

  useEffect(() => {
    const found = editableFiles.find((f) => f.id === activeId);
    setDraft(found?.content || '');
  }, [activeId]);

  const handleSave = () => {
    if (!activeId) return;
    onSaveFile(activeId, draft);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 1800);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <div className="flex items-center justify-between gap-3 px-3 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="flex items-center gap-2">
          <select
            value={activeId}
            onChange={(e) => setActiveId(e.target.value)}
            className="px-2.5 py-1 text-xs rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
          >
            {editableFiles.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
          <span className="text-[11px] text-slate-500">
            {savedFeedback
              ? lang === 'ar'
                ? 'تم الحفظ على USB'
                : 'Saved to USB Persist'
              : `${draft.length} chars`}
          </span>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md bg-amber-600 text-white hover:bg-amber-700"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'حفظ' : 'Save'}</span>
        </button>
      </div>

      <textarea
        dir="ltr"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        className="flex-1 w-full p-4 font-mono text-xs leading-relaxed bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 resize-none focus:outline-none"
        spellCheck={false}
      />
    </div>
  );
};
