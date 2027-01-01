# DzOffice Suite (Rust)

An independent, Microsoft Office–inspired office suite built in pure Rust for **UniSysDz**, hosted **exclusively** in the external `unisysdz-apps` GitHub repository (never bundled inside the base OS ISO).

## Included Modules
- **DzWriter** (`src/writer.rs`): Word-compatible document model, rich formatting blocks, Arabic RTL / English LTR support, word count, and Markdown/HTML/`.docx` export.
- **DzSheets** (`src/sheets.rs`): Excel-compatible spreadsheet workbook with live formula evaluator (`SUM`, `AVG`, `MIN`, `MAX`, `COUNT`, cell arithmetic) and CSV/`.xlsx` export.
- **DzSlides** (`src/slides.rs`): PowerPoint-compatible presentation deck builder with themes, speaker notes, and slide presenter export.
- **OOXML Bridge** (`src/ooxml.rs`): Safe ZIP container builder and XML serializer for `.docx`, `.xlsx`, and `.pptx` archives.

## Install on UniSysDz
```sh
dzpkg repo sync
dzpkg install --from-github dz-office
```

## Build from Source
```sh
cargo build --release
./target/release/dz-office --help
```
