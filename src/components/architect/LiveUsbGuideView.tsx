import React, { useState } from 'react';
import { Check, Copy, Download, Terminal, Usb } from 'lucide-react';
import { BUILD_PHASES, WALLPAPERS } from '../../data/osDefaults';
import { Language } from '../../types/os';
import { UniSysDzLogo } from '../common/UniSysDzLogo';

interface LiveUsbGuideViewProps {
  lang: Language;
  onDownloadStarterKit: () => void;
}

export const LiveUsbGuideView: React.FC<LiveUsbGuideViewProps> = ({
  lang,
  onDownloadStarterKit,
}) => {
  const isAr = lang === 'ar';
  const [selectedPhase, setSelectedPhase] = useState<number>(1);
  const [usbTool, setUsbTool] = useState<'windows' | 'linux'>('windows');
  const [imgError, setImgError] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const activePhase = BUILD_PHASES.find((p) => p.phase === selectedPhase) || BUILD_PHASES[0];

  const copyCommand = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-[calc(100vh-57px)] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      <div className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Top Split: USB Hardware & Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <UniSysDzLogo size={40} showText showSlogan lang={lang} />
              <h1 className="text-3xl font-semibold tracking-tight text-balance">
                {isAr
                  ? 'دليل إنشاء وتشغيل UniSysDz من مفتاح USB'
                  : 'Bootable Live USB & 10-Phase Build Pipeline'}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {isAr
                  ? 'يعمل النظام مباشرة من مفتاح USB 3.0 أو USB 2.0 دون تعديل القرص الصلب الداخلي، مع خيار تفعيل قسم تخزين دائم لحفظ ملفاتك وإعدادات الشبكة والتطبيقات بعد إعادة التشغيل.'
                  : 'Boot UniSysDz directly on any x86_64 PC from a USB 3.0/2.0 flash drive without touching internal SSD/HDD disks. Optional LUKS2 encrypted persistence preserves your files and settings across reboots.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onDownloadStarterKit}
                className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'تنزيل حزمة الإصدار v1.2.0' : 'Download Release v1.2.0 Kit'}</span>
              </button>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {isAr ? 'الإصدار v1.2.0 LTS · متوافق مع 4GB/8GB RAM' : 'Release v1.2.0 LTS · 4 GB & 8 GB+ RAM'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[240px]">
            {!imgError ? (
              <img
                src={WALLPAPERS.usbHardware}
                alt="UniSysDz Bootable Live USB Drive"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-300 space-y-2">
                <Usb className="w-8 h-8 text-emerald-500" />
                <span className="text-xs font-medium">UniSysDz Live USB 3.0</span>
              </div>
            )}
          </div>
        </section>

        {/* USB Flashing Instructions (Windows & Linux) */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">
              {isAr ? '01. حرق ملف ISO على مفتاح USB' : '01. Flashing the Bootable USB Drive'}
            </h2>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setUsbTool('windows')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  usbTool === 'windows'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {isAr ? 'على نظام Windows (Rufus)' : 'Windows (Rufus / Etcher)'}
              </button>
              <button
                onClick={() => setUsbTool('linux')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  usbTool === 'linux'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {isAr ? 'على نظام Linux (dd / Etcher)' : 'Linux (dd / Etcher)'}
              </button>
            </div>
          </div>

          {usbTool === 'windows' ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                {
                  step: '01',
                  titleAr: 'تنزيل Rufus أو Balena Etcher',
                  titleEn: 'Open Rufus 4.x',
                  bodyAr: 'أدخل مفتاح USB بسعة 16GB أو أكثر (يفضل USB 3.0) واختره من قائمة Device.',
                  bodyEn: 'Insert a 16 GB+ USB 3.0 flash drive and select it under Device.',
                },
                {
                  step: '02',
                  titleAr: 'تحديد ملف UniSysDz ISO',
                  titleEn: 'Select Hybrid ISO',
                  bodyAr: 'اختر unisysdz-1.2.0-amd64-hybrid.iso واضبط Partition Scheme على GPT (UEFI) أو MBR.',
                  bodyEn: 'Load unisysdz-1.2.0-amd64-hybrid.iso. Set Partition scheme to GPT (UEFI) or MBR.',
                },
                {
                  step: '03',
                  titleAr: 'تحديد حجم التخزين الدائم',
                  titleEn: 'Allocate Persistent Space',
                  bodyAr: 'عيّن شريط Persistent Partition Size (مثلاً 8GB) لحفظ الملفات والإعدادات.',
                  bodyEn: 'Set Persistent Partition Size (e.g., 8 GB+) so files survive reboots.',
                },
                {
                  step: '04',
                  titleAr: 'الإقلاع من Boot Menu',
                  titleEn: 'Boot via F12 / Esc / Del',
                  bodyAr: 'أعد تشغيل الحاسوب واضغط مفتاح Boot Menu واختر USB للدخول إلى سطح المكتب فوراً.',
                  bodyEn: 'Reboot, open your PC Boot Menu, and select the USB drive to enter Live Desktop.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <div className="text-xs font-mono text-amber-600 dark:text-amber-500 font-semibold">
                    {item.step}
                  </div>
                  <div className="text-sm font-semibold">{isAr ? item.titleAr : item.titleEn}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isAr ? item.bodyAr : item.bodyEn}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-semibold">
                {isAr
                  ? 'حرق الصورة وإنشاء قسم التخزين الدائم من الطرفية في Linux:'
                  : 'Write ISO and verify checksum on Linux:'}
              </div>
              <pre dir="ltr" className="p-4 rounded-lg bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto">
{`# 1. Verify ISO integrity
sha256sum -c build/unisysdz-1.2.0-amd64-hybrid.iso.sha256

# 2. Identify your USB device (e.g., /dev/sdb — double check with lsblk!)
lsblk -d -o NAME,SIZE,MODEL,TRAN

# 3. Flash ISO cleanly to USB
sudo dd if=build/unisysdz-1.2.0-amd64-hybrid.iso of=/dev/sdX bs=4M status=progress oflag=sync`}
              </pre>
            </div>
          )}
        </section>

        {/* 10-Phase Incremental Development Roadmap */}
        <section className="space-y-5">
          <h2 className="text-xl font-semibold">
            {isAr ? '02. خارطة التطوير المرحلية (10 مراحل)' : '02. 10-Phase Incremental Build Roadmap'}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-1.5">
              {BUILD_PHASES.map((phase) => {
                const active = phase.phase === selectedPhase;
                return (
                  <button
                    key={phase.phase}
                    onClick={() => setSelectedPhase(phase.phase)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg border text-start text-xs transition-colors ${
                      active
                        ? 'bg-amber-600 text-white border-amber-600 font-medium'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-600/60'
                    }`}
                  >
                    <span className="font-mono tabular-nums shrink-0 opacity-80">
                      {String(phase.phase).padStart(2, '0')}
                    </span>
                    <span className="truncate">{isAr ? phase.titleAr : phase.titleEn}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-amber-600 dark:text-amber-500">
                  Phase {String(activePhase.phase).padStart(2, '0')} / 10
                </div>
                <h3 className="text-lg font-semibold">
                  {isAr ? activePhase.titleAr : activePhase.titleEn}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isAr ? activePhase.summaryAr : activePhase.summaryEn}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-amber-600" />
                    <span>{isAr ? 'أمر البناء والاختبار' : 'Build & Verification Command'}</span>
                  </span>
                  <button
                    onClick={() => copyCommand(activePhase.command)}
                    className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
                  >
                    {copiedCmd ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre
                  dir="ltr"
                  className="p-3.5 rounded-lg bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto"
                >
                  {activePhase.command}
                </pre>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1">
                <div className="text-xs font-semibold">
                  {isAr ? 'النتيجة المتوقعة' : 'Expected Verification Outcome'}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {isAr ? activePhase.expectedResultAr : activePhase.expectedResultEn}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
