<div align="center">
  <img src="src/assets/images/unisysdz_brand_emblem_1796574367679.jpg" alt="UniSysDz Official Operating System Logo" width="120" />

  <h1>UniSysDz <small>v1.2.0 LTS</small></h1>
  <p><strong>Independent Algerian Operating System — Built from Scratch with Rust &amp; Upstream Linux</strong></p>
  <p><em>"Sovereign Engineering · Zero Parent Distribution · Live USB Ready"</em></p>
  <p><strong>Developed by Slimani Salim</strong> · <a href="RELEASE_NOTES.md">Release Notes (v1.2.0)</a> · <a href="CHANGELOG.md">Changelog</a></p>
</div>

<p align="center">
  <img src="src/assets/images/unisysdz_os_showcase_1796573925698.jpg" alt="UniSysDz Running on Laptop with Live USB Boot Drive" width="100%" />
</p>

---

## Overview

**UniSysDz** is an original, independent operating system built from the ground up with no parent distribution (no Debian, Ubuntu, Arch, KDE, or `systemd` dependencies). It pairs an upstream **Linux 6.12 LTS** kernel directly with a pure **Rust** userland — including a native PID 1 init supervisor, a Smithay-based Wayland display compositor, a custom desktop shell, and an Ed25519-verified package manager.

UniSysDz boots directly from a **Live USB** flash drive without modifying internal host disks, while optionally preserving user files, Wi-Fi profiles, and installed applications inside an encrypted **LUKS2** persistence partition.

---

## Key Architectural Stack

| Layer | Component | Implementation |
| --- | --- | --- |
| **Release** | `v1.2.0 LTS` ("Tassili") | Independent Sovereign Build · December 2026 |
| **Lineage** | Sovereign Original OS | Built from scratch · Zero parent distribution |
| **Kernel** | Upstream Linux 6.12 LTS | Compiled directly with `unisysdz-lts.conf` (`zram`, `overlayfs`, `nftables`) |
| **PID 1 Init** | `unisysdz-init` | Pure Rust init & service supervisor |
| **Compositor** | `unisysdz-compositor` | Native Rust Wayland compositor powered by Smithay |
| **Desktop Shell** | `unisysdz-shell` | Custom Rust taskbar/dock, app launcher, Snap Layouts, & Virtual Desktops |
| **Package Manager** | `dzpkg` + Universal Bridges | `.dzpkg`, Flatpak, AppImage, Snap, Nix, `.deb`, `.rpm`, `.pkg.tar.zst`, `.apk` |
| **Linux Compatibility** | `unisysdz-compatd` (`dzbox`) | Dual-ABI (`musl` + `glibc 2.40`), FHS 3.0, rootless Podman distro bridges |
| **Audio & Network** | PipeWire + `unisysdz-netd` | Low-latency PipeWire audio & asynchronous D-Bus networking |
| **Storage Security** | `unisysdz-persistd` | AES-256-XTS LUKS2 encrypted USB persistence · Internal disks protected |

---

## Universal Linux Compatibility

While **UniSysDz** remains an original, independent operating system with no parent distribution, its built-in **Dual-ABI (`musl` + `glibc 2.40`)**, **FHS 3.0**, and **`dzbox`** container bridge let you install and run software from every major Linux ecosystem:

- **Debian / Ubuntu / Linux Mint** (`.deb`, `apt`, `dpkg`)
- **Fedora / RHEL / AlmaLinux / Rocky** (`.rpm`, `dnf`, `rpm`)
- **Arch Linux / Manjaro / EndeavourOS** (`.pkg.tar.zst`, `pacman`, AUR)
- **openSUSE Tumbleweed / Leap** (`.rpm`, `zypper`)
- **Alpine Linux** (`.apk`, native `musl` libc)
- **Universal Portable Formats**: `Flatpak`, `AppImage` (FUSE3), `Snap` (`snapd` bridge), and `Nix` (`/nix/store`)

---

## Built-in Essential Applications & Drivers

- **Files (`rustfm`)**: Multi-tab native file manager with Recycle Bin, file previews, and USB mount management.
- **Web Browser (`UniSysDz Web`)**: Multi-tab browser preloaded with important OS, kernel, Rust, Flathub, and compatibility references.
- **Hardware & Driver Manager**: Automatic `udev` / `lspci` detection for Intel (`i915`/`xe`), AMD (`amdgpu`/RADV), optional NVIDIA (`nvidia-drm`), Wi-Fi 6E (`iwlwifi`/`rtw89`), PipeWire audio, NTFS/exFAT USB storage, and CUPS/SANE printers.
- **Software Center (`dzpkg` + Universal Formats)**: Searchable catalog with format filters (`.dzpkg`, `Flatpak`, `AppImage`, `Snap`, `.deb`, `.rpm`, `Arch`, `.apk`, `Nix`) and permission audits.
- **Compatibility Hub (`dzbox` + Wine/KVM)**: Inspect and route any Linux package format or major distro bridge, plus isolated Wine/Bottles/KVM support.
- **Terminal (`unisysdz-term`)**: Interactive shell supporting `unisysfetch`, `dzctl`, `dzpkg`, `dzbox`, `abi`, `apt`, `dnf`, `pacman`, `zypper`, `apk`, `snap`, `nix`, `lsmod`, `lspci`, `lsblk`, and `cargo`.
- **System Monitor & Task Manager**: Live CPU and RAM telemetry optimized for 4 GB and 8 GB+ machines (~420 MB idle footprint).
- **Media, PDF & Archive Utilities**: Image Viewer with desktop screenshot capture, PDF/Markdown reader, `.tar.zst` archive compressor, Text Editor, and Calculator.
- **Optional Compatibility Bridge**: Isolated Wine, Bottles, and KVM/QEMU support for legacy external binaries when needed.

