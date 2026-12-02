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

            {/* Pure Text-Free Fine-Stroke Geometric Tree */}
            <div className="my-5 flex items-center justify-center">
              <svg
                viewBox="0 0 340 212"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto w-full max-w-[330px] select-none"
                role="img"
                aria-label="Abstract DOM tree highlighting the single scrollable target branch in Signal Red"
              >
                {/* ---- LEVEL 1 -> LEVEL 2 BRANCHES (origin x=34, y=106 -> x=122) ---- */}
                {/* Top branch (active in SPA) */}
                <path
                  d="M46 106 H66 Q76 106 76 96 V58 Q76 48 86 48 H115"
                  stroke={isSpa ? '#FF4F17' : '#3F3B38'}
                  strokeWidth={isSpa ? '1.5' : '1.15'}
                  strokeLinecap="round"
                />
                <path
                  d="M111 45 L116 48 L111 51"
                  stroke={isSpa ? '#FF4F17' : '#3F3B38'}
                  strokeWidth={isSpa ? '1.4' : '1.15'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Middle straight branch (active in Classic) */}
                <path
                  d="M46 106 H115"
                  stroke={!isSpa ? '#FF4F17' : '#3F3B38'}
                  strokeWidth={!isSpa ? '1.5' : '1.15'}
                  strokeLinecap="round"
                />
                <path
                  d="M111 103 L116 106 L111 109"
                  stroke={!isSpa ? '#FF4F17' : '#3F3B38'}
                  strokeWidth={!isSpa ? '1.4' : '1.15'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Bottom branch (inactive sidebar / footer) */}
                <path
                  d="M46 106 H66 Q76 106 76 116 V154 Q76 164 86 164 H115"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                <path
                  d="M111 161 L116 164 L111 167"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* ---- LEVEL 2 -> LEVEL 3 BRANCHES ---- */}
                {/* Top cluster -> leaf 1 (SPA winner!) & leaf 2 */}
                <path
                  d="M180 48 H200 Q210 48 210 38 V30 Q210 20 220 20 H245"
                  stroke={isSpa ? '#FF4F17' : '#3F3B38'}
                  strokeWidth={isSpa ? '1.5' : '1.15'}
                  strokeLinecap="round"
                />
                <path
                  d="M241 17 L246 20 L241 23"
                  stroke={isSpa ? '#FF4F17' : '#3F3B38'}
                  strokeWidth={isSpa ? '1.4' : '1.15'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M180 48 H200 Q210 48 210 53 V54 Q210 58 220 58 H245"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                <path
                  d="M241 55 L246 58 L241 61"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Middle cluster -> leaf 3 & leaf 4 */}
                <path
                  d="M180 106 H200 Q210 106 210 100 V96 Q210 92 220 92 H245"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                <path
                  d="M241 89 L246 92 L241 95"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M180 106 H200 Q210 106 210 112 V118 Q210 124 220 124 H245"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                <path
                  d="M241 121 L246 124 L241 127"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Bottom cluster -> leaf 5 & leaf 6 */}
                <path
                  d="M180 164 H200 Q210 164 210 160 V158 Q210 156 220 156 H245"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                <path
                  d="M241 153 L246 156 L241 159"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M180 164 H200 Q210 164 210 174 V182 Q210 192 220 192 H245"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                <path
                  d="M241 189 L246 192 L241 195"
                  stroke="#3F3B38"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* ---- ORIGIN SIGNAL DOT ---- */}
                <circle cx="34" cy="106" r="8" fill="#FF4F17" />

                {/* ---- LEVEL 2 NODES ---- */}
                <rect
                  x="120"
                  y="34"
                  width="58"
                  height="28"
                  rx="6"
                  fill={isSpa ? '#FF4F17' : '#FFFFFF'}
                  stroke={isSpa ? '#FF4F17' : '#3F3B38'}
                  strokeWidth="1.2"
                />
                <rect
                  x="120"
                  y="92"
                  width="58"
                  height="28"
                  rx="6"
                  fill={!isSpa ? '#FF4F17' : '#FFFFFF'}
                  stroke={!isSpa ? '#FF4F17' : '#3F3B38'}
                  strokeWidth="1.2"
                />
                <rect
                  x="120"
                  y="150"
                  width="58"
                  height="28"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#3F3B38"
                  strokeWidth="1.2"
                />

                {/* ---- LEVEL 3 LEAF NODES ---- */}
                <rect
                  x="250"
                  y="7"
                  width="58"
                  height="26"
                  rx="6"
                  fill={isSpa ? '#FF4F17' : '#FFFFFF'}
                  stroke={isSpa ? '#FF4F17' : '#3F3B38'}
                  strokeWidth="1.2"
                />
                <rect x="250" y="45" width="58" height="26" rx="6" fill="#FFFFFF" stroke="#3F3B38" strokeWidth="1.2" />
                <rect x="250" y="79" width="58" height="26" rx="6" fill="#FFFFFF" stroke="#3F3B38" strokeWidth="1.2" />
                <rect x="250" y="111" width="58" height="26" rx="6" fill="#FFFFFF" stroke="#3F3B38" strokeWidth="1.2" />
                <rect x="250" y="143" width="58" height="26" rx="6" fill="#FFFFFF" stroke="#3F3B38" strokeWidth="1.2" />
                <rect x="250" y="179" width="58" height="26" rx="6" fill="#FFFFFF" stroke="#3F3B38" strokeWidth="1.2" />
              </svg>
            </div>

            <p className="text-balance text-center text-[15px] leading-[1.45] text-[#635d58]">
              Screeny traces straight to the <strong className="font-semibold text-[#1a1817]">true scroll pane</strong> instead of grabbing a locked shell.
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
              Sticky headers, cookie banners, and floating chat launchers photobomb every stitched tile—forcing manual crops in Figma before you can share.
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
    { id: 0, label: '01', x: 24, keepHeader: true },
    { id: 1, label: '02', x: 132, keepHeader: false },
    { id: 2, label: '03', x: 240, keepHeader: false },
    { id: 3, label: '04', x: 348, keepHeader: false },
  ];

  const gateX = frames[activeFrame].x - 7;

  return (
    <figure className="relative left-1/2 my-11 w-[min(800px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[820px]">
      <div className="rounded-[22px] bg-[#f5f5f4] px-6 pt-6 pb-7 sm:px-9">
        {/* Quiet top bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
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
                {f.label}
              </button>
            ))}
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

        {/* Pure Optical Contact-Sheet + Fused Monolith Schematic */}
        <div className="flex justify-center">
          <svg
            viewBox="0 0 660 226"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full max-w-[660px] select-none"
            role="img"
            aria-label="Contact-sheet exposure diagram showing 4 viewport frames with header active only on frame 1 fusing into a seamless stitched monolith"
          >
            {/* Subtle filmstrip perforation guide rails behind frames */}
            <line x1="16" y1="42" x2="452" y2="42" stroke="#D6D3D1" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="16" y1="184" x2="452" y2="184" stroke="#D6D3D1" strokeWidth="1" strokeDasharray="3 4" />

            {/* 4 Interactive Viewport Plates */}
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
                  {/* White ceramic plate */}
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

                  {/* Frame 1 keeps solid Signal-Red pinned header; Frames 2–4 ghost it into fine dashes */}
                  {f.keepHeader ? (
                    <rect
                      x={f.x + 10}
                      y="69"
                      width="68"
                      height="14"
                      rx="4"
                      fill="#FF4F17"
                    />
                  ) : (
                    <rect
                      x={f.x + 10}
                      y="69"
                      width="68"
                      height="14"
                      rx="4"
                      fill="none"
                      stroke="#FF4F17"
                      strokeOpacity="0.32"
                      strokeWidth="1.1"
                      strokeDasharray="3 2.5"
                    />
                  )}

                  {/* Clean inner content abstraction */}
                  <rect
                    x={f.x + 10}
                    y="92"
                    width={i === 3 ? 42 : 52}
                    height="8"
                    rx="4"
                    fill="#1A1817"
                    fillOpacity={isDone ? '0.82' : '0.25'}
                  />
                  <rect
                    x={f.x + 10}
                    y="108"
                    width="68"
                    height="20"
                    rx="5"
                    fill="#F5F5F4"
                    stroke="#E7E5E4"
                    strokeWidth="0.9"
                  />
                  {/* On frame 4, show cropped remainder line! */}
                  {i === 3 ? (
                    <>
                      <line
                        x1={f.x + 6}
                        y1="138"
                        x2={f.x + 82}
                        y2="138"
                        stroke="#10B981"
                        strokeWidth="1.3"
                        strokeDasharray="3 2"
                      />
                      <rect x={f.x + 10} y="144" width="68" height="14" rx="4" fill="#ECFDF5" />
                    </>
                  ) : (
                    <>
                      <rect x={f.x + 10} y="135" width="31" height="22" rx="5" fill="#FAFAF9" stroke="#E7E5E4" strokeWidth="0.9" />
                      <rect x={f.x + 47} y="135" width="31" height="22" rx="5" fill="#FAFAF9" stroke="#E7E5E4" strokeWidth="0.9" />
                    </>
                  )}

                  {/* Tiny contact-sheet frame index */}
                  <text
                    x={f.x + 44}
                    y="202"
                    textAnchor="middle"
                    fill={isCurrent ? '#155DFC' : '#928C88'}
                    fontSize="11"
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
              {/* Top-left, top-right, bottom-left, bottom-right precision camera crop corners */}
              <path d="M0 64 V51 Q0 46 5 46 H18" stroke="#155DFC" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M84 46 H97 Q102 46 102 51 V64" stroke="#155DFC" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M0 162 V175 Q0 180 5 180 H18" stroke="#155DFC" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M84 180 H97 Q102 180 102 175 V162" stroke="#155DFC" strokeWidth="2.2" strokeLinecap="round" />
            </motion.g>

            {/* Delicate curved graphite registration bridge connecting plates -> monolith */}
            <path
              d="M454 113 C482 113, 486 113, 514 113"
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

            {/* Right: Seamless Vertical Stitched 2x Monolith */}
            <g>
              <rect
                x="530"
                y="18"
                width="106"
                height="190"
                rx="13"
                fill="#FFFFFF"
                stroke="#3F3B38"
                strokeWidth="1.25"
              />
              {/* Slice 1 band (top pinned Signal-Red header intact!) */}
              <rect x="541" y="29" width="84" height="12" rx="3.5" fill="#FF4F17" />
              <rect x="541" y="47" width="54" height="7" rx="3.5" fill="#1A1817" fillOpacity="0.82" />
              <rect x="541" y="59" width="84" height="13" rx="4" fill="#F5F5F4" />

              {/* Slice 2 band (zero repeated header!) */}
              <g opacity={activeFrame >= 1 ? 1 : 0.2}>
                <line x1="530" y1="80" x2="636" y2="80" stroke="#E7E5E4" strokeWidth="1" strokeDasharray="3 3" />
                <rect x="541" y="88" width="60" height="7" rx="3.5" fill="#1A1817" fillOpacity="0.72" />
                <rect x="541" y="100" width="39" height="17" rx="4" fill="#F5F5F4" />
                <rect x="586" y="100" width="39" height="17" rx="4" fill="#F5F5F4" />
              </g>

              {/* Slice 3 band */}
              <g opacity={activeFrame >= 2 ? 1 : 0.2}>
                <line x1="530" y1="125" x2="636" y2="125" stroke="#E7E5E4" strokeWidth="1" strokeDasharray="3 3" />
                <rect x="541" y="133" width="48" height="7" rx="3.5" fill="#1A1817" fillOpacity="0.72" />
                <rect x="541" y="145" width="84" height="16" rx="4" fill="#F5F5F4" />
              </g>

              {/* Slice 4 cropped emerald tail */}
              <g opacity={activeFrame >= 3 ? 1 : 0.2}>
                <line x1="530" y1="169" x2="636" y2="169" stroke="#10B981" strokeWidth="1.2" strokeDasharray="3 2" />
                <rect x="541" y="177" width="84" height="19" rx="4" fill="#ECFDF5" />
              </g>

              {/* Active band indicator dot on outer right edge */}
              <motion.circle
                cx="646"
                animate={{ cy: [52, 102, 146, 186][activeFrame] }}
                transition={SPRING_PILL}
                r="3.5"
                fill="#155DFC"
              />
            </g>
          </svg>
        </div>

        <p className="text-balance mt-4 text-center text-[15px] leading-[1.45] text-[#635d58]">
          Keep the sticky header on <strong className="font-semibold text-[#1a1817]">plate 01</strong>, ghost it on <strong className="font-semibold text-[#1a1817]">plates 02–04</strong>, and fuse into one clean frame.
        </p>
      </div>
    </figure>
  );
};

