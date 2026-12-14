# Sticky Notes

[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support%20Me-ff5e5b?logo=ko-fi&logoColor=white)](https://ko-fi.com/chaoscodify)

Sticky notes that sit on your desktop as real windows. Built with Tauri 2 and
React. No account, no sync, no telemetry, and no network calls.

## Download

Windows 10 or 11, 64-bit. Files are on [Releases](https://github.com/ChaosCodify/sticky-notes/releases).

| File | What it is |
| --- | --- |
| [StickyNotes-1.0.0-portable.exe](https://github.com/ChaosCodify/sticky-notes/releases/download/1.0.0/StickyNotes-1.0.0-portable.exe) | Portable. One file, no install. |
| [StickyNotes-1.0.0-setup.exe](https://github.com/ChaosCodify/sticky-notes/releases/download/1.0.0/StickyNotes-1.0.0-setup.exe) | Installer. Adds a Start menu entry. |
| [StickyNotes-1.0.0.msi](https://github.com/ChaosCodify/sticky-notes/releases/download/1.0.0/StickyNotes-1.0.0.msi) | MSI package, for managed installs. |

## What it does

- Every note is its own small window. Move it, resize it, leave it where you want it.
- A colour per note, so you can sort them by eye.
- Pin a note, or keep it above every other window.
- A sidebar lists your notes: pinned first, with search and the time each one changed.
- Settings for the theme, the font family and the font size.
- Start with Windows, if you want it.
- Debug log, off until you turn it on.

Your notes stay on your disk. The app sends nothing anywhere.

## Build

You need Node 18 or newer and Rust.

```sh
npm install
npm run tauri dev     # run it
npm run tauri build   # make the exe, the setup and the msi
```

The bundles land in `src-tauri/target/release/bundle/`.

## Licence

This repository has no licence file yet. Ask before you reuse the code.
