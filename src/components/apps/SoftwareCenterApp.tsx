import React, { useMemo, useState } from 'react';
import { Check, Download, Search, Shield, Trash2 } from 'lucide-react';
import { Language, SoftwarePackage } from '../../types/os';

interface SoftwareCenterAppProps {
  lang: Language;
  packages: SoftwarePackage[];
  onToggleInstall: (pkgId: string) => void;
}

const CATEGORIES: ('All' | SoftwarePackage['category'])[] = [
  'All',
  'Productivity',
  'Security',
  'Compatibility',
  'Development',
  'Media',
  'Utilities',
];

export const SoftwareCenterApp: React.FC<SoftwareCenterAppProps> = ({
  lang,
  packages,
  onToggleInstall,
}) => {
  const [category, setCategory] = useState<'All' | SoftwarePackage['category']>('All');
  const [query, setQuery] = useState('');
  const [selectedPkgId, setSelectedPkgId] = useState<string>(packages[0]?.id || '');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return packages.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.descriptionEn.toLowerCase().includes(q) ||
        p.descriptionAr.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [packages, category, query]);

  const selectedPkg = packages.find((p) => p.id === selectedPkgId) || filtered[0];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      {/* Header & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-sm font-semibold">
            {lang === 'ar' ? 'مركز برامج UniSysDz' : 'UniSysDz Software Center'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Native (.dzpkg) · Flatpak Sandboxes · Rust Crates
          </p>
        </div>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'ar' ? 'ابحث عن تطبيق...' : 'Search applications...'}
            className="pl-8 pr-3 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-amber-600 w-56"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/70 dark:bg-slate-950/50">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              category === cat
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Split List + Inspector */}
      <div className="flex flex-1 min-h-0">
        <div className="flex-1 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800">
          {filtered.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => setSelectedPkgId(pkg.id)}
              className={`flex items-center justify-between gap-4 px-4 py-3 cursor-pointer transition-colors ${
                selectedPkg?.id === pkg.id
                  ? 'bg-amber-600/10 dark:bg-amber-500/10'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }`}
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">{pkg.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {pkg.publisher} · {pkg.format} · <span className="tabular-nums">{pkg.sizeMb} MB</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-1">
                  {lang === 'ar' ? pkg.descriptionAr : pkg.descriptionEn}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleInstall(pkg.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md shrink-0 whitespace-nowrap transition-colors ${
                  pkg.installed
                    ? 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-500/10 hover:text-rose-600'
                    : 'bg-amber-600 text-white hover:bg-amber-700'
                }`}
              >
                {pkg.installed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'مثبت' : 'Installed'}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'تثبيت' : 'Install'}</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {selectedPkg && (
          <div className="w-72 shrink-0 border-l border-slate-200 dark:border-slate-800 p-4 overflow-y-auto bg-slate-50/40 dark:bg-slate-950/40 space-y-4">
            <div>
              <h3 className="text-sm font-semibold">{selectedPkg.name}</h3>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                v{selectedPkg.version} · {selectedPkg.format} · {selectedPkg.sizeMb} MB
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {lang === 'ar' ? selectedPkg.descriptionAr : selectedPkg.descriptionEn}
            </p>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === 'ar' ? 'صلاحيات العزل الأمني' : 'Sandbox Permissions'}</span>
              </div>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {selectedPkg.permissions.map((perm) => (
                  <li key={perm} className="py-1 border-b border-slate-200/60 dark:border-slate-800/60 last:border-0">
                    {perm}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onToggleInstall(selectedPkg.id)}
              className={`w-full flex items-center justify-center gap-2 py-2 text-xs font-medium rounded-md transition-colors ${
                selectedPkg.installed
                  ? 'border border-rose-500/40 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10'
                  : 'bg-amber-600 text-white hover:bg-amber-700'
              }`}
            >
              {selectedPkg.installed ? (
                <>
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'إزالة التطبيق' : 'Uninstall'}</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'تثبيت الآن' : 'Install Package'}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
