# UniSysDz v1.1.0 LTS ("El-Djazair") — Release Notes

- **Version**: `v1.1.0`
- **Codename**: El-Djazair
- **Release Date**: December 6, 2026
- **Lineage**: Independent Algerian Operating System (Zero Parent Distribution)
- **Kernel**: Upstream Linux 6.12.9 LTS (`amd64`)
- **Developed by**: **Slimani Salim**

---

## What's New in v1.1.0

1. **Official Brand Identity & Visual Showcase**
   - Introduced the official UniSysDz Algerian OS emblem and workstation showcase graphics integrated into the documentation, system settings, architecture hub, and VFS Pictures library.
2. **Comprehensive English README & Release Pipeline**
   - Published full English technical documentation (`README.md`), release changelog (`CHANGELOG.md`), and a tag-triggered GitHub Release workflow (`.github/workflows/release.yml`).
3. **Sovereign Userland & 12 Essential Apps**
   - Full pure Rust stack (`unisysdz-init`, `unisysdz-compositor`, `unisysdz-shell`, `dzpkg`) paired with Files (`rustfm`), Web Browser (`UniSysDz Web`), Hardware & Driver Manager, Software Center, System Monitor, Terminal, Media Viewer, PDF/Archive tool, Text Editor, and Calculator.
4. **Live USB Boot & Encrypted Persistence**
   - Hybrid UEFI Secure Boot + Legacy BIOS image (`unisysdz-1.1.0-amd64-hybrid.iso`) with AES-256-XTS LUKS2 USB persistence and automatic read-only protection for internal SSD/HDD drives.

---

## Release Artifacts

| Artifact | Purpose |
| --- | --- |
| `releases/unisysdz-v1.1.0-web.tar.gz` | Built web workstation bundle & documentation archive |
| `releases/unisysdz-v1.1.0-web.tar.gz.sha256` | SHA-256 integrity checksum |
| `unisysdz-1.1.0-amd64-hybrid.iso` | Bootable Live USB image target built via `./live-usb/build-iso.sh` |

## Verification

- `npm run lint` (`tsc --noEmit`) passed with zero errors.
- `npm run build` (`vite build`) compiled cleanly with all assets bundled.
