export type Language = 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';
export type TopView = 'desktop' | 'architecture' | 'workspace' | 'live-usb';

export type AppId =
  | 'file-manager'
  | 'browser'
  | 'terminal'
  | 'drivers'
  | 'settings'
  | 'software-center'
  | 'wine-compat'
  | 'system-monitor'
  | 'media-viewer'
  | 'archive-pdf'
  | 'text-editor'
  | 'calculator'
  | 'remote-app';

export type SnapZone =
  | 'none'
  | 'left'
  | 'right'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'maximized';

export interface OSWindow {
  id: string;
  appId: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minimized: boolean;
  snap: SnapZone;
  zIndex: number;
  desktopIndex: 1 | 2;
  payload?: {
    fileId?: string;
    initialPath?: string;
    initialUrl?: string;
    remoteAppId?: string;
  };
}

export interface VfsNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  parentId: string | null;
  content?: string;
  imageSrc?: string;
  sizeBytes?: number;
  modifiedAt: string;
  inTrash?: boolean;
  originalParentId?: string | null;
  readonly?: boolean;
}

export type PackageFormat =
  | 'Native (.dzpkg)'
  | 'Flatpak'
  | 'AppImage'
  | 'Snap'
  | '.deb (Debian/Ubuntu)'
  | '.rpm (Fedora/RHEL/SUSE)'
  | '.pkg.tar.zst (Arch)'
  | '.apk (Alpine)'
  | 'Nix'
  | 'Rust Crate';

export interface SoftwarePackage {
  id: string;
  name: string;
  publisher: string;
  category: 'Productivity' | 'Utilities' | 'Development' | 'Media' | 'Compatibility' | 'Security';
  format: PackageFormat;
  sourceDistro?: string;
  installCmd?: string;
  version: string;
  sizeMb: number;
  descriptionEn: string;
  descriptionAr: string;
  permissions: string[];
  installed: boolean;
}

export interface LinuxDistroCompat {
  id: string;
  distroFamily: string;
  distributions: string;
  packageFormat: string;
  packageManagers: string;
  abiRuntime: string;
  bridgeCommand: string;
  defaultEnabled: boolean;
  notesEn: string;
  notesAr: string;
}

export interface RemoteRepoApp {
  id: string;
  name: string;
  publisher: string;
  category: SoftwarePackage['category'];
  format: PackageFormat;
  version: string;
  sizeMb: number;
  license: string;
  assetFile: string;
  manifestPath: string;
  sha256: string;
  descriptionEn: string;
  descriptionAr: string;
  permissions: string[];
  installed: boolean;
}

export interface HardwareDriver {
  id: string;
  deviceName: string;
  category: 'Graphics' | 'Network' | 'Audio' | 'Storage & USB' | 'Peripherals';
  kernelModule: string;
  firmwarePackage: string;
  driverMode: 'Open-Source (Kernel)' | 'Non-Free Firmware' | 'Proprietary Option';
  status: 'Active' | 'Available';
  notesEn: string;
  notesAr: string;
}

export interface ImportantLink {
  id: string;
  titleEn: string;
  titleAr: string;
  url: string;
  category: 'OS & Kernel' | 'Rust Ecosystem' | 'Applications' | 'Compatibility' | 'Documentation';
  summaryEn: string;
  summaryAr: string;
  highlights: string[];
}

export interface WineCompatEntry {
  id: string;
  appName: string;
  category: string;
  layer: 'Wine 9.0' | 'Proton 9' | 'Bottles (DXVK)' | 'KVM/QEMU VM';
  tier: 'Platinum' | 'Gold' | 'Silver' | 'Incompatible';
  notesEn: string;
  notesAr: string;
}

export interface SystemProcess {
  pid: number;
  name: string;
  user: string;
  language: 'Rust' | 'C / Kernel' | 'Rust / Smithay';
  cpuPercent: number;
  memoryMb: number;
  status: 'Running' | 'Sleeping';
  essential?: boolean;
}

export interface SystemNotification {
  id: string;
  titleEn: string;
  titleAr: string;
  bodyEn: string;
  bodyAr: string;
  timestamp: string;
  read: boolean;
}

export interface RepoFile {
  path: string;
  folder: string;
  name: string;
  language: 'rust' | 'toml' | 'bash' | 'conf' | 'markdown';
  summaryEn: string;
  summaryAr: string;
  content: string;
}

export interface BuildPhase {
  phase: number;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  command: string;
  expectedResultEn: string;
  expectedResultAr: string;
}

export interface ArchitectureDecision {
  desktopType: 'smithay-rust' | 'gtk4-rust' | 'minimal-tty';
  libcBase: 'musl-independent' | 'glibc-independent';
  bootMode: 'live-plus-installer' | 'live-only';
}