---

## Repository Structure

```text
unisysdz/
├── init/                  # Pure Rust PID 1 init supervisor (unisysdz-init)
├── compositor/            # Native Rust Smithay Wayland compositor
├── boot/grub/             # UEFI & Legacy BIOS GRUB boot entries
├── kernel-config/         # Upstream Linux 6.12 LTS sysctl & module config
├── shell/                 # Native desktop shell, dock & launcher
├── window-manager/        # Snap Layout geometry engine
├── file-manager/          # Multi-tab GTK4/Rust file manager
├── settings/              # Display, Network, Sound, Security & Storage UI
├── services/              # Rust D-Bus system daemons (unisysdz-netd)
├── security/              # LUKS2 USB persistence & nftables hardening
├── package-manager/       # dzpkg signed zstd package manager
├── live-usb/              # Standalone SquashFS + grub-mkrescue ISO builder
├── scripts/               # QEMU UEFI verification & audit scripts
├── CHANGELOG.md           # Semantic version release history
├── RELEASE_NOTES.md       # Release v1.2.0 LTS ("Tassili") summary
└── Cargo.toml             # Unified Rust Cargo workspace
```

---

## Building & Testing in QEMU

```bash
# 1. Verify the Rust workspace
cargo test --workspace

# 2. Build the standalone hybrid UEFI + Legacy BIOS Live USB ISO
sudo ./live-usb/build-iso.sh --arch amd64 --kernel 6.12-lts

# 3. Boot and verify Live USB persistence in QEMU
./scripts/test-qemu.sh ./build/unisysdz-1.2.0-amd64-hybrid.iso
```

---

## Flashing to a USB Drive

- **Windows (Rufus / Balena Etcher)**: Select `unisysdz-1.2.0-amd64-hybrid.iso`, set partition scheme to **GPT (UEFI)** or **MBR**, allocate persistent partition space if desired, and flash to a 16 GB+ USB 3.0 drive.
- **Linux (`dd`)**:
  ```bash
  sha256sum -c build/unisysdz-1.2.0-amd64-hybrid.iso.sha256
  sudo dd if=build/unisysdz-1.2.0-amd64-hybrid.iso of=/dev/sdX bs=4M status=progress oflag=sync
  ```

---

## Independent GitHub App Library (`unisysdz-apps`)

Optional applications are kept inside the standalone **`unisysdz-apps/`** directory (designed to be pushed as its **own separate GitHub repository** — not baked into the base UniSysDz ISO):

- **12 declarative TOML manifests** (`unisysdz-apps/manifests/*.toml`) spanning `.dzpkg`, `AppImage`, `Flatpak`, `.deb`, `.rpm`, `.pkg.tar.zst`, and `.apk`.
- **Automated index generator**: `./unisysdz-apps/scripts/build-catalog.sh` rebuilds `unisysdz-apps/catalog/index.json`, plus a GitHub Actions workflow (`unisysdz-apps/.github/workflows/publish-app-repo.yml`).
- **Install on demand onto UniSysDz**:
  ```bash
  dzpkg repo add unisysdz-apps https://raw.githubusercontent.com/<your-username>/unisysdz-apps/main/catalog/index.json
  dzpkg repo sync
  dzpkg install --from-github dz-notes
  ```

---

## Releases

| Version | Codename | Status | Key Additions |
| --- | --- | --- | --- |
| **`v1.2.0`** | Tassili | **Latest** | Universal Linux compatibility (`dzbox` / Dual-ABI `musl` + `glibc`), all major package formats (`.deb`, `.rpm`, `.pkg.tar.zst`, `.apk`, `Flatpak`, `AppImage`, `Snap`, `Nix`), flag-free hexagonal logo, upgraded Software Center, Compat Hub & Terminal CLI routing |
| **`v1.1.0`** | El-Djazair | Previous | English `README.md`, `CHANGELOG.md`, `RELEASE_NOTES.md`, GitHub Actions release workflow, workstation showcase art, `Developed by Slimani Salim` attribution |
| **`v1.0.0`** | Initial | Legacy | Upstream Linux 6.12 LTS kernel, pure Rust PID 1 (`unisysdz-init`), Smithay Wayland compositor, `dzpkg`, 12 built-in apps & LUKS2 Live USB persistence |

To publish all releases cleanly in order from your authenticated local machine:

```bash
gh auth login
chmod +x scripts/publish-releases.sh
./scripts/publish-releases.sh
```

---

## Author & Credits

- **Operating System**: UniSysDz — Independent Algerian Operating System
- **Developed by**: **Slimani Salim**
- **License**: GPL-3.0-or-later
