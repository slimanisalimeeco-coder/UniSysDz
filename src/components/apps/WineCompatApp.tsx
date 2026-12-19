import React, { useState } from 'react';
import {
  AlertTriangle,
  Box,
  Check,
  CheckCircle2,
  Cpu,
  Layers,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { LINUX_DISTRO_COMPAT, WINE_COMPAT_ENTRIES } from '../../data/osDefaults';
import { Language } from '../../types/os';

interface WineCompatAppProps {
  lang: Language;
}

type CompatTab = 'linux' | 'windows';

export const WineCompatApp: React.FC<WineCompatAppProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<CompatTab>('linux');
  const [selectedLayer, setSelectedLayer] = useState<
    'All' | 'Wine 9.0' | 'Proton 9' | 'Bottles (DXVK)' | 'KVM/QEMU VM'
  >('All');

  const [enabledBridges, setEnabledBridges] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(LINUX_DISTRO_COMPAT.map((d) => [d.id, d.defaultEnabled]))
  );

  const [pkgInput, setPkgInput] = useState('obs-studio_30.2_amd64.deb');
  const [pkgResult, setPkgResult] = useState<{
    mode: string;
    command: string;
    note: string;
  } | null>(null);

  const [exeInput, setExeInput] = useState('notepad-plus-plus-8.7-x64.exe');
  const [wizardStatus, setWizardStatus] = useState<string | null>(null);

  const toggleBridge = (id: string) => {
    setEnabledBridges((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const inspectLinuxPackage = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = pkgInput.trim();
    const lower = raw.toLowerCase();
    if (!raw) return;

    if (lower.endsWith('.deb')) {
      setPkgResult({
        mode: 'Debian / Ubuntu (.deb) · glibc + FHS 3.0',
        command: `dzpkg import-deb "${raw}" && dzpkg run --bridge ubuntu`,
        note: isAr
          ? 'سيتم فك حزمة .deb في طبقة متوافقة مع Debian/Ubuntu مع تمرير Wayland وPipeWire وربط أيقونة التطبيق تلقائياً.'
          : 'Unpacks .deb inside the FHS 3.0 + glibc compatibility prefix and exports the desktop launcher entry.',
      });
    } else if (lower.endsWith('.rpm')) {
      setPkgResult({
        mode: 'Fedora / RHEL / openSUSE (.rpm) · glibc 2.40',
        command: `dzpkg import-rpm "${raw}" && dzbox enter fedora`,
        note: isAr
          ? 'متوافق مباشرة مع حزم Fedora وRHEL وAlmaLinux وopenSUSE عبر جسر RPM المعزول.'
          : 'Runs RPM binaries with host Vulkan/Mesa graphics and PipeWire audio passthrough.',
      });
    } else if (lower.endsWith('.pkg.tar.zst') || lower.endsWith('.pkg.tar.xz')) {
      setPkgResult({
        mode: 'Arch Linux / Manjaro (.pkg.tar.zst)',
        command: `dzpkg import-arch "${raw}" && dzbox enter arch`,
        note: isAr
          ? 'يدعم حزم pacman وAUR دون التأثير على مكتبات نواة UniSysDz الأساسية.'
          : 'Integrates rolling-release Arch packages cleanly without mutating UniSysDz core libraries.',
      });
    } else if (lower.endsWith('.apk')) {
      setPkgResult({
        mode: 'Alpine Linux (.apk) · Native musl ABI',
        command: `dzpkg import-apk "${raw}"`,
        note: isAr
          ? 'متوافق أصلياً مع مكتبة musl في UniSysDz بسرعة فائقة ودون أي طبقة ترجمة.'
          : 'Executes natively on UniSysDz musl libc with zero runtime translation overhead.',
      });
    } else if (lower.endsWith('.appimage')) {
      setPkgResult({
        mode: 'Universal AppImage (FUSE)',
        command: `chmod +x "${raw}" && dzpkg integrate "${raw}"`,
        note: isAr
          ? 'يعمل مباشرة دون تثبيت مع إضافة اختصار تلقائي في قائمة ابدأ.'
          : 'Mounts via FUSE and registers directly in the UniSysDz application launcher.',
      });
    } else if (lower.endsWith('.flatpak') || lower.endsWith('.flatpakref')) {
      setPkgResult({
        mode: 'Flatpak Universal Sandbox',
        command: `flatpak install --user "${raw}"`,
        note: isAr
          ? 'يثبت داخل بيئة Flatpak المعزولة مع فحص الصلاحيات مسبقاً.'
          : 'Installs inside a sandboxed Flatpak runtime with strict filesystem and audio permissions.',
      });
    } else if (lower.endsWith('.snap')) {
      setPkgResult({
        mode: 'Snap Universal Package (snapd bridge)',
        command: `dzpkg snap install "${raw}"`,
        note: isAr
          ? 'يعمل عبر جسر snapd الاختياري في مساحة المستخدم.'
          : 'Executed inside the optional userspace snapd compatibility bridge.',
      });
    } else if (lower.startsWith('nixpkgs#') || lower.endsWith('.nix')) {
      setPkgResult({
        mode: 'NixOS / nixpkgs Reproducible Store',
        command: `nix profile install "${raw}"`,
        note: isAr
          ? 'يثبت الحزمة بشكل قابل لإعادة الإنتاج تحت المسار /nix/store.'
          : 'Deploys reproducibly under /nix/store without colliding with host packages.',
      });
    } else {
      setPkgResult({
        mode: 'Auto-Detect / Source Build',
        command: `dzpkg install --auto "${raw}"`,
        note: isAr
          ? 'أدخل ملفاً بصيغة .deb أو .rpm أو .pkg.tar.zst أو .apk أو .AppImage أو .flatpak أو .snap أو nixpkgs#pkg.'
          : 'Supported extensions: .deb, .rpm, .pkg.tar.zst, .apk, .AppImage, .flatpak, .snap, or nixpkgs#<name>.',
      });
    }
  };

  const runCompatCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const lower = exeInput.toLowerCase();
    if (!lower.trim()) return;
    if (lower.includes('adobe') || lower.includes('valorant') || lower.includes('vanguard')) {
      setWizardStatus(
        isAr
          ? 'غير متوافق عبر Wine: يتطلب تعريفات نواة Windows. استخدم KVM/QEMU Virtual Machine.'
          : 'Incompatible under Wine: requires Windows kernel drivers. Recommended path: KVM/QEMU VM.'
      );
    } else if (lower.includes('setup') || lower.includes('installer') || lower.includes('.exe')) {
      setWizardStatus(
        isAr
          ? 'جاهز للتشغيل داخل حاوية Bottles معزولة (Wine 9.0 + DXVK) دون المساس بملفات النظام.'
          : 'Ready to launch in isolated Bottles prefix (Wine 9.0 + DXVK 2.4). Not native Windows execution.'
      );
    } else {
      setWizardStatus(
        isAr
          ? 'يرجى تحديد ملف بصيغة .exe أو .msi للفحص.'
          : 'Please specify a .exe or .msi Windows installer file.'
      );
    }
  };

  const filteredWine = WINE_COMPAT_ENTRIES.filter(
    (item) => selectedLayer === 'All' || item.layer === selectedLayer
  );

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 overflow-y-auto p-5 space-y-5">
      {/* Header + Primary Tab Switch */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-base font-semibold">
            {isAr
              ? 'مركز التوافق الشامل (جميع توزيعات وبرامج Linux)'
              : 'Universal Linux Compatibility Hub'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            {isAr
              ? 'يظل UniSysDz نظاماً مستقلاً بالكامل، لكنه يوفر طبقة توافق مزدوجة (musl + glibc و FHS 3.0 وحاويات dzbox) لتشغيل جميع برامج وحزم توزيعات Linux الأساسية بالإضافة إلى Wine/KVM.'
              : 'UniSysDz remains an independent OS while offering a built-in dual-ABI (musl + glibc), FHS 3.0, and dzbox layer to run packages from every major Linux distribution alongside Wine/KVM.'}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0">
          <button
            onClick={() => setActiveTab('linux')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'linux'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isAr ? 'توزيعات Linux' : 'Linux Distros & Packages'}</span>
          </button>
          <button
            onClick={() => setActiveTab('windows')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'windows'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            <span>{isAr ? 'Wine / KVM' : 'Windows (Wine / KVM)'}</span>
          </button>
        </div>
      </div>

      {activeTab === 'linux' ? (
        <div className="space-y-5">
          {/* Universal Package Inspector */}
          <form
            onSubmit={inspectLinuxPackage}
            className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3"
          >
            <div className="text-xs font-semibold">
              {isAr
                ? 'محلل ومثبت جميع صيغ حزم Linux'
                : 'Universal Linux Package Installer (.deb · .rpm · .pkg.tar.zst · .apk · AppImage · Flatpak · Snap · Nix)'}
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                dir="ltr"
                value={pkgInput}
                onChange={(e) => setPkgInput(e.target.value)}
                placeholder="app.deb / app.rpm / pkg.tar.zst / app.AppImage"
                className="flex-1 min-w-[220px] px-3 py-1.5 text-xs font-mono rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-amber-600"
              />
              <button
                type="submit"
                className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700 whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{isAr ? 'تحليل وتجهيز التثبيت' : 'Detect & Prepare'}</span>
              </button>
            </div>
            {pkgResult && (
              <div className="pt-2 space-y-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                <div className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {pkgResult.mode}
                </div>
                <pre
                  dir="ltr"
                  className="p-2.5 rounded-md bg-slate-900 dark:bg-black text-emerald-400 font-mono text-[11px] overflow-x-auto"
                >
                  {pkgResult.command}
                </pre>
                <p className="text-slate-600 dark:text-slate-300">{pkgResult.note}</p>
              </div>
            )}
          </form>

          {/* Major Linux Distributions Compatibility Table */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <tr>
                  <th className="py-2.5 px-3 font-medium">
                    {isAr ? 'عائلة التوزيعة' : 'Distribution Family'}
                  </th>
                  <th className="py-2.5 px-3 font-medium">
                    {isAr ? 'الصيغة / المدير' : 'Format & CLI'}
                  </th>
                  <th className="py-2.5 px-3 font-medium">
                    {isAr ? 'بيئة التشغيل (ABI)' : 'ABI Runtime'}
                  </th>
                  <th className="py-2.5 px-3 font-medium">
                    {isAr ? 'الحالة' : 'Bridge'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {LINUX_DISTRO_COMPAT.map((distro) => {
                  const isOn = !!enabledBridges[distro.id];
                  return (
                    <tr key={distro.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-3">
                        <div className="font-semibold">{distro.distroFamily}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {distro.distributions}
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                          {isAr ? distro.notesAr : distro.notesEn}
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono text-[11px] whitespace-nowrap align-top">
                        <div className="text-slate-900 dark:text-slate-100 font-semibold">
                          {distro.packageFormat}
                        </div>
                        <div className="text-slate-500 mt-0.5">{distro.packageManagers}</div>
                      </td>
                      <td className="py-3 px-3 font-mono text-[11px] text-slate-600 dark:text-slate-300 whitespace-nowrap align-top">
                        {distro.abiRuntime}
                      </td>
                      <td className="py-3 px-3 align-top">
                        <button
                          onClick={() => toggleBridge(distro.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                            isOn
                              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                              : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {isOn && <Check className="w-3 h-3" />}
                          <span>
                            {isOn
                              ? isAr
                                ? 'مفعّل'
                                : 'Enabled'
                              : isAr
                              ? 'تفعيل'
                              : 'Enable'}
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
            <Cpu className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {isAr
                ? 'طبقة التوافق لا تتعارض مع استقلالية UniSysDz: جميع حزم التوزيعات الأخرى تعمل في مسارات FHS 3.0 أو حاويات rootless Podman/dzbox مع تمرير مباشر للصوت والرسوميات وملفات المستخدم.'
                : 'Zero conflict with UniSysDz sovereignty: external Linux packages run cleanly inside FHS 3.0 prefixes or rootless Podman/dzbox containers with full Wayland, PipeWire, and Vulkan passthrough.'}
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Windows App Wizard */}
          <form
            onSubmit={runCompatCheck}
            className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3"
          >
            <div className="text-xs font-semibold">
              {isAr ? 'فحص وتثبيت ملف .exe' : 'Windows Application Installation Wizard'}
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                dir="ltr"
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
                <span>{isAr ? 'فحص التوافق' : 'Inspect & Prepare Prefix'}</span>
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
            {(['All', 'Wine 9.0', 'Proton 9', 'Bottles (DXVK)', 'KVM/QEMU VM'] as const).map(
              (layer) => (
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
              )
            )}
          </div>

          {/* Compatibility Matrix */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <tr>
                  <th className="py-2.5 px-3 font-medium">{isAr ? 'التطبيق' : 'Application'}</th>
                  <th className="py-2.5 px-3 font-medium">{isAr ? 'الطبقة' : 'Runtime Layer'}</th>
                  <th className="py-2.5 px-3 font-medium">{isAr ? 'التصنيف' : 'Status'}</th>
                  <th className="py-2.5 px-3 font-medium">{isAr ? 'ملاحظات تقنية' : 'Technical Notes'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredWine.map((entry) => (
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
                      {isAr ? entry.notesAr : entry.notesEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
            <Cpu className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              {isAr
                ? 'دعم KVM/QEMU المدمج يتيح تشغيل Windows 11 في آلة افتراضية مع تمرير USB على المعالجات الداعمة لـ VT-x / AMD-V.'
                : 'Integrated KVM/QEMU profile supports hardware-accelerated Windows virtual machines with USB passthrough on Intel VT-x / AMD-V CPUs.'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
