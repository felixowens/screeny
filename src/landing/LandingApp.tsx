import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Copy, X } from 'lucide-react';
import { ScreenyMascot } from '../design/Mascot';
import { HeroViewfinderStage } from '../design/HeroViewfinderStage';
import {
  ElementPin,
  FlowPin,
  FullPagePin,
  PrepZapPin,
  StudioPin,
  ViewportPin,
} from '../design/ModeIcons';
import { ProgressiveBlur } from '../design/ProgressiveBlur';
import { MorphIcon, SlotText } from '../design/SlotText';
import { SPRING_PILL, TRANSITION_UI } from '../design/motion';
import { DemoVideoPlayer } from './DemoVideoPlayer';
import {
  FlowHudArtifact,
  FrameComposerArtifact,
  PagePrepArtifact,
  StickyCompareArtifact,
} from './InteractiveArtifacts';

type NavSection = 'overview' | 'artifacts' | 'shortcuts';

interface CapabilityItem {
  id: string;
  Icon: React.FC<{ size?: number }>;
  title: string;
  desc: string;
  badge: string;
  detail: string;
  linkLabel?: string;
  linkHref?: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'full-page',
    Icon: FullPagePin,
    title: 'Full-page stitching & overlay cleanup',
    desc: 'Detects nested SPA scrollers, strips sticky headers & extension Shadow DOM pills, stitches at 2× DPR.',
    badge: '⌥⇧F',
    detail:
      'Pins top navigation on slice 1 only, hides fixed bars and third-party extension portals on slices 2–N via a WeakMap restoration ledger, and locks composite offsets to integer device pixels.',
    linkLabel: 'Read the pipeline essay',
    linkHref: './blog.html',
  },
  {
    id: 'optimize',
    Icon: StudioPin,
    title: 'Compact PNG-8, WebP & lossless 2× export',
    desc: 'TinyPNG-style 256-color quantization (~65% smaller), RGB24 Paeth PNG, WebP, or JPEG at 1×/2×.',
    badge: 'PNG-8',
    detail:
      'Runs 100% locally on an offscreen canvas with zero server uploads. Switch format or scale from Studio’s export menu and inspect exact file sizes before saving.',
    linkLabel: 'Open Studio export',
    linkHref: './studio.html?demo=1',
  },
  {
    id: 'flow',
    Icon: FlowPin,
    title: 'Flow recorder & Mobbin ZIP',
    desc: 'Floating Shadow DOM pill follows across navigations; exports numbered PNGs + flow.json.',
    badge: '⌥⇧R',
    detail:
      'The floating pill hides for 42ms on every shutter snap so it never appears in captures. Export straight into a Mobbin grid, X.com horizontal strip, fanned cover, or ZIP bundle.',
    linkLabel: 'Try Flow Board in Studio',
    linkHref: './studio.html?demo=1',
  },
  {
    id: 'viewport',
    Icon: ViewportPin,
    title: 'Viewport presets & element picker',
    desc: 'Instant 2× viewport capture with 1-click 1440, 1280, and 390 window sizing plus live DOM picker.',
    badge: '⌥⇧S',
    detail:
      'Resize the active tab to standard desktop or mobile widths before shooting, or hover any card, modal, or component with live pixel dimensions.',
    linkLabel: 'Preview extension popup',
    linkHref: './popup.html?demo=1',
  },
  {
    id: 'prep',
    Icon: ElementPin,
    title: 'Non-destructive Zap & Privacy Blur',
    desc: 'Remove cookie banners, blur emails or revenue rows, and undo cleanly with ⌘Z.',
    badge: 'Local',
    detail:
      'All edits stay in a reversible in-memory ledger on the active tab. Everything you capture persists only in local IndexedDB—no account, no cloud upload, no watermark.',
  },
];

