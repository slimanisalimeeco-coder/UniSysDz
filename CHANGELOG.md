# Changelog

All notable changes to **UniSysDz** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.2.0] - 2026-12-19 — "Tassili" LTS Release

### Added
- **Universal Linux Distribution Compatibility (`dzbox` / `unisysdz-compatd`)**: Added rootless container bridges and dual-ABI (`musl` + `glibc 2.40`) / FHS 3.0 compatibility for **Debian / Ubuntu / Linux Mint**, **Fedora / RHEL / AlmaLinux / Rocky**, **Arch Linux / Manjaro / EndeavourOS**, **openSUSE Tumbleweed / Leap**, and **Alpine Linux**.
- **All Major Linux Package Formats**: Extended `SoftwarePackage` and `dzpkg` catalog to support `.dzpkg`, `Flatpak`, `AppImage` (FUSE3), `Snap` (`snapd` bridge), `.deb`, `.rpm`, `.pkg.tar.zst`, `.apk`, `Nix` (`/nix/store`), and `Rust Crate`.
- **Upgraded Universal Software Center**: Added interactive package format filter tabs, source distribution metadata, copyable CLI install commands, and an empty state with filter reset.
- **Upgraded Compatibility Hub**: Added a primary **Linux Distros & Packages** tab featuring an automatic package-type detector/installer (`.deb`, `.rpm`, `.pkg.tar.zst`, `.apk`, `.AppImage`, `.flatpak`, `.snap`, `nixpkgs#...`) and live bridge toggles alongside the existing **Windows (Wine / KVM)** tab.
- **Universal Terminal CLI Routing**: Added `dzbox`, `abi`, `ldd`, `apt`, `dpkg`, `dnf`, `rpm`, `pacman`, `zypper`, `apk`, `snap`, `appimage`, and `nix` commands in `unisysdz-term`, plus updated `unisysfetch`, `dzctl`, and `help`.
- **Architecture & Workspace Expansion**: Added `04. Universal Linux Distribution & Software Compatibility` section in `ArchitectureView`, added `compat/src/main.rs` (`unisysdz-compatd`) to `Cargo.toml` and `WorkspaceExplorerView`, and added `compat/src` to the bootstrap script export.
- **Compatibility Handbook Link**: Added `Universal Linux Compatibility (dzbox & Dual ABI)` reference link in `UniSysDz Web`.

### Changed
- **Brand Identity Redesign**: Replaced the previous flag-based emblem with a modern, flag-free geometric hexagonal kernel logo (`unisysdz_brand_emblem` studio render + redesigned SVG mark in `UniSysDzLogo`).
- Renamed desktop shortcut and browser link from `Compat Bridge` to `Compat Hub` (`مركز التوافق`).
- Bumped package, Cargo workspace, GRUB menu entries, `unisysdz-init`, `build-iso.sh`, `test-qemu.sh`, VFS release notes (`Release_Notes_v1.2.0.md`), and `README.md` to `v1.2.0 LTS ("Tassili")`.

---

## [1.1.0] - 2026-12-06 — "El-Djazair" LTS Release

### Added
- Official English `README.md`, `CHANGELOG.md`, `RELEASE_NOTES.md`, and `.github/workflows/release.yml` workflow.
- Workstation showcase artwork (`unisysdz_os_showcase`) and `Developed by Slimani Salim` attribution across UI and workspace metadata.
- Release metadata display in System & Kernel settings.

### Changed
- Bumped release version to `1.1.0` (`package.json`, `Cargo.toml`, `unisysdz-1.1.0-amd64-hybrid.iso`).

---

## [1.0.0] - 2026-12-06 — Initial Sovereign Release

### Added
- Independent OS architecture built on Upstream **Linux 6.12 LTS** with zero parent distribution dependencies.
- Pure Rust system components: `unisysdz-init` (PID 1), `unisysdz-compositor` (Smithay Wayland), `unisysdz-shell`, `unisysdz-netd`, `unisysdz-persistd`, and `dzpkg` (Ed25519 + zstd).
- Live Desktop environment with 12 built-in applications, Snap Layouts, Virtual Desktops, LUKS2 USB persistence, and 4 GB RAM Lightweight Mode.
