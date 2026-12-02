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
import { EssayHeroIllustration } from './EssayDiagrams';
import {
  ConcentricBlueprintSpread,
  ExposureGateSpread,
  NoiseToSignalSpread,
  OpticalLoupeSpread,
  ShutterEclipseSpread,
} from './EditorialSpreads';

type SectionId =
  | 'broken'
  | 'sticky'
  | 'subpixel'
  | 'flows'
  | 'framing'
  | 'cheatsheet'
  | 'parting';

const TOC_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'broken', label: 'Why captures break' },
  { id: 'sticky', label: 'The exposure gate' },
  { id: 'subpixel', label: 'Subpixel 2× DPR seams' },
  { id: 'flows', label: 'The 42ms eclipse' },
  { id: 'framing', label: 'Concentric framing' },
  { id: 'cheatsheet', label: 'Under the hood' },
  { id: 'parting', label: 'Parting notes' },
];

const PIPELINE_ROWS = [
  {
    id: 'full-page',
    Icon: FullPagePin,
    title: 'Full-page stitcher',
    api: 'captureVisibleTab + OffscreenCanvas',
    summary:
      'Scores DOM scroll containers, pins headers on plate 01, ghosts overlays on plates 02–N, and blits integer Retina coordinates.',
  },
  {
    id: 'picker',
    Icon: ElementPin,
    title: 'Component picker',
    api: 'getBoundingClientRect + DPR crop',
    summary:
      'Glides a spring bounding box across hovered DOM nodes, displays live CSS pixel dimensions, and crops the exact element from a 2× viewport frame.',
  },
  {
    id: 'flow-hud',
    Icon: FlowPin,
    title: 'Multi-step flow recorder',
    api: 'ShadowRoot + 2× rAF handshake',
    summary:
      'Keeps a style-isolated dark capsule across page navigations, dips out for 42ms during every snap, and packages numbered PNGs + flow.json.',
  },
  {
    id: 'prep',
    Icon: PrepZapPin,
    title: 'Non-destructive page prep',
    api: 'WeakMap style ledger + ⌘Z undo',
    summary:
      'Records each element’s inline visibility or blur filter before mutating so you can zap cookie banners or blur emails and undo cleanly without reloading.',
  },
  {
    id: 'studio',
    Icon: StudioPin,
    title: 'Local 2× Studio',
    api: 'IndexedDB + concentric canvas export',
    summary:
      'Stores raw full-resolution captures locally on your machine and renders concentric-radius frames, callouts, and Mobbin boards at 2× PNG with zero cloud upload.',
  },
];