export const LandingApp: React.FC = () => {
  const [nav, setNav] = useState<NavSection>('overview');
  const [openSpec, setOpenSpec] = useState<string | null>(null);
  const [installOpen, setInstallOpen] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    const ids: NavSection[] = ['overview', 'artifacts', 'shortcuts'];
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 40;
      if (atBottom) {
        setNav('shortcuts');
        return;
      }
      let current: NavSection = 'overview';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setNav(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!installOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInstallOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [installOpen]);

  const jumpTo = (id: NavSection) => {
    setNav(id);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyBuildCmd = async () => {
    try {
      await navigator.clipboard.writeText('pnpm install && pnpm run build');
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative min-h-screen bg-white text-[#1a1817]">
      {/* Mathematically Symmetrical 3-Column Header Locked to the 960px Stage */}
      <header className="sticky top-0 z-40 border-b border-[#f0eeeb] bg-white/88 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-[960px] items-center justify-between px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
          {/* Left: Brand mark */}
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              jumpTo('overview');
            }}
            className="press focus-ring justify-self-start flex items-center gap-2.5 rounded-[10px] py-1 pr-2 no-underline"
          >
            <ScreenyMascot variant="badge" size={26} interactive={false} />
            <span className="text-[15.5px] font-medium tracking-[-0.025em] text-[#1a1817]">Screeny</span>
          </a>

          {/* Center: Dead-center navigation aligned with hero axis */}
          <nav
            aria-label="Page sections"
            className="hidden items-center gap-0.5 justify-self-center md:inline-flex"
          >
            {([
              { id: 'overview', label: 'Overview' },
              { id: 'artifacts', label: 'Features' },
              { id: 'shortcuts', label: 'Specs' },
            ] as Array<{ id: NavSection; label: string }>).map((item) => {
              const active = nav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className={`press press-compact focus-ring relative z-10 inline-flex h-[32px] cursor-pointer items-center rounded-[8px] px-3 text-[14px] tracking-[-0.015em] ${
                    active ? 'font-medium text-[#1a1817]' : 'font-normal text-[#635d58] hover:text-[#1a1817]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="landing-nav-pill"
                      transition={SPRING_PILL}
                      className="absolute inset-0 -z-10 rounded-[8px] bg-[#1a1817]/[0.06]"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}

            <span aria-hidden="true" className="mx-1.5 h-3.5 w-px bg-[#e7e5e4]" />

            <a
              href="./blog.html"
              className="press press-compact focus-ring inline-flex h-[32px] items-center rounded-[8px] px-3 text-[14px] font-normal tracking-[-0.015em] text-[#635d58] no-underline hover:text-[#1a1817]"
            >
              Essay
            </a>
            <a
              href="./brand.html"
              className="press press-compact focus-ring inline-flex h-[32px] items-center rounded-[8px] px-3 text-[14px] font-normal tracking-[-0.015em] text-[#635d58] no-underline hover:text-[#1a1817]"
            >
              Brand
            </a>
          </nav>

          {/* Right: Single compact pill mirroring brand weight on left */}
          <div className="flex items-center justify-self-end">
            <button
              type="button"
              onClick={() => setInstallOpen(true)}
              className="press press-compact focus-ring inline-flex h-[34px] cursor-pointer items-center gap-2 rounded-full bg-[#1a1817] px-3.5 font-rounded text-[13px] font-bold text-white shadow-[0_2px_8px_rgba(26,24,23,0.14)] hover:bg-[#2c2927]"
            >
              <span className="size-1.5 rounded-full bg-[#ff4f17]" />
              Install
            </button>
          </div>
        </div>
      </header>

      <main className="pb-16">
        {/* ================= HERO SECTION ================= */}
        <section id="overview" className="scroll-mt-[68px] mx-auto max-w-[660px] px-6 pt-9 pb-9 text-center">
          <div className="group/hero flex flex-col items-center">
            <HeroViewfinderStage mode="idle" introSnap />
            <div className="mt-0.5 h-[16px] overflow-hidden">
              <p className="whisper-reveal font-mono-meta text-[11.5px] text-[#928c88]">
                Click the red shutter · Chrome Manifest V3 · 100% local
              </p>
            </div>
          </div>

          <h1 className="text-balance mt-2 text-[40px] font-medium leading-[1.07] tracking-[-0.035em] text-[#1a1817] sm:text-[50px]">
            Screenshots worth shipping.
          </h1>

          <p className="text-pretty mx-auto mt-3.5 max-w-[500px] text-[16.5px] leading-[1.55] text-[#635d58]">
            Capture full pages without sticky headers or stray overlays. Record multi-step flows ready for Mobbin and X.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setInstallOpen(true)}
              className="press focus-ring inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full bg-[#1a1817] px-6 font-rounded text-[14px] font-bold text-white shadow-[0_8px_22px_rgba(26,24,23,0.16)] hover:bg-[#2c2927]"
            >
              <span className="size-2 rounded-full bg-[#ff4f17]" />
              Install Chrome Extension
            </button>
            <a
              href="./studio.html?demo=1"
              className="press focus-ring inline-flex h-11 items-center gap-1.5 rounded-full bg-[#f5f5f4] px-5 font-rounded text-[14px] font-bold text-[#1a1817] no-underline hover:bg-[#ecebe9]"
            >
              Open Studio Demo
              <ArrowUpRight className="size-4 text-[#635d58]" />
            </a>
          </div>
        </section>

        {/* ================= DEMO FILM STAGE ================= */}
        <section className="mx-auto max-w-[960px] px-6 pb-24">
          <DemoVideoPlayer />
        </section>

        {/* ================= 4 INTERACTIVE MATTE ARTIFACTS ================= */}
        <section id="artifacts" className="scroll-mt-[72px] mx-auto max-w-[960px] px-6 pb-24">
          <div className="mx-auto mb-11 max-w-[580px] text-center">
            <p className="font-mono-meta text-[11.5px] tracking-[0.04em] text-[#928c88]">INTERACTIVE DEMO</p>
            <h2 className="text-balance mt-2 text-[28px] font-medium leading-[1.18] tracking-[-0.03em] text-[#1a1817] sm:text-[34px]">
              Built for the parts screenshot tools usually ruin.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Artifact 1 */}
            <div className="flex flex-col">
              <div className="mb-3 flex items-center gap-2.5 px-1">
                <FullPagePin size={22} />
                <h3 className="text-[16.5px] font-medium tracking-[-0.02em] text-[#1a1817]">
                  Clean full-page stitching
                </h3>
              </div>
              <StickyCompareArtifact />
            </div>

            {/* Artifact 2 */}
            <div className="flex flex-col">
              <div className="mb-3 flex items-center gap-2.5 px-1">
                <FlowPin size={22} />
                <h3 className="text-[16.5px] font-medium tracking-[-0.02em] text-[#1a1817]">
                  Multi-step Mobbin flows
                </h3>
              </div>
              <FlowHudArtifact />
            </div>

            {/* Artifact 3 */}
            <div className="flex flex-col">
              <div className="mb-3 flex items-center gap-2.5 px-1">
                <StudioPin size={22} />
                <h3 className="text-[16.5px] font-medium tracking-[-0.02em] text-[#1a1817]">
                  X.com framing &amp; callouts
                </h3>
              </div>
              <FrameComposerArtifact />
            </div>

            {/* Artifact 4 */}
            <div className="flex flex-col">
              <div className="mb-3 flex items-center gap-2.5 px-1">
                <PrepZapPin size={22} />
                <h3 className="text-[16.5px] font-medium tracking-[-0.02em] text-[#1a1817]">
                  Zap banners &amp; blur data
                </h3>
              </div>
              <PagePrepArtifact />
            </div>
          </div>
        </section>

        {/* ================= INTERACTIVE CAPABILITIES & SPECS SPINE ================= */}
        <section id="shortcuts" className="scroll-mt-[72px] mx-auto max-w-[620px] px-6 pb-16">
          <div className="mb-2 flex items-center justify-between pb-2.5 hairline-b">
            <h2 className="text-[14px] font-medium text-[#635d58]">Capabilities &amp; Shortcuts</h2>
            <span className="font-mono-meta text-[11.5px] text-[#928c88]">Chrome Manifest V3</span>
          </div>

          <div>
            {CAPABILITIES.map(({ id, Icon, title, desc, badge, detail, linkLabel, linkHref }, idx) => {
              const isOpen = openSpec === id;
              return (
                <div key={id} className={idx > 0 ? 'border-t border-[#f0eeeb]' : ''}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenSpec(isOpen ? null : id)}
                    className="row-hover focus-ring group flex w-full cursor-pointer items-center gap-4 rounded-[12px] px-3 py-4 text-left"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center">
                      <Icon size={26} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[15.5px] font-medium tracking-[-0.015em] text-[#1a1817]">{title}</div>
                      <div className="text-pretty mt-0.5 text-[13.5px] leading-[1.45] text-[#635d58]">{desc}</div>
                    </div>
                    <span className="font-mono-meta shrink-0 rounded-[7px] bg-[#f5f5f4] px-2 py-0.5 text-[11.5px] text-[#635d58]">
                      {badge}
                    </span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-[#c3bdbb] transition-transform duration-200 group-hover:text-[#635d58] ${
                        isOpen ? 'rotate-180 text-[#1a1817]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={TRANSITION_UI}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 pl-[60px] pr-3 text-[13.5px] leading-[1.6] text-[#635d58]">
                          <p className="text-pretty">{detail}</p>
                          {linkLabel && linkHref && (
                            <a
                              href={linkHref}
                              className="mt-2 inline-flex items-center gap-1 font-medium text-[#1a1817] underline decoration-[#d6d3d1] underline-offset-[3px] hover:decoration-[#1a1817]"
                            >
                              {linkLabel}
                              <ArrowUpRight className="size-3.5" />
                            </a>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Focused 2-Action Closing CTA Card */}
          <div className="mt-14 rounded-[24px] bg-[#f5f5f4] px-7 py-9 text-center">
            <div className="flex justify-center">
              <ScreenyMascot variant="badge" size={40} interactive={false} />
            </div>
            <h2 className="mt-3.5 text-[22px] font-medium tracking-[-0.03em] text-[#1a1817]">
              Load Screeny in Chrome
            </h2>
            <p className="text-pretty mx-auto mt-1.5 max-w-[360px] text-[14.5px] leading-[1.5] text-[#635d58]">
              Built with React, Motion, and Chrome Manifest V3. Runs locally on your machine with zero tracking.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setInstallOpen(true)}
                className="press focus-ring inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1a1817] px-5 font-rounded text-[13.5px] font-bold text-white shadow-[0_6px_18px_rgba(26,24,23,0.16)] hover:bg-[#2c2927]"
              >
                <span className="size-2 rounded-full bg-[#ff4f17]" />
                Install unpacked
              </button>
              <a
                href="./studio.html?demo=1"
                className="press focus-ring inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 font-rounded text-[13.5px] font-bold text-[#1a1817] no-underline ring-1 ring-black/[0.06] hover:bg-[#fafaf9]"
              >
                Open Studio
                <ArrowUpRight className="size-3.5 text-[#635d58]" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Symmetrical Site Footer */}
      <footer className="border-t border-[#f0eeeb]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center justify-between gap-4 px-6 py-8 pb-20 sm:flex-row">
          <div className="flex items-center gap-2.5 text-[13px] text-[#928c88]">
            <ScreenyMascot variant="badge" size={20} interactive={false} />
            <span className="font-medium text-[#1a1817]">Screeny</span>
            <span aria-hidden="true">·</span>
            <span>Chrome MV3 · 100% local</span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5 text-[13.5px] text-[#635d58]">
            <a href="./studio.html?demo=1" className="no-underline transition-colors hover:text-[#1a1817]">
              Studio Demo
            </a>
            <a href="./popup.html?demo=1" className="no-underline transition-colors hover:text-[#1a1817]">
              Popup Demo
            </a>
            <a href="./blog.html" className="no-underline transition-colors hover:text-[#1a1817]">
              Engineering Essay
            </a>
            <a href="./brand.html" className="no-underline transition-colors hover:text-[#1a1817]">
              Brand Kit
            </a>
          </nav>
        </div>
      </footer>

      {/* 4-Layer Progressive Bottom Blur */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-16">
        <ProgressiveBlur edge="bottom" height={64} />
      </div>

      {/* Install Instructions Modal */}
      <AnimatePresence>
        {installOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setInstallOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1817]/55 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 4 }}
              transition={TRANSITION_UI}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px] rounded-[22px] border border-[#e7e5e4] bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ScreenyMascot variant="badge" size={28} interactive={false} />
                  <h3 className="text-[17px] font-medium tracking-[-0.02em] text-[#1a1817]">
                    Install in Chrome
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInstallOpen(false)}
                  aria-label="Close dialog"
                  className="press press-compact focus-ring hit-extend flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f4] text-[#635d58] hover:bg-[#e7e5e4] hover:text-[#1a1817]"
                >
                  <X className="size-4" />
                </button>
              </div>

              <ol className="mt-4 space-y-3.5 text-[14px] leading-[1.5] text-[#635d58]">
                <li className="flex gap-3">
                  <span className="tabular font-rounded mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#1a1817] text-[11px] font-bold text-white">
                    1
                  </span>
                  <div className="min-w-0 flex-1">
                    Build the extension bundle:
                    <div className="mt-1.5 flex items-center justify-between gap-2 rounded-[10px] border border-[#e7e5e4] bg-[#fafaf9] px-3 py-2">
                      <code className="font-mono-meta truncate text-[12px] text-[#1a1817]">pnpm install &amp;&amp; pnpm run build</code>
                      <button
                        type="button"
                        onClick={copyBuildCmd}
                        className="press press-compact focus-ring inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 font-rounded text-[11.5px] font-bold text-[#1a1817] ring-1 ring-[#e7e5e4]"
                      >
                        <MorphIcon iconKey={copiedCmd ? 'ok' : 'cp'}>
                          {copiedCmd ? <Check className="size-3 text-[#10b981]" /> : <Copy className="size-3" />}
                        </MorphIcon>
                        <SlotText value={copiedCmd ? 'Copied' : 'Copy'} />
                      </button>
                    </div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="tabular font-rounded mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#1a1817] text-[11px] font-bold text-white">
                    2
                  </span>
                  <div className="min-w-0 flex-1">
                    Open <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[12px] text-[#1a1817]">chrome://extensions</code> and enable <strong className="font-medium text-[#1a1817]">Developer mode</strong>.
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="tabular font-rounded mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#1a1817] text-[11px] font-bold text-white">
                    3
                  </span>
                  <div className="min-w-0 flex-1">
                    Click <strong className="font-medium text-[#1a1817]">Load unpacked</strong> and select the <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[12px] text-[#1a1817]">dist/</code> folder.
                  </div>
                </li>
              </ol>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setInstallOpen(false)}
                  className="press focus-ring h-9 cursor-pointer rounded-full bg-[#1a1817] px-5 font-rounded text-[13px] font-bold text-white hover:bg-[#2c2927]"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
