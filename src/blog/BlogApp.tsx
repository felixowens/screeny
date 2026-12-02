import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
} from 'lucide-react';
import { ScreenyMascot } from '../design/Mascot';
import {
  ElementPin,
  FlowPin,
  FullPagePin,
  PrepZapPin,
  StudioPin,
} from '../design/ModeIcons';
import { ProgressiveBlur } from '../design/ProgressiveBlur';
import { MorphIcon, SlotText } from '../design/SlotText';
import { TRANSITION_UI } from '../design/motion';
import {
  ConcentricFramingDiagram,
  DprMathDiagram,
  EssayHeroIllustration,
  ScrollerDetectorDiagram,
  ShadowHudCycleDiagram,
  StickyStitchDiagram,
} from './EssayDiagrams';
import {
  CaptureArchitectureStepper,
  CaptureLatencyProfileChart,
  FlowPipelineFlowchart,
  ScrollStitchFlowchart,
} from './FlowchartDiagrams';

type SectionId =
  | 'broken'
  | 'architecture'
  | 'scroller'
  | 'sticky'
  | 'subpixel'
  | 'flows'
  | 'framing'
  | 'cheatsheet'
  | 'parting';

const TOC_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'broken', label: 'Why captures break' },
  { id: 'architecture', label: 'Architecture overview' },
  { id: 'scroller', label: 'Finding the real scroller' },
  { id: 'sticky', label: 'The slice-zero sticky rule' },
  { id: 'subpixel', label: 'Subpixel 2× DPR math' },
  { id: 'flows', label: 'Invisible flow recording' },
  { id: 'framing', label: 'Quiet optical framing' },
  { id: 'cheatsheet', label: 'Under the hood' },
  { id: 'parting', label: 'Parting notes' },
];

const PIPELINE_ROWS = [
  {
    id: 'full-page',
    Icon: FullPagePin,
    title: 'Full-page stitcher',
    api: 'captureVisibleTab + OffscreenCanvas',
    summary: 'Scores DOM scroll containers, pins headers on slice 1, hides overlays on slices 2–N, and blits integer Retina coordinates.',
  },
  {
    id: 'picker',
    Icon: ElementPin,
    title: 'Component picker',
    api: 'getBoundingClientRect + DPR crop',
    summary: 'Glides a spring bounding box across hovered DOM nodes, displays live CSS pixel dimensions, and crops the exact element from a 2× viewport frame.',
  },
  {
    id: 'flow-hud',
    Icon: FlowPin,
    title: 'Multi-step flow recorder',
    api: 'ShadowRoot + 2× rAF handshake',
    summary: 'Keeps a style-isolated dark capsule across page navigations, hides itself cleanly for 42ms during every snap, and packages numbered PNGs + flow.json.',
  },
  {
    id: 'prep',
    Icon: PrepZapPin,
    title: 'Non-destructive page prep',
    api: 'WeakMap style ledger + ⌘Z undo',
    summary: 'Records each element’s inline visibility or blur filter before mutating so you can zap cookie banners or blur emails and undo cleanly without reloading.',
  },
  {
    id: 'studio',
    Icon: StudioPin,
    title: 'Local 2× Studio',
    api: 'IndexedDB + concentric canvas export',
    summary: 'Stores raw full-resolution captures locally on your machine and renders concentric-radius frames, callouts, and Mobbin boards at 2× PNG with zero cloud upload.',
  },
];