// =============================================================================
// SPREAD 3 · WIDE 2-COLUMN OPTICAL LOUPE COMPARISON (SEAM DRIFT vs INTEGER LOCK)
// Magnifies the 1px stitch boundary inside crisp circular optical loupes!
// =============================================================================
export const OpticalLoupeSpread: React.FC = () => {
  const [dpr, setDpr] = useState<1 | 1.5 | 2>(2);

  const cellSize = dpr === 2 ? 12 : dpr === 1.5 ? 16 : 22;

  return (
    <div className="relative left-1/2 my-11 w-[min(820px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[860px]">
      {/* Quiet centered DPR selector pill */}
      <div className="mb-4 flex items-center justify-between px-1">
        <span className="text-[12.5px] font-medium text-[#928c88]">12× Optical Seam Loupe</span>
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
        {/* Left Loupe: Fractional CSS Coordinate Blur Seam */}
        <div className="flex flex-col justify-between rounded-[22px] bg-[#f5f5f4] px-7 pt-7 pb-7">
          <div className="my-2 flex items-center justify-center">
            <svg
              viewBox="0 0 220 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="size-[196px] select-none"
              role="img"
              aria-label="Magnified pixel loupe showing blurry anti-aliased seam row caused by fractional coordinates"
            >
              <defs>
                <clipPath id="loupe-left">
                  <circle cx="110" cy="110" r="92" />
                </clipPath>
              </defs>

              <circle cx="110" cy="110" r="92" fill="#FFFFFF" />

              <g clipPath="url(#loupe-left)">
                {/* Upper clean crisp rows */}
                <rect x="18" y="18" width="184" height="82" fill="#FFFFFF" />
                <rect x="34" y="64" width="152" height="14" rx="2" fill="#1A1817" />

                {/* Fractional subpixel seam band — blurry anti-aliased smudge! */}
                <rect x="18" y="100" width="184" height="16" fill="#FF4F17" fillOpacity="0.22" />
                <rect x="34" y="102" width="152" height="12" fill="#1A1817" fillOpacity="0.28" />
                <line
                  x1="18"
                  y1="108"
                  x2="202"
                  y2="108"
                  stroke="#FF4F17"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />

                {/* Lower slice slightly shifted by 0.5px */}
                <rect x="34" y="128" width="110" height="14" rx="2" fill="#635D58" fillOpacity="0.65" />
                <rect x="34" y="152" width="136" height="10" rx="2" fill="#E7E5E4" />

                {/* Physical pixel grid overlay */}
                {Array.from({ length: Math.ceil(190 / cellSize) }).map((_, i) => (
                  <React.Fragment key={i}>
                    <line
                      x1={18 + i * cellSize}
                      y1="18"
                      x2={18 + i * cellSize}
                      y2="202"
                      stroke="#1A1817"
                      strokeOpacity="0.06"
                      strokeWidth="0.75"
                    />
                    <line
                      x1="18"
                      y1={18 + i * cellSize}
                      x2="202"
                      y2={18 + i * cellSize}
                      stroke="#1A1817"
                      strokeOpacity="0.06"
                      strokeWidth="0.75"
                    />
                  </React.Fragment>
                ))}
              </g>

              {/* Machined graphite loupe bezel */}
              <circle cx="110" cy="110" r="92" stroke="#3F3B38" strokeWidth="1.4" />
              <circle cx="110" cy="110" r="98" stroke="#D6D3D1" strokeWidth="0.9" strokeDasharray="3 4" />
              {/* Signal-Red fractional offset pip */}
              <circle cx="202" cy="108" r="5" fill="#FF4F17" />
            </svg>
          </div>

          <p className="text-balance mt-4 text-center text-[15px] leading-[1.45] text-[#635d58]">
            Fractional CSS blits leave a <strong className="font-semibold text-[#1a1817]">soft 1px seam</strong> where slices straddle a pixel row.
          </p>
        </div>

        {/* Right Loupe: Integer Physical-Pixel Lock */}
        <div className="flex flex-col justify-between rounded-[22px] bg-[#f5f5f4] px-7 pt-7 pb-7">
          <div className="my-2 flex items-center justify-center">
            <svg
              viewBox="0 0 220 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="size-[196px] select-none"
              role="img"
              aria-label="Magnified pixel loupe showing razor-sharp integer physical pixel stitch alignment"
            >
              <defs>
                <clipPath id="loupe-right">
                  <circle cx="110" cy="110" r="92" />
                </clipPath>
              </defs>

              <circle cx="110" cy="110" r="92" fill="#FFFFFF" />

              <g clipPath="url(#loupe-right)">
                <rect x="18" y="18" width="184" height="184" fill="#FFFFFF" />
                <rect x="34" y="64" width="152" height="14" rx="2" fill="#1A1817" />

                {/* Exact integer boundary tick — zero smudge! */}
                <line x1="18" y1="108" x2="202" y2="108" stroke="#155DFC" strokeWidth="1.4" />

                {/* Clean adjacent rows directly snapped to pixel boundary */}
                <rect x="34" y="122" width="110" height="14" rx="2" fill="#1A1817" fillOpacity="0.82" />
                <rect x="34" y="148" width="136" height="10" rx="2" fill="#D6D3D1" />

                {/* Physical pixel grid */}
                {Array.from({ length: Math.ceil(190 / cellSize) }).map((_, i) => (
                  <React.Fragment key={i}>
                    <line
                      x1={18 + i * cellSize}
                      y1="18"
                      x2={18 + i * cellSize}
                      y2="202"
                      stroke="#155DFC"
                      strokeOpacity="0.08"
                      strokeWidth="0.75"
                    />
                    <line
                      x1="18"
                      y1={18 + i * cellSize}
                      x2="202"
                      y2={18 + i * cellSize}
                      stroke="#155DFC"
                      strokeOpacity="0.08"
                      strokeWidth="0.75"
                    />
                  </React.Fragment>
                ))}
              </g>

              <circle cx="110" cy="110" r="92" stroke="#155DFC" strokeWidth="1.5" />
              <circle cx="110" cy="110" r="98" stroke="#BFDBFE" strokeWidth="0.9" strokeDasharray="3 4" />
              <circle cx="202" cy="108" r="5" fill="#155DFC" />
            </svg>
          </div>

          <p className="text-balance mt-4 text-center text-[15px] leading-[1.45] text-[#635d58]">
            Snapping <code className="font-mono-meta text-[13px] text-[#1a1817]">srcY</code> via{' '}
            <strong className="font-semibold text-[#1a1817]">Math.round(px × {dpr})</strong> locks borders razor-sharp.
          </p>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// SPREAD 4 · ORIGINAL SCREENY "42ms SHUTTER ECLIPSE" DUAL-TRACK TIMELINE
// Watchmaker-precision dual waveform: Shadow HUD dips below the visibility line
// for 2× rAF frames while the Signal-Red shutter pulse fires cleanly inside.
// =============================================================================
const ECLIPSE_BEATS = [
  { x: 66, ms: '0ms', note: 'HUD dips out' },
  { x: 224, ms: '16ms', note: 'rAF flush 1' },
  { x: 382, ms: '34ms', note: 'Shutter fires' },
  { x: 540, ms: '42ms', note: 'HUD springs back' },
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
        {/* Quiet top bar */}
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

        {/* Watchmaker Dual-Track Eclipse Schematic */}
        <div className="flex justify-center">
          <svg
            viewBox="0 0 620 202"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full max-w-[620px] select-none"
            role="img"
            aria-label="Dual-track 42ms timeline showing the Shadow DOM HUD dipping below visibility while captureVisibleTab fires cleanly"
          >
            {/* Clean eclipse safe-window vertical band */}
            <rect x="224" y="24" width="236" height="148" rx="12" fill="#FFFFFF" fillOpacity="0.82" />

            {/* 4 crisp vertical millisecond ticks */}
            {ECLIPSE_BEATS.map((b, i) => (
              <g key={b.ms}>
                <line
                  x1={b.x}
                  y1="26"
                  x2={b.x}
                  y2="168"
                  stroke={i === beat ? '#1A1817' : '#D6D3D1'}
                  strokeOpacity={i === beat ? '0.45' : '0.8'}
                  strokeWidth="1"
                  strokeDasharray={i === beat ? 'none' : '3 3'}
                />
                <text
                  x={b.x}
                  y="188"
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

            {/* Track labels on far left (whisper-minimal) */}
            <text
              x="16"
              y="64"
              fill="#635D58"
              fontSize="10.5"
              fontFamily="'SF Mono', ui-monospace, monospace"
            >
              SHUTTER
            </text>
            <text
              x="16"
              y="128"
              fill="#635D58"
              fontSize="10.5"
              fontFamily="'SF Mono', ui-monospace, monospace"
            >
              HUD PILL
            </text>

            {/* TOP TRACK: Host Compositor + Vivid Signal-Red Shutter Pulse at 34ms */}
            <path
              d="M78 60 H350 C366 60, 370 30, 382 30 C394 30, 398 60, 414 60 H584"
              stroke="#FF4F17"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="382" cy="30" r="6" fill="#FF4F17" />
            <circle cx="382" cy="30" r="12" stroke="#FF4F17" strokeOpacity="0.25" strokeWidth="1.2" />

            {/* BOTTOM TRACK: Shadow DOM HUD dipping below visibility baseline from 0ms -> 42ms */}
            <path
              d="M78 122 H112 Q126 122 132 136 L138 148 Q144 160 158 160 H482 Q496 160 502 148 L508 136 Q514 122 528 122 H584"
              stroke="#1A1817"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Dashed visibility threshold line */}
            <line x1="120" y1="122" x2="520" y2="122" stroke="#928C88" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 3" />

            {/* Miniature dark HUD pill sitting on the track before and after the eclipse */}
            <rect x="66" y="112" width="36" height="18" rx="9" fill="#1A1817" />
            <circle cx="76" cy="121" r="2.8" fill="#FF4F17" />
            <rect x="83" y="119" width="12" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.7" />

            <rect x="526" y="112" width="44" height="18" rx="9" fill="#1A1817" />
            <circle cx="536" cy="121" r="2.8" fill="#FF4F17" />
            <rect x="543" y="119" width="19" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.85" />

            {/* Live Scrub Playhead Dot */}
            <motion.g animate={{ x: active.x }} transition={SPRING_PILL}>
              <circle cx="0" cy={beat === 2 ? 30 : 122} r="4.5" fill="#155DFC" stroke="#FFFFFF" strokeWidth="2" />
            </motion.g>
          </svg>
        </div>

        <p className="text-balance mt-4 text-center text-[15px] leading-[1.45] text-[#635d58]">
          The Shadow DOM pill dips out for <strong className="font-semibold text-[#1a1817]">two animation frames</strong>—so the shutter fires blind into a clean frame.
        </p>
      </div>
    </figure>
  );
};

// =============================================================================
// SPREAD 5 · COHESIVE MATTE CONCENTRIC CORNER BLUEPRINT (UPGRADED TO MATCH!)
// =============================================================================
export const ConcentricBlueprintSpread: React.FC = () => {
  const [concentric, setConcentric] = useState(true);
  const [padding, setPadding] = useState(28);
  const [innerR, setInnerR] = useState(14);

  const outerR = concentric ? innerR + padding : innerR;

  return (
    <figure className="relative left-1/2 my-11 w-[min(800px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[820px]">
      <div className="rounded-[22px] bg-[#f5f5f4] px-6 pt-6 pb-7 sm:px-9">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-full bg-white p-0.5 ring-1 ring-[#e7e5e4]">
            {([
              { id: true, label: 'Concentric (R + P)' },
              { id: false, label: 'Equal Radius (Pinched)' },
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

          <span className="tabular font-mono-meta text-[11px] text-[#635d58]">
            R_out = {outerR}px
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-7 sm:grid-cols-12">
          {/* Magnified geometric corner specimen */}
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
                ? `R_out = ${innerR} + ${padding} = ${outerR}px · uniform corner gap`
                : `R_out = ${innerR}px ≠ ${innerR + padding}px · pinched diagonal corner`}
            </div>
          </div>
        </div>

        <p className="text-balance mt-6 text-center text-[15px] leading-[1.45] text-[#635d58]">
          Shared arc centers keep diagonal padding <strong className="font-semibold text-[#1a1817]">optically effortless</strong> at any frame size.
        </p>
      </div>
    </figure>
  );
};
