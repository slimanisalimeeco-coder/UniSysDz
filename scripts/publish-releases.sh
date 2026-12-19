#!/usr/bin/env bash
# Publish UniSysDz GitHub Releases in chronological order (v1.0.0 -> v1.1.0 -> v1.2.0 Latest)
# Prerequisites: GitHub CLI (`gh`) installed and authenticated locally via `gh auth login`.
# No tokens or credentials are stored in this script.
set -euo pipefail

if ! command -v gh >/dev/null 2>&1; then
  echo "Error: GitHub CLI (gh) is required. Install from https://cli.github.com/"
  exit 1
fi

gh auth status

echo "[1/3] Publishing UniSysDz v1.0.0 (Initial Sovereign Release)..."
gh release create v1.0.0 \
  --title 'UniSysDz v1.0.0 LTS — Initial Sovereign Release' \
  --latest=false \
  --notes "$(cat << 'EOF'
# UniSysDz v1.0.0 LTS — Initial Sovereign Release

**Developed by Slimani Salim** · License: GPL-3.0-or-later

## Highlights
- Independent Algerian OS architecture built on **Upstream Linux 6.12 LTS** with zero parent distribution.
- Pure Rust userland: `unisysdz-init` (PID 1), `unisysdz-compositor` (Smithay Wayland), `unisysdz-shell`, `unisysdz-netd`, `unisysdz-persistd`, and `dzpkg`.
- Live Desktop environment with 12 built-in apps, Snap Layouts, Virtual Desktops, LUKS2 USB persistence, and 4 GB RAM Lightweight Mode.
EOF
)" || echo "Note: v1.0.0 already exists or skipped."

echo "[2/3] Publishing UniSysDz v1.1.0 (El-Djazair)..."
gh release create v1.1.0 \
  --title 'UniSysDz v1.1.0 LTS ("El-Djazair") — Docs & Brand Showcase' \
  --latest=false \
  --notes "$(cat << 'EOF'
# UniSysDz v1.1.0 LTS ("El-Djazair")

**Developed by Slimani Salim** · License: GPL-3.0-or-later

## Highlights
- Official English `README.md`, `CHANGELOG.md`, `RELEASE_NOTES.md`, and `.github/workflows/release.yml`.
- Workstation showcase artwork (`unisysdz_os_showcase`) and `Developed by Slimani Salim` attribution across the UI and Cargo workspace.
- Release metadata readout inside System & Kernel settings.
EOF
)" || echo "Note: v1.1.0 already exists or skipped."

echo "[3/3] Publishing UniSysDz v1.2.0 (Tassili) [Latest]..."
ASSETS=()
if [ -f "releases/unisysdz-v1.2.0-web.tar.gz" ]; then
  ASSETS+=("releases/unisysdz-v1.2.0-web.tar.gz")
fi
if [ -f "releases/unisysdz-v1.2.0-web.tar.gz.sha256" ]; then
  ASSETS+=("releases/unisysdz-v1.2.0-web.tar.gz.sha256")
fi

gh release create v1.2.0 "${ASSETS[@]}" \
  --title 'UniSysDz v1.2.0 LTS ("Tassili") — Universal Linux Compatibility & New Logo' \
  --notes-file RELEASE_NOTES.md \
  --latest

echo "Done! All releases (v1.0.0, v1.1.0, v1.2.0) are published in order."
