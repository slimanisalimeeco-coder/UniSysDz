# Changelog

All notable changes to **UniSysDz** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.1.0] - 2026-12-06 — "El-Djazair" LTS Release

### Added
- **Official Brand Identity**: Added the brushed-metallic UniSysDz hexagonal kernel logo (`unisysdz_brand_emblem`), workstation showcase artwork (`unisysdz_os_showcase`), and bilingual sovereign OS slogan.
- **English Documentation**: Added root `README.md`, `CHANGELOG.md`, `RELEASE_NOTES.md`, and automated `.github/workflows/release.yml` workflow for tagged `v*` releases.
- **Built-in Release Notes in VFS**: Added `Release_Notes_v1.1.0.md` and official brand assets inside `/home/live/Documents` and `/home/live/Pictures`.
- **Attribution**: Added `Developed by Slimani Salim` across `README.md`, `Cargo.toml`, `ArchitectureView`, `SettingsApp`, `TerminalApp` (`unisysfetch`), Start Menu, and Lock Screen.
- **Settings About Metadata**: Added `Release: v1.1.0 LTS (El-Djazair)` readout in System & Kernel settings.

### Changed
- Bumped package and workspace release version to `1.1.0` (`package.json`, `Cargo.toml`, `unisysdz-1.1.0-amd64-hybrid.iso`).
- Updated GRUB boot entries, `unisysdz-init`, `build-iso.sh`, `test-qemu.sh`, and Live USB flashing instructions to `v1.1.0`.

---

## [1.0.0] - 2026-12-06 — Initial Sovereign Release

### Added
- Independent OS architecture built on Upstream **Linux 6.12 LTS** with zero parent distribution dependencies.
- Pure Rust system components: `unisysdz-init` (PID 1), `unisysdz-compositor` (Smithay Wayland), `unisysdz-shell`, `unisysdz-netd`, `unisysdz-persistd`, and `dzpkg` (Ed25519 + zstd).
- Live Desktop environment with 12 built-in applications, Snap Layouts, Virtual Desktops, LUKS2 USB persistence, and 4 GB RAM Lightweight Mode.
