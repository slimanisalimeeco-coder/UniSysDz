import React, { useState } from 'react';
import {
  Cpu,
  HardDrive,
  Monitor,
  ShieldCheck,
  Volume2,
  Wifi,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types/os';
import { UniSysDzLogo } from '../common/UniSysDzLogo';

interface SettingsAppProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  lightweightMode: boolean;
  onToggleLightweight: () => void;
  wifiEnabled: boolean;
  onToggleWifi: () => void;
  bluetoothEnabled: boolean;
  onToggleBluetooth: () => void;
  volume: number;
  onChangeVolume: (val: number) => void;
  firewallEnabled: boolean;
  onToggleFirewall: () => void;
  usbEncrypted: boolean;
  onToggleUsbEncrypted: () => void;
}

type SettingsTab = 'display' | 'network' | 'sound' | 'security' | 'storage' | 'about';

export const SettingsApp: React.FC<SettingsAppProps> = ({
  lang,
  onChangeLang,
  theme,
  onChangeTheme,
  lightweightMode,
  onToggleLightweight,
  wifiEnabled,
  onToggleWifi,
  bluetoothEnabled,
  onToggleBluetooth,
  volume,
  onChangeVolume,
  firewallEnabled,
  onToggleFirewall,
  usbEncrypted,
  onToggleUsbEncrypted,
}) => {
  const [tab, setTab] = useState<SettingsTab>('display');

  const navItems: { id: SettingsTab; labelEn: string; labelAr: string; icon: React.ElementType }[] = [
    { id: 'display', labelEn: 'Display & Mode', labelAr: 'الشاشة والمظهر', icon: Monitor },
    { id: 'network', labelEn: 'Wi-Fi & Bluetooth', labelAr: 'الشبكة والبلوتوث', icon: Wifi },
    { id: 'sound', labelEn: 'Sound (PipeWire)', labelAr: 'الصوت (PipeWire)', icon: Volume2 },
    { id: 'security', labelEn: 'Privacy & Security', labelAr: 'الخصوصية والأمان', icon: ShieldCheck },
    { id: 'storage', labelEn: 'Live USB Storage', labelAr: 'التخزين و USB', icon: HardDrive },
    { id: 'about', labelEn: 'System & Kernel', labelAr: 'عن النظام والنواة', icon: Cpu },
  ];

  return (
    <div className="flex h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <aside className="w-52 shrink-0 border-r border-slate-200 dark:border-slate-800 p-3 space-y-1 bg-slate-50/70 dark:bg-slate-950/60">
        <div className="px-2.5 pb-2 mb-2 border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold">{lang === 'ar' ? 'إعدادات UniSysDz' : 'UniSysDz Settings'}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">live@unisysdz · Live USB</div>
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-xs rounded-md transition-colors text-left ${
                active
                  ? 'bg-amber-600 text-white font-medium'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{lang === 'ar' ? item.labelAr : item.labelEn}</span>
            </button>
          );
        })}
      </aside>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {tab === 'display' && (
          <div className="space-y-5 max-w-xl">
            <h2 className="text-base font-semibold">
              {lang === 'ar' ? 'تخصيص الواجهة والأداء' : 'Appearance & Performance Mode'}
            </h2>

            <div className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-sm font-medium">{lang === 'ar' ? 'سمة النظام' : 'Color Theme'}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'ar' ? 'التبديل بين الوضع النهاري والليلي' : 'Switch between Light and Dark desktop surfaces'}
                </div>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <button
                  onClick={() => onChangeTheme('light')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    theme === 'light' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 dark:text-slate-300'
                  }`}
                >
                  {lang === 'ar' ? 'نهاري' : 'Light'}
                </button>
                <button
                  onClick={() => onChangeTheme('dark')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    theme === 'dark' ? 'bg-slate-950 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {lang === 'ar' ? 'ليلي' : 'Dark'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-sm font-medium">{lang === 'ar' ? 'لغة النظام' : 'System Language'}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'ar' ? 'العربية أو الإنجليزية' : 'Arabic or English interface localization'}
                </div>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <button
                  onClick={() => onChangeLang('ar')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    lang === 'ar' ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
                  }`}
                >
                  العربية
                </button>
                <button
                  onClick={() => onChangeLang('en')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    lang === 'en' ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-sm font-medium">
                  {lang === 'ar' ? 'الوضع الخفيف (أجهزة 4GB RAM)' : 'Lightweight Mode (4GB RAM Profile)'}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'ar'
                    ? 'تعطيل الشفافية الزجاجية وتقليل استهلاك الذاكرة إلى ~580MB'
                    : 'Disables heavy blur effects and enables aggressive zram compression (~580 MB idle)'}
                </div>
              </div>
              <button
                onClick={onToggleLightweight}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  lightweightMode
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {lightweightMode ? (lang === 'ar' ? 'مفعّل' : 'Enabled') : lang === 'ar' ? 'قياسي' : 'Full Mode'}
              </button>
            </div>
          </div>
        )}

        {tab === 'network' && (
          <div className="space-y-5 max-w-xl">
            <h2 className="text-base font-semibold">
              {lang === 'ar' ? 'إعدادات الشبكة (NetworkManager)' : 'NetworkManager & Wireless'}
            </h2>
            <div className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-sm font-medium">Wi-Fi (wlan0 · unisysdz-netd)</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {wifiEnabled ? 'Connected · Intel AX210 802.11ax' : 'Disconnected'}
                </div>
              </div>
              <button
                onClick={onToggleWifi}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md ${
                  wifiEnabled ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600'
                }`}
              >
                {wifiEnabled ? 'On' : 'Off'}
              </button>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-sm font-medium">Bluetooth (BlueZ D-Bus)</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {bluetoothEnabled ? 'Discoverable · Audio & HID profiles ready' : 'Disabled'}
                </div>
              </div>
              <button
                onClick={onToggleBluetooth}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md ${
                  bluetoothEnabled ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600'
                }`}
              >
                {bluetoothEnabled ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        )}

        {tab === 'sound' && (
          <div className="space-y-5 max-w-xl">
            <h2 className="text-base font-semibold">
              {lang === 'ar' ? 'إدارة الصوت عبر PipeWire' : 'PipeWire Audio Engine'}
            </h2>
            <div className="space-y-2 py-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{lang === 'ar' ? 'مستوى الصوت الرئيسي' : 'Master Output Volume'}</span>
                <span className="font-mono tabular-nums text-xs">{volume}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => onChangeVolume(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Sink: Built-in Audio Analog Stereo (PipeWire 1.2 · WirePlumber)
              </div>
            </div>
          </div>
        )}

        {tab === 'security' && (
          <div className="space-y-5 max-w-xl">
            <h2 className="text-base font-semibold">
              {lang === 'ar' ? 'الأمان وعزل التطبيقات' : 'Security & USB Encryption'}
            </h2>
            <div className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-sm font-medium">nftables Firewall</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'ar' ? 'منع الاتصالات الواردة غير المصرح بها' : 'Default-deny inbound packet filtering'}
                </div>
              </div>
              <button
                onClick={onToggleFirewall}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md ${
                  firewallEnabled ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                }`}
              >
                {firewallEnabled ? 'Active' : 'Disabled'}
              </button>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-sm font-medium">LUKS2 Persistent USB Encryption</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'ar' ? 'تشفير قسم التخزين الدائم AES-256-XTS' : 'AES-256-XTS encryption on /dev/sda2'}
                </div>
              </div>
              <button
                onClick={onToggleUsbEncrypted}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md ${
                  usbEncrypted ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800'
                }`}
              >
                {usbEncrypted ? 'Encrypted' : 'Standard'}
              </button>
            </div>
          </div>
        )}

        {tab === 'storage' && (
          <div className="space-y-5 max-w-xl">
            <h2 className="text-base font-semibold">
              {lang === 'ar' ? 'وحدات التخزين وحماية القرص الداخلي' : 'Live USB & Internal Disk Protection'}
            </h2>
            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex justify-between font-medium">
                  <span>/mnt/usb-persist (USB 3.0 · LUKS2)</span>
                  <span className="tabular-nums">6.4 GB / 28.0 GB</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-600 w-[23%]" />
                </div>
              </div>
              <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="font-medium text-slate-900 dark:text-slate-100">
                  /dev/nvme0n1 (Internal Host SSD)
                </div>
                <div className="text-slate-500 dark:text-slate-400">
                  {lang === 'ar'
                    ? 'محمي في وضع Live USB: غير موصل تلقائياً ولا يتم الكتابة عليه إطلاقاً.'
                    : 'Protected in Live USB Mode: unmounted and read-only locked unless installer is explicitly authorized.'}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'about' && (
          <div className="space-y-4 max-w-xl text-xs">
            <UniSysDzLogo size={42} showText showSlogan showCredit lang={lang} />
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Release</span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  v1.1.0 LTS (El-Djazair)
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Developed by</span>
                <span className="font-semibold">Slimani Salim</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Lineage</span>
                <span className="font-medium">Independent Sovereign OS (Zero Parent Distro)</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Origin</span>
                <span className="font-medium">Algeria (DZ)</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Init &amp; Supervisor</span>
                <span className="font-mono">unisysdz-init (Rust PID 1)</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Linux Kernel</span>
                <span className="font-mono">Upstream 6.12.9-lts-amd64</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Compositor &amp; Shell</span>
                <span className="font-medium">unisysdz-compositor (Smithay Wayland + Rust)</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Package Manager</span>
                <span className="font-mono text-right">dzpkg + Flatpak · AppImage · Snap · Nix</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Linux Distro Compat</span>
                <span className="font-mono text-right">.deb · .rpm · .pkg.tar.zst · .apk (Dual-ABI)</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Boot Modes</span>
                <span>UEFI Secure Boot + Legacy BIOS</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
