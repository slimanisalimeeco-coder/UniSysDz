import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Archive,
  Bell,
  Bluetooth,
  Calculator,
  Cpu,
  FileSpreadsheet,
  FileText,
  Flame,
  Folder,
  Globe,
  HardDrive,
  Image as ImageIcon,
  Laptop,
  LayoutGrid,
  Lock,
  Maximize2,
  Minimize2,
  Moon,
  Package,
  Power,
  RotateCcw,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  Terminal,
  Trash2,
  Volume2,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import { IMPORTANT_LINKS, WALLPAPERS } from '../../data/osDefaults';
import {
  AppId,
  HardwareDriver,
  Language,
  OSWindow,
  RemoteRepoApp,
  SnapZone,
  SoftwarePackage,
  SystemNotification,
  SystemProcess,
  ThemeMode,
  VfsNode,
} from '../../types/os';
import { ArchivePdfApp } from '../apps/ArchivePdfApp';
import { CalculatorApp } from '../apps/CalculatorApp';
import { DriversManagerApp } from '../apps/DriversManagerApp';
import { FileManagerApp } from '../apps/FileManagerApp';
import { MediaViewerApp } from '../apps/MediaViewerApp';
import { RemoteAppViewer } from '../apps/RemoteAppViewer';
import { SettingsApp } from '../apps/SettingsApp';
import { SoftwareCenterApp } from '../apps/SoftwareCenterApp';
import { SystemMonitorApp } from '../apps/SystemMonitorApp';
import { TerminalApp } from '../apps/TerminalApp';
import { TextEditorApp } from '../apps/TextEditorApp';
import { WebBrowserApp } from '../apps/WebBrowserApp';
import { WineCompatApp } from '../apps/WineCompatApp';
import { UniSysDzLogo } from '../common/UniSysDzLogo';

interface DesktopEnvironmentProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  vfs: VfsNode[];
  onCreateNode: (parentId: string, name: string, type: 'folder' | 'file') => void;
  onTrashNode: (id: string) => void;
  onRestoreNode: (id: string) => void;
  onEmptyTrash: () => void;
  onSaveFile: (fileId: string, content: string) => void;
  onCaptureScreenshot: () => void;
  onCreateArchive: (archiveName: string, fileNames: string[]) => void;
  drivers: HardwareDriver[];
  onToggleDriver: (driverId: string) => void;
  packages: SoftwarePackage[];
  onToggleInstall: (pkgId: string) => void;
  remoteApps: RemoteRepoApp[];
  onToggleRemoteInstall: (appId: string) => void;
  onInstallAllRemote: () => void;
  onUninstallAllRemote: () => void;
  onDownloadAppsRepoKit: () => void;
  processes: SystemProcess[];
  onKillProcess: (pid: number) => void;
  notifications: SystemNotification[];
  onMarkAllNotificationsRead: () => void;
  onClearNotifications: () => void;
  onOpenArchitect: () => void;
}

interface AppMeta {
  id: AppId;
  titleEn: string;
  titleAr: string;
  icon: React.ElementType;
  defaultW: number;
  defaultH: number;
}

const APPS: AppMeta[] = [
  { id: 'file-manager', titleEn: 'Files (rustfm)', titleAr: 'مدير الملفات', icon: Folder, defaultW: 780, defaultH: 480 },
  { id: 'browser', titleEn: 'Web Browser', titleAr: 'متصفح الويب', icon: Globe, defaultW: 840, defaultH: 520 },
  { id: 'terminal', titleEn: 'Terminal', titleAr: 'الطرفية', icon: Terminal, defaultW: 680, defaultH: 420 },
  { id: 'drivers', titleEn: 'Drivers & Hardware', titleAr: 'التعريفات والعتاد', icon: Cpu, defaultW: 760, defaultH: 480 },
  { id: 'software-center', titleEn: 'Software Center', titleAr: 'متجر البرامج', icon: ShoppingBag, defaultW: 800, defaultH: 500 },
  { id: 'settings', titleEn: 'Settings', titleAr: 'الإعدادات', icon: Settings, defaultW: 760, defaultH: 470 },
  { id: 'wine-compat', titleEn: 'Compat Hub', titleAr: 'مركز التوافق', icon: Laptop, defaultW: 820, defaultH: 540 },
  { id: 'system-monitor', titleEn: 'System Monitor', titleAr: 'مراقب النظام', icon: Activity, defaultW: 740, defaultH: 460 },
  { id: 'media-viewer', titleEn: 'Photos & Screen', titleAr: 'الصور واللقطات', icon: ImageIcon, defaultW: 720, defaultH: 460 },
  { id: 'archive-pdf', titleEn: 'PDF & Archives', titleAr: 'PDF والأرشيف', icon: Archive, defaultW: 720, defaultH: 460 },
  { id: 'text-editor', titleEn: 'Text Editor', titleAr: 'محرر النصوص', icon: FileText, defaultW: 640, defaultH: 430 },
  { id: 'calculator', titleEn: 'Calculator', titleAr: 'الآلة الحاسبة', icon: Calculator, defaultW: 340, defaultH: 440 },
];

