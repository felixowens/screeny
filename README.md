# Screeny

A high-craft Chrome extension for capturing full-page screenshots, Mobbin-ready multi-step product flows, and X.com/demo presentation frames. Designed with tactile warmth, custom motion choreography, and restrained editorial polish inspired by [Agenti-quette](https://www.agentiquette.dev/).

## Features

- **Pixel-exact Full-Page Capture (`Alt+Shift+F`)** — Automatically detects both standard window scroll and modern SPA nested scroll containers (like Notion, Linear, and Agenti-quette), pins sticky headers on slice 0 while stripping them on slices `1..N`, hides scrollbars cleanly, and stitches at native 2× Retina DPR.
- **Instant Viewport & Element Picker (`Alt+Shift+S`)** — Snap the current viewport, resize cleanly to canonical Mobbin sizes (`1440`, `1280`, `390`), or hover any DOM element with a spring-gliding bounding box to capture individual components.
- **Multi-Step Flow Mode (`Alt+Shift+R`)** — Drops a draggable, Shadow DOM-isolated dark floating pill onto the page with fanned live mini-thumbnails, manual snap, optional auto-capture on navigation, and zero interference with captured pixels.
- **Non-Destructive Page Prep** — Click to **Zap Hide** cookie banners or chat bubbles, or **Privacy Blur** sensitive emails/data before capturing (`Cmd/Ctrl+Z` to undo).
- **Screeny Studio** — Full-tab composition & export studio with:
  - **Showcase Mode (X.com / Demo)**: Curated backdrops, concentric macOS browser / URL / card / mobile frames, top/bottom trim, numbered callout pins, privacy blur boxes, and monospace editorial captions.
  - **Flow Board Mode (Mobbin)**: Switch live between **Mobbin Grid**, **X.com Flow Strip** (with directional connectors), and **Fanned Cover** (Agenti-quette-inspired overlapping hero fan).
  - **1-Click Export**: Copy 2× PNG straight to clipboard, download PNG, or export a **Mobbin ZIP Bundle** (`screens/01-....png`, `flow-board.png`, `flow.json`).

## Load in Chrome

1. Install dependencies and build:
   ```bash
   pnpm install
   pnpm run build
   ```
2. Open `chrome://extensions` in Chrome and toggle **Developer mode** on.
3. Click **Load unpacked** and select the `dist/` folder.
4. Pin **Screeny** to your toolbar and press `Alt+Shift+F` (full page) or `Alt+Shift+R` (start a Flow).

## Local UI Preview (without loading into Chrome)

```bash
pnpm run preview:studio
# or
pnpm run preview:popup
```

## Design Reference

See [docs/agentiquette-design-dna.md](docs/agentiquette-design-dna.md) for the concrete visual and motion breakdown extracted from `agentiquette.dev`.