const ESSAY_MARKDOWN = `# Why Full-Page Screenshots Are Still Broken (And How We Fixed Them)

Inside the nested SPA scrollers, sticky-header state machines, Retina pixel math, and Shadow DOM handshakes behind Screeny.

## Why captures break
Every few weeks you try to grab a full-page screenshot for a design review, a Mobbin archive, or a launch post on X—and the resulting PNG comes back sabotaged: five stacked sticky navbars slicing through headlines, a floating Intercom bubble photocopied onto every fold, a 1px blurry seam near the footer, or a single clipped viewport because the site scrolls inside a nested <main> pane.

## Finding the real scroller
Classic extensions call window.scrollTo() and assume document.scrollingElement moves. Modern app shells lock html and body to 100vh with overflow: hidden and scroll inside an inner pane. Before Screeny moves a single pixel, it scores visible scrollable boxes by (scrollHeight - clientHeight) weighted by viewport area coverage, locking onto the true scroll container while rejecting narrow sidebars.

## The slice-zero sticky rule
Hiding sticky headers everywhere ruins the top of the page. Leaving them visible duplicates them on every fold. Screeny keeps top-pinned navigation intact for slice 1, captures frame 0, then hides fixed/sticky chrome for slices 2 through N before restoring every mutated inline style when stitching finishes.

## Subpixel 2× DPR math
The final viewport slice almost never lands on an exact multiple of window.innerHeight. Instead of stretching or duplicating overlapping pixels, Screeny computes the remaining CSS height, snaps both srcY and dstY to Math.round(px * devicePixelRatio), and blits only the uncaptured bottom band onto an OffscreenCanvas.

## Invisible flow recording
To capture multi-step product flows across navigations without host-page CSS mangling our controls—or our controls photobombing the screenshot—Screeny mounts its floating pill inside a ShadowRoot and runs a 42ms handshake: hide HUD, flush two requestAnimationFrame ticks so Chromium commits a clean frame, call captureVisibleTab(), then spring the pill back with the new miniature thumbnail.

## Quiet optical framing
When framing captures for X or Mobbin, equal inner and outer corner radii pinch awkwardly at the diagonal. Screeny derives outer radii concentrically (R_outer = R_inner + padding) and adds a neutral 1px rgba(0, 0, 0, 0.08) inner rim so light screenshots never dissolve into warm paper backdrops.
`;

