import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  X,
} from 'lucide-react';
import { ScreenyMascot } from '../design/Mascot';
import { FullPagePin } from '../design/ModeIcons';
import { ProgressiveBlur } from '../design/ProgressiveBlur';
import { MorphIcon, SlotText } from '../design/SlotText';
import { SPRING_PILL } from '../design/motion';
import {
  BADGE_SVG,
  BRAND_TOKENS_CSS,
  buildWordmarkSvg,
  downloadTextFile,
} from './brand-assets';
import {
  ColorPaletteSpecimens,
  IconAnatomyLab,
  MarkAnatomyStage,
  MotionPhysicsLab,
  ViewfinderModesLab,
} from './BrandSpecimens';

type BrandNavSection = 'mark' | 'color' | 'icons' | 'type' | 'motion';

export const BrandApp: React.FC = () => {
  const [nav, setNav] = useState<BrandNavSection>('mark');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [tickDims, setTickDims] = useState(0);

  const SAMPLE_DIMS = [
    { w: 1440, h: 900, time: '0:04', slices: '01 / 04' },
    { w: 1280, h: 4820, time: '0:12', slices: '03 / 04' },
    { w: 390, h: 844, time: '0:19', slices: '04 / 04' },
    { w: 1920, h: 1080, time: '0:24', slices: '02 / 04' },
  ];
  const dim = SAMPLE_DIMS[tickDims];

  useEffect(() => {
    const ids: BrandNavSection[] = ['mark', 'color', 'icons', 'type', 'motion'];
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 40;
      if (atBottom) {
        setNav('motion');
        return;
      }
      let current: BrandNavSection = 'mark';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 220) {
          current = id;
        }
      }
      setNav(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: BrandNavSection) => {
    setNav(id);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyText = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative min-h-screen bg-white text-[#1a1817]">
      {/* Sticky Minimal Top Bar */}
      <header className="sticky top-0 z-40 flex h-[58px] items-center justify-between bg-white/92 px-5 hairline-b backdrop-blur-md">
        <div className="flex items-center gap-2">
          <a
            href="./index.html"
            className="press focus-ring flex items-center gap-2.5 rounded-[10px] py-1 pr-1.5 no-underline"
          >
            <ScreenyMascot variant="badge" size={28} interactive={false} />
            <span className="text-[16px] font-medium tracking-[-0.03em] text-[#1a1817]">Screeny</span>
          </a>
          <span className="text-[#d6d3d1]">/</span>
          <span className="font-mono-meta rounded-full bg-[#f5f5f4] px-2.5 py-0.5 text-[11.5px] font-medium text-[#635d58]">
            Brand
          </span>
        </div>

        <nav aria-label="Brand sections" className="hidden items-center gap-0.5 rounded-[10px] p-0.5 md:inline-flex">
          {([
            { id: 'mark', label: 'Mark' },
            { id: 'color', label: 'Color' },
            { id: 'icons', label: 'Icons' },
            { id: 'type', label: 'Type' },
            { id: 'motion', label: 'Motion' },
          ] as Array<{ id: BrandNavSection; label: string }>).map((item) => {
            const active = nav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`press press-compact focus-ring relative z-10 inline-flex h-[32px] cursor-pointer items-center rounded-[8px] px-3 text-[14px] tracking-[-0.02em] ${
                  active ? 'font-medium text-[#1a1817]' : 'font-normal text-[#635d58] hover:text-[#1a1817]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="brand-nav-pill"
                    transition={SPRING_PILL}
                    className="absolute inset-0 -z-10 rounded-[8px] bg-[#1a1817]/[0.06]"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="./index.html"
            className="press press-compact focus-ring hidden h-9 items-center gap-1.5 rounded-full bg-[#f5f5f4] px-3.5 font-rounded text-[13px] font-bold text-[#1a1817] no-underline hover:bg-[#e7e5e4] sm:inline-flex"
          >
            <ArrowLeft className="size-3.5 text-[#635d58]" />
            Landing
          </a>
          <button
            type="button"
            onClick={() => downloadTextFile('screeny-mark.svg', BADGE_SVG, 'image/svg+xml')}
            className="press press-compact focus-ring inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#1a1817] px-4 font-rounded text-[13px] font-bold text-white shadow-[0_2px_8px_rgba(26,24,23,0.16)] hover:bg-[#2c2927]"
          >
            <Download className="size-3.5" />
            Download SVG
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[960px] px-6 pb-32">
        {/* ================= HERO + MARK & ANATOMY ================= */}
        <section id="mark" className="scroll-mt-[72px] pt-14 pb-20">
          <div className="mx-auto max-w-[640px] text-center">
            <p className="font-mono-meta text-[12px] text-[#928c88]">BRAND &amp; IDENTITY · V1.0</p>
            <h1 className="text-balance mt-2.5 text-[38px] font-medium leading-[1.08] tracking-[-0.035em] text-[#1a1817] sm:text-[50px]">
              Ceramic, graphite, and coated glass.
            </h1>
            <p className="text-pretty mx-auto mt-4 max-w-[520px] text-[16.5px] leading-[1.55] text-[#635d58]">
              Screeny borrows its tactile restraint from compact rangefinder cameras — quiet matte surfaces so the interfaces you capture own the frame.
            </p>
          </div>

          {/* Interactive Mark & Optical Blueprint Stage */}
          <div className="mt-10">
            <MarkAnatomyStage />
          </div>

          {/* Wordmark Lockups & Extension Toolbar Scale */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Light Wordmark */}
            <div className="flex flex-col justify-between rounded-[18px] border border-[#e7e5e4] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-[11px] text-[#928c88]">LIGHT LOCKUP</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => copyText('wm-light', buildWordmarkSvg('light'))}
                    className="press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-[#f5f5f4] px-2.5 font-rounded text-[11px] font-bold text-[#1a1817] hover:bg-[#e7e5e4]"
                  >
                    <MorphIcon iconKey={copiedId === 'wm-light' ? 'ok' : 'cp'}>
                      {copiedId === 'wm-light' ? (
                        <Check className="size-3 text-[#10b981]" />
                      ) : (
                        <Copy className="size-3" />
                      )}
                    </MorphIcon>
                    <SlotText value={copiedId === 'wm-light' ? 'Copied' : 'SVG'} />
                  </button>
                  <button
                    type="button"
                    aria-label="Download light wordmark SVG"
                    onClick={() =>
                      downloadTextFile('screeny-wordmark-light.svg', buildWordmarkSvg('light'), 'image/svg+xml')
                    }
                    className="press press-compact focus-ring flex size-7 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f4] text-[#635d58] hover:bg-[#e7e5e4] hover:text-[#1a1817]"
                  >
                    <Download className="size-3.5" />
                  </button>
                </div>
              </div>
              <div className="my-7 flex items-center justify-center gap-3">
                <ScreenyMascot variant="badge" size={44} interactive={false} />
                <span className="text-[28px] font-semibold tracking-[-0.035em] text-[#1a1817]">Screeny</span>
              </div>
              <p className="font-mono-meta text-[11px] text-[#928c88]">
                Preferred on #FFFFFF &amp; #FAFAF9 surfaces
              </p>
            </div>

            {/* Dark Wordmark */}
            <div className="flex flex-col justify-between rounded-[18px] border border-[#2c2927] bg-[#1a1817] p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-[11px] text-white/55">DARK LOCKUP</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => copyText('wm-dark', buildWordmarkSvg('dark'))}
                    className="press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-white/12 px-2.5 font-rounded text-[11px] font-bold text-white hover:bg-white/20"
                  >
                    <MorphIcon iconKey={copiedId === 'wm-dark' ? 'ok' : 'cp'}>
                      {copiedId === 'wm-dark' ? (
                        <Check className="size-3 text-[#34d399]" />
                      ) : (
                        <Copy className="size-3" />
                      )}
                    </MorphIcon>
                    <SlotText value={copiedId === 'wm-dark' ? 'Copied' : 'SVG'} />
                  </button>
                  <button
                    type="button"
                    aria-label="Download dark wordmark SVG"
                    onClick={() =>
                      downloadTextFile('screeny-wordmark-dark.svg', buildWordmarkSvg('dark'), 'image/svg+xml')
                    }
                    className="press press-compact focus-ring flex size-7 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white/80 hover:bg-white/20 hover:text-white"
                  >
                    <Download className="size-3.5" />
                  </button>
                </div>
              </div>
              <div className="my-7 flex items-center justify-center gap-3">
                <span className="rounded-[12px] ring-1 ring-white/14">
                  <ScreenyMascot variant="badge" size={44} interactive={false} />
                </span>
                <span className="text-[28px] font-semibold tracking-[-0.035em] text-white">Screeny</span>
              </div>
              <p className="font-mono-meta text-[11px] text-white/55">
                Paired with subtle 1px white/14 edge rim
              </p>
            </div>

            {/* Real 4x-Supersampled Chrome Extension Icons */}
            <div className="flex flex-col justify-between rounded-[18px] border border-[#e7e5e4] bg-[#fafaf9] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-[11px] text-[#928c88]">TOOLBAR PNG SCALE</span>
                <span className="font-mono-meta text-[10.5px] text-[#928c88]">4× SSAA</span>
              </div>
              <div className="my-5 flex items-end justify-around gap-2">
                {[128, 48, 32, 16].map((px) => (
                  <a
                    key={px}
                    href={`./icons/icon-${px}.png`}
                    download={`screeny-icon-${px}.png`}
                    title={`Download ${px}×${px} PNG`}
                    className="press press-compact focus-ring flex flex-col items-center gap-1.5 rounded-[10px] p-1 no-underline hover:bg-[#e7e5e4]/50"
                  >
                    <img
                      src={`./icons/icon-${px}.png`}
                      alt={`Screeny ${px}px extension icon`}
                      width={px === 128 ? 56 : px}
                      height={px === 128 ? 56 : px}
                      className="block rounded-[22%]"
                    />
                    <span className="tabular font-mono-meta text-[10px] text-[#635d58]">{px}px</span>
                  </a>
                ))}
              </div>
              <p className="font-mono-meta text-[11px] text-[#928c88]">
                Click any size to download exact MV3 PNG
              </p>
            </div>
          </div>

          {/* Mode-Reactive Viewfinder Storyboard */}
          <div className="mt-10">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 className="text-[18px] font-medium tracking-[-0.02em] text-[#1a1817]">
                Mode-Reactive Hero Viewfinder
              </h2>
              <span className="font-mono-meta text-[11.5px] text-[#928c88]">Popup signature behavior</span>
            </div>
            <ViewfinderModesLab />
          </div>
        </section>

        {/* ================= COLOR GRAMMAR ================= */}
        <section id="color" className="scroll-mt-[72px] border-t border-[#e7e5e4] py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-meta text-[12px] text-[#928c88]">02 · COLOR GRAMMAR</p>
              <h2 className="mt-1.5 text-[28px] font-medium tracking-[-0.03em] text-[#1a1817]">
                Warm paper, never harsh black.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => downloadTextFile('screeny-tokens.css', BRAND_TOKENS_CSS, 'text/css')}
              className="press press-compact focus-ring inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f4] px-3.5 font-rounded text-[12.5px] font-bold text-[#1a1817] hover:bg-[#e7e5e4]"
            >
              <Download className="size-3.5 text-[#635d58]" />
              Export CSS Tokens
            </button>
          </div>

          <ColorPaletteSpecimens />
        </section>

        {/* ================= ICON SYSTEM ================= */}
        <section id="icons" className="scroll-mt-[72px] border-t border-[#e7e5e4] py-20">
          <div className="mb-8 max-w-[600px]">
            <p className="font-mono-meta text-[12px] text-[#928c88]">03 · ICONOGRAPHY</p>
            <h2 className="mt-1.5 text-[28px] font-medium tracking-[-0.03em] text-[#1a1817]">
              One hue. Three optical weights.
            </h2>
            <p className="text-pretty mt-2 text-[15px] leading-[1.55] text-[#635d58]">
              Every mode icon sits inside a calibrated <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[12.5px] text-[#1a1817]">20.4×20.4</code> viewBox with a lit facet (1.0), shaded plane (0.50), and rounded dashed guide (0.55) — floating directly on white rows with zero container boxes.
            </p>
          </div>

          <IconAnatomyLab />
        </section>

        {/* ================= TYPOGRAPHY & PAIRING ================= */}
        <section id="type" className="scroll-mt-[72px] border-t border-[#e7e5e4] py-20">
          <div className="mb-8 max-w-[600px]">
            <p className="font-mono-meta text-[12px] text-[#928c88]">04 · TYPOGRAPHY</p>
            <h2 className="mt-1.5 text-[28px] font-medium tracking-[-0.03em] text-[#1a1817]">
              Three voices with strict jobs.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Voice 1: Display */}
            <div className="flex flex-col justify-between rounded-[18px] border border-[#e7e5e4] bg-white p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-[11px] text-[#928c88]">EDITORIAL DISPLAY</span>
                  <span className="font-mono-meta text-[11px] text-[#635d58]">-0.035em</span>
                </div>
                <div className="mt-4 text-[34px] font-medium leading-[1.06] tracking-[-0.035em] text-[#1a1817]">
                  Aa Bb Cc
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.5] text-[#635d58]">
                  <strong className="font-medium text-[#1a1817]">SF Pro Display</strong> handles headlines, row titles, and reading prose with tight negative tracking and <code className="font-mono-meta text-[11.5px]">text-balance</code>.
                </p>
              </div>
              <div className="mt-5 space-y-1 border-t border-[#f0eeeb] pt-3 font-mono-meta text-[11px] text-[#928c88]">
                <div>Hero · 52px / 1.08 · Medium</div>
                <div>Section · 28px / 1.15 · Medium</div>
                <div>Body · 15px / 1.55 · Regular</div>
              </div>
            </div>

            {/* Voice 2: Rounded Controls */}
            <div className="flex flex-col justify-between rounded-[18px] border border-[#e7e5e4] bg-white p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-[11px] text-[#928c88]">TACTILE CONTROLS</span>
                  <span className="font-mono-meta text-[11px] text-[#635d58]">ui-rounded</span>
                </div>
                <div className="font-rounded mt-4 text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-[#1a1817]">
                  01 Snap
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.5] text-[#635d58]">
                  <strong className="font-medium text-[#1a1817]">SF Pro Rounded</strong> is reserved strictly for pills, step badges, callout pins, and buttons — adding physical warmth.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#f0eeeb] pt-3">
                <span className="font-rounded rounded-full bg-[#1a1817] px-2.5 py-0.5 text-[11.5px] font-bold text-white">
                  Copy PNG
                </span>
                <span className="tabular font-rounded flex size-6 items-center justify-center rounded-full bg-[#ff4f17] text-[11px] font-bold text-white">
                  1
                </span>
                <span className="font-rounded rounded-full bg-[#f5f5f4] px-2.5 py-0.5 text-[11.5px] font-bold text-[#1a1817]">
                  Mobbin ZIP
                </span>
              </div>
            </div>

            {/* Voice 3: Optical Mono */}
            <div className="flex flex-col justify-between rounded-[18px] border border-[#e7e5e4] bg-white p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-[11px] text-[#928c88]">OPTICAL METADATA</span>
                  <span className="font-mono-meta text-[11px] text-[#635d58]">tabular-nums</span>
                </div>
                <div className="tabular font-mono-meta mt-4 text-[26px] font-medium leading-[1.2] text-[#1a1817]">
                  {dim.w}×{dim.h}
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.5] text-[#635d58]">
                  <strong className="font-medium text-[#1a1817]">SF Mono</strong> with <code className="font-mono-meta text-[11.5px]">tabular-nums</code> keeps pixel dimensions, shortcuts, and timecodes jitter-free.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#f0eeeb] pt-3">
                <span className="tabular font-mono-meta text-[11.5px] text-[#635d58]">
                  {dim.slices} · {dim.time}
                </span>
                <button
                  type="button"
                  onClick={() => setTickDims((i) => (i + 1) % SAMPLE_DIMS.length)}
                  className="press press-compact focus-ring cursor-pointer rounded-full bg-[#f5f5f4] px-2.5 py-1 font-rounded text-[11px] font-bold text-[#1a1817] hover:bg-[#e7e5e4]"
                >
                  Cycle readout
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TACTILE MOTION & PHYSICS ================= */}
        <section id="motion" className="scroll-mt-[72px] border-t border-[#e7e5e4] py-20">
          <div className="mb-8 max-w-[620px]">
            <p className="font-mono-meta text-[12px] text-[#928c88]">05 · MOTION PHYSICS</p>
            <h2 className="mt-1.5 text-[28px] font-medium tracking-[-0.03em] text-[#1a1817]">
              Tactile, interruptible, never slow.
            </h2>
            <p className="text-pretty mt-2 text-[15px] leading-[1.55] text-[#635d58]">
              Every interactive lab below runs on Screeny&apos;s production CSS and Motion tokens from{' '}
              <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[12.5px] text-[#1a1817]">
                tokens.css
              </code>{' '}
              and{' '}
              <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[12.5px] text-[#1a1817]">
                motion.ts
              </code>
              .
            </p>
          </div>

          <MotionPhysicsLab />
        </section>

        {/* ================= CRAFT GUARDRAILS (DO / DON'T) ================= */}
        <section className="border-t border-[#e7e5e4] py-20">
          <div className="mb-8">
            <p className="font-mono-meta text-[12px] text-[#928c88]">06 · CRAFT GUARDRAILS</p>
            <h2 className="mt-1.5 text-[28px] font-medium tracking-[-0.03em] text-[#1a1817]">
              What keeps it feeling unmistakable.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Guardrail 1: Free-floating icons */}
            <div className="rounded-[18px] border border-[#e7e5e4] bg-white p-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[12px] border border-[#e7e5e4] bg-[#fafaf9] p-3.5">
                  <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono-meta text-[10px] font-semibold text-[#059669]">
                    <Check className="size-3" /> Do
                  </div>
                  <div className="flex items-center gap-2.5 rounded-[10px] bg-white px-2.5 py-2 shadow-xs">
                    <FullPagePin size={22} />
                    <span className="text-[12.5px] font-medium text-[#1a1817]">Full Page</span>
                  </div>
                </div>
                <div className="rounded-[12px] border border-[#e7e5e4] bg-[#fafaf9] p-3.5 opacity-80">
                  <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-[#fff1f2] px-2 py-0.5 font-mono-meta text-[10px] font-semibold text-[#e11d48]">
                    <X className="size-3" /> Don&apos;t
                  </div>
                  <div className="flex items-center gap-2.5 rounded-[10px] border-2 border-black bg-white px-2.5 py-2">
                    <span className="flex size-7 items-center justify-center rounded-md bg-blue-600/15 ring-1 ring-blue-500/30">
                      <FullPagePin size={16} />
                    </span>
                    <span className="text-[12.5px] font-bold text-black">Full Page</span>
                  </div>
                </div>
              </div>
              <p className="mt-3.5 text-[13.5px] leading-[1.55] text-[#635d58]">
                Let duotone icons breathe directly on clean white rows with hairline dividers — avoid clunky pastel icon boxes and harsh{' '}
                <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[12px] text-[#1a1817]">#000000</code>{' '}
                strokes.
              </p>
            </div>

            {/* Guardrail 2: Single Signal-Red focal point */}
            <div className="rounded-[18px] border border-[#e7e5e4] bg-white p-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[12px] border border-[#e7e5e4] bg-[#fafaf9] p-3.5">
                  <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono-meta text-[10px] font-semibold text-[#059669]">
                    <Check className="size-3" /> Do
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1817] px-3 py-1 font-rounded text-[11px] font-bold text-white">
                      <span className="size-1.5 rounded-full bg-[#ff4f17]" />
                      Snap
                    </span>
                    <span className="rounded-full bg-[#f5f5f4] px-2.5 py-1 font-rounded text-[11px] font-bold text-[#635d58]">
                      PNG
                    </span>
                  </div>
                </div>
                <div className="rounded-[12px] border border-[#e7e5e4] bg-[#fafaf9] p-3.5 opacity-80">
                  <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-[#fff1f2] px-2 py-0.5 font-mono-meta text-[10px] font-semibold text-[#e11d48]">
                    <X className="size-3" /> Don&apos;t
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full bg-[#ff4f17] px-2.5 py-1 font-rounded text-[11px] font-bold text-white">
                      Snap
                    </span>
                    <span className="rounded-full bg-[#7c3aed] px-2.5 py-1 font-rounded text-[11px] font-bold text-white">
                      PNG
                    </span>
                    <span className="rounded-full bg-[#10b981] px-2.5 py-1 font-rounded text-[11px] font-bold text-white">
                      ZIP
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-3.5 text-[13.5px] leading-[1.55] text-[#635d58]">
                Reserve Signal Red{' '}
                <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[12px] text-[#1a1817]">#FF4F17</code>{' '}
                for one physical shutter or callout action per surface so the interface stays calm around colorful user screenshots.
              </p>
            </div>
          </div>

          {/* Closing Brand Kit Download Card */}
          <div className="mt-12 rounded-[22px] border border-[#e7e5e4] bg-[#fafaf9] p-7 text-center">
            <div className="flex justify-center">
              <ScreenyMascot variant="badge" size={42} interactive={false} />
            </div>
            <h2 className="mt-3 text-[22px] font-medium tracking-[-0.03em] text-[#1a1817]">
              Screeny Brand Kit
            </h2>
            <p className="mx-auto mt-1.5 max-w-[420px] text-[14.5px] text-[#635d58]">
              Download vector masters and CSS tokens, or jump back into the live landing page and Studio.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => downloadTextFile('screeny-mark.svg', BADGE_SVG, 'image/svg+xml')}
                className="press focus-ring inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1a1817] px-5 font-rounded text-[13.5px] font-bold text-white hover:bg-[#2c2927]"
              >
                <Download className="size-3.5" />
                Mark SVG
              </button>
              <button
                type="button"
                onClick={() => downloadTextFile('screeny-tokens.css', BRAND_TOKENS_CSS, 'text/css')}
                className="press focus-ring inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 font-rounded text-[13.5px] font-bold text-[#1a1817] ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
              >
                <Download className="size-3.5 text-[#635d58]" />
                Tokens CSS
              </button>
              <a
                href="./index.html"
                className="press focus-ring inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 font-rounded text-[13.5px] font-bold text-[#1a1817] no-underline ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
              >
                <ArrowLeft className="size-3.5 text-[#635d58]" />
                Landing Page
              </a>
              <a
                href="./blog.html"
                className="press focus-ring inline-flex h-10 items-center gap-1 rounded-full bg-white px-4 font-rounded text-[13.5px] font-bold text-[#1a1817] no-underline ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
              >
                Read Essay
              </a>
              <a
                href="./studio.html?demo=1"
                className="press focus-ring inline-flex h-10 items-center gap-1 rounded-full bg-white px-4 font-rounded text-[13.5px] font-bold text-[#1a1817] no-underline ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
              >
                Open Studio
                <ArrowUpRight className="size-3.5 text-[#635d58]" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 4-Layer Progressive Bottom Blur */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-16">
        <ProgressiveBlur edge="bottom" height={64} />
      </div>
    </div>
  );
};
