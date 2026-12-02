import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { SPRING_PILL, TRANSITION_UI } from '../design/motion';

// =============================================================================
// SPREAD 1 · WIDE 2-COLUMN INSIGHT SPREAD (PURE GEOMETRIC TREE + FADED UI PROOF)
// Left:  Abstract fine-graphite DOM tree with ONE Signal-Red scrollable path
// Right: Soft-faded real UI evidence showing stacked sticky chrome & chat noise
// =============================================================================
export const NoiseToSignalSpread: React.FC = () => {
  const [arch, setArch] = useState<'spa' | 'classic'>('spa');
  const isSpa = arch === 'spa';

  return (
    <div className="relative left-1/2 my-12 w-[min(820px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[860px]">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* -------- LEFT INSIGHT: ABSTRACT DOM BRANCH PATH -------- */}
        <div className="flex flex-col">
          <div className="mb-4 px-1">
            <div className="text-[12.5px] font-medium text-[#928c88]">Problem #1</div>
            <h3 className="mt-1 text-[17.5px] font-semibold tracking-[-0.025em] text-[#1a1817]">
              Modern apps scroll inside nested panes.
            </h3>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#635d58]">
              Locking <code className="font-mono-meta text-[12.5px] text-[#1a1817]">body</code> to{' '}
              <code className="font-mono-meta text-[12.5px] text-[#1a1817]">100vh</code> means{' '}
              <code className="font-mono-meta text-[12.5px] text-[#1a1817]">window.scrollTo</code> moves zero pixels while the real scroller sits three layers deep.
            </p>
          </div>

          <div className="relative flex flex-1 flex-col justify-between rounded-[22px] bg-[#f5f5f4] px-7 pt-6 pb-7">
            {/* Subtle interactive architecture switcher tucked quietly top-right */}
            <div className="flex justify-end">
              <div className="inline-flex items-center gap-0.5 rounded-full bg-white/85 p-0.5 ring-1 ring-[#e7e5e4]">
                {([
                  { id: 'spa', label: 'SPA Shell' },
                  { id: 'classic', label: 'Classic' },
                ] as const).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setArch(t.id)}
                    className={`press press-compact focus-ring relative z-10 cursor-pointer rounded-full px-2.5 py-0.5 font-rounded text-[11px] font-bold ${
                      arch === t.id ? 'text-white' : 'text-[#635d58] hover:text-[#1a1817]'
                    }`}
                  >
                    {arch === t.id && (
                      <motion.span
                        layoutId="spread1-tree-mode"
                        transition={SPRING_PILL}
                        className="absolute inset-0 -z-10 rounded-full bg-[#1a1817]"
                      />
                    )}
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* True Nested Viewport Overflow Schematic (locked 100vh shell vs overflowing inner pane) */}
            <div className="my-4 flex items-center justify-center">
              <svg
                viewBox="0 0 340 226"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto w-full max-w-[332px] select-none"
                role="img"
                aria-label={
                  isSpa
                    ? 'Nested SPA viewport schematic showing a locked 100vh outer window with an inner main pane overflowing downward past the fold'
                    : 'Classic document schematic showing the entire outer page scrolling vertically past the viewport window'
                }
              >
                {isSpa ? (
                  <>
                    {/* Overflowing tall <main> content column extending BELOW the locked 100vh viewport */}
                    <rect
                      x="114"
                      y="38"
                      width="174"
                      height="172"
                      rx="9"
                      fill="#FFF1EB"
                      stroke="#FF4F17"
                      strokeWidth="1.4"
                      strokeDasharray="4 3"
                    />
                    {/* Below-the-fold cards inside overflowing inner pane */}
                    <rect x="124" y="138" width="154" height="24" rx="5" fill="#FF4F17" fillOpacity="0.16" />
                    <rect x="124" y="168" width="154" height="24" rx="5" fill="#FF4F17" fillOpacity="0.1" />
                    {/* Downward scroll indicator arrow below the fold */}
                    <path d="M201 196 V205" stroke="#FF4F17" strokeWidth="1.5" strokeLinecap="round" />
                    <path
                      d="M197.5 202 L201 206 L204.5 202"
                      stroke="#FF4F17"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Outer Locked 100vh Browser Shell */}
                    <rect
                      x="38"
                      y="14"
                      width="264"
                      height="114"
                      rx="12"
                      fill="#FFFFFF"
                      stroke="#3F3B38"
                      strokeWidth="1.35"
                    />
                    {/* Mini window top chrome */}
                    <circle cx="52" cy="25" r="2.2" fill="#D6D3D1" />
                    <circle cx="60" cy="25" r="2.2" fill="#D6D3D1" />
                    <circle cx="68" cy="25" r="2.2" fill="#D6D3D1" />
                    <text
                      x="291"
                      y="28"
                      textAnchor="end"
                      fill="#928C88"
                      fontSize="9"
                      fontFamily="'SF Mono', ui-monospace, monospace"
                    >
                      body · 100vh (locked)
                    </text>
                    <line x1="38" y1="34" x2="302" y2="34" stroke="#E7E5E4" strokeWidth="1" />

                    {/* Static Left Sidebar (fixed, not main scroller) */}
                    <rect
                      x="46"
                      y="41"
                      width="58"
                      height="79"
                      rx="6"
                      fill="#FAFAF9"
                      stroke="#D6D3D1"
                      strokeWidth="1"
                    />
                    <rect x="53" y="50" width="32" height="5" rx="2.5" fill="#D6D3D1" />
                    <rect x="53" y="61" width="40" height="4" rx="2" fill="#E7E5E4" />
                    <rect x="53" y="70" width="36" height="4" rx="2" fill="#E7E5E4" />
                    <rect x="53" y="79" width="28" height="4" rx="2" fill="#E7E5E4" />

                    {/* Visible Upper Half of Active Nested <main> Scroll Pane */}
                    <rect
                      x="114"
                      y="41"
                      width="174"
                      height="87"
                      rx="7"
                      fill="#FFFFFF"
                      stroke="#FF4F17"
                      strokeWidth="1.6"
                    />
                    {/* Active Signal-Red inner scrollbar track + thumb */}
                    <rect x="280" y="47" width="3.5" height="74" rx="1.75" fill="#FF4F17" fillOpacity="0.16" />
                    <rect x="280" y="47" width="3.5" height="28" rx="1.75" fill="#FF4F17" />

                    {/* Visible content rows inside <main> */}
                    <text
                      x="124"
                      y="56"
                      fill="#FF4F17"
                      fontSize="9.5"
                      fontWeight="600"
                      fontFamily="'SF Mono', ui-monospace, monospace"
                    >
                      &lt;main&gt; scrolls 3× tall
                    </text>
                    <rect x="124" y="65" width="144" height="22" rx="5" fill="#FF4F17" fillOpacity="0.14" />
                    <rect x="124" y="93" width="69" height="26" rx="5" fill="#F5F5F4" stroke="#E7E5E4" strokeWidth="0.9" />
                    <rect x="199" y="93" width="69" height="26" rx="5" fill="#F5F5F4" stroke="#E7E5E4" strokeWidth="0.9" />

                    {/* Crisp 100vh fold hairline marker on left margin */}
                    <line x1="25" y1="128" x2="36" y2="128" stroke="#928C88" strokeWidth="1" />
                    <text
                      x="2"
                      y="131"
                      textAnchor="start"
                      fill="#928C88"
                      fontSize="8.5"
                      fontFamily="'SF Mono', ui-monospace, monospace"
                    >
                      fold
                    </text>
                  </>
                ) : (
                  <>
                    {/* Classic Page: Entire outer document overflows past the viewport window */}
                    <rect
                      x="54"
                      y="14"
                      width="232"
                      height="196"
                      rx="11"
                      fill="#FFF1EB"
                      stroke="#FF4F17"
                      strokeWidth="1.4"
                      strokeDasharray="4 3"
                    />
                    {/* Below-the-fold full-width document content */}
                    <rect x="74" y="138" width="192" height="24" rx="5" fill="#FF4F17" fillOpacity="0.15" />
                    <rect x="74" y="168" width="192" height="24" rx="5" fill="#FF4F17" fillOpacity="0.09" />
                    <path d="M170 196 V205" stroke="#FF4F17" strokeWidth="1.5" strokeLinecap="round" />
                    <path
                      d="M166.5 202 L170 206 L173.5 202"
                      stroke="#FF4F17"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Visible Upper Viewport Window */}
                    <rect
                      x="54"
                      y="14"
                      width="232"
                      height="114"
                      rx="11"
                      fill="#FFFFFF"
                      stroke="#FF4F17"
                      strokeWidth="1.6"
                    />
                    <circle cx="68" cy="25" r="2.2" fill="#D6D3D1" />
                    <circle cx="76" cy="25" r="2.2" fill="#D6D3D1" />
                    <circle cx="84" cy="25" r="2.2" fill="#D6D3D1" />
                    <text
                      x="275"
                      y="28"
                      textAnchor="end"
                      fill="#FF4F17"
                      fontSize="9"
                      fontWeight="600"
                      fontFamily="'SF Mono', ui-monospace, monospace"
                    >
                      window.scrollTo()
                    </text>
                    <line x1="54" y1="34" x2="286" y2="34" stroke="#E7E5E4" strokeWidth="1" />

                    {/* Outer window scrollbar */}
                    <rect x="278" y="40" width="3.5" height="80" rx="1.75" fill="#FF4F17" fillOpacity="0.16" />
                    <rect x="278" y="40" width="3.5" height="32" rx="1.75" fill="#FF4F17" />

                    {/* Centered classic blog column */}
                    <rect x="84" y="46" width="172" height="10" rx="4" fill="#1A1817" fillOpacity="0.82" />
                    <rect x="84" y="63" width="132" height="6" rx="3" fill="#D6D3D1" />
                    <rect x="84" y="77" width="172" height="38" rx="6" fill="#FF4F17" fillOpacity="0.12" />
                  </>
                )}
              </svg>
            </div>

            <p className="text-balance text-center text-[15px] leading-[1.45] text-[#635d58]">
              Screeny locks onto the <strong className="font-semibold text-[#1a1817]">overflowing inner pane</strong> instead of scrolling a frozen shell.
            </p>
          </div>
        </div>

        {/* -------- RIGHT INSIGHT: SOFT-FADED UI EVIDENCE SPECIMEN -------- */}
        <div className="flex flex-col">
          <div className="mb-4 px-1">
            <div className="text-[12.5px] font-medium text-[#928c88]">Problem #2</div>
            <h3 className="mt-1 text-[17.5px] font-semibold tracking-[-0.025em] text-[#1a1817]">
              Fixed chrome stamps across every fold.
            </h3>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#635d58]">
              Sticky headers, cookie banners, and chat widgets stamp across every tile—forcing manual crops.
            </p>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-[22px] bg-[#f5f5f4] px-7 pt-7 pb-7">
            {/* Crisp UI evidence sheet dissolving softly into the warm matte card at bottom */}
            <div
              className="mx-auto my-2 w-full max-w-[330px] overflow-hidden rounded-[14px] bg-white shadow-[0_6px_22px_rgba(26,24,23,0.06)] ring-1 ring-[#e7e5e4]"
              style={{
                maskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
              }}
            >
              {/* Slice 1 genuine top bar */}
              <div className="flex items-center justify-between border-b border-[#f0eeeb] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-3 rounded-[4px] bg-[#1a1817]" />
                  <span className="text-[11px] font-semibold text-[#1a1817]">Acme Docs</span>
                </div>
                <div className="flex gap-2.5 text-[10px] text-[#928c88]">
                  <span>Guide</span>
                  <span>API</span>
                  <span>Pricing</span>
                </div>
              </div>

              {/* Clean content */}
              <div className="px-3.5 pt-3 pb-2">
                <div className="text-[12.5px] font-semibold text-[#1a1817]">Design System Tokens</div>
                <div className="mt-1 text-[10.5px] leading-[1.45] text-[#635d58]">
                  Calibrated warm surfaces keep captured interfaces legible without heavy borders.
                </div>
              </div>

              {/* Repeated sticky header sabotage #1 */}
              <div className="mx-2 my-1.5 flex items-center justify-between rounded-[7px] border border-[#ff4f17]/35 bg-[#fff5f2] px-2.5 py-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-[3px] bg-[#1a1817]" />
                  <span className="text-[10px] font-semibold text-[#1a1817]">Acme Docs</span>
                </div>
                <span className="font-mono-meta text-[9px] font-semibold text-[#ff4f17]">
                  stamped · fold 2
                </span>
              </div>

              {/* More content + stray chat launcher */}
              <div className="relative px-3.5 py-2">
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-10 rounded-[7px] bg-[#fafaf9] ring-1 ring-[#f0eeeb]" />
                  <div className="h-10 rounded-[7px] bg-[#fafaf9] ring-1 ring-[#f0eeeb]" />
                </div>
                <span className="absolute right-3 bottom-1.5 rounded-full bg-[#ff4f17] px-2 py-0.5 font-rounded text-[9px] font-bold text-white shadow-xs">
                  💬 Help
                </span>
              </div>

              {/* Repeated sticky header sabotage #2 fading out */}
              <div className="mx-2 mt-1 mb-3 flex items-center justify-between rounded-[7px] border border-[#ff4f17]/30 bg-[#fff5f2] px-2.5 py-1.5">
                <span className="text-[10px] font-semibold text-[#1a1817]">Acme Docs</span>
                <span className="font-mono-meta text-[9px] font-semibold text-[#ff4f17]">
                  stamped · fold 3
                </span>
              </div>
            </div>

            <p className="text-balance mt-4 text-center text-[15px] leading-[1.45] text-[#635d58]">
              Naïve captures come back <strong className="font-semibold text-[#1a1817]">cluttered and broken</strong> across every scroll seam.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// SPREAD 2 · ORIGINAL SCREENY "CONTACT-SHEET EXPOSURE GATE"
// A camera-optics diagram: 4 clean frames passing through a cobalt aperture gate,
// pinning the Signal-Red header strictly on frame 1 and ghosting frames 2-4,
// fusing cleanly into one tall seamless monolith on the right.
// =============================================================================
export const ExposureGateSpread: React.FC = () => {
  const [activeFrame, setActiveFrame] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setActiveFrame((prev) => {
        if (prev >= 3) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 780);
    return () => window.clearInterval(t);
  }, [playing]);

  const frames = [
    { id: 0, label: '01 · Hero', short: '01', x: 24, keepHeader: true },
    { id: 1, label: '02 · Bento', short: '02', x: 132, keepHeader: false },
    { id: 2, label: '03 · Pricing', short: '03', x: 240, keepHeader: false },
    { id: 3, label: '04 · Footer', short: '04', x: 348, keepHeader: false },
  ];

  const gateX = frames[activeFrame].x - 7;

  return (
    <figure className="relative left-1/2 my-11 w-[min(800px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[820px]">
      <div className="rounded-[22px] bg-[#f5f5f4] px-6 pt-6 pb-7 sm:px-9">
        {/* Quiet top bar + minimal legend */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {frames.map((f, i) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setActiveFrame(i);
                }}
                className={`press press-compact focus-ring cursor-pointer rounded-full px-2.5 py-1 font-mono-meta text-[11px] font-semibold transition-colors ${
                  i === activeFrame
                    ? 'bg-[#1a1817] text-white'
                    : 'bg-white text-[#635d58] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]'
                }`}
              >
                {f.short}
              </button>
            ))}
            <span className="ml-2 hidden items-center gap-3 font-mono-meta text-[10.5px] text-[#635d58] sm:inline-flex">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2 w-3.5 rounded-[2px] bg-[#ff4f17]" />
                header kept
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2 w-3.5 rounded-[2px] border border-dashed border-[#ff4f17]/60" />
                hidden
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveFrame(0);
              setPlaying(true);
            }}
            className="press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 font-rounded text-[11.5px] font-bold text-[#1a1817] ring-1 ring-[#e7e5e4] hover:bg-[#fafaf9]"
          >
            <Play className="size-3 fill-current" />
            {playing ? 'Exposing…' : 'Sweep shutter'}
          </button>
        </div>

        {/* Pure Optical Contact-Sheet + 1-to-1 Fused Monolith Schematic */}
        <div className="flex justify-center">
          <svg
            viewBox="0 0 660 232"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full max-w-[660px] select-none"
            role="img"
            aria-label="Contact-sheet exposure diagram showing 4 distinct page folds with header kept only on plate 01 fusing 1-to-1 into one seamless vertical page"
          >
            {/* Subtle filmstrip perforation guide rails behind frames */}
            <line x1="16" y1="42" x2="452" y2="42" stroke="#D6D3D1" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="16" y1="184" x2="452" y2="184" stroke="#D6D3D1" strokeWidth="1" strokeDasharray="3 4" />

            {/* 4 Distinct Page-Fold Plates: 01 Hero, 02 Bento, 03 Pricing, 04 Footer */}
            {frames.map((f, i) => {
              const isCurrent = i === activeFrame;
              const isDone = i <= activeFrame;
              return (
                <g
                  key={f.id}
                  onClick={() => {
                    setPlaying(false);
                    setActiveFrame(i);
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x={f.x}
                    y="58"
                    width="88"
                    height="110"
                    rx="11"
                    fill="#FFFFFF"
                    stroke={isCurrent ? '#155DFC' : isDone ? '#3F3B38' : '#C3BDBB'}
                    strokeWidth={isCurrent ? '1.6' : '1.15'}
                  />

                  {/* Sticky navbar bar: solid Signal-Red on 01 only, ghosted dashed on 02–04 */}
                  {f.keepHeader ? (
                    <rect x={f.x + 10} y="68" width="68" height="12" rx="3.5" fill="#FF4F17" />
                  ) : (
                    <rect
                      x={f.x + 10}
                      y="68"
                      width="68"
                      height="12"
                      rx="3.5"
                      fill="none"
                      stroke="#FF4F17"
                      strokeOpacity="0.4"
                      strokeWidth="1.1"
                      strokeDasharray="3 2.5"
                    />
                  )}

                  {/* Distinct section geometry per plate so the reader sees real page progression! */}
                  {i === 0 && (
                    /* Plate 01: Centered Hero Headline + CTA pill + wide hero visual */
                    <>
                      <rect x={f.x + 18} y="90" width="52" height="7" rx="3.5" fill="#1A1817" />
                      <rect x={f.x + 26} y="102" width="36" height="5" rx="2.5" fill="#C3BDBB" />
                      <rect x={f.x + 28} y="113" width="32" height="10" rx="5" fill="#155DFC" />
                      <rect x={f.x + 12} y="131" width="64" height="27" rx="5" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="0.9" />
                    </>
                  )}

                  {i === 1 && (
                    /* Plate 02: 3-column Bento Feature Grid */
                    <>
                      <rect x={f.x + 12} y="90" width="38" height="6" rx="3" fill="#1A1817" fillOpacity={isDone ? '0.8' : '0.3'} />
                      <rect x={f.x + 12} y="103" width="20" height="52" rx="4" fill="#F5F5F4" stroke="#E7E5E4" strokeWidth="0.9" />
                      <rect x={f.x + 35} y="103" width="20" height="52" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="0.9" />
                      <rect x={f.x + 58} y="103" width="18" height="52" rx="4" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="0.9" />
                    </>
                  )}

                  {i === 2 && (
                    /* Plate 03: Two-tier Pricing Cards (dark featured tier) */
                    <>
                      <rect x={f.x + 12} y="90" width="44" height="6" rx="3" fill="#1A1817" fillOpacity={isDone ? '0.8' : '0.3'} />
                      <rect x={f.x + 12} y="103" width="30" height="52" rx="5" fill="#FAFAF9" stroke="#E7E5E4" strokeWidth="0.9" />
                      <rect x={f.x + 46} y="103" width="30" height="52" rx="5" fill="#1A1817" fillOpacity={isDone ? '0.9' : '0.3'} />
                      <rect x={f.x + 51} y="141" width="20" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.85" />
                    </>
                  )}

                  {i === 3 && (
                    /* Plate 04: Upper overlap (faded) + green remainder crop line + compact footer */
                    <>
                      <rect x={f.x + 12} y="88" width="64" height="34" rx="5" fill="#F5F5F4" fillOpacity="0.7" />
                      <line
                        x1={f.x + 6}
                        y1="130"
                        x2={f.x + 82}
                        y2="130"
                        stroke="#10B981"
                        strokeWidth="1.4"
                        strokeDasharray="3 2"
                      />
                      <rect x={f.x + 12} y="137" width="64" height="21" rx="5" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="0.9" />
                      <rect x={f.x + 18} y="145" width="24" height="4" rx="2" fill="#059669" fillOpacity="0.6" />
                    </>
                  )}

                  <text
                    x={f.x + 44}
                    y="204"
                    textAnchor="middle"
                    fill={isCurrent ? '#155DFC' : '#928C88'}
                    fontSize="10.5"
                    fontWeight={isCurrent ? '600' : '400'}
                    fontFamily="'SF Mono', ui-monospace, monospace"
                  >
                    {f.label}
                  </text>
                </g>
              );
            })}

            {/* Moving Optical Cobalt Exposure Aperture Gate */}
            <motion.g
              animate={{ x: gateX }}
              transition={SPRING_PILL}
              style={{ pointerEvents: 'none' }}
            >
              <path d="M0 64 V51 Q0 46 5 46 H18" stroke="#155DFC" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M84 46 H97 Q102 46 102 51 V64" stroke="#155DFC" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M0 162 V175 Q0 180 5 180 H18" stroke="#155DFC" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M84 180 H97 Q102 180 102 175 V162" stroke="#155DFC" strokeWidth="2.2" strokeLinecap="round" />
            </motion.g>

            {/* Delicate curved graphite registration bridge connecting plates -> monolith */}
            <path
              d="M454 113 H514"
              stroke="#3F3B38"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M509 109.5 L515 113 L509 116.5"
              stroke="#3F3B38"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Right: 1-to-1 Seamless Vertical Stitched 2x Page */}
            <g>
              <rect
                x="530"
                y="14"
                width="106"
                height="198"
                rx="13"
                fill="#FFFFFF"
                stroke="#3F3B38"
                strokeWidth="1.25"
              />

              {/* Section 01: Hero + Pinned Signal-Red Header */}
              <rect x="541" y="24" width="84" height="10" rx="3" fill="#FF4F17" />
              <rect x="556" y="40" width="54" height="6" rx="3" fill="#1A1817" />
              <rect x="568" y="50" width="30" height="7" rx="3.5" fill="#155DFC" />
              <rect x="541" y="61" width="84" height="14" rx="4" fill="#EFF6FF" />

              {/* Section 02: 3-column Bento Grid (NO repeated red bar!) */}
              <g opacity={activeFrame >= 1 ? 1 : 0.18}>
                <line x1="530" y1="81" x2="636" y2="81" stroke="#E7E5E4" strokeWidth="1" strokeDasharray="3 3" />
                <rect x="541" y="88" width="25" height="32" rx="4" fill="#F5F5F4" stroke="#E7E5E4" strokeWidth="0.8" />
                <rect x="570" y="88" width="25" height="32" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="0.8" />
                <rect x="599" y="88" width="26" height="32" rx="4" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="0.8" />
              </g>

              {/* Section 03: Two-tier Pricing Cards (dark featured tier!) */}
              <g opacity={activeFrame >= 2 ? 1 : 0.18}>
                <line x1="530" y1="127" x2="636" y2="127" stroke="#E7E5E4" strokeWidth="1" strokeDasharray="3 3" />
                <rect x="541" y="134" width="39" height="34" rx="4.5" fill="#FAFAF9" stroke="#E7E5E4" strokeWidth="0.8" />
                <rect x="586" y="134" width="39" height="34" rx="4.5" fill="#1A1817" />
                <rect x="594" y="157" width="23" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.85" />
              </g>

              {/* Section 04: Cropped Emerald Footer Tail */}
              <g opacity={activeFrame >= 3 ? 1 : 0.18}>
                <line x1="530" y1="175" x2="636" y2="175" stroke="#10B981" strokeWidth="1.2" strokeDasharray="3 2" />
                <rect x="541" y="182" width="84" height="20" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="0.8" />
                <rect x="549" y="190" width="28" height="4" rx="2" fill="#059669" fillOpacity="0.6" />
              </g>

              {/* Active section indicator dot matching the exact stitched fold */}
              <motion.circle
                cx="646"
                animate={{ cy: [49, 104, 151, 192][activeFrame] }}
                transition={SPRING_PILL}
                r="3.5"
                fill="#155DFC"
              />
            </g>
          </svg>
        </div>

        <p className="text-balance mt-4 text-center text-[15px] leading-[1.45] text-[#635d58]">
          Each fold’s real content maps 1-to-1 into the output—keeping the sticky bar only on <strong className="font-semibold text-[#1a1817]">plate 01</strong>.
        </p>
      </div>
    </figure>
  );
};

