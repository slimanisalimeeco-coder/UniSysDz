import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  FileText,
  Folder,
  FolderPlus,
  HardDrive,
  Home,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Usb,
  X,
} from 'lucide-react';
import { Language, VfsNode } from '../../types/os';

interface FileManagerAppProps {
  lang: Language;
  vfs: VfsNode[];
  initialFolderId?: string;
  onCreateNode: (parentId: string, name: string, type: 'folder' | 'file') => void;
  onTrashNode: (id: string) => void;
  onRestoreNode: (id: string) => void;
  onEmptyTrash: () => void;
  onOpenFile: (fileId: string) => void;
}

interface TabState {
  id: string;
  folderId: string;
  isTrash?: boolean;
}

export const FileManagerApp: React.FC<FileManagerAppProps> = ({
  lang,
  vfs,
  initialFolderId = 'user',
  onCreateNode,
  onTrashNode,
  onRestoreNode,
  onEmptyTrash,
  onOpenFile,
}) => {
  const [tabs, setTabs] = useState<TabState[]>([
    {
      id: 'tab-1',
      folderId: initialFolderId === 'trash' ? 'user' : initialFolderId,
      isTrash: initialFolderId === 'trash',
    },
  ]);
  const [activeTabId, setActiveTabId] = useState('tab-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [creatingType, setCreatingType] = useState<'folder' | 'file' | null>(null);
  const [newName, setNewName] = useState('');

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const getTabTitle = (tab: TabState) => {
    if (tab.isTrash) return lang === 'ar' ? 'سلة المحذوفات' : 'Recycle Bin';
    const node = vfs.find((n) => n.id === tab.folderId);
    return node ? node.name : 'Files';
  };

  const navigateTab = (folderId: string, isTrash = false) => {
    setTabs((prev) =>
      prev.map((t) => (t.id === activeTab.id ? { ...t, folderId, isTrash } : t))
    );
    setSelectedId(null);
  };

  const addTab = () => {
    const newId = `tab-${Date.now()}`;
    setTabs((prev) => [...prev, { id: newId, folderId: 'user', isTrash: false }]);
    setActiveTabId(newId);
  };

  const closeTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length === 1) return;
    const remaining = tabs.filter((t) => t.id !== id);
    setTabs(remaining);
    if (activeTabId === id) {
      setActiveTabId(remaining[0].id);
    }
  };

  const breadcrumbs = useMemo(() => {
    if (activeTab.isTrash) return [];
    const chain: VfsNode[] = [];
    let current = vfs.find((n) => n.id === activeTab.folderId);
    while (current) {
      chain.unshift(current);
      current = current.parentId ? vfs.find((n) => n.id === current!.parentId) : undefined;
    }
    return chain;
  }, [vfs, activeTab]);

  const items = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (activeTab.isTrash) {
      return vfs.filter(
        (n) => n.inTrash && (!q || n.name.toLowerCase().includes(q))
      );
    }
    if (q) {
      return vfs.filter(
        (n) => !n.inTrash && n.id !== 'root' && n.name.toLowerCase().includes(q)
      );
    }
    return vfs
      .filter((n) => !n.inTrash && n.parentId === activeTab.folderId)
      .sort((a, b) => {
        if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
  }, [vfs, activeTab, searchQuery]);

  const selectedNode = vfs.find((n) => n.id === selectedId);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !creatingType) return;
    onCreateNode(activeTab.folderId, newName.trim(), creatingType);
    setNewName('');
    setCreatingType(null);
  };

  const formatBytes = (bytes?: number) => {
    if (!bytes) return '—';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  };

  const goUp = () => {
    if (activeTab.isTrash) {
      navigateTab('user', false);
      return;
    }
    const curr = vfs.find((n) => n.id === activeTab.folderId);
    if (curr?.parentId) {
      navigateTab(curr.parentId, false);
    }
  };

  const sidebarItems = [
    { id: 'user', label: lang === 'ar' ? 'الرئيسية (live)' : 'Home (live)', icon: Home, isTrash: false },
    { id: 'docs', label: lang === 'ar' ? 'المستندات' : 'Documents', icon: FileText, isTrash: false },
    { id: 'downloads', label: lang === 'ar' ? 'التنزيلات' : 'Downloads', icon: Folder, isTrash: false },
    { id: 'persist', label: lang === 'ar' ? 'تخزين USB الدائم' : 'USB Persist (/mnt)', icon: Usb, isTrash: false },
    { id: 'etc-rl', label: lang === 'ar' ? 'إعدادات النظام' : 'System (/etc)', icon: HardDrive, isTrash: false },
    { id: 'trash', label: lang === 'ar' ? 'سلة المحذوفات' : 'Recycle Bin', icon: Trash2, isTrash: true },
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 select-none">
      {/* Multi-Tab Strip */}
      <div className="flex items-center gap-1 px-2 pt-2 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTabId(tab.id)}
              className={`group flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-t-lg border-t border-x transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100'
                  : 'bg-transparent border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <span className="truncate max-w-[130px]">{getTabTitle(tab)}</span>
              {tabs.length > 1 && (
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => closeTab(tab.id, e)}
                  className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="w-3 h-3" />
                </span>
              )}
            </button>
          );
        })}
        <button
          onClick={addTab}
          title={lang === 'ar' ? 'تبويب جديد' : 'New Tab'}
          className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-800"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <button
            onClick={goUp}
            className="p-1.5 rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            title={lang === 'ar' ? 'للأعلى' : 'Up'}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs overflow-x-auto flex-1 min-w-[160px]">
            {activeTab.isTrash ? (
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {lang === 'ar' ? 'سلة المحذوفات' : 'Recycle Bin'}
              </span>
            ) : (
              breadcrumbs.map((bc, idx) => (
                <React.Fragment key={bc.id}>
                  {idx > 0 && <span className="text-slate-400">/</span>}
                  <button
                    onClick={() => navigateTab(bc.id, false)}
                    className="hover:underline text-slate-700 dark:text-slate-300 whitespace-nowrap"
                  >
                    {bc.name === '/' ? 'root' : bc.name}
                  </button>
                </React.Fragment>
              ))
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!activeTab.isTrash ? (
            <>
              <button
                onClick={() => setCreatingType('folder')}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <FolderPlus className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
                <span>{lang === 'ar' ? 'مجلد جديد' : 'New Folder'}</span>
              </button>
              <button
                onClick={() => setCreatingType('file')}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>{lang === 'ar' ? 'ملف نصي' : 'New File'}</span>
              </button>
            </>
          ) : (
            <button
              onClick={onEmptyTrash}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md bg-rose-600 text-white hover:bg-rose-700 whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'إفراغ السلة' : 'Empty Bin'}</span>
            </button>
          )}

          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'ar' ? 'بحث في الملفات...' : 'Search files...'}
              className="pl-8 pr-3 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-amber-600 w-40"
            />
          </div>
        </div>
      </div>

      {/* Create New Item Inline Bar */}
      {creatingType && (
        <form
          onSubmit={handleCreateSubmit}
          className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
        >
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {creatingType === 'folder'
              ? lang === 'ar'
                ? 'اسم المجلد:'
                : 'Folder name:'
              : lang === 'ar'
              ? 'اسم الملف:'
              : 'File name:'}
          </span>
          <input
            type="text"
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={creatingType === 'folder' ? 'Projects' : 'notes.txt'}
            className="px-2.5 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:border-amber-600"
          />
          <button
            type="submit"
            className="px-3 py-1 text-xs font-medium rounded bg-amber-600 text-white hover:bg-amber-700"
          >
            {lang === 'ar' ? 'إنشاء' : 'Create'}
          </button>
          <button
            type="button"
            onClick={() => {
              setCreatingType(null);
              setNewName('');
            }}
            className="px-2.5 py-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          >
            {lang === 'ar' ? 'إلغاء' : 'Cancel'}
          </button>
        </form>
      )}

      {/* Main Split View */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <aside className="w-48 shrink-0 border-r border-slate-200 dark:border-slate-800 p-2 space-y-0.5 bg-slate-50/70 dark:bg-slate-950/60 overflow-y-auto">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = item.isTrash
              ? activeTab.isTrash
              : !activeTab.isTrash && activeTab.folderId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateTab(item.id === 'trash' ? 'user' : item.id, item.isTrash)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-xs rounded-md transition-colors text-left ${
                  active
                    ? 'bg-slate-200/80 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/40 dark:hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 px-2.5 space-y-1 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="font-medium text-slate-700 dark:text-slate-300">
              {lang === 'ar' ? 'أقراص النظام' : 'Mounted Volumes'}
            </div>
            <div>USB Live · 1.8 GB RO</div>
            <div>USB Persist · 6.4 GB RW</div>
            <div>NVMe0n1 · Protected</div>
          </div>
        </aside>

        {/* File Table */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-500 dark:text-slate-400">
              <Folder className="w-10 h-10 mb-2 opacity-40" />
              <p className="text-sm font-medium">
                {activeTab.isTrash
                  ? lang === 'ar'
                    ? 'سلة المحذوفات فارغة'
                    : 'Recycle Bin is empty'
                  : lang === 'ar'
                  ? 'هذا المجلد فارغ'
                  : 'This folder is empty'}
              </p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-2 px-3 font-medium">{lang === 'ar' ? 'الاسم' : 'Name'}</th>
                  <th className="py-2 px-3 font-medium">{lang === 'ar' ? 'النوع' : 'Kind'}</th>
                  <th className="py-2 px-3 font-medium text-right">{lang === 'ar' ? 'الحجم' : 'Size'}</th>
                  <th className="py-2 px-3 font-medium text-right">{lang === 'ar' ? 'تاريخ التعديل' : 'Modified'}</th>
                  <th className="py-2 px-3 font-medium text-right">{lang === 'ar' ? 'إجراء' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {items.map((node) => {
                  const isSelected = selectedId === node.id;
                  return (
                    <tr
                      key={node.id}
                      onClick={() => setSelectedId(node.id)}
                      onDoubleClick={() => {
                        if (node.inTrash) return;
                        if (node.type === 'folder') navigateTab(node.id, false);
                        else onOpenFile(node.id);
                      }}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-amber-600/10 dark:bg-amber-500/15'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-2 px-3 flex items-center gap-2 font-medium text-slate-800 dark:text-slate-100">
                        {node.type === 'folder' ? (
                          <Folder className="w-4 h-4 text-amber-600 dark:text-amber-500 shrink-0" />
                        ) : (
                          <FileText className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                        )}
                        <span className="truncate">{node.name}</span>
                      </td>
                      <td className="py-2 px-3 text-slate-500 dark:text-slate-400">
                        {node.type === 'folder' ? 'Folder' : 'File'}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums text-slate-500 dark:text-slate-400">
                        {formatBytes(node.sizeBytes)}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums text-slate-500 dark:text-slate-400">
                        {node.modifiedAt}
                      </td>
                      <td className="py-2 px-3 text-right">
                        {node.inTrash ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onRestoreNode(node.id);
                            }}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>{lang === 'ar' ? 'استعادة' : 'Restore'}</span>
                          </button>
                        ) : (
                          !node.readonly &&
                          !['home', 'user', 'docs', 'downloads', 'pictures', 'mnt', 'persist', 'etc', 'etc-rl'].includes(node.id) && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onTrashNode(node.id);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-slate-500 hover:text-rose-600 hover:bg-rose-500/10"
                              title={lang === 'ar' ? 'نقل إلى السلة' : 'Move to Recycle Bin'}
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* File Preview Pane */}
        {selectedNode && selectedNode.type === 'file' && (
          <div className="w-64 shrink-0 border-l border-slate-200 dark:border-slate-800 p-3 bg-slate-50/50 dark:bg-slate-950/40 flex flex-col">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
              {selectedNode.name}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              {formatBytes(selectedNode.sizeBytes)} · {selectedNode.modifiedAt}
            </div>
            <pre className="mt-3 flex-1 overflow-auto p-2.5 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono text-[11px] leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap break-words">
              {selectedNode.content || '(empty file)'}
            </pre>
            {!selectedNode.readonly && !selectedNode.inTrash && (
              <button
                onClick={() => onOpenFile(selectedNode.id)}
                className="mt-2.5 w-full py-1.5 text-xs font-medium rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90"
              >
                {lang === 'ar' ? 'فتح في محرر النصوص' : 'Open in Text Editor'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
