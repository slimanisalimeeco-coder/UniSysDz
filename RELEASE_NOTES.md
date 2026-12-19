# UniSysDz v1.2.0 LTS ("Tassili") — Release Notes

- **Version**: `v1.2.0`
- **Codename**: Tassili
- **Release Date**: December 19, 2026
- **Lineage**: Independent Algerian Operating System (Zero Parent Distribution)
- **Kernel**: Upstream Linux 6.12.9 LTS (`amd64`)
- **Developed by**: **Slimani Salim**

---

## What's New in v1.2.0

### 1. Universal Linux Distribution Compatibility (`dzbox` & Dual-ABI)
UniSysDz remains completely independent at its core while adding a built-in **Dual-ABI (`musl` + `glibc 2.40`)**, **FHS 3.0**, and rootless **`dzbox` (`unisysdz-compatd`)** compatibility layer supporting:
- **Debian / Ubuntu / Linux Mint / Pop!_OS** (`.deb`, `apt`, `dpkg`)
- **Fedora / RHEL / AlmaLinux / Rocky Linux** (`.rpm`, `dnf`, `rpm`)
- **Arch Linux / Manjaro / EndeavourOS** (`.pkg.tar.zst`, `pacman`, AUR)
- **openSUSE Tumbleweed / Leap** (`.rpm`, `zypper`)
- **Alpine Linux / Void (musl)** (`.apk`, native `musl` libc)

### 2. Support for All Major Linux Package Formats
- **Native**: `.dzpkg` (zstd + Ed25519) & Rust Crates
- **Universal Portable**: `Flatpak`, `AppImage` (FUSE3), `Snap` (`snapd` bridge), and `Nix` (`/nix/store`)
- **Distro-Native Bridges**: `.deb`, `.rpm`, `.pkg.tar.zst`, and `.apk`
- Expanded Software Center catalog with interactive **Format Filters**, source distribution tags, and one-click copyable CLI install commands.

### 3. Upgraded Compatibility Hub (`Compat Hub`)
- New **Linux Distros & Packages** tab featuring an automatic package-format inspector & command generator for `.deb`, `.rpm`, `.pkg.tar.zst`, `.apk`, `.AppImage`, `.flatpak`, `.snap`, and `nixpkgs#...`.
- Live enable/disable toggles for each distribution bridge.
- Preserved **Windows (Wine / KVM)** tab for optional legacy `.exe` binaries and virtual machines.

### 4. Universal Terminal CLI Routing
- Added `dzbox`, `abi`, `ldd`, `apt`, `dpkg`, `dnf`, `rpm`, `pacman`, `zypper`, `apk`, `snap`, `appimage`, and `nix` commands in `unisysdz-term`.
- Updated `unisysfetch`, `dzctl`, and `help` to reflect the dual-ABI compatibility subsystem and `v1.2.0 LTS "Tassili"`.

### 5. Modern Flag-Free Brand Logo
- Replaced the previous flag emblem with a minimalist geometric **hexagonal kernel logo** in brushed titanium silver, emerald teal, and warm amber accents across both the studio brand emblem (`unisysdz_brand_emblem`) and the scalable inline SVG (`UniSysDzLogo`).

### 6. Architecture, Workspace & Documentation Updates
- Added `compat/src/main.rs` (`unisysdz-compatd`) to the Rust Cargo workspace (`Cargo.toml`), `WorkspaceExplorerView`, and `bootstrap-unisysdz.sh` export script.
- Added **Section 04: Universal Linux Distribution & Software Compatibility** to `ArchitectureView`.
- Updated `README.md`, `SettingsApp` About panel, `WebBrowserApp` quick link, and VFS `Release_Notes_v1.2.0.md`.

---

## Release Artifacts

| Artifact | Purpose |
| --- | --- |
| `releases/unisysdz-v1.2.0-web.tar.gz` | Built web workstation bundle & documentation archive |
| `releases/unisysdz-v1.2.0-web.tar.gz.sha256` | SHA-256 integrity checksum |
| `unisysdz-1.2.0-amd64-hybrid.iso` | Bootable Live USB image target built via `./live-usb/build-iso.sh` |

## Verification

- `npm run lint` (`tsc --noEmit`) passed with zero errors.
- `npm run build` (`vite build`) compiled cleanly with all assets bundled.
- Live preview server returned HTTP `200`.
