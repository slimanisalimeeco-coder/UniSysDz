# DzFox — Mozilla-Inspired Rust Web Browser

`dz-fox` is an external application hosted **only** in the standalone `unisysdz-apps` GitHub repository (never bundled in the base UniSysDz OS image). Users install it on demand via `dzpkg`.

## Architecture
- **Language**: Pure Rust (Edition 2021)
- **Async Runtime**: `tokio`
- **Networking & TLS**: `reqwest` with `rustls` (no OpenSSL dependency)
- **DOM & Reader Mode**: `scraper` HTML selector pipeline
- **Privacy**: Built-in Enhanced Tracking Protection (`TRACKER_DOMAINS`), Private Browsing tab isolation, zero telemetry

## Build from Source
```bash
cd apps/dz-fox
cargo build --release
./target/release/dz-fox --url https://www.rust-lang.org --reader
```

## Install on UniSysDz via `dzpkg`
```bash
dzpkg repo sync
dzpkg install --from-github dz-fox
```

Developed for UniSysDz (by Slimani Salim).
