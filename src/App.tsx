import { useEffect, useState } from 'react';
import { ArchitectureView } from './components/architect/ArchitectureView';
import { LiveUsbGuideView } from './components/architect/LiveUsbGuideView';
import { WorkspaceExplorerView } from './components/architect/WorkspaceExplorerView';
import { DesktopEnvironment } from './components/desktop/DesktopEnvironment';
import {
  INITIAL_DRIVERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PACKAGES,
  INITIAL_PROCESSES,
  INITIAL_VFS,
  WALLPAPERS,
} from './data/osDefaults';
import {
  APPS_CATALOG_JSON_TEXT,
  INITIAL_GITHUB_REPO_APPS,
} from './data/githubAppsLibrary';
import { REPO_FILES } from './data/rustlinuxRepo';
import {
  ArchitectureDecision,
  HardwareDriver,
  Language,
  RemoteRepoApp,
  SoftwarePackage,
  SystemNotification,
  SystemProcess,
  ThemeMode,
  TopView,
  VfsNode,
} from './types/os';

export default function App() {
  const [view, setView] = useState<TopView>('desktop');
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>('dark');

  const [vfs, setVfs] = useState<VfsNode[]>(INITIAL_VFS);
  const [drivers, setDrivers] = useState<HardwareDriver[]>(INITIAL_DRIVERS);
  const [packages, setPackages] = useState<SoftwarePackage[]>(INITIAL_PACKAGES);
  // Temporary preview install: mount all 12 external unisysdz-apps into /mnt/usb-persist
  // so the user can test them inside the OS (source catalog stays installed: false).
  const [remoteApps, setRemoteApps] = useState<RemoteRepoApp[]>(() =>
    INITIAL_GITHUB_REPO_APPS.map((app) => ({ ...app, installed: true }))
  );
  const [processes, setProcesses] = useState<SystemProcess[]>(INITIAL_PROCESSES);
  const [notifications, setNotifications] = useState<SystemNotification[]>([
    {
      id: 'notif-temp-gh-install',
      titleEn: `${INITIAL_GITHUB_REPO_APPS.length} GitHub Apps Temporarily Installed`,
      titleAr: `تم تثبيت ${INITIAL_GITHUB_REPO_APPS.length} تطبيقاً من GitHub مؤقتاً`,
      bodyEn:
        'External apps from unisysdz-apps (including DzFox browser and DzOffice Rust suite) are mounted in /mnt/usb-persist for preview. Open them from the Desktop or Start Menu.',
      bodyAr:
        'تم تثبيت تطبيقات مكتبة unisysdz-apps الخارجية (بما فيها متصفح DzFox وحزمة DzOffice المبنية بلغة Rust) مؤقتاً للمعاينة من سطح المكتب أو قائمة ابدأ.',
      timestamp: new Date().toTimeString().slice(0, 5),
      read: false,
    },
    ...INITIAL_NOTIFICATIONS,
  ]);

  const [decision, setDecision] = useState<ArchitectureDecision>({
    desktopType: 'smithay-rust',
    libcBase: 'musl-independent',
    bootMode: 'live-plus-installer',
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleCreateNode = (parentId: string, name: string, type: 'folder' | 'file') => {
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const newNode: VfsNode = {
      id: `node-${Date.now()}`,
      name,
      type,
      parentId,
      content: type === 'file' ? '' : undefined,
      sizeBytes: type === 'file' ? 0 : undefined,
      modifiedAt: nowStr,
    };
    setVfs((prev) => [...prev, newNode]);
  };

  const handleTrashNode = (id: string) => {
    setVfs((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, inTrash: true, originalParentId: n.parentId } : n
      )
    );
  };

  const handleRestoreNode = (id: string) => {
    setVfs((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, inTrash: false, parentId: n.originalParentId || 'user' }
          : n
      )
    );
  };

  const handleEmptyTrash = () => {
    setVfs((prev) => prev.filter((n) => !n.inTrash));
  };

  const handleSaveFile = (fileId: string, content: string) => {
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setVfs((prev) =>
      prev.map((n) =>
        n.id === fileId
          ? { ...n, content, sizeBytes: content.length, modifiedAt: nowStr }
          : n
      )
    );
  };

  const handleToggleInstall = (pkgId: string) => {
    setPackages((prev) =>
      prev.map((pkg) => {
        if (pkg.id !== pkgId) return pkg;
        const nextInstalled = !pkg.installed;
        setNotifications((nPrev) => [
          {
            id: `notif-${Date.now()}`,
            titleEn: nextInstalled ? `Installed ${pkg.name}` : `Removed ${pkg.name}`,
            titleAr: nextInstalled ? `تم تثبيت ${pkg.name}` : `تمت إزالة ${pkg.name}`,
            bodyEn: `${pkg.format} package updated cleanly in Live USB overlay.`,
            bodyAr: `تم تحديث الحزمة (${pkg.format}) في طبقة التخزين الدائم بنجاح.`,
            timestamp: new Date().toTimeString().slice(0, 5),
            read: false,
          },
          ...nPrev,
        ]);
        return { ...pkg, installed: nextInstalled };
      })
    );
  };

  const handleToggleRemoteInstall = (appId: string) => {
    setRemoteApps((prev) =>
      prev.map((app) => {
        if (app.id !== appId) return app;
        const nextInstalled = !app.installed;
        setNotifications((nPrev) => [
          {
            id: `notif-gh-${Date.now()}`,
            titleEn: nextInstalled
              ? `Installed ${app.name} from GitHub`
              : `Removed ${app.name}`,
            titleAr: nextInstalled
              ? `تم تثبيت ${app.name} من مكتبة GitHub`
              : `تمت إزالة ${app.name}`,
            bodyEn: nextInstalled
              ? `Fetched from external unisysdz-apps (${app.format}) into persistent storage — base OS untouched.`
              : 'Removed cleanly from /mnt/usb-persist without affecting UniSysDz base files.',
            bodyAr: nextInstalled
              ? `تم الجلب من مستودع unisysdz-apps الخارجي (${app.format}) دون تضخيم النظام الأساسي.`
              : 'تمت الإزالة من مساحة التخزين الدائمة دون المساس بملفات النظام الأساسي.',
            timestamp: new Date().toTimeString().slice(0, 5),
            read: false,
          },
          ...nPrev,
        ]);
        return { ...app, installed: nextInstalled };
      })
    );
  };

  const handleInstallAllRemoteApps = () => {
    setRemoteApps((prev) => prev.map((app) => ({ ...app, installed: true })));
    setNotifications((nPrev) => [
      {
        id: `notif-gh-all-on-${Date.now()}`,
        titleEn: `Installed All ${remoteApps.length} GitHub Apps`,
        titleAr: `تم تثبيت جميع تطبيقات GitHub (${remoteApps.length})`,
        bodyEn: 'Mounted temporarily into /mnt/usb-persist. Base UniSysDz OS remains unmodified.',
        bodyAr: 'تم التثبيت المؤقت في طبقة التخزين الدائمة دون تعديل النظام الأساسي.',
        timestamp: new Date().toTimeString().slice(0, 5),
        read: false,
      },
      ...nPrev,
    ]);
  };

  const handleUninstallAllRemoteApps = () => {
    setRemoteApps((prev) => prev.map((app) => ({ ...app, installed: false })));
    setNotifications((nPrev) => [
      {
        id: `notif-gh-all-off-${Date.now()}`,
        titleEn: 'Removed Temporary GitHub Apps',
        titleAr: 'تمت إزالة تطبيقات GitHub المؤقتة',
        bodyEn: 'Returned to the clean minimal UniSysDz base OS image.',
        bodyAr: 'تمت العودة إلى النظام الأساسي النظيف دون أي تطبيقات خارجية.',
        timestamp: new Date().toTimeString().slice(0, 5),
        read: false,
      },
      ...nPrev,
    ]);
  };

  const handleDownloadAppsRepoKit = () => {
    const manifests = remoteApps
      .map(
        (app) => `cat << 'TOML_EOF' > "${app.manifestPath}"
id = "${app.id}"
name = "${app.name}"
publisher = "${app.publisher}"
category = "${app.category}"
format = "${app.format}"
version = "${app.version}"
size_mb = ${app.sizeMb}
license = "${app.license}"
asset_file = "${app.assetFile}"
sha256 = "${app.sha256}"
permissions = ${JSON.stringify(app.permissions)}
description_en = "${app.descriptionEn}"
description_ar = "${app.descriptionAr}"
TOML_EOF`
      )
      .join('\n\n');

    const script = `#!/usr/bin/env bash
# Standalone UniSysDz External GitHub App Library initializer (unisysdz-apps)
# Keep this repository separate from the UniSysDz OS repository.
set -euo pipefail

mkdir -p unisysdz-apps/{catalog,manifests,scripts,.github/workflows}
cd unisysdz-apps

cat << 'CATALOG_EOF' > "catalog/index.json"
${APPS_CATALOG_JSON_TEXT}
CATALOG_EOF

${manifests}

echo "Standalone unisysdz-apps repository created in $(pwd)"
echo "Push to GitHub: git init -b main && git add . && git commit -m 'feat: init unisysdz-apps' && git remote add origin https://github.com/<you>/unisysdz-apps.git && git push -u origin main"
`;
    const blob = new Blob([script], { type: 'text/x-shellscript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'init-unisysdz-apps-repo.sh';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleKillProcess = (pid: number) => {
    setProcesses((prev) => prev.filter((p) => p.pid !== pid));
  };

  const handleToggleDriver = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((d) =>
        d.id === driverId
          ? { ...d, status: d.status === 'Active' ? 'Available' : 'Active' }
          : d
      )
    );
  };

  const handleCaptureScreenshot = () => {
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const stamp = new Date().toTimeString().slice(0, 8).replace(/:/g, '');
    const shot: VfsNode = {
      id: `shot-${Date.now()}`,
      name: `Screenshot_${stamp}.jpg`,
      type: 'file',
      parentId: 'pictures',
      imageSrc: theme === 'dark' ? WALLPAPERS.dark : WALLPAPERS.light,
      sizeBytes: 1248000,
      modifiedAt: nowStr,
      content: '[Captured UniSysDz Desktop Screenshot]',
    };
    setVfs((prev) => [...prev, shot]);
  };

  const handleCreateArchive = (archiveName: string, fileNames: string[]) => {
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const archiveNode: VfsNode = {
      id: `arch-${Date.now()}`,
      name: archiveName,
      type: 'file',
      parentId: 'downloads',
      sizeBytes: fileNames.length * 4096,
      modifiedAt: nowStr,
      content: `Compressed zstd archive containing:\n- ${fileNames.join('\n- ')}`,
    };
    setVfs((prev) => [...prev, archiveNode]);
  };

  const handleDownloadStarterKit = () => {
    const dirs = [
      'init/src',
      'compositor/src',
      'boot/grub',
      'kernel-config',
      'system',
      'services/unisysdz-netd/src',
      'desktop',
      'shell/src',
      'window-manager/src',
      'file-manager/src',
      'settings/src',
      'applications',
      'security/src',
      'package-manager/src',
      'compat/src',
      'installer',
      'live-usb',
      'themes',
      'scripts',
      'tests',
      'documentation',
      'build',
    ];

    const fileWrites = REPO_FILES.map(
      (f) =>
        `mkdir -p "$(dirname "${f.path}")"\ncat << 'UNISYSDZ_EOF' > "${f.path}"\n${f.content}\nUNISYSDZ_EOF\n`
    ).join('\n');

    const script = `#!/usr/bin/env bash
# UniSysDz Bootstrap Kit — Independent Original Algerian OS
# Stack: ${decision.desktopType} | Userland: ${decision.libcBase} | Boot: ${decision.bootMode}
set -euo pipefail

mkdir -p unisysdz && cd unisysdz
mkdir -p ${dirs.join(' ')}

${fileWrites}

chmod +x live-usb/build-iso.sh scripts/test-qemu.sh
echo "UniSysDz workspace initialized in $(pwd)"
echo "Next step: cargo check --workspace && sudo ./live-usb/build-iso.sh"
`;

    const blob = new Blob([script], { type: 'text/x-shellscript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bootstrap-unisysdz.sh';
    a.click();
    URL.revokeObjectURL(url);
  };

  const navItems: { id: TopView; labelEn: string; labelAr: string }[] = [
    { id: 'desktop', labelEn: 'Live Desktop', labelAr: 'سطح المكتب' },
    { id: 'architecture', labelEn: 'Architecture', labelAr: 'المعمارية' },
    { id: 'workspace', labelEn: 'Workspace', labelAr: 'ملفات Rust' },
    { id: 'live-usb', labelEn: 'Live USB', labelAr: 'تشغيل USB' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* 3-Zone Top Bar Contract */}
      <header className="h-[57px] shrink-0 flex items-center justify-between gap-8 px-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 z-50">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => setView('desktop')}
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
        >
          UniSysDz
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav className="flex items-center gap-6 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 overflow-x-auto">
          {navItems.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  active
                    ? 'text-slate-900 dark:text-white border-amber-600'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lang === 'ar' ? item.labelAr : item.labelEn}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            onClick={handleDownloadStarterKit}
            className="px-4 py-2 text-xs font-medium rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'ar' ? 'تصدير الحزمة' : 'Export Kit'}
          </button>
        </div>
      </header>

      {/* Main Viewport */}
      <main className="flex-1 min-h-0">
        {view === 'desktop' && (
          <DesktopEnvironment
            lang={lang}
            onChangeLang={setLang}
            theme={theme}
            onChangeTheme={setTheme}
            vfs={vfs}
            onCreateNode={handleCreateNode}
            onTrashNode={handleTrashNode}
            onRestoreNode={handleRestoreNode}
            onEmptyTrash={handleEmptyTrash}
            onSaveFile={handleSaveFile}
            onCaptureScreenshot={handleCaptureScreenshot}
            onCreateArchive={handleCreateArchive}
            drivers={drivers}
            onToggleDriver={handleToggleDriver}
            packages={packages}
            onToggleInstall={handleToggleInstall}
            remoteApps={remoteApps}
            onToggleRemoteInstall={handleToggleRemoteInstall}
            onInstallAllRemote={handleInstallAllRemoteApps}
            onUninstallAllRemote={handleUninstallAllRemoteApps}
            onDownloadAppsRepoKit={handleDownloadAppsRepoKit}
            processes={processes}
            onKillProcess={handleKillProcess}
            notifications={notifications}
            onMarkAllNotificationsRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            }
            onClearNotifications={() => setNotifications([])}
            onOpenArchitect={() => setView('architecture')}
          />
        )}

        {view === 'architecture' && (
          <ArchitectureView
            lang={lang}
            onChangeLang={setLang}
            decision={decision}
            onChangeDecision={setDecision}
            onJumpToWorkspace={() => setView('workspace')}
          />
        )}

        {view === 'workspace' && (
          <WorkspaceExplorerView
            lang={lang}
            onDownloadStarterKit={handleDownloadStarterKit}
          />
        )}

        {view === 'live-usb' && (
          <LiveUsbGuideView
            lang={lang}
            onDownloadStarterKit={handleDownloadStarterKit}
          />
        )}
      </main>
    </div>
  );
}