export const BlogApp: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('broken');
  const [showRail, setShowRail] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);
  const [openRow, setOpenRow] = useState<string | null>('full-page');

  useEffect(() => {
    const onScroll = () => {
      setShowRail(window.scrollY > 280);

      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 40;
      if (atBottom) {
        setActiveSection('parting');
        return;
      }

      let current: SectionId = 'broken';
      for (const item of TOC_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 180) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(ESSAY_MARKDOWN);
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="relative min-h-screen bg-white text-[#1a1817]">
      {/* Quiet Floating Left-Margin TOC Rail (appears softly once scrolled past hero) */}
      <aside
        aria-label="Essay sections"
        className={`fixed top-16 left-8 z-30 hidden w-[196px] transition-opacity duration-250 xl:block ${
          showRail ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <a
          href="./index.html"
          className="press focus-ring mb-6 inline-flex items-center gap-1.5 rounded-[7px] py-1 text-[13.5px] text-[#928c88] no-underline hover:text-[#1a1817]"
        >
          <ArrowLeft className="size-3.5" />
          Screeny
        </a>

        <nav className="space-y-1.5">
          {TOC_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`focus-ring block w-full cursor-pointer rounded-[6px] py-1 text-left text-[13.5px] leading-[1.4] transition-colors ${
                  active
                    ? 'font-medium text-[#1a1817]'
                    : 'font-normal text-[#928c88] hover:text-[#635d58]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Centered Editorial Reading Spine */}
      <article className="mx-auto max-w-[628px] px-6 pt-12 pb-36">
        {/* Top Utility Strip aligned directly to the reading measure */}
        <div className="flex items-center justify-between text-[13.5px] text-[#928c88]">
          <a
            href="./index.html"
            className="press focus-ring inline-flex items-center gap-1.5 rounded-[7px] py-1 text-[#928c88] no-underline hover:text-[#1a1817]"
          >
            <ArrowLeft className="size-3.5" />
            Screeny
          </a>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-[#c3bdbb]" />
              6 min read
            </span>
            <span className="h-3.5 w-px bg-[#e7e5e4]" />
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="press press-compact focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] py-1 text-[#928c88] hover:text-[#1a1817]"
            >
              <MorphIcon iconKey={copiedMd ? 'ok' : 'cp'}>
                {copiedMd ? <Check className="size-3.5 text-[#10b981]" /> : <Copy className="size-3.5" />}
              </MorphIcon>
              <SlotText value={copiedMd ? 'Copied' : 'Copy'} />
            </button>
          </div>
        </div>

        {/* Bespoke Essay Hero Illustration */}
        <div className="mt-7">
          <EssayHeroIllustration />
        </div>

        {/* Centered Editorial Title & Subtitle */}
        <header className="mt-3 text-center">
          <h1 className="text-balance text-[26px] font-medium leading-[1.2] tracking-[-0.03em] text-[#1a1817] sm:text-[30px]">
            Why Full-Page Screenshots Are Still Broken
          </h1>
          <p className="text-pretty mx-auto mt-2.5 max-w-[460px] text-[15.5px] leading-[1.55] text-[#635d58]">
            Inside the nested SPA scrollers, sticky-header quirks, and pixel math behind Screeny.
          </p>

          {/* Quiet Warm Author Preface Callout */}
          <div className="mt-7 rounded-[16px] bg-[#f5f5f4] px-6 py-4.5 text-[14.5px] leading-[1.6] text-[#635d58]">
            Screenshots sound like a solved utility from 2012—until you try to capture a modern web app without five duplicated navbars and blurry seams. Here is the capture pipeline we built so you never have to open Photoshop to fix a scroll grab again.
          </div>
        </header>

        <hr className="my-10 border-0 border-t border-[#f0eeeb]" />

        {/* ================= SECTION 1 ================= */}
        <section id="broken" className="scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Why captures break on modern web apps
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            If you save product inspiration to Mobbin, build design tear-downs, or ship feature demos on X, you already know the ritual. You hit your favorite full-page screenshot extension, wait three seconds while the page jumps down, and open the PNG expecting a crisp artifact.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Instead, you get a crime scene. The site’s sticky header is stamped across every single fold like a rubber stamp. An Intercom chat launcher appears four separate times down the right margin. Or worse—on apps like Notion, Linear, or Figma—the extension doesn’t scroll at all and hands you a single clipped viewport.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            None of these bugs happen because Chrome can’t render clean pixels. They happen because most screenshot tools still model the web as a 2010 blog post: one scrolling{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              &lt;body&gt;
            </code>
            , static top navigation, and integer 1× pixels. Modern interfaces break every one of those assumptions.
          </p>
        </section>

        {/* ================= SECTION 1B: ARCHITECTURE OVERVIEW ================= */}
        <section id="architecture" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Architecture of a clean capture
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Rather than cramming scroll logic, image stitching, and UI chrome into a single injected script, Screeny splits capture work across five small local responsibilities under Chrome Manifest V3. Step through the diagram below—or click any node—to see how a single{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              ⌥⇧F
            </code>{' '}
            press travels through the extension.
          </p>

          <CaptureArchitectureStepper />

          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Most of the wall-clock time sits in the middle of that loop while Chromium composites each 2× viewport slice. Scanning the DOM, hiding overlays, blitting the canvas, and restoring styles stay nearly free:
          </p>

          <CaptureLatencyProfileChart />
        </section>

        {/* ================= SECTION 2 ================= */}
        <section id="scroller" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Finding the real scroll container
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Open DevTools on almost any modern SaaS workspace and check{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              document.scrollingElement.scrollHeight
            </code>
            . More often than not, it equals{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              window.innerHeight
            </code>
            . The outer shell is locked to{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              100vh
            </code>{' '}
            so sidebars stay anchored while the actual content scrolls inside a deeply nested{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              &lt;main&gt;
            </code>{' '}
            element.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Before Screeny takes frame zero, it walks visible DOM boxes whose computed{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              overflow-y
            </code>{' '}
            allows scrolling and ranks them by scrollable distance weighted against viewport area. That keeps it from accidentally picking a tall 240px navigation sidebar when the real canvas fills 75% of the screen.
          </p>

          <ScrollerDetectorDiagram />
        </section>

        {/* ================= SECTION 3 ================= */}
        <section id="sticky" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            The slice-zero sticky rule
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Once you know what to scroll, sticky and fixed overlays become the next trap. You can’t blindly hide every{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              position: fixed
            </code>{' '}
            element before starting—otherwise the site’s actual top navigation bar disappears from the hero fold, making the screenshot look weirdly decapitated.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Our fix is a tiny two-phase state machine. Floating bottom-corner nuisances (chat launchers, cookie banners, scroll-to-top chips) get suppressed immediately before slice 1. Top-anchored navigation bars stay{' '}
            <strong className="font-medium text-[#1a1817]">visible strictly on slice 1</strong>, then switch to{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              visibility: hidden
            </code>{' '}
            for slices 2 through N—preserving layout height so nothing reflows underneath while keeping every lower section spotless.
          </p>

          <ScrollStitchFlowchart />

          <StickyStitchDiagram />

          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Every inline style override is recorded in a restoration ledger and reverted inside a{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              finally
            </code>{' '}
            block—so even if you cancel mid-capture, the live page snaps back untouched.
          </p>
        </section>

        {/* ================= SECTION 4 ================= */}
        <section id="subpixel" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Subpixel seams &amp; 2× DPR math
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Look closely at the bottom third of a stitched screenshot from most tools and you’ll often spot a faint horizontal blur line—or twenty pixels of duplicated footer copy. That happens on the final scroll step.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Because a browser cannot scroll past the bottom of the page, the last slice almost always overlaps the previous viewport by hundreds of pixels. If your stitcher computes{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              srcY
            </code>{' '}
            in floating-point CSS pixels and draws directly onto a Retina canvas, Chrome bilinearly resamples the seam row, creating a soft 1px scar. Snapping every source crop and destination offset to integer physical pixels via{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              Math.round(px * dpr)
            </code>{' '}
            keeps horizontal borders razor-sharp at 1×, 1.5×, and 2× displays.
          </p>

          <DprMathDiagram />
        </section>

        {/* ================= SECTION 5 ================= */}
        <section id="flows" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Capturing flows without showing the camera
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Single screens are half the story. When you’re archiving an onboarding flow for Mobbin or walking through a four-step checkout on X, opening an extension popup on every screen breaks your rhythm immediately.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Screeny’s Flow Mode injects a tiny draggable dark pill that persists across navigations—mounted inside an isolated{' '}
            <strong className="font-medium text-[#1a1817]">Shadow DOM</strong> so aggressive host stylesheets can’t warp our typography or pill padding. The tricky part is keeping the pill itself out of the screenshot. Hiding the element and calling{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              captureVisibleTab()
            </code>{' '}
            on the very next tick still catches a ghost frame because Chromium’s compositor hasn’t painted yet. Waiting exactly{' '}
            <strong className="font-medium text-[#1a1817]">two animation frames</strong> (~32ms) guarantees a clean backing buffer before the shutter fires.
          </p>

          <FlowPipelineFlowchart />

          <ShadowHudCycleDiagram />
        </section>

        {/* ================= SECTION 6 ================= */}
        <section id="framing" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Designing quiet framing for X &amp; Mobbin
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            A screenshot tool shouldn’t steal attention from the interface you worked hard to build. When we designed Screeny Studio, we stripped away noisy neon gradients and drop-shadow soup in favor of two small optical rules borrowed from hardware framing.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            First, every outer frame corner shares an exact arc center with the screenshot inside it:{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              R_outer = R_inner + padding
            </code>
            . When both corners use the same radius instead, the diagonal gap pinches and immediately reads as amateurish. Second, every capture gets an inset{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              1px rgba(0, 0, 0, 0.08)
            </code>{' '}
            optical rim so light web apps separate crisply from warm paper backdrops without heavy borders.
          </p>

          <ConcentricFramingDiagram />
        </section>

        {/* ================= SECTION 7: EXPANDABLE PIPELINE CHEAT SHEET ================= */}
        <section id="cheatsheet" className="mt-14 scroll-mt-16">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
              Under the hood
            </h2>
            <span className="font-mono-meta text-[11.5px] text-[#928c88]">Click a row to inspect</span>
          </div>

          <div className="border-t border-[#e7e5e4]">
            {PIPELINE_ROWS.map(({ id, Icon, title, api, summary }) => {
              const expanded = openRow === id;
              return (
                <div key={id} className="border-b border-[#e7e5e4]">
                  <button
                    type="button"
                    onClick={() => setOpenRow((prev) => (prev === id ? null : id))}
                    aria-expanded={expanded}
                    className="row-hover focus-ring group flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-2 py-3.5 text-left"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Icon size={24} className="shrink-0" />
                      <span className="text-[15px] font-medium tracking-[-0.015em] text-[#1a1817]">
                        {title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="font-mono-meta hidden rounded-full bg-[#f5f5f4] px-2.5 py-0.5 text-[11px] text-[#635d58] sm:inline-block">
                        {api}
                      </span>
                      <ChevronDown
                        className={`size-4 text-[#928c88] transition-transform duration-200 ${
                          expanded ? 'rotate-180 text-[#1a1817]' : ''
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={TRANSITION_UI}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 pl-11 pr-4">
                          <span className="font-mono-meta mb-1.5 inline-block rounded-full bg-[#f5f5f4] px-2 py-0.5 text-[10.5px] text-[#635d58] sm:hidden">
                            {api}
                          </span>
                          <p className="text-[14.5px] leading-[1.65] text-[#635d58]">{summary}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= SECTION 8: PARTING NOTES ================= */}
        <section id="parting" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Parting notes
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            The best compliment a capture tool can get is silence. You press{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              ⌥⇧F
            </code>
            , watch one clean mechanical shutter snap, and paste a 2× PNG straight into your deck, issue tracker, or X draft—zero retouching, zero cloud upload, zero repeated headers.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Every piece of this pipeline runs locally in your browser via Chrome Manifest V3 and IndexedDB. If you want to inspect the visual grammar behind the Pocket Camera and motion curves, check out the Brand &amp; Identity manual—or jump straight into the live Studio demo below.
          </p>

          {/* Quiet Editorial Footer Card */}
          <div className="mt-10 rounded-[20px] border border-[#e7e5e4] bg-[#fafaf9] p-5">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <ScreenyMascot variant="badge" size={34} interactive={false} />
                <div className="min-w-0">
                  <div className="text-[14.5px] font-medium tracking-[-0.015em] text-[#1a1817]">
                    Try Screeny locally
                  </div>
                  <div className="text-[13px] text-[#635d58]">
                    Try Studio or inspect the brand kit.
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href="./brand.html"
                  className="press press-compact focus-ring inline-flex h-9 shrink-0 items-center rounded-full bg-white px-3.5 font-rounded text-[12.5px] font-bold text-[#1a1817] no-underline ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
                >
                  Brand Kit
                </a>
                <a
                  href="./studio.html?demo=1"
                  className="press press-compact focus-ring inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#1a1817] px-4 font-rounded text-[12.5px] font-bold text-white no-underline hover:bg-[#2c2927]"
                >
                  Open Studio
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </article>

      {/* 4-Layer Progressive Bottom Blur */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-16">
        <ProgressiveBlur edge="bottom" height={64} />
      </div>
    </div>
  );
};
