# unisysdz-apps — Independent GitHub Application Library for UniSysDz

This repository is a **standalone, external application library hosted on GitHub** — completely separate from the **UniSysDz** base operating system ISO.

Keeping applications in this external repository ensures the UniSysDz base OS remains fast, auditable, and lightweight (~420 MB idle RAM), while letting users browse, verify, and install any optional app on demand via **`dzpkg`**.

**Developed by Slimani Salim** · License: GPL-3.0-or-later

---

## Repository Structure

```text
unisysdz-apps/
├── README.md                              # Documentation & submission guide
├── catalog/
│   └── index.json                         # Machine-readable remote catalog index
├── apps/
│   └── dz-fox/                            # Mozilla-inspired privacy-first browser in Rust
│       ├── Cargo.toml
│       ├── README.md
│       └── src/
│           ├── main.rs
│           ├── engine.rs
│           ├── tabs.rs
│           └── bookmarks.rs
├── manifests/                             # Declarative TOML manifests (one per app)
│   ├── dz-fox.toml
│   ├── dz-notes.toml
│   ├── dz-pdf-studio.toml
│   ├── dz-devbox.toml
│   ├── dz-media-deck.toml
│   ├── dz-netguard.toml
│   ├── dz-archive-pro.toml
│   ├── dz-quran-reader.toml
│   ├── dz-science-calc.toml
│   ├── dz-paint-vector.toml
│   ├── dz-remote-ssh.toml
│   ├── dz-podcast-fm.toml
│   └── dz-chess-engine.toml
├── scripts/
│   └── build-catalog.sh                   # Validates manifests & rebuilds catalog/index.json
└── .github/
    └── workflows/
        └── publish-app-repo.yml           # CI workflow to verify & publish catalog + releases
```

---

## Publishing as Its Own Standalone GitHub Repository

```bash
cd unisysdz-apps
git init -b main
git add .
git commit -m "feat: initial standalone UniSysDz GitHub app library"
git remote add origin https://github.com/<your-username>/unisysdz-apps.git
git push -u origin main
```

---

## Installing Apps onto UniSysDz

Register this external GitHub library once on UniSysDz:

```bash
# 1. Add the standalone GitHub repository to dzpkg
dzpkg repo add unisysdz-apps https://raw.githubusercontent.com/<your-username>/unisysdz-apps/main/catalog/index.json

# 2. Sync the remote catalog (does NOT bloat the base OS)
dzpkg repo sync

# 3. Search and install any app on demand into persistent storage
dzpkg search notes
dzpkg install --from-github dz-notes
```

Installed apps live inside `/mnt/usb-persist` (Live USB persistence) or `~/.local/share/dzpkg` and can be removed at any time with:

```bash
dzpkg remove dz-notes
```

---

## Contributing a New App Manifest

1. Copy any file inside `manifests/` to `manifests/<app-id>.toml`.
2. Fill in `id`, `name`, `version`, `format` (`.dzpkg`, `AppImage`, `Flatpak`, `.deb`, `.rpm`, `.pkg.tar.zst`, `.apk`, `Nix`), `category`, `download_url`, and `permissions`.
3. Run `./scripts/build-catalog.sh` locally to validate and regenerate `catalog/index.json`.
4. Open a Pull Request — GitHub Actions automatically verifies the manifest schema and publishes the updated catalog.