// =============================================================================
// SPREAD 3 · WIDE 2-COLUMN OPTICAL LOUPE COMPARISON (SEAM DRIFT vs INTEGER LOCK)
// Renders actual enlarged physical pixels along a 1px horizontal card border
// straddling Slice 3 and Slice 4 — showing true 2-row bilinear gray smear vs 1px snap.
// =============================================================================
export const OpticalLoupeSpread: React.FC = () => {
  const [dpr, setDpr] = useState<1 | 1.5 | 2>(2);

  // Enlarged physical pixel size inside the 12x loupe
  const pxSize = dpr === 2 ? 12 : dpr === 1.5 ? 16 : 22;
  const start = 20;
  const cols = Math.ceil(180 / pxSize);
  const seamRow = Math.floor(90 / pxSize);
  const seamY = start + seamRow * pxSize;

  const sampleSrcY = dpr === 1.5 ? '840.5' : dpr === 2 ? '1120.5' : '560.5';
  const snappedSrcY = dpr === 1.5 ? '840' : dpr === 2 ? '1120' : '560';

  return (
    <div className="relative left-1/2 my-11 w-[min(820px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[860px]">
      <div className="mb-4 flex items-center justify-between px-1">
        <span className="text-[12.5px] font-medium text-[#928c88]">12× Optical Pixel Loupe · Card Border Seam</span>
        <div className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f4] p-0.5 ring-1 ring-[#e7e5e4]">
          {([1, 1.5, 2] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setDpr(v)}
              className={`press press-compact focus-ring cursor-pointer rounded-full px-2.5 py-0.5 font-mono-meta text-[11px] font-semibold ${
                dpr === v ? 'bg-[#1a1817] text-white' : 'text-[#635d58] hover:text-[#1a1817]'
              }`}
            >
              {v}× DPR
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Left Loupe: Fractional srcY splits a crisp 1px horizontal line across TWO 50% gray rows */}
        <div className="flex flex-col justify-between rounded-[22px] bg-[#f5f5f4] px-7 pt-6 pb-7">
          <div className="mb-1 flex justify-center">
            <span className="tabular font-mono-meta rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-[#ff4f17] ring-1 ring-[#ff4f17]/20">
              srcY = {sampleSrcY}px · bilinear smear
            </span>
          </div>

          <div className="my-2 flex items-center justify-center">
            <svg
              viewBox="0 0 220 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="size-[196px] select-none"
              role="img"
              aria-label="12x pixel loupe showing a 1px card border smeared into two 50% gray pixel rows at a fractional seam"
            >
              <defs>
                <clipPath id="loupe-left">
                  <circle cx="110" cy="110" r="92" />
                </clipPath>
              </defs>

              <circle cx="110" cy="110" r="92" fill="#FFFFFF" />

              <g clipPath="url(#loupe-left)">
                {/* Upper Slice 3 card background (quiet warm tint) */}
                <rect x="18" y="18" width="184" height={seamY - 18} fill="#FAFAF9" />
                {/* Lower Slice 4 page background (pure white) */}
                <rect x="18" y={seamY} width="184" height={204 - seamY} fill="#FFFFFF" />

                {/* Enlarged individual blurred pixel tiles across TWO rows (50% + 42% gray smear!) */}
                {Array.from({ length: cols }).map((_, c) => {
                  const x = start + c * pxSize;
                  return (
                    <React.Fragment key={c}>
                      <rect x={x} y={seamY - pxSize} width={pxSize} height={pxSize} fill="#1A1817" fillOpacity="0.46" />
                      <rect x={x} y={seamY} width={pxSize} height={pxSize} fill="#FF4F17" fillOpacity="0.28" />
                      <rect x={x} y={seamY} width={pxSize} height={pxSize} fill="#1A1817" fillOpacity="0.32" />
                    </React.Fragment>
                  );
                })}

                {/* Physical pixel grid lines */}
                {Array.from({ length: cols + 1 }).map((_, i) => (
                  <React.Fragment key={i}>
                    <line
                      x1={start + i * pxSize}
                      y1="18"
                      x2={start + i * pxSize}
                      y2="202"
                      stroke="#1A1817"
                      strokeOpacity="0.09"
                      strokeWidth="0.75"
                    />
                    <line
                      x1="18"
                      y1={start + i * pxSize}
                      x2="202"
                      y2={start + i * pxSize}
                      stroke="#1A1817"
                      strokeOpacity="0.09"
                      strokeWidth="0.75"
                    />
                  </React.Fragment>
                ))}

                {/* Dashed red fractional cut cutting mid-pixel */}
                <line
                  x1="18"
                  y1={seamY + pxSize * 0.45}
                  x2="202"
                  y2={seamY + pxSize * 0.45}
                  stroke="#FF4F17"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />

                {/* Subtle Slice 3 / Slice 4 micro labels */}
                <text x="110" y="54" textAnchor="middle" fill="#928C88" fontSize="9.5" fontFamily="'SF Mono', ui-monospace, monospace">
                  SLICE 3 · CARD EDGE
                </text>
                <text x="110" y="168" textAnchor="middle" fill="#928C88" fontSize="9.5" fontFamily="'SF Mono', ui-monospace, monospace">
                  SLICE 4 · +0.5px DRIFT
                </text>
              </g>

              <circle cx="110" cy="110" r="92" stroke="#3F3B38" strokeWidth="1.4" />
              <circle cx="110" cy="110" r="98" stroke="#D6D3D1" strokeWidth="0.9" strokeDasharray="3 4" />
              <circle cx="202" cy={seamY + pxSize * 0.45} r="5" fill="#FF4F17" />
            </svg>
          </div>

          <p className="text-balance mt-3 text-center text-[15px] leading-[1.45] text-[#635d58]">
            Fractional coordinates smear a 1px border across <strong className="font-semibold text-[#1a1817]">two muddy gray rows</strong>.
          </p>
        </div>

        {/* Right Loupe: Integer Physical-Pixel Lock keeps the 1px border 100% solid on one exact row */}
        <div className="flex flex-col justify-between rounded-[22px] bg-[#f5f5f4] px-7 pt-6 pb-7">
          <div className="mb-1 flex justify-center">
            <span className="tabular font-mono-meta rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-[#155dfc] ring-1 ring-[#155dfc]/20">
              srcY = {snappedSrcY}px · exact pixel lock
            </span>
          </div>

          <div className="my-2 flex items-center justify-center">
            <svg
              viewBox="0 0 220 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="size-[196px] select-none"
              role="img"
              aria-label="12x pixel loupe showing a 1px card border snapped cleanly onto one sharp physical pixel row"
            >
              <defs>
                <clipPath id="loupe-right">
                  <circle cx="110" cy="110" r="92" />
                </clipPath>
              </defs>

              <circle cx="110" cy="110" r="92" fill="#FFFFFF" />

              <g clipPath="url(#loupe-right)">
                <rect x="18" y="18" width="184" height={seamY - 18} fill="#FAFAF9" />
                <rect x="18" y={seamY} width="184" height={204 - seamY} fill="#FFFFFF" />

                {/* Exact 1-row crisp solid border pixel tiles — ZERO bleed into row below! */}
                {Array.from({ length: cols }).map((_, c) => (
                  <rect
                    key={c}
                    x={start + c * pxSize}
                    y={seamY - pxSize}
                    width={pxSize}
                    height={pxSize}
                    fill="#1A1817"
                  />
                ))}

                {/* Physical pixel grid */}
                {Array.from({ length: cols + 1 }).map((_, i) => (
                  <React.Fragment key={i}>
                    <line
                      x1={start + i * pxSize}
                      y1="18"
                      x2={start + i * pxSize}
                      y2="202"
                      stroke="#155DFC"
                      strokeOpacity="0.1"
                      strokeWidth="0.75"
                    />
                    <line
                      x1="18"
                      y1={start + i * pxSize}
                      x2="202"
                      y2={start + i * pxSize}
                      stroke="#155DFC"
                      strokeOpacity="0.1"
                      strokeWidth="0.75"
                    />
                  </React.Fragment>
                ))}

                {/* Exact integer stitch seam right along the pixel grid boundary */}
                <line x1="18" y1={seamY} x2="202" y2={seamY} stroke="#155DFC" strokeWidth="1.6" />

                <text x="110" y="54" textAnchor="middle" fill="#635D58" fontSize="9.5" fontFamily="'SF Mono', ui-monospace, monospace">
                  SLICE 3 · CARD EDGE
                </text>
                <text x="110" y="168" textAnchor="middle" fill="#155DFC" fontSize="9.5" fontFamily="'SF Mono', ui-monospace, monospace">
                  SLICE 4 · 0.0px DRIFT
                </text>
              </g>

              <circle cx="110" cy="110" r="92" stroke="#155DFC" strokeWidth="1.5" />
              <circle cx="110" cy="110" r="98" stroke="#BFDBFE" strokeWidth="0.9" strokeDasharray="3 4" />
              <circle cx="202" cy={seamY} r="5" fill="#155DFC" />
            </svg>
          </div>

          <p className="text-balance mt-3 text-center text-[15px] leading-[1.45] text-[#635d58]">
            Snapping via <strong className="whitespace-nowrap font-semibold text-[#1a1817]">Math.round(px × {dpr})</strong> keeps the border crisp on one exact row.
          </p>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// SPREAD 4 · ORIGINAL SCREENY "42ms SHUTTER ECLIPSE" DUAL-TRACK OSCILLOSCOPE
// Synchronized dual scanline tracking BOTH Shutter & HUD Pill curves simultaneously!
// =============================================================================
const ECLIPSE_BEATS = [
  { x: 102, ms: '0ms', shutterY: 60, hudY: 122, status: '0ms · Hide command sent to Shadow DOM HUD' },
  { x: 248, ms: '16ms', shutterY: 60, hudY: 160, status: '16ms · HUD hidden (opacity: 0) · flushing 2× rAF' },
  { x: 394, ms: '34ms', shutterY: 30, hudY: 160, status: '34ms · HUD still eclipsed · captureVisibleTab() fires clean PNG' },
  { x: 540, ms: '42ms', shutterY: 60, hudY: 122, status: '42ms · HUD springs back with new miniature frame' },
];

export const ShutterEclipseSpread: React.FC = () => {
  const [beat, setBeat] = useState(2);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      setBeat((prev) => {
        if (prev >= 3) {
          setRunning(false);
          return prev;
        }
        return prev + 1;
      });
    }, 760);
    return () => window.clearInterval(t);
  }, [running]);

  const active = ECLIPSE_BEATS[beat];

  return (
    <figure className="relative left-1/2 my-11 w-[min(800px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[820px]">
      <div className="rounded-[22px] bg-[#f5f5f4] px-6 pt-6 pb-7 sm:px-9">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {ECLIPSE_BEATS.map((b, i) => (
              <button
                key={b.ms}
                type="button"
                onClick={() => {
                  setRunning(false);
                  setBeat(i);
                }}
                className={`press press-compact focus-ring cursor-pointer rounded-full px-2.5 py-1 font-mono-meta text-[11px] font-semibold transition-colors ${
                  i === beat
                    ? 'bg-[#1a1817] text-white'
                    : 'bg-white text-[#635d58] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]'
                }`}
              >
                {b.ms}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setBeat(0);
              setRunning(true);
            }}
            className="press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 font-rounded text-[11.5px] font-bold text-[#1a1817] ring-1 ring-[#e7e5e4] hover:bg-[#fafaf9]"
          >
            <Play className="size-3 fill-current" />
            {running ? 'Running…' : 'Replay 42ms'}
          </button>
        </div>

        {/* Dual-Track Synchronized Oscilloscope */}
        <div className="flex justify-center">
          <svg
            viewBox="0 0 620 206"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full max-w-[620px] select-none"
            role="img"
            aria-label="Dual-track 42ms oscilloscope showing the Shadow DOM HUD dipping below visibility across two animation frames while captureVisibleTab fires cleanly"
          >
            {/* Clean eclipse safe-window vertical band */}
            <rect x="200" y="18" width="276" height="156" rx="12" fill="#FFFFFF" fillOpacity="0.86" />
            <text
              x="248"
              y="14"
              textAnchor="middle"
              fill="#928C88"
              fontSize="9"
              fontFamily="'SF Mono', ui-monospace, monospace"
            >
              rAF 1 + 2
            </text>
            <text
              x="394"
              y="14"
              textAnchor="middle"
              fill="#FF4F17"
              fontSize="9"
              fontWeight="600"
              fontFamily="'SF Mono', ui-monospace, monospace"
            >
              captureVisibleTab()
            </text>

            {/* 4 crisp vertical millisecond ticks */}
            {ECLIPSE_BEATS.map((b, i) => (
              <g key={b.ms}>
                <line
                  x1={b.x}
                  y1="22"
                  x2={b.x}
                  y2="174"
                  stroke="#D6D3D1"
                  strokeOpacity="0.75"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x={b.x}
                  y="194"
                  textAnchor="middle"
                  fill={i === beat ? '#1A1817' : '#928C88'}
                  fontSize="11"
                  fontWeight={i === beat ? '600' : '400'}
                  fontFamily="'SF Mono', ui-monospace, monospace"
                >
                  {b.ms}
                </text>
              </g>
            ))}

            {/* Track labels on far left */}
            <text x="6" y="64" fill="#635D58" fontSize="10.5" fontFamily="'SF Mono', ui-monospace, monospace">
              SHUTTER
            </text>
            <text x="6" y="126" fill="#635D58" fontSize="10.5" fontFamily="'SF Mono', ui-monospace, monospace">
              HUD PILL
            </text>
            <text x="321" y="152" textAnchor="middle" fill="#928C88" fontSize="8.5" fontFamily="'SF Mono', ui-monospace, monospace">
              HUD hidden (opacity: 0)
            </text>

            {/* TOP TRACK: Shutter Pulse at 34ms */}
            <path
              d="M86 60 H362 C378 60, 382 30, 394 30 C406 30, 410 60, 426 60 H592"
              stroke="#FF4F17"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="394" cy="30" r="11" stroke="#FF4F17" strokeOpacity="0.24" strokeWidth="1.2" />

            {/* BOTTOM TRACK: Shadow DOM HUD dipping below visibility baseline from 0ms -> 42ms */}
            <path
              d="M86 122 H132 Q146 122 152 136 L158 148 Q164 160 178 160 H482 Q496 160 502 148 L508 136 Q514 122 528 122 H592"
              stroke="#1A1817"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <line x1="140" y1="122" x2="520" y2="122" stroke="#928C88" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />

            {/* Miniature dark HUD pills before and after eclipse */}
            <rect x="84" y="113" width="38" height="18" rx="9" fill="#1A1817" />
            <circle cx="94" cy="122" r="2.8" fill="#FF4F17" />
            <rect x="101" y="120" width="13" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.72" />

            <rect x="526" y="113" width="46" height="18" rx="9" fill="#1A1817" />
            <circle cx="536" cy="122" r="2.8" fill="#FF4F17" />
            <rect x="543" y="120" width="21" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.88" />

            {/* Synchronized vertical scanline + dual playhead dots tracking BOTH waveforms accurately */}
            <motion.line
              animate={{ x1: active.x, x2: active.x }}
              transition={SPRING_PILL}
              y1="22"
              y2="174"
              stroke="#155DFC"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            <motion.circle
              animate={{ cx: active.x, cy: active.shutterY }}
              transition={SPRING_PILL}
              r="5"
              fill="#FF4F17"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <motion.circle
              animate={{ cx: active.x, cy: active.hudY }}
              transition={SPRING_PILL}
              r="5"
              fill="#155DFC"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Live Oscilloscope Readout */}
        <div className="mt-2 flex justify-center">
          <span className="tabular font-mono-meta rounded-full bg-white px-3 py-1 text-[11px] text-[#635d58] ring-1 ring-[#e7e5e4]">
            {active.status}
          </span>
        </div>

        <p className="text-balance mt-4 text-center text-[15px] leading-[1.45] text-[#635d58]">
          The Shadow DOM pill dips out for <strong className="font-semibold text-[#1a1817]">two animation frames</strong>—so the shutter fires blind into a clean frame.
        </p>
      </div>
    </figure>
  );
};