const ESSAY_MARKDOWN = `# Why Full-Page Screenshots Are Still Broken (And How We Fixed Them)

Inside the nested SPA scrollers, contact-sheet sticky rules, 2× Retina pixel math, and 42ms Shadow DOM eclipses behind Screeny.

## Why captures break
Modern web apps lock <body> to 100vh and scroll inside nested panes while pinning sticky headers and chat widgets across every fold. Screeny traces straight to the true scroll pane and cleans fixed overlays automatically.

## The exposure gate
Pin the sticky header on plate 01, ghost it on plates 02–04 via visibility: hidden (preserving layout height), and fuse every slice into one clean vertical PNG before reverting all temporary styles.

## Subpixel 2× DPR seams
Fractional CSS coordinates leave a blurry 1px anti-aliased seam on Retina screens. Snapping both srcY and dstY to integer physical pixels via Math.round(px * dpr) locks every border razor-sharp.

## The 42ms eclipse
During multi-step flow capture, Screeny's Shadow DOM pill dips below visibility for two requestAnimationFrame ticks (~32ms) so captureVisibleTab() fires blind into an unobstructed compositor frame.

## Concentric framing
Shared corner arc centers (R_outer = R_inner + padding) plus a neutral 1px rgba(0, 0, 0, 0.08) rim keep screenshots crisp on warm paper backdrops.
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
    <div className="relative min-h-screen overflow-x-clip bg-white text-[#1a1817]">
      {/* Quiet Floating Left-Margin TOC Rail (appears softly once scrolled past hero) */}
      <aside
        aria-label="Essay sections"
        className={`fixed top-16 left-6 z-30 hidden w-[176px] transition-opacity duration-250 xl:block ${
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
              5 min read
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
            Inside the nested SPA scrollers, contact-sheet sticky rules, and Retina pixel math behind Screeny.
          </p>

          {/* Quiet Warm Author Preface Callout */}
          <div className="mt-7 rounded-[16px] bg-[#f5f5f4] px-6 py-4.5 text-[14.5px] leading-[1.6] text-[#635d58]">
            Screenshots sound like a solved utility from 2012—until you try to capture a modern web app without five duplicated navbars and blurry seams. Here is the optical pipeline we built so you never have to open Figma to fix a scroll grab again.
          </div>
        </header>

        <hr className="my-10 border-0 border-t border-[#f0eeeb]" />

        {/* ================= SECTION 1 ================= */}
        <section id="broken" className="scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Why captures break on modern web apps
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            If you archive product flows to Mobbin or ship feature demos on X, you already know the ritual. You trigger a full-page capture, wait while the page jumps down, and open the PNG expecting a clean artifact—only to find a sticky header stamped across every fold, a chat launcher cloned down the margin, or a single clipped viewport because the site doesn’t scroll{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              &lt;body&gt;
            </code>{' '}
            at all.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Every one of those failures stems from modeling modern web apps like 2010 documents. Before Screeny moves a single pixel, it walks visible overflow containers weighted by viewport coverage to locate the real scrolling branch—ignoring locked shells and narrow sidebars alike.
          </p>

          <NoiseToSignalSpread />
        </section>

        {/* ================= SECTION 2 ================= */}
        <section id="sticky" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            The contact-sheet exposure gate
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Once you know what to scroll, fixed overlays become the real puzzle. Hiding every{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              position: fixed
            </code>{' '}
            bar from the start decapitates the hero fold. Leaving them visible stamps them onto every slice below.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Think of Screeny’s stitcher like a 35mm contact sheet passing under a single optical gate. Floating bottom-corner distractions vanish before plate 01. Top-anchored navigation stays solid for{' '}
            <strong className="font-medium text-[#1a1817]">plate 01 only</strong>, then ghosts via{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              visibility: hidden
            </code>{' '}
            for plates 02 through N—preserving layout height so nothing shifts underneath. Every mutated style lives in a restoration ledger and reverts inside a{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              finally
            </code>{' '}
            block when the shutter closes.
          </p>

          <ExposureGateSpread />
        </section>

        {/* ================= SECTION 3 ================= */}
        <section id="subpixel" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Subpixel seams &amp; 2× DPR locks
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Look closely near the footer of a stitched PNG from most extensions and you’ll spot a faint horizontal blur line. Because a browser cannot scroll past the bottom of a document, the last viewport almost always overlaps the previous slice by a fractional CSS remainder.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Passing unrounded CSS offsets to{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              ctx.drawImage()
            </code>{' '}
            forces Chromium to bilinearly resample the boundary row on 1.5× and 2× Retina displays. Snapping both{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              srcY
            </code>{' '}
            and{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              dstY
            </code>{' '}
            to integer physical pixels locks the tail slice flush with zero smudge.
          </p>

          <OpticalLoupeSpread />
        </section>

        {/* ================= SECTION 4 ================= */}
        <section id="flows" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            The 42ms shutter eclipse
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Single screens are only half the job. When recording a multi-step onboarding flow across navigations, Screeny mounts a tiny draggable dark pill inside an isolated{' '}
            <strong className="font-medium text-[#1a1817]">Shadow DOM</strong> so host CSS resets can never distort our typography or padding.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            The catch is keeping the pill itself out of captured pixels. Setting{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              opacity: 0
            </code>{' '}
            and calling{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              captureVisibleTab()
            </code>{' '}
            immediately still traps a ghost frame in the compositor buffer. Dipping the pill out across exactly two{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              requestAnimationFrame
            </code>{' '}
            ticks (~32ms) opens a clean eclipse window where the shutter fires completely blind.
          </p>

          <ShutterEclipseSpread />
        </section>

        {/* ================= SECTION 5 ================= */}
        <section id="framing" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Quiet concentric framing for X &amp; Mobbin
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            A presentation studio should never compete with the interface you built. Screeny Studio replaces noisy gradient soup with two calm geometric defaults: concentric corner radii (
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              R_outer = R_inner + padding
            </code>
            ) so diagonal borders never pinch, and a neutral{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              1px rgba(0, 0, 0, 0.08)
            </code>{' '}
            optical rim so light screenshots separate crisply from warm paper backdrops.
          </p>

          <ConcentricBlueprintSpread />
        </section>

        {/* ================= SECTION 6: EXPANDABLE PIPELINE CHEAT SHEET ================= */}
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

        {/* ================= SECTION 7: PARTING NOTES ================= */}
        <section id="parting" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Parting notes
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            The best compliment a capture tool can get is silence. You press{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              ⌥⇧F
            </code>
            , hear one quiet mechanical shutter snap, and paste a 2× PNG straight into your deck, issue tracker, or X draft—zero retouching, zero cloud upload, zero repeated headers.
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
                  href="./agent-memory.html"
                  className="press press-compact focus-ring inline-flex h-9 shrink-0 items-center rounded-full bg-white px-3.5 font-rounded text-[12.5px] font-bold text-[#1a1817] no-underline ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
                >
                  Agent Memory Post
                </a>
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
