import React, { useState } from 'react';
import { Check, Cpu, HardDrive, Layers, ShieldCheck, Terminal } from 'lucide-react';
import { WALLPAPERS } from '../../data/osDefaults';
import { ArchitectureDecision, Language } from '../../types/os';
import { UniSysDzLogo } from '../common/UniSysDzLogo';

interface ArchitectureViewProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  decision: ArchitectureDecision;
  onChangeDecision: (next: ArchitectureDecision) => void;
  onJumpToWorkspace: () => void;
}

export const ArchitectureView: React.FC<ArchitectureViewProps> = ({
  lang,
  onChangeLang,
  decision,
  onChangeDecision,
  onJumpToWorkspace,
}) => {
  const isAr = lang === 'ar';
  const [heroImgError, setHeroImgError] = useState(false);
  const [emblemError, setEmblemError] = useState(false);

  const stackSummary = [
    {
      componentEn: 'Origin & Lineage',
      componentAr: 'الهوية والانتماء',
      tech: 'Independent Original OS · Zero Parent Distribution',
    },
    {
      componentEn: 'Kernel & PID 1 Init',
      componentAr: 'النواة ومشرف الإقلاع',
      tech: 'Upstream Linux 6.12 LTS + unisysdz-init (Pure Rust PID 1)',
    },
    {
      componentEn: 'System Userland & Libc',
      componentAr: 'مكتبة النظام الأساسية',
      tech:
        decision.libcBase === 'musl-independent'
          ? 'Independent musl libc + Pure Rust Coreutils'
          : 'Independent GNU glibc + Pure Rust Coreutils',
    },
    {
      componentEn: 'Compositor & Desktop Shell',
      componentAr: 'مؤلف الشاشة والواجهة',
      tech:
        decision.desktopType === 'smithay-rust'
          ? 'Native Smithay Wayland Compositor + unisysdz-shell (Rust)'
          : decision.desktopType === 'gtk4-rust'
          ? 'Native Wayland + GTK4-rs & Iced Desktop'
          : 'Headless / Minimal Console Profile',
    },
    {
      componentEn: 'Package & Universal Compat',
      componentAr: 'الحزم والتوافق الشامل مع Linux',
      tech: 'dzpkg + Flatpak + AppImage + Snap + Nix + .deb/.rpm/.pkg.tar.zst/.apk',
    },
    {
      componentEn: 'Cross-Distro Runtime (ABI)',
      componentAr: 'طبقة توافق توزيعات Linux',
      tech: 'Dual-ABI (musl + glibc 2.40) · FHS 3.0 · dzbox (Podman rootless)',
    },
    {
      componentEn: 'Audio & Networking',
      componentAr: 'الصوت والشبكة',
      tech: 'PipeWire + unisysdz-netd (Rust D-Bus)',
    },
    {
      componentEn: 'Boot & Storage Mode',
      componentAr: 'الإقلاع والتخزين',
      tech:
        decision.bootMode === 'live-plus-installer'
          ? 'Standalone SquashFS Live USB (LUKS2) + Optional Installer'
          : 'Strict Live USB Only (Internal Disks Locked)',
    },
  ];

  const estimatedIdleRam =
    decision.desktopType === 'minimal-tty'
      ? '140 MB'
      : decision.desktopType === 'smithay-rust'
      ? '420 MB'
      : '510 MB';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-[calc(100vh-57px)] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      <div className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Hero & Language Toggle with Official Emblem & Showcase Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-10 border-b border-slate-200 dark:border-slate-800">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                {!emblemError ? (
                  <img
                    src={WALLPAPERS.emblem}
                    alt="UniSysDz Official Emblem"
                    referrerPolicy="no-referrer"
                    onError={() => setEmblemError(true)}
                    className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-slate-800 shadow-sm shrink-0"
                  />
                ) : (
                  <UniSysDzLogo size={52} />
                )}
                <div>
                  <div className="text-lg font-bold tracking-tight">UniSysDz</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr
                      ? 'نظام تشغيل جزائري أصلي ومستقل · نواة Linux و Rust'
                      : 'Independent Algerian Operating System · Sovereign Rust & Linux'}
                  </div>
                  <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
                    Developed by Slimani Salim
                  </div>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                {isAr
                  ? 'معمارية نظام التشغيل الجزائري المستقل UniSysDz'
                  : 'UniSysDz Independent OS Architecture'}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {isAr
                  ? 'نظام تشغيل أصلي ومستقل بالكامل لا يتبع أي توزيعة أو نظام تشغيل آخر. يُبنى مباشرة فوق نواة Linux 6.12 LTS ومشرف إقلاع PID 1 ومؤلف Wayland ومدير حزم dzpkg مطورة كلها بلغة Rust.'
                  : 'An original, standalone operating system that does not derive from or follow any parent distribution. Built directly on the upstream Linux 6.12 LTS kernel with a Rust PID 1 init, native Smithay Wayland compositor, and independent dzpkg package manager.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => onChangeLang('en')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    !isAr
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => onChangeLang('ar')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    isAr
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  العربية
                </button>
              </div>
              <button
                onClick={onJumpToWorkspace}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 whitespace-nowrap"
              >
                {isAr ? 'استعراض شيفرة Rust' : 'Inspect Cargo Workspace'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[260px]">
            {!heroImgError ? (
              <img
                src={WALLPAPERS.showcase}
                alt="UniSysDz Independent OS Running on Laptop with Live USB Boot Drive"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-300 space-y-3">
                <UniSysDzLogo size={56} showText showSlogan showCredit lang={lang} />
              </div>
            )}
          </div>
        </div>

        {/* Independent Profile Selector */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-xl font-semibold">
              {isAr ? '01. إعدادات البناء المستقل للنظام' : '01. Independent System Build Profile'}
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {isAr
                ? `استهلاك الذاكرة المتوقع عند الخمول: ${estimatedIdleRam}`
                : `Estimated Idle RAM: ${estimatedIdleRam}`}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Choice 1: Native Desktop Stack */}
            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-sm font-semibold">
                {isAr ? 'أولاً: مؤلف الشاشة والواجهة الأصلية' : '1. Native Rust Compositor & UI'}
              </div>
              <div className="space-y-2">
                {[
                  {
                    id: 'smithay-rust' as const,
                    titleAr: 'مؤلف Smithay Wayland + قشرة Rust (موصى به)',
                    titleEn: 'Smithay Wayland + Rust Shell (Recommended)',
                    descAr: 'واجهة أصلية مستقلة بالكامل مبنية بلغة Rust دون أي اعتماد خارجي.',
                    descEn: '100% original Rust Wayland compositor and shell with ~420 MB footprint.',
                  },
                  {
                    id: 'gtk4-rust' as const,
                    titleAr: 'واجهة Rust + GTK4-rs المستقلة',
                    titleEn: 'Native GTK4-rs & Iced Stack',
                    descAr: 'تطبيقات رسومية غنية ومسرّعة عتادياً عبر Vulkan.',
                    descEn: 'Hardware-accelerated native toolkit compiled directly for UniSysDz.',
                  },
                  {
                    id: 'minimal-tty' as const,
                    titleAr: 'الوضع المصغر (Console / Server)',
                    titleEn: 'Minimal Core Profile',
                    descAr: 'نواة + unisysdz-init + طرفية فقط لأقل استهلاك ممكن.',
                    descEn: 'Ultra-lightweight kernel + Rust PID 1 + dzpkg CLI (~140 MB RAM).',
                  },
                ].map((opt) => {
                  const selected = decision.desktopType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => onChangeDecision({ ...decision, desktopType: opt.id })}
                      className={`w-full p-3 rounded-lg border text-start transition-colors ${
                        selected
                          ? 'border-emerald-600 bg-emerald-600/5 dark:bg-emerald-500/10'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span>{isAr ? opt.titleAr : opt.titleEn}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        {isAr ? opt.descAr : opt.descEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Choice 2: Independent RootFS ABI */}
            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-sm font-semibold">
                {isAr ? 'ثانياً: مكتبة النظام وبناء RootFS' : '2. Independent Userland ABI'}
              </div>
              <div className="space-y-2">
                {[
                  {
                    id: 'musl-independent' as const,
                    titleAr: 'musl libc + Rust Coreutils (موصى به)',
                    titleEn: 'musl libc + Rust Coreutils (Recommended)',
                    descAr: 'بناء مستقل وخفيف جداً وسريع الإقلاع من الصفر بدون تبعيات خارجية.',
                    descEn: 'Clean-room static-friendly userland built independently from scratch.',
                  },
                  {
                    id: 'glibc-independent' as const,
                    titleAr: 'glibc مستقلة (توافق أوسع مع البرامج)',
                    titleEn: 'Independent glibc Userland',
                    descAr: 'مبنية من الشيفرة المصدرية الأصلية لدعم أوسع للتعريفات والرسوميات.',
                    descEn: 'Compiled directly from upstream source for broad proprietary GPU support.',
                  },
                ].map((opt) => {
                  const selected = decision.libcBase === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => onChangeDecision({ ...decision, libcBase: opt.id })}
                      className={`w-full p-3 rounded-lg border text-start transition-colors ${
                        selected
                          ? 'border-emerald-600 bg-emerald-600/5 dark:bg-emerald-500/10'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span>{isAr ? opt.titleAr : opt.titleEn}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        {isAr ? opt.descAr : opt.descEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Choice 3: Boot Mode */}
            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-sm font-semibold">
                {isAr ? 'ثالثاً: طريقة التشغيل والتثبيت' : '3. Boot & Installation Mode'}
              </div>
              <div className="space-y-2">
                {[
                  {
                    id: 'live-plus-installer' as const,
                    titleAr: 'Live USB + مثبت اختياري (موصى به)',
                    titleEn: 'Live USB + Optional Installer (Recommended)',
                    descAr: 'يعمل مباشرة من USB دون لمس القرص الصلب، مع خيار التثبيت عند الرغبة.',
                    descEn: 'Boots cleanly from USB with LUKS2 persistence, plus an optional SSD installer.',
                  },
                  {
                    id: 'live-only' as const,
                    titleAr: 'Live USB فقط (عدم لمس الأقراص نهائياً)',
                    titleEn: 'Strict Live USB Only',
                    descAr: 'بيئة محمولة بالكامل تُبقي الأقراص الداخلية مقفلة للقراءة فقط.',
                    descEn: 'Portable-only image that keeps internal host drives strictly unmounted.',
                  },
                ].map((opt) => {
                  const selected = decision.bootMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => onChangeDecision({ ...decision, bootMode: opt.id })}
                      className={`w-full p-3 rounded-lg border text-start transition-colors ${
                        selected
                          ? 'border-emerald-600 bg-emerald-600/5 dark:bg-emerald-500/10'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span>{isAr ? opt.titleAr : opt.titleEn}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        {isAr ? opt.descAr : opt.descEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Technical Stack Table */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">
            {isAr ? '02. المكدس التقني الأصلي المستقل' : '02. Sovereign Independent Stack'}
          </h2>
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
            <table className="w-full border-collapse text-xs">
              <thead className="bg-slate-100/80 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <tr>
                  <th className="py-3 px-4 text-start font-medium">{isAr ? 'المكون' : 'Layer'}</th>
                  <th className="py-3 px-4 text-start font-medium">{isAr ? 'التقنية المستقلة' : 'Independent Implementation'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {stackSummary.map((row) => (
                  <tr key={row.componentEn}>
                    <td className="py-3 px-4 font-semibold">
                      {isAr ? row.componentAr : row.componentEn}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-300">
                      {row.tech}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* System Architecture Layers */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">
            {isAr ? '03. الطبقات المعمارية الأصلية' : '03. Layered Independent Architecture'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                icon: Layers,
                titleAr: 'المؤلف والواجهة (Pure Rust)',
                titleEn: 'Smithay Compositor & Shell',
                itemsAr: 'مؤلف Wayland أصلي بلغة Rust، مدير نوافذ Snap، مستكشف rustfm، متجر dzpkg',
                itemsEn: 'Native Rust Wayland compositor, snap layouts, rustfm files, dzpkg store',
              },
              {
                icon: Terminal,
                titleAr: 'مشرف الإقلاع والخدمات',
                titleEn: 'unisysdz-init (PID 1) & Daemons',
                itemsAr: 'إقلاع مباشر unisysdz-init، unisysdz-netd، unisysdz-persistd عبر D-Bus',
                itemsEn: 'Rust PID 1 init, unisysdz-netd, unisysdz-persistd, SQLite index',
              },
              {
                icon: ShieldCheck,
                titleAr: 'الأمان والاستقلالية',
                titleEn: 'Security & Sandboxing',
                itemsAr: 'توقيعات Ed25519 للحزم، جدار nftables، تشفير LUKS2، عزل Flatpak',
                itemsEn: 'Ed25519 package signing, nftables, LUKS2 persistence, AppArmor',
              },
              {
                icon: HardDrive,
                titleAr: 'نواة Linux LTS الأساسية',
                titleEn: 'Upstream Linux LTS Kernel',
                itemsAr: 'نواة Linux 6.12 LTS نقية، مقلع GRUB UEFI/BIOS، نظام SquashFS + OverlayFS',
                itemsEn: 'Vanilla Linux 6.12 LTS, GRUB UEFI/BIOS, SquashFS zstd + OverlayFS',
              },
            ].map((layer) => {
              const Icon = layer.icon;
              return (
                <div
                  key={layer.titleEn}
                  className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5"
                >
                  <Icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="text-sm font-semibold">{isAr ? layer.titleAr : layer.titleEn}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isAr ? layer.itemsAr : layer.itemsEn}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Universal Linux Compatibility Matrix */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">
            {isAr
              ? '04. التوافق الشامل مع توزيعات وبرامج Linux'
              : '04. Universal Linux Distribution & Software Compatibility'}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            {isAr
              ? 'يحافظ UniSysDz على استقلاليته التامة مع توفير طبقة توافق مزدوجة (musl + glibc و FHS 3.0 وحاويات dzbox) لتشغيل البرامج والحزم المصممة لجميع توزيعات Linux الرئيسية دون أي تعديل.'
              : 'UniSysDz stays independent at its core while enabling dual-ABI (musl + glibc 2.40), FHS 3.0 paths, and rootless dzbox containers so software from every major Linux distribution runs smoothly.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Debian / Ubuntu / Mint', fmt: '.deb · apt · dpkg', abi: 'glibc + FHS 3.0' },
              { name: 'Fedora / RHEL / Alma', fmt: '.rpm · dnf · rpm', abi: 'glibc 2.40 multilib' },
              { name: 'Arch / Manjaro / AUR', fmt: '.pkg.tar.zst · pacman', abi: 'glibc rolling' },
              { name: 'openSUSE Tumbleweed', fmt: '.rpm · zypper', abi: 'glibc + dzbox' },
              { name: 'Alpine / Void (musl)', fmt: '.apk · apk', abi: 'Native musl ABI' },
              { name: 'Universal Bundles', fmt: 'Flatpak · AppImage · Snap · Nix', abi: 'FUSE3 + /nix/store' },
            ].map((item) => (
              <div
                key={item.name}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5"
              >
                <div className="text-sm font-semibold">{item.name}</div>
                <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                  {item.fmt}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.abi}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Hardware Optimization Baseline */}
        <section className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-emerald-600 shrink-0" />
            <div className="text-xs">
              <div className="font-semibold">
                {isAr ? 'مُحسّن لأجهزة 4GB RAM و 8GB+ RAM' : 'Engineered for 4 GB & 8 GB+ RAM Hardware'}
              </div>
              <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                {isAr
                  ? 'يدعم معالجات Intel و AMD، البطاقات المدمجة والمنفصلة، ومنافذ USB 3.0 و USB 2.0.'
                  : 'Supports Intel & AMD x86_64 CPUs, integrated/dedicated GPUs, SSD/HDD, and USB 3.0/2.0 boot.'}
              </div>
            </div>
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-500">
            zram · squashfs-zstd · overlayfs
          </div>
        </section>

        <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span>UniSysDz v1.1.0 LTS — Independent Algerian Operating System</span>
          <span className="font-medium text-slate-700 dark:text-slate-200">
            Developed by Slimani Salim
          </span>
        </footer>
      </div>
    </div>
  );
};