// =============================================================================
// SPREAD 5 · COHESIVE MATTE CONCENTRIC CORNER BLUEPRINT + LIVE 45° DIAGONAL GAUGE
// Measures exact edge thickness (P) vs 45° diagonal corner thickness (P vs P×√2)
// =============================================================================
export const ConcentricBlueprintSpread: React.FC = () => {
  const [concentric, setConcentric] = useState(true);
  const [padding, setPadding] = useState(28);
  const [innerR, setInnerR] = useState(14);

  const outerR = concentric ? innerR + padding : innerR;
  const diagGap = concentric ? padding : padding * Math.SQRT2;
  const bulgePx = diagGap - padding;

  // Exact 45° corner coordinates on outer and inner arcs for our live diagonal gauge line
  const outer45 = outerR * (1 - Math.SQRT1_2);
  const inner45 = padding + innerR * (1 - Math.SQRT1_2);

  return (
    <figure className="relative left-1/2 my-11 w-[min(800px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[820px]">
      <div className="rounded-[22px] bg-[#f5f5f4] px-6 pt-6 pb-7 sm:px-9">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-full bg-white p-0.5 ring-1 ring-[#e7e5e4]">
            {([
              { id: true, label: 'Concentric (R + P)' },
              { id: false, label: 'Equal Radius (Bulged)' },
            ] as const).map((tab) => (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => setConcentric(tab.id)}
                className={`press press-compact focus-ring relative z-10 cursor-pointer rounded-full px-3 py-1 font-rounded text-[11.5px] font-bold ${
                  concentric === tab.id ? 'text-white' : 'text-[#635d58] hover:text-[#1a1817]'
                }`}
              >
                {concentric === tab.id && (
                  <motion.span
                    layoutId="spread5-concentric"
                    transition={SPRING_PILL}
                    className={`absolute inset-0 -z-10 rounded-full ${
                      tab.id ? 'bg-[#1a1817]' : 'bg-[#ff4f17]'
                    }`}
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 font-mono-meta text-[11px]">
            <span className="tabular rounded-full bg-white px-2.5 py-0.5 text-[#635d58] ring-1 ring-[#e7e5e4]">
              edge {padding}px
            </span>
            <span
              className={`tabular rounded-full px-2.5 py-0.5 font-semibold ${
                concentric
                  ? 'bg-[#eff6ff] text-[#155dfc] ring-1 ring-[#155dfc]/20'
                  : 'bg-[#fff1eb] text-[#ff4f17] ring-1 ring-[#ff4f17]/25'
              }`}
            >
              45° diag {diagGap.toFixed(1)}px
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-7 sm:grid-cols-12">
          {/* Magnified geometric corner specimen with live 45° diagonal caliper overlay */}
          <div className="flex justify-center sm:col-span-6">
            <div
              style={{
                padding: `${padding}px 0 0 ${padding}px`,
                borderTopLeftRadius: `${outerR}px`,
              }}
              className="relative h-[182px] w-[240px] overflow-hidden border-t-[2px] border-l-[2px] border-[#ff4f17] bg-white transition-all duration-200"
            >
              <div
                style={{ borderTopLeftRadius: `${innerR}px` }}
                className="relative h-full w-full border-t-[2px] border-l-[2px] border-[#155dfc] bg-[#fafaf9] p-4 transition-all duration-200"
              >
                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-[#ff5f57]" />
                  <span className="size-2 rounded-full bg-[#febc2e]" />
                  <span className="size-2 rounded-full bg-[#28c840]" />
                </div>
                <div className="mt-3.5 h-2.5 w-24 rounded-full bg-[#1a1817]/80" />
                <div className="mt-2 h-2 w-32 rounded-full bg-[#d6d3d1]" />
                <div className="mt-3.5 h-12 w-full rounded-[7px] bg-white ring-1 ring-[#e7e5e4]" />
              </div>

              {/* Live SVG overlay: 45° diagonal caliper + horizontal edge gauge */}
              <svg
                width="240"
                height="182"
                viewBox="0 0 240 182"
                fill="none"
                className="pointer-events-none absolute inset-0"
              >
                {/* 45° diagonal caliper between outer and inner corner arcs */}
                <line
                  x1={outer45}
                  y1={outer45}
                  x2={inner45}
                  y2={inner45}
                  stroke={concentric ? '#155DFC' : '#FF4F17'}
                  strokeWidth="1.6"
                  strokeDasharray="3 2"
                />
                <circle cx={outer45} cy={outer45} r="2.5" fill={concentric ? '#155DFC' : '#FF4F17'} />
                <circle cx={inner45} cy={inner45} r="2.5" fill={concentric ? '#155DFC' : '#FF4F17'} />

                {/* Left horizontal edge caliper */}
                <line x1="2" y1="136" x2={padding - 1} y2="136" stroke="#635D58" strokeWidth="1.2" />
                <circle cx="2" cy="136" r="2" fill="#635D58" />
                <circle cx={padding - 1} cy="136" r="2" fill="#635D58" />
              </svg>

              {/* Shared arc center dot */}
              <motion.span
                animate={{ left: padding + innerR, top: padding + innerR }}
                transition={TRANSITION_UI}
                className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#155dfc] ring-4 ring-[#155dfc]/20"
              />
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-4 sm:col-span-6">
            <div>
              <div className="mb-1.5 flex justify-between font-mono-meta text-[11px]">
                <span className="text-[#635d58]">Backdrop padding (P)</span>
                <span className="tabular font-semibold text-[#1a1817]">{padding}px</span>
              </div>
              <input
                type="range"
                min={14}
                max={42}
                value={padding}
                onChange={(e) => setPadding(Number(e.target.value))}
                aria-label="Backdrop padding"
                className="screeny-slider"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between font-mono-meta text-[11px]">
                <span className="text-[#635d58]">Screenshot radius (R_in)</span>
                <span className="tabular font-semibold text-[#155dfc]">{innerR}px</span>
              </div>
              <input
                type="range"
                min={6}
                max={22}
                value={innerR}
                onChange={(e) => setInnerR(Number(e.target.value))}
                aria-label="Screenshot corner radius"
                className="screeny-slider"
              />
            </div>

            <div className="rounded-[12px] bg-white px-3.5 py-2.5 font-mono-meta text-[11px] text-[#635d58] ring-1 ring-[#e7e5e4]">
              {concentric
                ? `R_out = ${innerR} + ${padding} = ${outerR}px · diagonal stays ${padding}.0px (0px drift)`
                : `R_out = ${innerR}px · 45° diagonal swells to ${diagGap.toFixed(1)}px (+${bulgePx.toFixed(1)}px bulge)`}
            </div>
          </div>
        </div>

        <p className="text-balance mt-6 text-center text-[15px] leading-[1.45] text-[#635d58]">
          Shared arc centers keep the 45° corner gap <strong className="font-semibold text-[#1a1817]">identical to the edge padding</strong> at every scale.
        </p>
      </div>
    </figure>
  );
};