const PINNED_TASKBAR_IDS: AppId[] = [
  'file-manager',
  'browser',
  'terminal',
  'drivers',
  'software-center',
  'settings',
];

export const DesktopEnvironment: React.FC<DesktopEnvironmentProps> = ({
  lang,
  onChangeLang,
  theme,
  onChangeTheme,
  vfs,
  onCreateNode,
  onTrashNode,
  onRestoreNode,
  onEmptyTrash,
  onSaveFile,
  onCaptureScreenshot,
  onCreateArchive,
  drivers,
  onToggleDriver,
  packages,
  onToggleInstall,
  remoteApps,
  onToggleRemoteInstall,
  onInstallAllRemote,
  onUninstallAllRemote,
  onDownloadAppsRepoKit,
  processes,
  onKillProcess,
  notifications,
  onMarkAllNotificationsRead,
  onClearNotifications,
  onOpenArchitect,
}) => {
  const desktopRef = useRef<HTMLDivElement>(null);

  const [windows, setWindows] = useState<OSWindow[]>([
    {
      id: 'win-init-fm',
      appId: 'file-manager',
      title: 'Files (rustfm)',
      x: 110,
      y: 44,
      width: 780,
      height: 470,
      minimized: false,
      snap: 'none',
      zIndex: 10,
      desktopIndex: 1,
    },
  ]);
  const [topZ, setTopZ] = useState(11);
  const [activeDesktop, setActiveDesktop] = useState<1 | 2>(1);
  const [selectedDesktopIcon, setSelectedDesktopIcon] = useState<string | null>(null);

  const [startOpen, setStartOpen] = useState(false);
  const [startSearch, setStartSearch] = useState('');
  const [quickSettingsOpen, setQuickSettingsOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [snapMenuWinId, setSnapMenuWinId] = useState<string | null>(null);

  const [sessionState, setSessionState] = useState<'active' | 'locked' | 'shutdown'>('active');
  const [lightweightMode, setLightweightMode] = useState(false);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true);
  const [volume, setVolume] = useState(72);
  const [firewallEnabled, setFirewallEnabled] = useState(true);
  const [usbEncrypted, setUsbEncrypted] = useState(true);
  const [wallpaperError, setWallpaperError] = useState(false);

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setWallpaperError(false);
  }, [theme]);

  const draggingRef = useRef<{
    winId: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!draggingRef.current) return;
      const { winId, startX, startY, origX, origY } = draggingRef.current;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === winId
            ? { ...w, snap: 'none', x: Math.max(0, origX + dx), y: Math.max(0, origY + dy) }
            : w
        )
      );
    };
    const onUp = () => {
      draggingRef.current = null;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  const focusWindow = (id: string) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ, minimized: false } : w))
    );
  };

  const launchRemoteApp = (remoteAppId: string) => {
    setStartOpen(false);
    setQuickSettingsOpen(false);
    setNotifOpen(false);

    const rApp = remoteApps.find((a) => a.id === remoteAppId);
    if (!rApp || !rApp.installed) return;

    const existing = windows.find(
      (w) =>
        w.appId === 'remote-app' &&
        w.payload?.remoteAppId === remoteAppId &&
        w.desktopIndex === activeDesktop
    );
    if (existing) {
      focusWindow(existing.id);
      return;
    }

    const offset = (windows.length % 5) * 28;
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    const isFox = remoteAppId === 'dz-fox';
    const isOffice = remoteAppId === 'dz-office';
    const newWin: OSWindow = {
      id: `win-remote-${remoteAppId}-${Date.now()}`,
      appId: 'remote-app',
      title: rApp.name,
      x: isOffice ? 36 : isFox ? 72 : 120 + offset,
      y: isOffice ? 18 : isFox ? 28 : 44 + offset,
      width: isOffice ? 980 : isFox ? 860 : 640,
      height: isOffice ? 590 : isFox ? 540 : 440,
      minimized: false,
      snap: 'none',
      zIndex: nextZ,
      desktopIndex: activeDesktop,
      payload: { remoteAppId },
    };
    setWindows((prev) => [...prev, newWin]);
  };

  const getWindowMeta = (win: OSWindow) => {
    if (win.appId === 'remote-app' && win.payload?.remoteAppId) {
      const rApp = remoteApps.find((a) => a.id === win.payload?.remoteAppId);
      return {
        title: rApp ? rApp.name : win.title,
        icon:
          win.payload.remoteAppId === 'dz-fox'
            ? Flame
            : win.payload.remoteAppId === 'dz-office'
            ? FileSpreadsheet
            : Package,
        isRemote: true,
      };
    }
    const meta = APPS.find((a) => a.id === win.appId)!;
    return {
      title: lang === 'ar' ? meta.titleAr : meta.titleEn,
      icon: meta.icon,
      isRemote: false,
    };
  };

  const launchApp = (appId: AppId, payload?: OSWindow['payload']) => {
    if (appId === 'remote-app' && payload?.remoteAppId) {
      launchRemoteApp(payload.remoteAppId);
      return;
    }

    setStartOpen(false);
    setQuickSettingsOpen(false);
    setNotifOpen(false);

    const existing = windows.find(
      (w) => w.appId === appId && w.desktopIndex === activeDesktop && !payload
    );
    if (existing) {
      focusWindow(existing.id);
      return;
    }

    const meta = APPS.find((a) => a.id === appId)!;
    const offset = (windows.length % 5) * 28;
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    const newWin: OSWindow = {
      id: `win-${appId}-${Date.now()}`,
      appId,
      title: lang === 'ar' ? meta.titleAr : meta.titleEn,
      x: 80 + offset,
      y: 36 + offset,
      width: meta.defaultW,
      height: meta.defaultH,
      minimized: false,
      snap: 'none',
      zIndex: nextZ,
      desktopIndex: activeDesktop,
      payload,
    };
    setWindows((prev) => [...prev, newWin]);
  };

  const closeWindow = (id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    if (snapMenuWinId === id) setSnapMenuWinId(null);
  };

  const minimizeWindow = (id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
  };

  const applySnap = (id: string, snap: SnapZone) => {
    setSnapMenuWinId(null);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, snap, minimized: false } : w))
    );
    focusWindow(id);
  };

  const getWindowStyle = (w: OSWindow): React.CSSProperties => {
    if (w.snap === 'maximized') {
      return { left: 0, top: 0, width: '100%', height: 'calc(100% - 52px)', zIndex: w.zIndex };
    }
    if (w.snap === 'left') {
      return { left: 0, top: 0, width: '50%', height: 'calc(100% - 52px)', zIndex: w.zIndex };
    }
    if (w.snap === 'right') {
      return { left: '50%', top: 0, width: '50%', height: 'calc(100% - 52px)', zIndex: w.zIndex };
    }
    if (w.snap === 'top-left') {
      return { left: 0, top: 0, width: '50%', height: 'calc((100% - 52px)/2)', zIndex: w.zIndex };
    }
    if (w.snap === 'top-right') {
      return { left: '50%', top: 0, width: '50%', height: 'calc((100% - 52px)/2)', zIndex: w.zIndex };
    }
    if (w.snap === 'bottom-left') {
      return { left: 0, top: 'calc((100% - 52px)/2)', width: '50%', height: 'calc((100% - 52px)/2)', zIndex: w.zIndex };
    }
    if (w.snap === 'bottom-right') {
      return { left: '50%', top: 'calc((100% - 52px)/2)', width: '50%', height: 'calc((100% - 52px)/2)', zIndex: w.zIndex };
    }
    return {
      left: w.x,
      top: w.y,
      width: w.width,
      height: w.height,
      zIndex: w.zIndex,
    };
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const visibleWindows = windows.filter((w) => w.desktopIndex === activeDesktop && !w.minimized);
  const taskbarWindows = windows.filter((w) => w.desktopIndex === activeDesktop);

  const installedRemoteApps = useMemo(
    () => remoteApps.filter((a) => a.installed),
    [remoteApps]
  );

  const searchResults = useMemo(() => {
    const q = startSearch.trim().toLowerCase();
    if (!q) return { apps: APPS, remote: installedRemoteApps, files: [] as VfsNode[] };
    return {
      apps: APPS.filter(
        (a) => a.titleEn.toLowerCase().includes(q) || a.titleAr.toLowerCase().includes(q)
      ),
      remote: installedRemoteApps.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ),
      files: vfs.filter(
        (n) => !n.inTrash && n.type === 'file' && n.name.toLowerCase().includes(q)
      ),
    };
  }, [startSearch, vfs, installedRemoteApps]);

  const desktopIcons: {
    id: string;
    labelEn: string;
    labelAr: string;
    icon: React.ElementType;
    action: () => void;
  }[] = [
    {
      id: 'di-pc',
      labelEn: 'UniSysDz Files',
      labelAr: 'ملفات النظام',
      icon: HardDrive,
      action: () => launchApp('file-manager'),
    },
    {
      id: 'di-browser',
      labelEn: 'Web Browser',
      labelAr: 'المتصفح والروابط',
      icon: Globe,
      action: () => launchApp('browser'),
    },
    {
      id: 'di-drivers',
      labelEn: 'Drivers',
      labelAr: 'التعريفات',
      icon: Cpu,
      action: () => launchApp('drivers'),
    },
    {
      id: 'di-store',
      labelEn: 'Software Center',
      labelAr: 'متجر البرامج',
      icon: ShoppingBag,
      action: () => launchApp('software-center'),
    },
    {
      id: 'di-term',
      labelEn: 'Terminal',
      labelAr: 'الطرفية',
      icon: Terminal,
      action: () => launchApp('terminal'),
    },
    {
      id: 'di-wine',
      labelEn: 'Compat Hub',
      labelAr: 'مركز التوافق',
      icon: Laptop,
      action: () => launchApp('wine-compat'),
    },
    {
      id: 'di-bin',
      labelEn: 'Recycle Bin',
      labelAr: 'سلة المحذوفات',
      icon: Trash2,
      action: () => launchApp('file-manager', { initialPath: 'trash' }),
    },
    {
      id: 'di-arch',
      labelEn: 'OS Build Studio',
      labelAr: 'معمارية UniSysDz',
      icon: LayoutGrid,
      action: onOpenArchitect,
    },
    ...installedRemoteApps
      .filter((a) =>
        ['dz-fox', 'dz-office', 'dz-notes', 'dz-devbox', 'dz-netguard', 'dz-quran-reader'].includes(a.id)
      )
      .map((a) => ({
        id: `di-remote-${a.id}`,
        labelEn:
          a.id === 'dz-fox'
            ? 'DzFox (Rust)'
            : a.id === 'dz-office'
            ? 'DzOffice (Rust)'
            : a.name,
        labelAr:
          a.id === 'dz-fox'
            ? 'DzFox (Rust)'
            : a.id === 'dz-office'
            ? 'DzOffice (Rust)'
            : a.name,
        icon:
          a.id === 'dz-fox'
            ? Flame
            : a.id === 'dz-office'
            ? FileSpreadsheet
            : Package,
        action: () => launchRemoteApp(a.id),
      })),
  ];

  const timeFormatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateFormatted = now.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });

  const renderAppContent = (win: OSWindow) => {
    switch (win.appId) {
      case 'file-manager':
        return (
          <FileManagerApp
            lang={lang}
            vfs={vfs}
            initialFolderId={win.payload?.initialPath}
            onCreateNode={onCreateNode}
            onTrashNode={onTrashNode}
            onRestoreNode={onRestoreNode}
            onEmptyTrash={onEmptyTrash}
            onOpenFile={(fileId) => launchApp('text-editor', { fileId })}
          />
        );
      case 'terminal':
        return (
          <TerminalApp
            vfs={vfs}
            packages={packages}
            remoteApps={remoteApps}
            onToggleRemoteInstall={onToggleRemoteInstall}
            lightweightMode={lightweightMode}
            onCreateNode={onCreateNode}
          />
        );
      case 'settings':
        return (
          <SettingsApp
            lang={lang}
            onChangeLang={onChangeLang}
            theme={theme}
            onChangeTheme={onChangeTheme}
            lightweightMode={lightweightMode}
            onToggleLightweight={() => setLightweightMode((v) => !v)}
            wifiEnabled={wifiEnabled}
            onToggleWifi={() => setWifiEnabled((v) => !v)}
            bluetoothEnabled={bluetoothEnabled}
            onToggleBluetooth={() => setBluetoothEnabled((v) => !v)}
            volume={volume}
            onChangeVolume={setVolume}
            firewallEnabled={firewallEnabled}
            onToggleFirewall={() => setFirewallEnabled((v) => !v)}
            usbEncrypted={usbEncrypted}
            onToggleUsbEncrypted={() => setUsbEncrypted((v) => !v)}
          />
        );
      case 'software-center':
        return (
          <SoftwareCenterApp
            lang={lang}
            packages={packages}
            onToggleInstall={onToggleInstall}
            remoteApps={remoteApps}
            onToggleRemoteInstall={onToggleRemoteInstall}
            onInstallAllRemote={onInstallAllRemote}
            onUninstallAllRemote={() => {
              onUninstallAllRemote();
              setWindows((prev) => prev.filter((w) => w.appId !== 'remote-app'));
            }}
            onLaunchRemoteApp={launchRemoteApp}
            onDownloadAppsRepoKit={onDownloadAppsRepoKit}
          />
        );
      case 'wine-compat':
        return <WineCompatApp lang={lang} />;
      case 'system-monitor':
        return (
          <SystemMonitorApp
            lang={lang}
            processes={processes}
            lightweightMode={lightweightMode}
            onKillProcess={onKillProcess}
          />
        );
      case 'browser':
        return (
          <WebBrowserApp
            lang={lang}
            initialUrl={win.payload?.initialUrl}
            onLaunchApp={(targetApp) => launchApp(targetApp)}
          />
        );
      case 'drivers':
        return (
          <DriversManagerApp
            lang={lang}
            drivers={drivers}
            onToggleDriver={onToggleDriver}
          />
        );
      case 'media-viewer':
        return (
          <MediaViewerApp
            lang={lang}
            vfs={vfs}
            onCaptureScreenshot={onCaptureScreenshot}
          />
        );
      case 'archive-pdf':
        return (
          <ArchivePdfApp
            lang={lang}
            vfs={vfs}
            onCreateArchive={onCreateArchive}
          />
        );
      case 'text-editor':
        return (
          <TextEditorApp
            lang={lang}
            vfs={vfs}
            fileId={win.payload?.fileId}
            onSaveFile={onSaveFile}
          />
        );
      case 'calculator':
        return <CalculatorApp />;
      case 'remote-app': {
        const rApp = remoteApps.find((a) => a.id === win.payload?.remoteAppId);
        if (!rApp) return null;
        return (
          <RemoteAppViewer
            lang={lang}
            app={rApp}
            onUninstall={(appId) => {
              onToggleRemoteInstall(appId);
              closeWindow(win.id);
            }}
          />
        );
      }
    }
  };

  if (sessionState === 'shutdown') {
    return (
      <div className="relative w-full h-[calc(100vh-57px)] min-h-[640px] bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center space-y-5">
        <UniSysDzLogo size={52} showText showSlogan showCredit lang={lang} />
        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold">
            {lang === 'ar' ? 'تم إيقاف تشغيل UniSysDz بأمان' : 'UniSysDz Live Session Safely Powered Off'}
          </h2>
          <p className="text-xs text-slate-400 max-w-md">
            {lang === 'ar'
              ? 'تم مزامنة قسم التخزين الدائم LUKS2 وحماية جميع الأقراص الداخلية. يمكنك الآن إزالة مفتاح USB.'
              : 'Encrypted LUKS2 USB persistence synced cleanly. Internal host disks remained untouched.'}
          </p>
        </div>
        <button
          onClick={() => setSessionState('active')}
          className="px-5 py-2 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700"
        >
          {lang === 'ar' ? 'إعادة الإقلاع من Live USB' : 'Boot Live USB Again'}
        </button>
      </div>
    );
  }

  return (
    <div
      ref={desktopRef}
      onClick={() => {
        setSelectedDesktopIcon(null);
        setStartOpen(false);
        setQuickSettingsOpen(false);
        setNotifOpen(false);
        setSnapMenuWinId(null);
      }}
      className="relative w-full h-[calc(100vh-57px)] min-h-[640px] overflow-hidden select-none bg-slate-900"
    >
      {/* Wallpaper Layer with Resilient CSS Fallback */}
      <div
        className={`absolute inset-0 ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800'
            : 'bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200'
        }`}
      >
        {!wallpaperError && (
          <img
            src={theme === 'dark' ? WALLPAPERS.dark : WALLPAPERS.light}
            alt="UniSysDz Desktop Wallpaper"
            referrerPolicy="no-referrer"
            onError={() => setWallpaperError(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Desktop Icons Grid */}
      <div className="relative z-0 p-4 grid grid-flow-col grid-rows-6 gap-2 w-fit">
        {desktopIcons.map((iconItem) => {
          const Icon = iconItem.icon;
          const isSelected = selectedDesktopIcon === iconItem.id;
          return (
            <button
              key={iconItem.id}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedDesktopIcon(iconItem.id);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                iconItem.action();
              }}
              className={`w-24 flex flex-col items-center gap-1.5 p-2 rounded-lg text-center transition-colors ${
                isSelected
                  ? 'bg-white/25 dark:bg-slate-900/50 ring-1 ring-white/40'
                  : 'hover:bg-white/15 dark:hover:bg-slate-900/30'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-slate-900/80 dark:bg-slate-950/80 text-amber-400 flex items-center justify-center shadow-sm border border-white/15">
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`text-[11px] font-medium leading-tight line-clamp-2 ${
                  theme === 'dark'
                    ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                    : 'text-slate-900 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]'
                }`}
              >
                {lang === 'ar' ? iconItem.labelAr : iconItem.labelEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* Open Windows */}
      {visibleWindows.map((win) => {
        const meta = getWindowMeta(win);
        const Icon = meta.icon;
        return (
          <div
            key={win.id}
            style={getWindowStyle(win)}
            onClick={(e) => {
              e.stopPropagation();
              focusWindow(win.id);
            }}
            className={`absolute flex flex-col rounded-xl overflow-hidden border border-slate-300/70 dark:border-slate-700/80 shadow-2xl bg-white dark:bg-slate-900 ${
              lightweightMode ? '' : 'backdrop-blur-md'
            }`}
          >
            {/* Title Bar */}
            <div
              onMouseDown={(e) => {
                if ((e.target as HTMLElement).closest('button')) return;
                focusWindow(win.id);
                draggingRef.current = {
                  winId: win.id,
                  startX: e.clientX,
                  startY: e.clientY,
                  origX: win.x,
                  origY: win.y,
                };
              }}
              onDoubleClick={() =>
                applySnap(win.id, win.snap === 'maximized' ? 'none' : 'maximized')
              }
              className="flex items-center justify-between px-3 py-2 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 cursor-grab active:cursor-grabbing"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    meta.isRemote
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-500'
                  }`}
                />
                <span className="text-xs font-medium text-slate-800 dark:text-slate-100 truncate">
                  {meta.title}
                </span>
              </div>

              <div className="relative flex items-center gap-1 shrink-0">
                <button
                  onClick={() => minimizeWindow(win.id)}
                  title="Minimize"
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSnapMenuWinId((prev) => (prev === win.id ? null : win.id));
                  }}
                  title="Snap Layouts"
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => closeWindow(win.id)}
                  title="Close"
                  className="p-1 rounded hover:bg-rose-600 hover:text-white text-slate-600 dark:text-slate-300"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* Snap Layouts Menu */}
                {snapMenuWinId === win.id && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 top-8 z-50 w-52 p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl space-y-2"
                  >
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {lang === 'ar' ? 'تخطيطات تقسيم النافذة' : 'Snap Layouts'}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        onClick={() => applySnap(win.id, 'left')}
                        className="p-1.5 rounded border border-slate-200 dark:border-slate-700 hover:border-amber-600 text-[10px] font-medium text-center"
                      >
                        Left 50%
                      </button>
                      <button
                        onClick={() => applySnap(win.id, 'right')}
                        className="p-1.5 rounded border border-slate-200 dark:border-slate-700 hover:border-amber-600 text-[10px] font-medium text-center"
                      >
                        Right 50%
                      </button>
                      <button
                        onClick={() => applySnap(win.id, 'maximized')}
                        className="p-1.5 rounded border border-slate-200 dark:border-slate-700 hover:border-amber-600 text-[10px] font-medium text-center"
                      >
                        Full
                      </button>
                      <button
                        onClick={() => applySnap(win.id, 'top-left')}
                        className="p-1.5 rounded border border-slate-200 dark:border-slate-700 hover:border-amber-600 text-[10px] text-center"
                      >
                        Top-L
                      </button>
                      <button
                        onClick={() => applySnap(win.id, 'top-right')}
                        className="p-1.5 rounded border border-slate-200 dark:border-slate-700 hover:border-amber-600 text-[10px] text-center"
                      >
                        Top-R
                      </button>
                      <button
                        onClick={() => applySnap(win.id, 'none')}
                        className="p-1.5 rounded border border-slate-200 dark:border-slate-700 hover:border-amber-600 text-[10px] text-center"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Window Body */}
            <div className="flex-1 min-h-0 overflow-hidden">{renderAppContent(win)}</div>
          </div>
        );
      })}

      {/* Start Menu (Windows 11-Inspired Centered Floating Panel) */}
      {startOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-14 left-1/2 -translate-x-1/2 z-50 w-[520px] max-w-[calc(100vw-24px)] max-h-[calc(100%-76px)] overflow-y-auto rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-2xl p-5 space-y-4 text-slate-900 dark:text-slate-100"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <UniSysDzLogo size={36} showText showSlogan showCredit lang={lang} />
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              autoFocus
              value={startSearch}
              onChange={(e) => setStartSearch(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'ابحث عن التطبيقات والملفات والإعدادات...'
                  : 'Search apps, files, and settings...'
              }
              className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
              {lang === 'ar' ? 'التطبيقات المثبتة' : 'Pinned Applications'}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {searchResults.apps.map((app) => {
                const Icon = app.icon;
                return (
                  <button
                    key={app.id}
                    onClick={() => launchApp(app.id)}
                    className="flex flex-col items-center gap-1.5 p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-center"
                  >
                    <Icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-[11px] font-medium truncate w-full">
                      {lang === 'ar' ? app.titleAr : app.titleEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {searchResults.remote.length > 0 && (
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                <span>
                  {lang === 'ar'
                    ? 'تطبيقات مكتبة GitHub (مثبتة مؤقتاً)'
                    : 'GitHub App Library (Temporary Install)'}
                </span>
                <span className="font-mono tabular-nums font-normal">
                  {searchResults.remote.length}/{remoteApps.length}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 max-h-36 overflow-y-auto">
                {searchResults.remote.map((rApp) => (
                  <button
                    key={rApp.id}
                    onClick={() => launchRemoteApp(rApp.id)}
                    className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-emerald-500/10 transition-colors text-center"
                  >
                    {rApp.id === 'dz-fox' ? (
                      <Flame className="w-4 h-4 text-orange-500" />
                    ) : rApp.id === 'dz-office' ? (
                      <FileSpreadsheet className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                    ) : (
                      <Package className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    )}
                    <span className="text-[11px] font-medium truncate w-full">
                      {rApp.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              {lang === 'ar' ? 'روابط ومراجع مهمة' : 'Important OS Links'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {IMPORTANT_LINKS.slice(0, 4).map((link) => (
                <button
                  key={link.id}
                  onClick={() => launchApp('browser', { initialUrl: link.url })}
                  className="px-2.5 py-1 text-[11px] rounded-md border border-slate-200 dark:border-slate-800 hover:border-emerald-600 text-slate-700 dark:text-slate-300"
                >
                  {lang === 'ar' ? link.titleAr.split('(')[0] : link.titleEn.split('&')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          {searchResults.files.length > 0 && (
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                {lang === 'ar' ? 'ملفات مطابقة' : 'Matching Files'}
              </div>
              <div className="space-y-1">
                {searchResults.files.slice(0, 4).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => launchApp('text-editor', { fileId: f.id })}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span className="font-medium truncate">{f.name}</span>
                    <span className="text-[11px] text-slate-400">Open</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Footer User & Power Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
            <div className="text-slate-600 dark:text-slate-300">
              <span className="font-semibold">live@unisysdz</span> · Live USB
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setStartOpen(false);
                  setSessionState('locked');
                }}
                title={lang === 'ar' ? 'قفل الشاشة' : 'Lock Screen'}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'قفل' : 'Lock'}</span>
              </button>
              <button
                onClick={() => {
                  setStartOpen(false);
                  setSessionState('shutdown');
                }}
                title={lang === 'ar' ? 'إيقاف التشغيل الآمن' : 'Safe Shutdown'}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-md hover:bg-rose-500/10 text-rose-600 dark:text-rose-400"
              >
                <Power className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'إيقاف' : 'Shutdown'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Settings Panel */}
      {quickSettingsOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-14 right-3 z-50 w-80 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-2xl p-4 space-y-4 text-slate-900 dark:text-slate-100"
        >
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setWifiEnabled((v) => !v)}
              className={`flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium border transition-colors ${
                wifiEnabled
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              <Wifi className="w-4 h-4 shrink-0" />
              <span>Wi-Fi</span>
            </button>
            <button
              onClick={() => setBluetoothEnabled((v) => !v)}
              className={`flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium border transition-colors ${
                bluetoothEnabled
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              <Bluetooth className="w-4 h-4 shrink-0" />
              <span>Bluetooth</span>
            </button>
            <button
              onClick={() => onChangeTheme(theme === 'dark' ? 'light' : 'dark')}
              className="flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium border bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-600"
            >
              {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            </button>
            <button
              onClick={() => setLightweightMode((v) => !v)}
              className={`flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium border transition-colors ${
                lightweightMode
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              <Zap className="w-4 h-4 shrink-0" />
              <span>{lang === 'ar' ? 'الوضع الخفيف' : '4GB Light'}</span>
            </button>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-medium">
                <Volume2 className="w-3.5 h-3.5" /> PipeWire Volume
              </span>
              <span className="font-mono tabular-nums">{volume}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
          </div>

          <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
            <span>USB Persist: {usbEncrypted ? 'LUKS2' : 'Standard'}</span>
            <span>Firewall: {firewallEnabled ? 'On' : 'Off'}</span>
          </div>
        </div>
      )}

      {/* Notification Center */}
      {notifOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-14 right-3 z-50 w-80 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-2xl p-4 space-y-3 text-slate-900 dark:text-slate-100"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">
              {lang === 'ar' ? 'مركز الإشعارات' : 'Notification Center'}
            </span>
            <div className="flex items-center gap-2 text-[11px]">
              <button onClick={onMarkAllNotificationsRead} className="text-amber-600 hover:underline">
                {lang === 'ar' ? 'قراءة الكل' : 'Mark read'}
              </button>
              <button onClick={onClearNotifications} className="text-slate-500 hover:underline">
                {lang === 'ar' ? 'مسح' : 'Clear'}
              </button>
            </div>
          </div>

          {notifications.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">
              {lang === 'ar' ? 'لا توجد إشعارات جديدة' : 'No new notifications'}
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-1"
                >
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span>{lang === 'ar' ? n.titleAr : n.titleEn}</span>
                    <span className="text-[10px] font-mono tabular-nums text-slate-400">
                      {n.timestamp}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lang === 'ar' ? n.bodyAr : n.bodyEn}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Lock Screen Overlay */}
      {sessionState === 'locked' && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-0 z-[100] bg-slate-950/85 backdrop-blur-xl flex flex-col items-center justify-center text-white space-y-6"
        >
          <UniSysDzLogo size={56} showText showSlogan showCredit lang={lang} />
          <div className="text-center space-y-1">
            <div className="text-6xl font-semibold tracking-tight tabular-nums">{timeFormatted}</div>
            <div className="text-sm text-slate-300">{dateFormatted}</div>
          </div>
          <div className="text-xs text-slate-300">
            live@unisysdz · Live USB Persistent Session
          </div>
          <button
            onClick={() => setSessionState('active')}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'فتح الجلسة' : 'Unlock Session'}</span>
          </button>
        </div>
      )}

      {/* Bottom Taskbar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`absolute bottom-0 inset-x-0 h-[52px] z-40 px-3 flex items-center justify-between border-t border-slate-200/80 dark:border-slate-800/90 ${
          theme === 'dark'
            ? 'bg-slate-950/88 text-slate-100'
            : 'bg-white/88 text-slate-900'
        } ${lightweightMode ? '' : 'backdrop-blur-xl'}`}
      >
        {/* Left: Virtual Desktop Switcher */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 shrink-0">
          <button
            onClick={() => setActiveDesktop(1)}
            className={`px-2 py-1 text-[11px] font-medium rounded transition-colors ${
              activeDesktop === 1
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            D1
          </button>
          <button
            onClick={() => setActiveDesktop(2)}
            className={`px-2 py-1 text-[11px] font-medium rounded transition-colors ${
              activeDesktop === 2
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            D2
          </button>
        </div>

        {/* Center: Start Button, Search & Pinned/Running Apps */}
        <div className="flex items-center gap-1.5 overflow-x-auto px-2">
          <button
            onClick={() => {
              setStartOpen((v) => !v);
              setQuickSettingsOpen(false);
              setNotifOpen(false);
            }}
            title="UniSysDz Start Menu"
            className={`p-1.5 rounded-lg transition-colors ${
              startOpen
                ? 'ring-2 ring-emerald-500 bg-slate-200/70 dark:bg-slate-800'
                : 'hover:bg-slate-200/70 dark:hover:bg-slate-800'
            }`}
          >
            <UniSysDzLogo size={22} />
          </button>

          <button
            onClick={() => {
              setStartOpen(true);
              setQuickSettingsOpen(false);
              setNotifOpen(false);
            }}
            title="Search"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:border-amber-600 whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'بحث' : 'Search'}</span>
          </button>

          <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" />

          {APPS.filter(
            (app) =>
              PINNED_TASKBAR_IDS.includes(app.id) ||
              taskbarWindows.some((w) => w.appId === app.id)
          ).map((app) => {
            const Icon = app.icon;
            const win = taskbarWindows.find((w) => w.appId === app.id);
            const isRunning = Boolean(win);
            const isFocused = win && !win.minimized;
            return (
              <button
                key={app.id}
                onClick={() => {
                  if (win) {
                    if (win.minimized) focusWindow(win.id);
                    else minimizeWindow(win.id);
                  } else {
                    launchApp(app.id);
                  }
                }}
                title={lang === 'ar' ? app.titleAr : app.titleEn}
                className={`relative p-2 rounded-lg transition-colors ${
                  isFocused
                    ? 'bg-slate-200/90 dark:bg-slate-800'
                    : 'hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                {isRunning && (
                  <span
                    className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all ${
                      isFocused ? 'w-3.5 bg-emerald-500' : 'w-1.5 bg-slate-400'
                    }`}
                  />
                )}
              </button>
            );
          })}

          {taskbarWindows
            .filter((w) => w.appId === 'remote-app')
            .map((win) => {
              const meta = getWindowMeta(win);
              const isFocused = !win.minimized;
              return (
                <button
                  key={win.id}
                  onClick={() => {
                    if (win.minimized) focusWindow(win.id);
                    else minimizeWindow(win.id);
                  }}
                  title={meta.title}
                  className={`relative p-2 rounded-lg transition-colors ${
                    isFocused
                      ? 'bg-slate-200/90 dark:bg-slate-800'
                      : 'hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Package className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span
                    className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all ${
                      isFocused ? 'w-3.5 bg-emerald-500' : 'w-1.5 bg-slate-400'
                    }`}
                  />
                </button>
              );
            })}
        </div>

        {/* Right: System Tray */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => onChangeLang(lang === 'ar' ? 'en' : 'ar')}
            className="px-2 py-1 text-[11px] font-semibold rounded hover:bg-slate-200/70 dark:hover:bg-slate-800"
            title="Switch Language"
          >
            {lang === 'ar' ? 'AR' : 'EN'}
          </button>

          <button
            onClick={() => {
              setQuickSettingsOpen((v) => !v);
              setNotifOpen(false);
              setStartOpen(false);
            }}
            title="Quick Settings"
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 text-xs"
          >
            <Wifi className={`w-3.5 h-3.5 ${wifiEnabled ? '' : 'opacity-40'}`} />
            <Volume2 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              setNotifOpen((v) => !v);
              setQuickSettingsOpen(false);
              setStartOpen(false);
            }}
            title="Notifications"
            className="relative p-1.5 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800"
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadCount > 0 && (
              <span className="sr-only">{unreadCount} unread notifications</span>
            )}
          </button>

          <div className="px-2 text-right leading-tight tabular-nums text-[11px]">
            <div className="font-medium">{timeFormatted}</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">{dateFormatted}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
