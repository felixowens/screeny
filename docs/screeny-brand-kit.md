# Screeny Brand & Motion System

Inspired by the *level of craft, restraint, and storyboarded motion* of `agentiquette.dev` and Family — built from **100% original visual ingredients** rooted in precision photography, framing, and UI flow design.

## 1. Visual Identity & Color Grammar
- **Editorial Warm Paper & Graphite**:
  - Primary canvas `#ffffff`, quiet wash `#fafaf9`, stone surface `#f5f5f4`
  - Warm graphite ink `#1a1817`, secondary `#635d58`, tertiary `#928c88`, hairlines `#e7e5e4`
- **Screeny Brand Signature (Teenage Engineering / Leica Ceramic Craft)**:
  - Tactile ceramic body (`#ffffff` / `#f3f2f0`) + precision anodized graphite optics (`#1a1817` / `#383431`)
  - Coated Optical Cobalt glass lens (`#155dfc` → `#2488f5` + `#bfdbfe` speculars)
  - One iconic Signal-Red mechanical shutter button (`#ff4f17`)
- **Semantic Tool Accents**: Cobalt `#155dfc` (Full Page), Sky `#0ea5e9` (Viewport), Emerald `#10b981` (Pick Element), Violet `#7c3aed` (Product Flow), Signal Orange `#f97316` (Zap Clean), Indigo `#6366f1` (Privacy Blur).

## 2. Signature Brand Object — The Screeny Pocket Camera
- **Multi-Element Optical Parallax Rig** (`requestAnimationFrame` driven, zero React re-renders):
  - Outer anodized barrel tracks cursor softly (`0.35×`)
  - Inner aperture iris ring tracks further (`0.85×`)
  - Coated sapphire lens highlights & dual specular glints glide `1.4×` ahead — mimicking real curved coated glass in light
- **4-Beat Mechanical Shutter Storyboard** (on click or capture complete):
  1. **Focus Lock (0–160ms)**: Corner focus brackets tighten, red shutter plunger physically depresses (`+3.5px`), and the 6-blade mechanical iris closes down cleanly.
  2. **Exposure Flash & Recoil (160–340ms)**: Crisp glass bloom across the coated lens, subtle damped camera recoil bounce, iris snaps open.
  3. **Framed Shot Eject (240–820ms)**: A crisp miniature framed screen glides smoothly out of the top slot with a white die-cut outline and joins the fanned proof sheet behind the camera.
  4. **Settle**: Smooth spring settle back into living optical parallax.

## 3. Mode-Reactive Hero Viewfinder Stage
Instead of decorative spinning chrome, the Popup hero visually **demonstrates whatever capture mode you're hovering**:
- **Idle / Default**: Sculptural Pocket Camera perched cleanly in front of a crisp fanned proof sheet inside a subtle dashed viewfinder frame.
- **Hover Full Page**: Proof sheet aligns into a tall continuous scrolling page gliding smoothly through a cobalt viewport window.
- **Hover Viewport**: Snaps to a single crisp 16:9 browser card as corner crop brackets lock tight.
- **Hover Pick Element**: A cobalt dashed Figma selection box + dimension pill hops onto a highlighted card inside the frame.
- **Hover Record Flow**: Three numbered Mobbin screens fan out side-by-side linked by subtle flow arrows.

## 4. Unified Duotone + Dashed Drafting Icon System (`viewBox="1.8 1.8 20.4 20.4"`)
Every mode icon uses one hue (`currentColor`) across three deliberate weights:
1. `opacity: 1.0` lit primary geometric form
2. `opacity: 0.50` shaded secondary plane
3. `opacity: 0.55` fine dashed drafting guide (`stroke-linecap="round"`, `stroke-dasharray="1.75 2.45"`)
Rendered free-floating directly on `#ffffff` rows (no boxy containers) with per-part living hover micro-motion.
