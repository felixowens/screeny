# Design & Motion DNA — Study of `agentiquette.dev`

Extracted via Chrome DevTools inspection, computed stylesheet audits, and frame-by-frame screencast recordings of `https://www.agentiquette.dev/`, `/animating`, `/about`, and `/introduction`.

## 1. Visual Restraint + Joyful Spot Color
- **Warm Paper & Ink** (never pure `#000` or cold blue-gray):
  - Canvas: `#ffffff`
  - Quiet surfaces: `#fafaf9` (stone-50), `#f5f5f4` (stone-100)
  - Primary ink: `#1a1817`
  - Secondary / Tertiary / Quaternary ink: `#635d58` / `#928c88` / `#c3bdbb`
  - Hairlines: `0.5px`–`1px` `#e7e5e4` and `#1a181714`
  - Hover washes: `#1a18170a` (soft), `#1a18170f` (medium)
- **Vibrant Duolingo/Kurzgesagt Spot Accents**:
  - Chrome stays quiet so functional objects and mode squircles pop like enamel pins: vermilion orange (`#ff5a1f`), cobalt (`#155dfc` / `#2488f5`), emerald (`#00c46a`), violet (`#7c3aed`), coral (`#ff5e63`), rose (`#f43f5e`).

## 2. Typography & Tactile Hierarchy
- **Display & UI**: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", system-ui, sans-serif` with `-webkit-font-smoothing: antialiased` and tight display tracking (`-0.03em` / `-0.72px` on 24px headers).
- **Rounded Pills & Counters**: `ui-rounded, "SF Pro Rounded"` + `font-variant-numeric: tabular-nums` on pills, counters, and badges so live numbers never shift horizontally.
- **Metadata Captions**: Monospace (`ui-monospace`, `SF Mono`, `Inconsolata`) in tertiary ink (`#928c88`) centered under showcase artifacts.
- **Playful Whisper Annotations**: Subtle handwritten captions that reveal on mascot hover rather than cluttering default chrome.

## 3. Asymmetric Tactile Press Physics
From the site's core `.press` and `.press-wide` primitives:
- **Press down**: fast `120ms ease-out` scaling to `0.94` (compact controls) or `0.98` (wide rows/cards).
- **Release**: softer springy `200ms cubic-bezier(0.22, 1, 0.36, 1)` recovery.
- **Invisible Hit-Area Expansion**: Compact 28–32px pill/circle buttons extend their interactive target via `::after` / `::before` negative insets to reach comfortable ~40×40px hit areas without bloating visuals.
- **Pointer & Reduced-Motion Gating**: Hover transforms gated inside `@media (hover: hover) and (pointer: fine)`; all transform motion collapses cleanly to gentle opacity under `prefers-reduced-motion: reduce`.

## 4. Signature Motion Patterns Adopted in Screeny
1. **Card Fan & Orbital Arc**: Hero mode tiles fan out smoothly from a central stack into a gentle arc with radial edge fades; neighboring screenshots in Flow Board peek from the sides with soft masks.
2. **Blur-Bridged Slot Swaps (`slot-in` / `slot-out`)**: Label and counter transitions (`Copy` → `Copied`, `Stitching 2/5` → `Saved`) combine vertical translation with `filter: blur(3px → 0)` over `cubic-bezier(0.5, 0, 0, 1)` so swaps feel continuous instead of abrupt.
3. **Morphing Dark Pill HUD**: Inspired by the "Gathering context…" capsule on `/animating` — a compact dark floating capsule during capture/flow recording that expands smoothly on demand, ticks counters, and hides itself completely during each frame snap.
4. **4-Layer Progressive Edge Blur**: Stacked `backdrop-filter: blur(1px | 2px | 4px | 8px)` strips with stepped `mask-image` gradients so scrolling content dissolves cleanly under top/bottom chrome.
5. **Expressive Companion Mascot**: A minimal interactive viewfinder buddy whose eyes gently track the cursor, blinks when snapping, spins with tiny confetti dots on capture completion, and stays restrained during repeat work.
6. **Restraint Rule**: Directly echoing Caleb Wu's final note on `/animating` and Emil Kowalski's frequency rule — keyboard shortcuts and rapid repetitive actions stay snappy and near-instant; celebratory pops belong strictly to meaningful moments (capture complete, flow exported).
