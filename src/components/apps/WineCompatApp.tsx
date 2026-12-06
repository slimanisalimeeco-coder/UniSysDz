import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Cpu, Play, ShieldAlert } from 'lucide-react';
import { WINE_COMPAT_ENTRIES } from '../../data/osDefaults';
import { Language } from '../../types/os';

interface WineCompatAppProps {
  lang: Language;
}

export const WineCompatApp: React.FC<WineCompatAppProps> = ({ lang }) => {
  const [selectedLayer, setSelectedLayer] = useState<'All' | 'Wine 9.0' | 'Proton 9' | 'Bottles (DXVK)' | 'KVM/QEMU VM'>('All');
  const [exeInput, setExeInput] = useState('notepad-plus-plus-8.7-x64.exe');
  const [wizardStatus, setWizardStatus] = useState<string | null>(null);

  const filtered = WINE_COMPAT_ENTRIES.filter(
    (item) => selectedLayer === 'All' || item.layer === selectedLayer
  );

  const runCompatCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const lower = exeInput.toLowerCase();
    if (!lower.trim()) return;
    if (lower.includes('adobe') || lower.includes('valorant') || lower.includes('vanguard')) {
      setWizardStatus(
        lang === 'ar'
          ? 'غير متوافق عبر Wine: يتطلب تعريفات نواة Windows. استخدم KVM/QEMU Virtual Machine.'
          : 'Incompatible under Wine: requires Windows kernel drivers. Recommended path: KVM/QEMU VM.'
      );
    } else if (lower.includes('setup') || lower.includes('installer') || lower.includes('.exe')) {
      setWizardStatus(
        lang === 'ar'
          ? `جاهز للتشغيل داخل حاوية Bottles معزولة (Wine 9.0 + DXVK) دون المساس بملفات النظام.`
          : `Ready to launch in isolated Bottles prefix (Wine 9.0 + DXVK 2.4). Not native Windows execution.`
      );
    } else {
      setWizardStatus(
        lang === 'ar'
          ? 'يرجى تحديد ملف بصيغة .exe أو .msi للفحص.'
          : 'Please specify a .exe or .msi Windows installer file.'
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 overflow-y-auto p-5 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-base font-semibold">
            {lang === 'ar' ? 'طبقة التوافق الاختيارية (Wine / KVM)' : 'Optional Foreign Binary Compatibility'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            {lang === 'ar'
              ? 'UniSysDz نظام مستقل ولا يتبع أي نظام آخر، لكنه يوفر طبقة عزل اختيارية عبر Wine وBottles وKVM/QEMU لمن يحتاج تشغيل برامج خارجية.'
              : 'UniSysDz is an independent OS with native .dzpkg apps, while offering optional isolated Wine, Bottles, and KVM/QEMU containers for legacy external binaries.'}
          </p>
        </div>
      </div>

      {/* Windows App Wizard */}
      <form
        onSubmit={runCompatCheck}
        className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3"
      >
        <div className="text-xs font-semibold">
          {lang === 'ar' ? 'فحص وتثبيت ملف .exe' : 'Windows Application Installation Wizard'}
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={exeInput}
            onChange={(e) => setExeInput(e.target.value)}
            placeholder="installer.exe"
            className="flex-1 min-w-[200px] px-3 py-1.5 text-xs font-mono rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-amber-600"
          />
          <button
            type="submit"
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium rounded-md bg-amber-600 text-white hover:bg-amber-700 whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'فحص التوافق' : 'Inspect & Prepare Prefix'}</span>
          </button>
        </div>
        {wizardStatus && (
          <div className="text-xs text-slate-700 dark:text-slate-200 pt-1 font-medium">
            {wizardStatus}
          </div>
        )}
      </form>

      {/* Layer Filters */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit overflow-x-auto">
        {(['All', 'Wine 9.0', 'Proton 9', 'Bottles (DXVK)', 'KVM/QEMU VM'] as const).map((layer) => (
          <button
            key={layer}
            onClick={() => setSelectedLayer(layer)}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              selectedLayer === layer
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {layer}
          </button>
        ))}
      </div>

      {/* Compatibility Matrix */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500">
            <tr>
              <th className="py-2.5 px-3 font-medium">{lang === 'ar' ? 'التطبيق' : 'Application'}</th>
              <th className="py-2.5 px-3 font-medium">{lang === 'ar' ? 'الطبقة' : 'Runtime Layer'}</th>
              <th className="py-2.5 px-3 font-medium">{lang === 'ar' ? 'التصنيف' : 'Status'}</th>
              <th className="py-2.5 px-3 font-medium">{lang === 'ar' ? 'ملاحظات تقنية' : 'Technical Notes'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.map((entry) => (
              <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td className="py-3 px-3 font-medium">
                  <div>{entry.appName}</div>
                  <div className="text-[11px] text-slate-500">{entry.category}</div>
                </td>
                <td className="py-3 px-3 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                  {entry.layer}
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`inline-flex items-center gap-1 font-medium ${
                      entry.tier === 'Platinum' || entry.tier === 'Gold'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : entry.tier === 'Silver'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {entry.tier === 'Incompatible' ? (
                      <ShieldAlert className="w-3.5 h-3.5" />
                    ) : entry.tier === 'Silver' ? (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    <span>{entry.tier}</span>
                  </span>
                </td>
                <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                  {lang === 'ar' ? entry.notesAr : entry.notesEn}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* KVM/QEMU note */}
      <div className="flex items-center gap-3 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
        <Cpu className="w-4 h-4 text-amber-600 shrink-0" />
        <span>
          {lang === 'ar'
            ? 'دعم KVM/QEMU المدمج يتيح تشغيل Windows 11 في آلة افتراضية مع تمرير USB على المعالجات الداعمة لـ VT-x / AMD-V.'
            : 'Integrated KVM/QEMU profile supports hardware-accelerated Windows virtual machines with USB passthrough on Intel VT-x / AMD-V CPUs.'}
        </span>
      </div>
    </div>
  );
};
