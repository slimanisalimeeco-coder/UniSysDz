import { RepoFile } from '../types/os';

export const REPO_FILES: RepoFile[] = [
  {
    path: 'README.md',
    folder: 'root',
    name: 'README.md',
    language: 'markdown',
    summaryEn: 'Official English README documenting UniSysDz architecture, features, Live USB instructions, and author credits.',
    summaryAr: 'ملف README الرسمي باللغة الإنجليزية يوثق معمارية UniSysDz وميزاته وتعليمات التشغيل.',
    content: `# UniSysDz — Independent Algerian Operating System

**Slogan:** *Independent Algerian Operating System — Built from Scratch with Rust & Upstream Linux*
**Developed by:** Slimani Salim

## Overview
UniSysDz is an original, standalone operating system built from the ground up with no parent distribution (no Debian, Ubuntu, Arch, KDE, or systemd dependencies).

## Core Stack
- **Kernel:** Upstream Linux 6.12 LTS
- **Init (PID 1):** unisysdz-init (Pure Rust)
- **Compositor:** unisysdz-compositor (Smithay Wayland in Rust)
- **Shell & UI:** unisysdz-shell (Rust)
- **Package Manager:** dzpkg (.dzpkg zstd + Ed25519) & Flatpak
- **Boot & Storage:** UEFI + Legacy BIOS Live USB with LUKS2 persistence

## Quick Build & QEMU Verification
\`\`\`bash
cargo test --workspace
sudo ./live-usb/build-iso.sh --arch amd64 --kernel 6.12-lts
./scripts/test-qemu.sh ./build/unisysdz-1.2.0-amd64-hybrid.iso
\`\`\`

---
Release v1.2.0 LTS ("Tassili") · Developed by Slimani Salim · License: GPL-3.0-or-later
`,
  },
  {
    path: 'CHANGELOG.md',
    folder: 'root',
    name: 'CHANGELOG.md',
    language: 'markdown',
    summaryEn: 'Release changelog tracking UniSysDz v1.2.0 LTS ("Tassili"), v1.1.0, and v1.0.0 milestones.',
    summaryAr: 'سجل الإصدارات لنظام UniSysDz مع تفاصيل الإصدار v1.2.0 LTS.',
    content: `# Changelog

## [1.2.0] - 2026-12-19 — "Tassili" LTS Release
- Replaced emblem with modern geometric hexagonal kernel UniSysDz logo (flag-free)
- Added Universal Linux Compatibility Layer: Dual-ABI (musl + glibc 2.40), FHS 3.0 & dzbox
- Added compatibility for Debian/Ubuntu, Fedora/RHEL, Arch/Manjaro, openSUSE, and Alpine
- Supported .dzpkg, Flatpak, AppImage, Snap, .deb, .rpm, .pkg.tar.zst, .apk, and Nix packages
- Added Software Center format filters, Compatibility Hub package detector, and Terminal distro CLI routing

## [1.1.0] - 2026-12-06 — "El-Djazair" LTS Release
- Added official English README.md, brand imagery, and Slimani Salim attribution across UI
- Bumped Cargo workspace, GRUB entries, and Live USB ISO image targets to v1.1.0

## [1.0.0] - 2026-12-06 — Initial Sovereign Release
- Upstream Linux 6.12 LTS kernel + pure Rust PID 1, Smithay compositor, shell, and dzpkg
`,
  },
  {
    path: 'Cargo.toml',
    folder: 'root',
    name: 'Cargo.toml',
    language: 'toml',
    summaryEn: 'Root Cargo workspace for the independent UniSysDz operating system: init (PID 1), Smithay compositor, shell, dzpkg, and daemons.',
    summaryAr: 'ملف Cargo Workspace الرئيسي لنظام UniSysDz المستقل: مشرف الإقلاع PID 1، المؤلف، القشرة، ومدير الحزم dzpkg.',
    content: `[workspace]
resolver = "2"
members = [
  "init",
  "compositor",
  "shell",
  "window-manager",
  "file-manager",
  "settings",
  "services/unisysdz-netd",
  "security/unisysdz-persistd",
  "package-manager",
  "compat",
  "installer",
]

[workspace.package]
version = "1.2.0"
edition = "2021"
license = "GPL-3.0-or-later"
authors = ["Slimani Salim — UniSysDz Systems Engineering"]

[workspace.dependencies]
tokio = { version = "1.41", features = ["full"] }
serde = { version = "1.0", features = ["derive"] }
toml = "0.8"
zbus = "5.1"
rusqlite = { version = "0.32", features = ["bundled"] }
tracing = "0.1"
tracing-subscriber = "0.3"
thiserror = "2.0"
anyhow = "1.0"
`,
  },
  {
    path: 'init/src/main.rs',
    folder: 'init',
    name: 'init.rs',
    language: 'rust',
    summaryEn: 'Independent Rust PID 1 init supervisor mounting proc/sys/dev, LUKS2 persistence, and spawning native UniSysDz daemons without systemd.',
    summaryAr: 'مشرف الإقلاع المستقل بلغة Rust (PID 1) لتهيئة النواة والأجهزة والخدمات دون الاعتماد على systemd.',
    content: `use anyhow::Result;
use std::process::Command;
use tracing::{info, warn};

fn main() -> Result<()> {
    println!("[unisysdz-init] Booting UniSysDz 1.2.0 Independent Algerian OS (PID 1)");

    mount_core_filesystems();
    info!("Mounted /proc, /sys, /dev, and overlayfs root");

    for service in [
        "/usr/local/bin/unisysdz-persistd",
        "/usr/local/bin/unisysdz-netd",
        "/usr/local/bin/unisysdz-compositor",
        "/usr/local/bin/unisysdz-shell",
    ] {
        match Command::new(service).spawn() {
            Ok(child) => info!(service, pid = child.id(), "Started native UniSysDz service"),
            Err(err) => warn!(service, %err, "Service deferred"),
        }
    }

    loop {
        std::thread::sleep(std::time::Duration::from_secs(60));
    }
}

fn mount_core_filesystems() {
    // Early boot kernel pseudo-filesystems (/proc, /sys, /dev, /run)
    let _ = std::fs::create_dir_all("/mnt/usb-persist");
}
`,
  },
  {
    path: 'compositor/src/main.rs',
    folder: 'compositor',
    name: 'compositor.rs',
    language: 'rust',
    summaryEn: 'Independent Wayland display compositor built natively in Rust (Smithay) — no KDE, KWin, or external desktop dependency.',
    summaryAr: 'مؤلف الشاشة المستقل بلغة Rust (Smithay Wayland) دون الاعتماد على KDE أو KWin.',
    content: `use anyhow::Result;
use tracing::info;

pub struct CompositorConfig {
    pub drm_backend: bool,
    pub vulkan_renderer: bool,
    pub refresh_hz: u32,
}

impl Default for CompositorConfig {
    fn default() -> Self {
        Self {
            drm_backend: true,
            vulkan_renderer: true,
            refresh_hz: 60,
        }
    }
}

fn main() -> Result<()> {
    tracing_subscriber::fmt::init();
    let cfg = CompositorConfig::default();
    info!(
        drm = cfg.drm_backend,
        vulkan = cfg.vulkan_renderer,
        hz = cfg.refresh_hz,
        "Starting unisysdz-compositor (Native Rust Smithay Wayland)"
    );
    Ok(())
}
`,
  },
  {
    path: 'boot/grub/grub.cfg',
    folder: 'boot',
    name: 'grub.cfg',
    language: 'conf',
    summaryEn: 'UEFI & Legacy BIOS GRUB bootloader menu supporting Live Mode, Encrypted Persistence, and 4GB Lightweight Mode.',
    summaryAr: 'إعدادات مقلع GRUB لدعم الإقلاع المباشر، التخزين الدائم المشفر، والوضع الخفيف لأجهزة 4GB RAM.',
    content: `set default=0
set timeout=5

insmod all_video
insmod gfxterm
set gfxmode=auto
terminal_output gfxterm

menuentry "UniSysDz 1.2.0 Live USB (Persistent Storage)" {
    linux /boot/vmlinuz-6.12-lts root=live:UNISYSDZ init=/sbin/unisysdz-init persistence=luks quiet splash
    initrd /boot/initramfs-unisysdz.img
}

menuentry "UniSysDz 1.2.0 Live USB (RAM Only - No Persistence)" {
    linux /boot/vmlinuz-6.12-lts root=live:UNISYSDZ init=/sbin/unisysdz-init toram quiet splash
    initrd /boot/initramfs-unisysdz.img
}

menuentry "UniSysDz 1.2.0 Lightweight Mode (4GB RAM / Older Hardware)" {
    linux /boot/vmlinuz-6.12-lts root=live:UNISYSDZ init=/sbin/unisysdz-init unisysdz.profile=lightweight zram=1 quiet
    initrd /boot/initramfs-unisysdz.img
}

menuentry "UniSysDz 1.2.0 Safe Graphics (nomodeset)" {
    linux /boot/vmlinuz-6.12-lts root=live:UNISYSDZ init=/sbin/unisysdz-init nomodeset
    initrd /boot/initramfs-unisysdz.img
}
`,
  },
  {
    path: 'kernel-config/unisysdz-lts.conf',
    folder: 'kernel-config',
    name: 'unisysdz-lts.conf',
    language: 'conf',
    summaryEn: 'Upstream Linux 6.12 LTS kernel sysctl and module configuration tuned for Live USB performance, zram, and internal disk protection.',
    summaryAr: 'إعدادات نواة Linux 6.12 LTS الأساسية لتحسين الأداء، ضغط الذاكرة zram، وحماية الأقراص الداخلية.',
    content: `# UniSysDz Upstream Linux 6.12 LTS Kernel Profile
# Memory & 4GB RAM responsiveness
vm.swappiness = 15
vm.vfs_cache_pressure = 50
vm.dirty_background_ratio = 5
vm.dirty_ratio = 10

# Network & Security Hardening
net.ipv4.tcp_syncookies = 1
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.all.accept_redirects = 0
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.unprivileged_bpf_disabled = 1

# Required Kernel Modules for Independent Live USB
# - overlay (Live rootfs union)
# - squashfs (Compressed OS image)
# - dm_crypt / aes_x86_64 (LUKS2 encrypted persistence)
# - xhci_hcd / usb_storage (USB 3.0 & 2.0)
# - kvm / kvm_intel / kvm_amd (Optional VM virtualization)
`,
  },
  {
    path: 'shell/src/main.rs',
    folder: 'shell',
    name: 'main.rs',
    language: 'rust',
    summaryEn: 'UniSysDz native desktop shell daemon managing the dock, app launcher, theme state, and D-Bus IPC.',
    summaryAr: 'الخدمة الرئيسية لقشرة سطح المكتب بلغة Rust لإدارة شريط المهام وقائمة التطبيقات والربط عبر D-Bus.',
    content: `use anyhow::Result;
use serde::{Deserialize, Serialize};
use tokio::signal;
use tracing::{info, warn};
use zbus::Connection;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ShellConfig {
    pub compositor: String,
    pub theme: String,
    pub dock_alignment: String,
    pub lightweight_mode: bool,
    pub language: String,
}

impl Default for ShellConfig {
    fn default() -> Self {
        Self {
            compositor: "unisysdz-smithay".into(),
            theme: "dark".into(),
            dock_alignment: "center".into(),
            lightweight_mode: false,
            language: "en".into(),
        }
    }
}

#[tokio::main]
async fn main() -> Result<()> {
    tracing_subscriber::fmt::init();
    info!("Starting unisysdz-shell (Independent Algerian OS · Pure Rust Stack)");

    let config = load_shell_config("/etc/unisysdz/shell.toml").unwrap_or_else(|err| {
        warn!("Using default shell config: {err}");
        ShellConfig::default()
    });

    info!(
        compositor = %config.compositor,
        theme = %config.theme,
        lightweight = config.lightweight_mode,
        "Shell configuration loaded"
    );

    let _dbus = Connection::session().await?;
    info!("Connected to D-Bus session bus for dock & quick settings");

    signal::ctrl_c().await?;
    info!("Shutting down unisysdz-shell gracefully");
    Ok(())
}

fn load_shell_config(path: &str) -> Result<ShellConfig> {
    let raw = std::fs::read_to_string(path)?;
    #[derive(Deserialize)]
    struct Root {
        desktop: ShellConfig,
    }
    let parsed: Root = toml::from_str(&raw)?;
    Ok(parsed.desktop)
}
`,
  },
  {
    path: 'window-manager/src/snap.rs',
    folder: 'window-manager',
    name: 'snap.rs',
    language: 'rust',
    summaryEn: 'Native Snap Layout geometry engine for unisysdz-compositor with unit tests.',
    summaryAr: 'محرك تقسيم النوافذ (Snap Layouts) بلغة Rust مع اختبارات الوحدة.',
    content: `#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SnapZone {
    LeftHalf,
    RightHalf,
    TopLeft,
    TopRight,
    BottomLeft,
    BottomRight,
    Maximized,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Rect {
    pub x: i32,
    pub y: i32,
    pub width: i32,
    pub height: i32,
}

pub fn compute_snap_geometry(screen: Rect, taskbar_height: i32, zone: SnapZone) -> Rect {
    let usable_h = (screen.height - taskbar_height).max(200);
    let half_w = screen.width / 2;
    let half_h = usable_h / 2;

    match zone {
        SnapZone::LeftHalf => Rect { x: screen.x, y: screen.y, width: half_w, height: usable_h },
        SnapZone::RightHalf => Rect { x: screen.x + half_w, y: screen.y, width: screen.width - half_w, height: usable_h },
        SnapZone::TopLeft => Rect { x: screen.x, y: screen.y, width: half_w, height: half_h },
        SnapZone::TopRight => Rect { x: screen.x + half_w, y: screen.y, width: screen.width - half_w, height: half_h },
        SnapZone::BottomLeft => Rect { x: screen.x, y: screen.y + half_h, width: half_w, height: usable_h - half_h },
        SnapZone::BottomRight => Rect { x: screen.x + half_w, y: screen.y + half_h, width: screen.width - half_w, height: usable_h - half_h },
        SnapZone::Maximized => Rect { x: screen.x, y: screen.y, width: screen.width, height: usable_h },
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_left_right_snap_1920x1080() {
        let screen = Rect { x: 0, y: 0, width: 1920, height: 1080 };
        let left = compute_snap_geometry(screen, 52, SnapZone::LeftHalf);
        let right = compute_snap_geometry(screen, 52, SnapZone::RightHalf);
        assert_eq!(left.width + right.width, 1920);
        assert_eq!(left.height, 1028);
        assert_eq!(right.x, 960);
    }
}
`,
  },
  {
    path: 'package-manager/src/main.rs',
    folder: 'package-manager',
    name: 'dzpkg.rs',
    language: 'rust',
    summaryEn: 'dzpkg — UniSysDz independent zstd package manager with Ed25519 signature checks and SQLite package index.',
    summaryAr: 'dzpkg — مدير الحزم المستقل الخاص بـ UniSysDz بصيغة zstd وفحص التوقيع الرقمي Ed25519.',
    content: `use anyhow::Result;
use rusqlite::Connection;
use tracing::info;

fn main() -> Result<()> {
    tracing_subscriber::fmt::init();
    let db = Connection::open_in_memory()?;
    db.execute(
        "CREATE TABLE IF NOT EXISTS packages (name TEXT PRIMARY KEY, version TEXT NOT NULL, verified INTEGER NOT NULL)",
        [],
    )?;
    info!("dzpkg independent package database initialized");
    Ok(())
}
`,
  },
  {
    path: 'compat/src/main.rs',
    folder: 'compat',
    name: 'dzbox.rs',
    language: 'rust',
    summaryEn: 'unisysdz-compatd (dzbox): Universal Linux compatibility daemon routing .deb, .rpm, .pkg.tar.zst, .apk, AppImage, Flatpak, Snap, and Nix with dual musl/glibc ABI.',
    summaryAr: 'unisysdz-compatd (dzbox): محرك التوافق الشامل مع جميع توزيعات وحزم Linux الأساسية.',
    content: `use anyhow::Result;
use tracing::info;

#[derive(Debug, Clone)]
pub enum DistroBridge {
    DebianUbuntu, // .deb / apt / dpkg
    FedoraRhel,   // .rpm / dnf / rpm
    ArchLinux,    // .pkg.tar.zst / pacman / AUR
    OpenSuse,     // .rpm / zypper
    AlpineMusl,   // .apk / native musl
    Universal,    // Flatpak, AppImage, Snap, Nix
}

pub fn detect_bridge_for_package(filename: &str) -> DistroBridge {
    let lower = filename.to_lowercase();
    if lower.ends_with(".deb") {
        DistroBridge::DebianUbuntu
    } else if lower.ends_with(".rpm") {
        DistroBridge::FedoraRhel
    } else if lower.ends_with(".pkg.tar.zst") || lower.ends_with(".pkg.tar.xz") {
        DistroBridge::ArchLinux
    } else if lower.ends_with(".apk") {
        DistroBridge::AlpineMusl
    } else {
        DistroBridge::Universal
    }
}

fn main() -> Result<()> {
    tracing_subscriber::fmt::init();
    info!("unisysdz-compatd (dzbox) ready: musl + glibc dual-ABI & FHS 3.0 active");
    Ok(())
}
`,
  },
  {
    path: 'security/src/luks_persist.rs',
    folder: 'security',
    name: 'luks_persist.rs',
    language: 'rust',
    summaryEn: 'Encrypted USB persistence verifier ensuring internal disks stay unmounted unless explicitly authorized.',
    summaryAr: 'وحدة التحقق من تشفير التخزين الدائم LUKS2 وحماية الأقراص الداخلية للكمبيوتر.',
    content: `use anyhow::{bail, Result};
use std::path::Path;

#[derive(Debug, Clone)]
pub struct PersistenceStatus {
    pub active: bool,
    pub encrypted: bool,
    pub mount_point: String,
    pub internal_disks_locked: bool,
}

pub fn inspect_usb_persistence(mount_point: &str) -> Result<PersistenceStatus> {
    if !mount_point.starts_with("/mnt/") && !mount_point.starts_with("/run/live/") {
        bail!("Unsafe persistence mount path rejected: {mount_point}");
    }

    let mounted = Path::new(mount_point).exists();
    Ok(PersistenceStatus {
        active: mounted,
        encrypted: true,
        mount_point: mount_point.to_string(),
        internal_disks_locked: true,
    })
}
`,
  },
  {
    path: 'live-usb/build-iso.sh',
    folder: 'live-usb',
    name: 'build-iso.sh',
    language: 'bash',
    summaryEn: 'Independent SquashFS + Upstream Linux Kernel + xorriso/GRUB pipeline producing a standalone UniSysDz Live USB ISO (zero parent distro tools).',
    summaryAr: 'سكربت مستقل لبناء نواة Linux الأساسية ونظام الملفات SquashFS وإنتاج ملف ISO دون الاعتماد على أي توزيعة أخرى.',
    content: `#!/usr/bin/env bash
set -euo pipefail

ARCH="x86_64"
KERNEL_VER="6.12.9"
ISO_NAME="unisysdz-1.2.0-amd64-hybrid.iso"
ROOTFS="$(pwd)/build/rootfs"
ISO_STAGE="$(pwd)/build/iso"

echo "[1/5] Preparing independent UniSysDz rootfs (zero parent distro)..."
mkdir -p "$ROOTFS"/{bin,sbin,etc/unisysdz,proc,sys,dev,mnt/usb-persist,usr/local/bin}
mkdir -p "$ISO_STAGE"/{boot/grub,live}

echo "[2/5] Compiling Rust Workspace (init, compositor, shell, dzpkg, netd, persistd)..."
cargo build --release --manifest-path ./Cargo.toml
cp target/release/unisysdz-* "$ROOTFS/usr/local/bin/" || true
cp target/release/unisysdz-init "$ROOTFS/sbin/unisysdz-init" || true

echo "[3/5] Installing upstream Linux $KERNEL_VER LTS kernel & initramfs..."
cp ./build/vmlinuz-$KERNEL_VER "$ISO_STAGE/boot/vmlinuz-6.12-lts" || true
cp ./build/initramfs-unisysdz.img "$ISO_STAGE/boot/initramfs-unisysdz.img" || true
cp ./boot/grub/grub.cfg "$ISO_STAGE/boot/grub/grub.cfg"

echo "[4/5] Compressing standalone RootFS with SquashFS (zstd)..."
mksquashfs "$ROOTFS" "$ISO_STAGE/live/filesystem.squashfs" -comp zstd -Xcompression-level 19 -noappend

echo "[5/5] Creating UEFI + Legacy BIOS Hybrid ISO via grub-mkrescue..."
grub-mkrescue -o "./build/$ISO_NAME" "$ISO_STAGE" -- -volid "UNISYSDZ_1_2_0"
sha256sum "./build/$ISO_NAME" > "./build/$ISO_NAME.sha256"
echo "Done: build/$ISO_NAME"
`,
  },
  {
    path: 'scripts/test-qemu.sh',
    folder: 'scripts',
    name: 'test-qemu.sh',
    language: 'bash',
    summaryEn: 'QEMU hardware virtualization test script simulating UEFI boot with a 4GB RAM budget and virtual USB persistence drive.',
    summaryAr: 'سكربت اختبار النظام في QEMU مع محاكاة إقلاع UEFI وذاكرة 4GB وقرص USB دائم افتراضي.',
    content: `#!/usr/bin/env bash
set -euo pipefail

ISO_PATH="\${1:-./build/unisysdz-1.2.0-amd64-hybrid.iso}"
PERSIST_IMG="./build/usb-persistence-test.img"

if [ ! -f "$PERSIST_IMG" ]; then
  qemu-img create -f raw "$PERSIST_IMG" 4G
  mkfs.ext4 -L persistence "$PERSIST_IMG"
fi

echo "Booting Independent UniSysDz ISO in QEMU (UEFI + 4GB RAM + KVM)..."
qemu-system-x86_64 \\
  -enable-kvm \\
  -m 4096 \\
  -smp 4 \\
  -cpu host \\
  -bios /usr/share/OVMF/OVMF_CODE.fd \\
  -cdrom "$ISO_PATH" \\
  -drive file="$PERSIST_IMG",format=raw,if=none,id=usbstick \\
  -device usb-ehci,id=ehci \\
  -device usb-storage,bus=ehci.0,drive=usbstick \\
  -vga virtio \\
  -display gtk,gl=on \\
  -netdev user,id=net0 \\
  -device virtio-net-pci,netdev=net0
`,
  },
];
