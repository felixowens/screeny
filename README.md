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

## Local UI Preview & Landing Page

```bash
pnpm run preview:landing   # Screeny landing page, Brand showcase (/brand.html) & engineering post (/blog.html)
pnpm run preview:studio    # Screeny Studio standalone preview
pnpm run preview:popup     # Extension popup standalone preview
pnpm run build:site        # Production landing + brand showcase bundle -> dist-site/
```

## Product Motion Demo (`video/`)

The 24-second product demo video embedded on the landing page is built deterministically in Remotion (`video/`) using real 2×/3× captures of Screeny's Popup and Studio plus procedural mechanical shutter SFX (`video/scripts/make-sfx.py`):

```bash
cd video
pnpm install
pnpm run render:web   # 1080p H.264 -> ../public/media/screeny-demo.mp4
pnpm run render:4k    # 4K (3840x2160) master -> out/screeny-demo-4k.mp4
pnpm run poster       # Poster still -> ../public/media/screeny-demo-poster.png
```

## Design Reference

- [docs/agentiquette-design-dna.md](docs/agentiquette-design-dna.md) — Forensic teardown of `agentiquette.dev`'s craft and motion principles.
- [docs/screeny-brand-kit.md](docs/screeny-brand-kit.md) — Screeny's original Pocket Camera mark, duotone+dashed icon system, and motion storyboards.
- [video/brief.md](video/brief.md) — Timed shot list and provenance manifest for the product demo film.
