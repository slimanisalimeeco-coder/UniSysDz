#!/usr/bin/env bash
# Validates all TOML app manifests and generates catalog/index.json for GitHub distribution
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MANIFEST_DIR="$ROOT_DIR/manifests"
OUT_FILE="$ROOT_DIR/catalog/index.json"

mkdir -p "$ROOT_DIR/catalog"

echo "Validating manifests in $MANIFEST_DIR..."
COUNT=0
for file in "$MANIFEST_DIR"/*.toml; do
  [ -f "$file" ] || continue
  for key in "id" "name" "version" "format" "category" "asset_file"; do
    if ! grep -q "^${key}[[:space:]]*=" "$file"; then
      echo "ERROR: Missing required key '$key' in $file"
      exit 1
    fi
  done
  COUNT=$((COUNT + 1))
done

echo "Validated $COUNT app manifests."
if command -v python3 >/dev/null 2>&1; then
  python3 - "$MANIFEST_DIR" "$OUT_FILE" << 'PYEOF'
import json, pathlib, sys, tomllib, datetime

manifest_dir = pathlib.Path(sys.argv[1])
out_file = pathlib.Path(sys.argv[2])
apps = []
for path in sorted(manifest_dir.glob("*.toml")):
    with path.open("rb") as f:
        data = tomllib.load(f)
    data["manifest_path"] = f"manifests/{path.name}"
    apps.append(data)

catalog = {
    "schema_version": 1,
    "repository": "unisysdz-apps",
    "bundled_in_base_os": False,
    "updated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "app_count": len(apps),
    "apps": apps,
}
out_file.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"Wrote {out_file} with {len(apps)} apps.")
PYEOF
else
  echo "Note: python3 (3.11+) not found; existing catalog/index.json kept intact."
fi
