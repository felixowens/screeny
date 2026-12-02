import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Camera, Check, Eye, EyeOff, Play, RotateCcw, Scan } from 'lucide-react';
import { ScreenyMascot } from '../design/Mascot';
import { SlotText } from '../design/SlotText';
import { SPRING_FAN, SPRING_PILL, TRANSITION_UI } from '../design/motion';

// =============================================================================
// 0. BESPOKE ESSAY HERO ILLUSTRATION
//    Original Screeny Pocket Camera framed by floating stitch slices & crop guides
// =============================================================================
export const EssayHeroIllustration: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-[164px] w-full max-w-[560px] items-center justify-center overflow-hidden select-none">
      {/* Flanking translucent viewport slices + optical seam guides fading into white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent 2%, black 18%, black 82%, transparent 98%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 2%, black 18%, black 82%, transparent 98%)',
        }}
      >
        <svg
          width="540"
          height="156"
          viewBox="0 0 540 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          {/* Subtle horizontal optical calibration axis */}
          <line
            x1="28"
            y1="78"
            x2="512"
            y2="78"
            stroke="#155DFC"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* Left side floating slice frames */}
          <rect
            x="44"
            y="44"
            width="86"
            height="62"
            rx="10"
            fill="#FAFAF9"
            stroke="#155DFC"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <rect x="54" y="54" width="38" height="5" rx="2.5" fill="#155DFC" fillOpacity="0.18" />
          <rect x="54" y="65" width="66" height="16" rx="4" fill="#EFF6FF" />
          <rect x="54" y="86" width="30" height="10" rx="3" fill="#E7E5E4" fillOpacity="0.7" />
          <rect x="89" y="86" width="31" height="10" rx="3" fill="#E7E5E4" fillOpacity="0.7" />

          <rect
            x="146"
            y="26"
            width="54"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke="#7C3AED"
            strokeOpacity="0.3"
            strokeWidth="1.2"
            strokeDasharray="2.5 2.5"
          />
          <circle cx="157" cy="37" r="2.2" fill="#7C3AED" fillOpacity="0.55" />
          <rect x="163" y="35" width="26" height="4" rx="2" fill="#7C3AED" fillOpacity="0.22" />
          <rect x="155" y="46" width="36" height="14" rx="4" fill="#F5F3FF" />

          <rect
            x="136"
            y="92"
            width="62"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke="#10B981"
            strokeOpacity="0.34"
            strokeWidth="1.2"
          />
          <rect x="145" y="102" width="28" height="4" rx="2" fill="#10B981" fillOpacity="0.45" />
          <rect x="145" y="111" width="44" height="14" rx="4" fill="#ECFDF5" />

          {/* Right side floating stitched frames */}
          <rect
            x="342"
            y="34"
            width="92"
            height="74"
            rx="10"
            fill="#FFFFFF"
            stroke="#155DFC"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <rect x="353" y="45" width="42" height="5" rx="2.5" fill="#155DFC" fillOpacity="0.32" />
          <rect x="353" y="56" width="70" height="20" rx="5" fill="#EFF6FF" />
          <line
            x1="342"
            y1="84"
            x2="434"
            y2="84"
            stroke="#FF4F17"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <rect x="353" y="91" width="32" height="9" rx="3" fill="#F5F5F4" />
          <rect x="390" y="91" width="33" height="9" rx="3" fill="#F5F5F4" />

          <rect
            x="448"
            y="54"
            width="52"
            height="44"
            rx="8"
            fill="#FAFAF9"
            stroke="#FF4F17"
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeDasharray="2.5 2.5"
          />
          <rect x="457" y="64" width="22" height="4" rx="2" fill="#FF4F17" fillOpacity="0.35" />
          <rect x="457" y="73" width="34" height="16" rx="4" fill="#FFF1EB" />

          <rect
            x="386"
            y="18"
            width="56"
            height="28"
            rx="7"
            fill="#FFFFFF"
            stroke="#E7E5E4"
            strokeWidth="1.2"
          />
          <rect x="396" y="29" width="36" height="5" rx="2.5" fill="#D6D3D1" />

          {/* Tiny alignment diamonds */}
          <rect x="116" y="118" width="5" height="5" rx="1" transform="rotate(45 116 118)" fill="#155DFC" fillOpacity="0.35" />
          <rect x="424" y="122" width="5" height="5" rx="1" transform="rotate(45 424 122)" fill="#FF4F17" fillOpacity="0.45" />
          <circle cx="332" cy="116" r="2.5" fill="#10B981" fillOpacity="0.5" />
        </svg>
      </div>

      {/* Center dashed optical marquee holding the live Screeny Pocket Camera */}
      <motion.div
        initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={SPRING_FAN}
        className="relative z-10 flex size-[122px] items-center justify-center rounded-[22px] border-[1.5px] border-[#155dfc]/35 bg-white/90 shadow-[0_8px_28px_rgba(21,93,252,0.08)] backdrop-blur-xs"
      >
        {/* 4 crisp Figma/Viewfinder corner anchor squares */}
        <span className="pointer-events-none absolute -top-1.5 -left-1.5 size-2.5 rounded-[3px] border-[1.5px] border-[#155dfc] bg-white" />
        <span className="pointer-events-none absolute -top-1.5 -right-1.5 size-2.5 rounded-[3px] border-[1.5px] border-[#155dfc] bg-white" />
        <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 size-2.5 rounded-[3px] border-[1.5px] border-[#155dfc] bg-white" />
        <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 size-2.5 rounded-[3px] border-[1.5px] border-[#155dfc] bg-white" />

        <ScreenyMascot size={92} introSnap />
      </motion.div>
    </div>
  );
};

// =============================================================================
// 1. DIAGRAM 1 · DOM SCROLL-CONTAINER HEURISTIC SCANNER
// =============================================================================
export const ScrollerDetectorDiagram: React.FC = () => {
  const [arch, setArch] = useState<'spa' | 'classic'>('spa');
  const [scanning, setScanning] = useState(false);

  const triggerScan = (next: 'spa' | 'classic') => {
    setArch(next);
    setScanning(true);
    window.setTimeout(() => setScanning(false), 420);
  };

  const isSpa = arch === 'spa';

  return (
    <figure className="my-8">
      <div className="stage-dot-grid rounded-[18px] border border-[#e7e5e4] p-4 sm:p-5">
        {/* Top switcher */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-full border border-[#e7e5e4] bg-white p-0.5 shadow-xs">
            {([
              { id: 'spa', label: 'Modern SPA Shell' },
              { id: 'classic', label: 'Classic Document' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => triggerScan(tab.id)}
                className={`press press-compact focus-ring relative z-10 cursor-pointer rounded-full px-3 py-1 font-rounded text-[11.5px] font-bold ${
                  arch === tab.id ? 'text-white' : 'text-[#635d58] hover:text-[#1a1817]'
                }`}
              >
                {arch === tab.id && (
                  <motion.span
                    layoutId="diag-scroller-tab"
                    transition={SPRING_PILL}
                    className="absolute inset-0 -z-10 rounded-full bg-[#1a1817]"
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => triggerScan(arch)}
            className="press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-white px-2.5 font-mono-meta text-[10.5px] font-medium text-[#635d58] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]"
          >
            <Scan className={`size-3 text-[#155dfc] ${scanning ? 'animate-spin' : ''}`} />
            Rescan DOM
          </button>
        </div>

        {/* Diagram Grid: Visual App Wireframe + Candidate Scoring Tree */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          {/* Left: Mini Browser DOM Layout */}
          <div className="sm:col-span-7">
            <div className="overflow-hidden rounded-[12px] border border-[#e7e5e4] bg-white shadow-xs">
              <div className="flex h-6 items-center justify-between border-b border-[#f0eeeb] bg-[#fafaf9] px-2.5">
                <div className="flex gap-1">
                  <span className="size-1.5 rounded-full bg-[#e7e5e4]" />
                  <span className="size-1.5 rounded-full bg-[#e7e5e4]" />
                  <span className="size-1.5 rounded-full bg-[#e7e5e4]" />
                </div>
                <span className="font-mono-meta text-[9.5px] text-[#928c88]">
                  {isSpa ? 'app.linear.local/inbox' : 'blog.example.dev/post'}
                </span>
                <span className="w-4" />
              </div>

              {isSpa ? (
                <div className="relative grid h-[178px] grid-cols-12 gap-2 bg-[#fafaf9] p-2.5">
                  {/* Locked body badge */}
                  <span className="font-mono-meta absolute top-1.5 left-2.5 rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[9px] text-[#928c88]">
                    body · overflow: hidden (900px)
                  </span>

                  {/* Left sidebar (scrollable but narrow — rejected!) */}
                  <div className="col-span-4 mt-5 flex flex-col gap-1.5 rounded-[8px] border border-dashed border-[#d6d3d1] bg-white p-2">
                    <span className="font-mono-meta text-[8.5px] text-[#928c88]">&lt;aside&gt;</span>
                    <div className="h-2 w-4/5 rounded-full bg-[#e7e5e4]" />
                    <div className="h-2 w-3/5 rounded-full bg-[#e7e5e4]" />
                    <div className="h-2 w-2/3 rounded-full bg-[#e7e5e4]" />
                    <span className="font-mono-meta mt-auto text-[8.5px] text-[#928c88]">
                      area 22% · skip
                    </span>
                  </div>

                  {/* Main nested scroller (WINNING TARGET!) */}
                  <motion.div
                    key={`spa-${scanning ? '1' : '0'}`}
                    initial={{ scale: 0.985 }}
                    animate={{ scale: 1 }}
                    transition={SPRING_PILL}
                    className="relative col-span-8 mt-5 flex flex-col gap-1.5 rounded-[8px] border-[1.5px] border-[#155dfc] bg-[#eff6ff]/65 p-2.5 shadow-[0_0_0_3px_rgba(21,93,252,0.1)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-meta text-[9px] font-semibold text-[#155dfc]">
                        &lt;main.app-pane&gt;
                      </span>
                      <span className="font-rounded rounded-full bg-[#155dfc] px-1.5 py-0.2 text-[8.5px] font-bold text-white">
                        Target
                      </span>
                    </div>
                    <div className="h-2.5 w-3/4 rounded-full bg-[#155dfc]/35" />
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="h-10 rounded-[6px] bg-white/90 border border-[#155dfc]/15" />
                      <div className="h-10 rounded-[6px] bg-white/90 border border-[#155dfc]/15" />
                    </div>
                    <div className="font-mono-meta mt-auto flex items-center justify-between whitespace-nowrap text-[9px] text-[#155dfc]">
                      <span>3,840px</span>
                      <span>y: auto</span>
                    </div>
                  </motion.div>
                </div>
              ) : (
                <div className="relative flex h-[178px] flex-col p-2.5">
                  <motion.div
                    key={`cls-${scanning ? '1' : '0'}`}
                    initial={{ scale: 0.985 }}
                    animate={{ scale: 1 }}
                    transition={SPRING_PILL}
                    className="flex flex-1 flex-col gap-2 rounded-[8px] border-[1.5px] border-[#155dfc] bg-[#eff6ff]/65 p-3 shadow-[0_0_0_3px_rgba(21,93,252,0.1)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-meta text-[9.5px] font-semibold text-[#155dfc]">
                        document.scrollingElement
                      </span>
                      <span className="font-rounded rounded-full bg-[#155dfc] px-1.5 py-0.2 text-[8.5px] font-bold text-white">
                        Target
                      </span>
                    </div>
                    <div className="mx-auto mt-1 h-2.5 w-2/3 rounded-full bg-[#155dfc]/35" />
                    <div className="mx-auto h-2 w-4/5 rounded-full bg-[#155dfc]/20" />
                    <div className="mx-auto h-14 w-4/5 rounded-[7px] bg-white/90 border border-[#155dfc]/15" />
                    <div className="font-mono-meta mt-auto flex items-center justify-between text-[9px] text-[#155dfc]">
                      <span>scrollH: 4,210px</span>
                      <span>window.scrollTo()</span>
                    </div>
                  </motion.div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Heuristic Score Readout */}
          <div className="flex flex-col justify-between gap-2 sm:col-span-5">
            {[
              {
                node: 'documentElement',
                delta: isSpa ? '0px' : '+3,310px',
                coverage: '100%',
                winner: !isSpa,
                note: isSpa ? 'Locked at 100vh' : 'Standard page scroll',
              },
              {
                node: '<aside.sidebar>',
                delta: isSpa ? '+620px' : 'n/a',
                coverage: isSpa ? '22%' : '0%',
                winner: false,
                note: isSpa ? 'Below 45% area floor' : 'Not present',
              },
              {
                node: '<main.app-pane>',
                delta: isSpa ? '+2,940px' : 'n/a',
                coverage: isSpa ? '74%' : '0%',
                winner: isSpa,
                note: isSpa ? 'Highest Δ × viewport area' : 'Not present',
              },
            ].map((row) => (
              <div
                key={row.node}
                className={`rounded-[10px] border px-3 py-2 transition-colors ${
                  row.winner
                    ? 'border-[#155dfc]/45 bg-white shadow-xs'
                    : 'border-[#e7e5e4] bg-white/65 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`font-mono-meta text-[10.5px] font-semibold ${
                      row.winner ? 'text-[#155dfc]' : 'text-[#635d58]'
                    }`}
                  >
                    {row.node}
                  </span>
                  {row.winner && <Check className="size-3.5 text-[#155dfc]" />}
                </div>
                <div className="tabular font-mono-meta mt-0.5 flex items-center justify-between text-[10px] text-[#928c88]">
                  <span>Δ {row.delta}</span>
                  <span>area {row.coverage}</span>
                </div>
                <div className="mt-0.5 text-[10.5px] text-[#635d58]">{row.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="font-mono-meta mt-2.5 text-center text-[11.5px] text-[#928c88]">
        Fig 1. Scoring scrollable containers by overflow delta × viewport coverage before scrolling slice 0
      </figcaption>
    </figure>
  );
};

// =============================================================================
// 2. DIAGRAM 2 · SLICE-BY-SLICE STICKY-HEADER STATE MACHINE
// =============================================================================
const SLICES = [
  { id: 1, y: 0, label: 'Slice 1', yPx: '0px', headerState: 'visible' as const, section: 'Hero' },
  { id: 2, y: 1, label: 'Slice 2', yPx: '900px', headerState: 'hidden' as const, section: 'Features' },
  { id: 3, y: 2, label: 'Slice 3', yPx: '1,800px', headerState: 'hidden' as const, section: 'Pricing' },
  { id: 4, y: 3, label: 'Slice 4', yPx: '2,520px', headerState: 'hidden' as const, section: 'Footer' },
];

export const StickyStitchDiagram: React.FC = () => {
  const [mode, setMode] = useState<'screeny' | 'naive'>('screeny');
  const [sliceIdx, setSliceIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setSliceIdx((prev) => {
        if (prev >= SLICES.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = SLICES[sliceIdx];
  const isScreeny = mode === 'screeny';
  const showHeaderOnCurrent = isScreeny ? sliceIdx === 0 : true;

  const startPlay = () => {
    setSliceIdx(0);
    setPlaying(true);
  };

  return (
    <figure className="my-8">
      <div className="stage-dot-grid rounded-[18px] border border-[#e7e5e4] p-4 sm:p-5">
        {/* Controls Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-full border border-[#e7e5e4] bg-white p-0.5 shadow-xs">
            {([
              { id: 'screeny', label: 'Screeny Pipeline' },
              { id: 'naive', label: 'Naïve Capture' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`press press-compact focus-ring relative z-10 cursor-pointer rounded-full px-3 py-1 font-rounded text-[11.5px] font-bold ${
                  mode === tab.id ? 'text-white' : 'text-[#635d58] hover:text-[#1a1817]'
                }`}
              >
                {mode === tab.id && (
                  <motion.span
                    layoutId="diag-sticky-mode"
                    transition={SPRING_PILL}
                    className={`absolute inset-0 -z-10 rounded-full ${
                      tab.id === 'screeny' ? 'bg-[#155dfc]' : 'bg-[#1a1817]'
                    }`}
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={startPlay}
            className="press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 font-rounded text-[11.5px] font-bold text-[#1a1817] ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
          >
            <Play className="size-3 fill-current" />
            {playing ? 'Stitching…' : 'Play stitch'}
          </button>
        </div>

        {/* Two-column Architecture Visual */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          {/* Left: Live Viewport Camera traveling down tall page */}
          <div className="sm:col-span-6">
            <div className="mb-1.5 flex items-center justify-between font-mono-meta text-[10px] text-[#928c88]">
              <span>LIVE VIEWPORT WINDOW</span>
              <span className="tabular text-[#1a1817]">scrollY = {current.yPx}</span>
            </div>

            <div className="relative h-[204px] overflow-hidden rounded-[12px] border border-[#e7e5e4] bg-white p-2.5">
              {/* 4 page bands */}
              <div className="grid h-full grid-rows-4 gap-1.5">
                {SLICES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setSliceIdx(i);
                    }}
                    className={`flex cursor-pointer items-center justify-between rounded-[7px] border px-2.5 text-left transition-colors ${
                      i === sliceIdx
                        ? 'border-[#155dfc]/35 bg-[#eff6ff]/45'
                        : 'border-[#f0eeeb] bg-[#fafaf9] hover:border-[#e7e5e4]'
                    }`}
                  >
                    <span className="text-[11px] font-medium text-[#1a1817]">{s.section}</span>
                    <span className="tabular font-mono-meta text-[9.5px] text-[#928c88]">{s.yPx}</span>
                  </button>
                ))}
              </div>

              {/* Moving Viewport Camera Frame */}
              <motion.div
                animate={{ top: 10 + sliceIdx * 47.5 }}
                transition={SPRING_PILL}
                className="pointer-events-none absolute right-2 left-2 h-[44px] rounded-[8px] border-2 border-[#155dfc] shadow-[0_4px_14px_rgba(21,93,252,0.18)]"
              >
                {/* Sticky Header overlay bar inside viewport */}
                <div
                  className={`flex h-4 items-center justify-between rounded-t-[6px] px-2 font-mono-meta text-[8.5px] font-semibold transition-opacity duration-200 ${
                    showHeaderOnCurrent
                      ? isScreeny
                        ? 'bg-[#1a1817] text-white opacity-100'
                        : 'bg-[#ff4f17] text-white opacity-100'
                      : 'bg-[#1a1817]/10 text-[#928c88] opacity-35'
                  }`}
                >
                  <span>sticky &lt;header&gt;</span>
                  <span>{showHeaderOnCurrent ? 'VISIBLE' : 'HIDDEN'}</span>
                </div>
              </motion.div>
            </div>

            {/* State Pill Readout */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono-meta text-[10px]">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${
                  showHeaderOnCurrent
                    ? isScreeny
                      ? 'bg-[#ecfdf5] text-[#059669]'
                      : 'bg-[#fff1eb] text-[#d93d00]'
                    : 'bg-[#f5f5f4] text-[#635d58]'
                }`}
              >
                {showHeaderOnCurrent ? <Eye className="size-3" /> : <EyeOff className="size-3" />}
                header: {showHeaderOnCurrent ? 'visible' : 'hidden'}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f4] px-2 py-0.5 text-[#635d58]">
                <EyeOff className="size-3" />
                {isScreeny ? 'chat/scrollbars: hidden' : 'chat: photobombing'}
              </span>
            </div>
          </div>

          {/* Right: Resulting Stitched 2x Canvas */}
          <div className="sm:col-span-6">
            <div className="mb-1.5 flex items-center justify-between font-mono-meta text-[10px] text-[#928c88]">
              <span>STITCHED 2× CANVAS</span>
              <span className="tabular">{sliceIdx + 1} / 4 slices drawn</span>
            </div>

            <div className="h-[204px] overflow-hidden rounded-[12px] border border-[#e7e5e4] bg-white p-2.5">
              <div className="grid h-full grid-rows-4 gap-1">
                {SLICES.map((s, i) => {
                  const captured = i <= sliceIdx;
                  const repeatedBug = !isScreeny && i > 0;
                  return (
                    <motion.div
                      key={s.id}
                      initial={false}
                      animate={{ opacity: captured ? 1 : 0.25 }}
                      transition={TRANSITION_UI}
                      className={`relative flex flex-col justify-center overflow-hidden rounded-[6px] border px-2.5 ${
                        captured
                          ? 'border-[#e7e5e4] bg-[#fafaf9]'
                          : 'border-dashed border-[#e7e5e4] bg-white'
                      }`}
                    >
                      {captured && i === 0 && (
                        <div className="absolute inset-x-0 top-0 h-3 bg-[#1a1817] px-2 font-mono-meta text-[7.5px] leading-[12px] text-white">
                          pinned top header (slice 1 only)
                        </div>
                      )}
                      {captured && repeatedBug && (
                        <div className="absolute inset-x-0 top-0 h-3 bg-[#ff4f17] px-2 font-mono-meta text-[7.5px] leading-[12px] text-white">
                          repeated sticky header!
                        </div>
                      )}
                      <div className={`flex items-center justify-between ${i === 0 || repeatedBug ? 'mt-2.5' : ''}`}>
                        <span className="text-[10.5px] font-medium text-[#1a1817]">{s.section}</span>
                        <span className="font-mono-meta text-[9px] text-[#928c88]">
                          {captured ? (repeatedBug ? 'corrupted' : 'clean') : 'pending'}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Slice step buttons */}
            <div className="mt-2.5 flex items-center justify-between gap-1">
              {SLICES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setSliceIdx(i);
                  }}
                  className={`press press-compact focus-ring flex-1 cursor-pointer rounded-full py-1 font-mono-meta text-[10px] font-semibold transition-colors ${
                    i === sliceIdx
                      ? 'bg-[#1a1817] text-white'
                      : 'bg-white text-[#635d58] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="font-mono-meta mt-2.5 text-center text-[11.5px] text-[#928c88]">
        Fig 2. Keep top-pinned bars visible on slice 1; hide fixed/sticky overlays for slices 2–N, then restore DOM styles
      </figcaption>
    </figure>
  );
};

// =============================================================================
// 3. DIAGRAM 3 · SUBPIXEL 2× DPR & REMAINDER-SLICE CROP MATH
// =============================================================================
export const DprMathDiagram: React.FC = () => {
  const [dpr, setDpr] = useState<1 | 1.5 | 2>(2);
  const [remainderCss, setRemainderCss] = useState(340);

  const viewportH = 900;
  const overlapCss = viewportH - remainderCss;
  const srcY = Math.round(overlapCss * dpr);
  const srcH = Math.round(remainderCss * dpr);
  const overlapPct = (overlapCss / viewportH) * 100;
  const keepPct = (remainderCss / viewportH) * 100;

  return (
    <figure className="my-8">
      <div className="stage-dot-grid rounded-[18px] border border-[#e7e5e4] p-4 sm:p-5">
        {/* Top Controls */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="font-mono-meta text-[11px] text-[#635d58]">DPR:</span>
            {([1, 1.5, 2] as const).map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setDpr(val)}
                className={`press press-compact focus-ring cursor-pointer rounded-full px-2.5 py-0.5 font-mono-meta text-[11px] font-semibold ${
                  dpr === val
                    ? 'bg-[#1a1817] text-white'
                    : 'bg-white text-[#635d58] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]'
                }`}
              >
                {val}×
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="rem-slider" className="font-mono-meta whitespace-nowrap text-[11px] text-[#635d58]">
              Remainder:
            </label>
            <input
              id="rem-slider"
              type="range"
              min={180}
              max={760}
              step={20}
              value={remainderCss}
              onChange={(e) => setRemainderCss(Number(e.target.value))}
              className="screeny-slider w-24"
            />
            <span className="tabular font-mono-meta w-12 text-right text-[11px] font-semibold text-[#1a1817]">
              {remainderCss}px
            </span>
          </div>
        </div>

        {/* Visual Crop Box + Exact drawImage Call */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          {/* Left: Final Captured Viewport Bitmap */}
          <div className="sm:col-span-6">
            <div className="mb-1.5 flex items-center justify-between font-mono-meta text-[10px] text-[#928c88]">
              <span>LAST CAPTURED BITMAP</span>
              <span className="tabular">{Math.round(viewportH * dpr)}px tall</span>
            </div>

            <div className="flex h-[176px] flex-col overflow-hidden rounded-[12px] border border-[#e7e5e4] bg-white">
              {/* Discarded overlap region */}
              <div
                style={{
                  height: `${overlapPct}%`,
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, #f5f5f4, #f5f5f4 6px, #ffffff 6px, #ffffff 12px)',
                }}
                className="flex flex-col items-center justify-center border-b-2 border-dashed border-[#10b981] px-2 text-center transition-[height] duration-150"
              >
                <span className="font-mono-meta rounded bg-white/90 px-1.5 py-0.5 text-[9.5px] text-[#928c88]">
                  discard overlap · 0 → {srcY}px
                </span>
              </div>

              {/* Clean bottom crop region drawn to canvas */}
              <div
                style={{ height: `${keepPct}%` }}
                className="flex flex-col items-center justify-center bg-[#ecfdf5] px-2 text-center transition-[height] duration-150"
              >
                <span className="font-mono-meta text-[10px] font-semibold text-[#059669]">
                  crop &amp; append · {srcH}px ({remainderCss} CSS px)
                </span>
              </div>
            </div>
          </div>

          {/* Right: Live Computed Canvas Call */}
          <div className="flex flex-col justify-between gap-2.5 sm:col-span-6">
            <div className="rounded-[12px] border border-[#e7e5e4] bg-white p-3.5">
              <div className="font-mono-meta text-[10px] text-[#928c88]">OFFSCREEN CANVAS BLIT</div>
              <pre className="tabular font-mono-meta mt-2 overflow-x-auto text-[10.5px] leading-[1.65] text-[#1a1817]">
{`srcY = ${srcY}  // round(${overlapCss}×${dpr})
srcH = ${srcH}  // round(${remainderCss}×${dpr})

ctx.drawImage(
  bmp, 0, ${srcY}, w, ${srcH},
  0, dstY, w, ${srcH}
);`}
              </pre>
            </div>

            <div className="rounded-[10px] border border-[#10b981]/25 bg-[#ecfdf5]/70 px-3 py-2 text-[11.5px] leading-[1.45] text-[#065f46]">
              Snapping <code className="font-mono-meta font-semibold">srcY</code> and{' '}
              <code className="font-mono-meta font-semibold">dstY</code> to integer physical pixels eliminates{' '}
              <strong>1px anti-aliased seams</strong> at 1.5× and 2× Retina zoom.
            </div>
          </div>
        </div>
      </div>
      <figcaption className="font-mono-meta mt-2.5 text-center text-[11.5px] text-[#928c88]">
        Fig 3. Drag the remainder slider or switch DPR to see how the bottom slice avoids duplicated pixels
      </figcaption>
    </figure>
  );
};

// =============================================================================
// 4. DIAGRAM 4 · SHADOW DOM ISOLATION & 42ms ZERO-PHOTOBOMB HANDSHAKE
// =============================================================================
const HUD_PHASES = [
  {
    id: 0,
    ms: '0ms',
    title: '1. Hide Shadow HUD',
    detail: 'Set host container opacity: 0 and pointer-events: none inside the closed ShadowRoot.',
    hudVisible: false,
    flashing: false,
    captured: false,
  },
  {
    id: 1,
    ms: '16ms',
    title: '2. Flush 2× rAF',
    detail: 'Wait two animation frames so the Chromium compositor commits a frame without the pill.',
    hudVisible: false,
    flashing: false,
    captured: false,
  },
  {
    id: 2,
    ms: '34ms',
    title: '3. captureVisibleTab()',
    detail: 'Background service worker snaps a clean 2× PNG directly from the composited backing store.',
    hudVisible: false,
    flashing: true,
    captured: true,
  },
  {
    id: 3,
    ms: '42ms',
    title: '4. Restore + Eject',
    detail: 'HUD springs back into view and appends the new miniature frame onto the fanned thumbnail deck.',
    hudVisible: true,
    flashing: false,
    captured: true,
  },
];

export const ShadowHudCycleDiagram: React.FC = () => {
  const [phaseIdx, setPhaseIdx] = useState(3);
  const phase = HUD_PHASES[phaseIdx];

  const stepCycle = () => {
    setPhaseIdx((i) => (i + 1) % HUD_PHASES.length);
  };

  return (
    <figure className="my-8">
      <div className="stage-dot-grid rounded-[18px] border border-[#e7e5e4] p-4 sm:p-5">
        {/* Phase selector pills */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {HUD_PHASES.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPhaseIdx(i)}
                className={`press press-compact focus-ring cursor-pointer rounded-full px-2.5 py-1 font-mono-meta text-[10.5px] font-semibold transition-colors ${
                  i === phaseIdx
                    ? 'bg-[#1a1817] text-white'
                    : 'bg-white text-[#635d58] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]'
                }`}
              >
                {p.ms}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={stepCycle}
            className="press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-[#ff4f17] px-3 font-rounded text-[11.5px] font-bold text-white hover:bg-[#ff6636]"
          >
            <Camera className="size-3" />
            Next beat
          </button>
        </div>

        {/* Live Architectural Box: Host DOM vs ShadowRoot */}
        <div className="relative overflow-hidden rounded-[14px] border border-[#e7e5e4] bg-white p-4">
          {/* Shutter flash pulse on beat 3 */}
          <AnimatePresence>
            {phase.flashing && (
              <motion.div
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute inset-0 z-20 bg-[#155dfc]/15"
              />
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between border-b border-[#f0eeeb] pb-2.5">
            <span className="font-mono-meta text-[10.5px] text-[#928c88]">HOST PAGE DOM</span>
            <span className="font-mono-meta rounded-full bg-[#f5f5f4] px-2 py-0.5 text-[10px] text-[#635d58]">
              {phase.flashing ? 'Compositor snapping clean PNG' : 'Isolated from host CSS'}
            </span>
          </div>

          {/* Host Page Content */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="h-12 rounded-[8px] bg-[#fafaf9] border border-[#f0eeeb]" />
            <div className="h-12 rounded-[8px] bg-[#eff6ff] border border-[#155dfc]/15" />
            <div className="h-12 rounded-[8px] bg-[#f5f3ff] border border-[#7c3aed]/15" />
          </div>

          {/* Shadow DOM Floating Pill Boundary */}
          <div className="mt-4 flex flex-col items-center justify-center rounded-[12px] border border-dashed border-[#7c3aed]/40 bg-[#f5f3ff]/35 px-3 py-3">
            <span className="font-mono-meta mb-2 text-[9.5px] font-semibold text-[#7c3aed]">
              #shadow-root (open · isolated styles)
            </span>

            <motion.div
              animate={{
                opacity: phase.hudVisible ? 1 : 0.14,
                scale: phase.hudVisible ? 1 : 0.94,
              }}
              transition={TRANSITION_UI}
              className="inline-flex h-9 items-center gap-2.5 rounded-full bg-[#1a1817] pr-2.5 pl-3 text-white shadow-md"
            >
              <span className="size-2 rounded-full bg-[#ff4f17]" />
              <span className="tabular font-rounded text-[11.5px] font-bold">
                <SlotText value={phase.captured ? '3 screens' : '2 screens'} />
              </span>
              <span className="rounded-full bg-white/14 px-2 py-0.5 font-mono-meta text-[9.5px] text-white/85">
                {phase.hudVisible ? 'visible' : 'hidden'}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Phase narrative strip */}
        <div className="mt-3 flex items-baseline justify-between gap-3 rounded-[11px] border border-[#e7e5e4] bg-white px-3.5 py-2.5">
          <div>
            <div className="text-[12.5px] font-medium text-[#1a1817]">{phase.title}</div>
            <div className="mt-0.5 text-[12px] text-[#635d58]">{phase.detail}</div>
          </div>
          <span className="tabular font-mono-meta shrink-0 rounded-full bg-[#f5f5f4] px-2 py-0.5 text-[10.5px] font-semibold text-[#1a1817]">
            t = {phase.ms}
          </span>
        </div>
      </div>
      <figcaption className="font-mono-meta mt-2.5 text-center text-[11.5px] text-[#928c88]">
        Fig 4. Waiting two animation frames before captureVisibleTab guarantees the dark HUD never photobombs a frame
      </figcaption>
    </figure>
  );
};

// =============================================================================
// 5. DIAGRAM 5 · CONCENTRIC RADIUS & OPTICAL PADDING BLUEPRINT
// =============================================================================
export const ConcentricFramingDiagram: React.FC = () => {
  const [concentric, setConcentric] = useState(true);
  const [padding, setPadding] = useState(28);
  const [innerR, setInnerR] = useState(14);

  const outerR = concentric ? innerR + padding : innerR;

  return (
    <figure className="my-8">
      <div className="stage-dot-grid rounded-[18px] border border-[#e7e5e4] p-4 sm:p-5">
        {/* Mode Switcher */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-full border border-[#e7e5e4] bg-white p-0.5 shadow-xs">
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
                    layoutId="diag-concentric-tab"
                    transition={SPRING_PILL}
                    className={`absolute inset-0 -z-10 rounded-full ${
                      tab.id ? 'bg-[#155dfc]' : 'bg-[#ff4f17]'
                    }`}
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setConcentric(true);
              setPadding(28);
              setInnerR(14);
            }}
            className="press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 font-mono-meta text-[10.5px] text-[#635d58] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]"
          >
            <RotateCcw className="size-3" />
            Reset
          </button>
        </div>

        {/* Magnified Top-Left Corner Blueprint */}
        <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
          <div className="flex justify-center sm:col-span-6">
            <div
              style={{
                padding: `${padding}px 0 0 ${padding}px`,
                borderTopLeftRadius: `${outerR}px`,
                background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 65%, #E0E7FF 100%)',
              }}
              className="relative h-[168px] w-[220px] overflow-hidden border-t-[2px] border-l-[2px] border-[#ff4f17] transition-all duration-200"
            >
              {/* Inner Screenshot Card */}
              <div
                style={{ borderTopLeftRadius: `${innerR}px` }}
                className="relative h-full w-full border-t-[2px] border-l-[2px] border-[#155dfc] bg-white p-3.5 shadow-[0_8px_22px_rgba(26,24,23,0.08)] transition-all duration-200"
              >
                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-[#ff5f57]" />
                  <span className="size-2 rounded-full bg-[#febc2e]" />
                  <span className="size-2 rounded-full bg-[#28c840]" />
                </div>
                <div className="mt-3 h-2.5 w-24 rounded-full bg-[#1a1817]/80" />
                <div className="mt-2 h-2 w-32 rounded-full bg-[#e7e5e4]" />
                <div className="mt-3 h-10 w-full rounded-[6px] bg-[#fafaf9] ring-1 ring-[#e7e5e4]" />
              </div>

              {/* Optical Center Indicator Dot */}
              <span
                style={{
                  left: `${padding + innerR}px`,
                  top: `${padding + innerR}px`,
                }}
                className="pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#155dfc] ring-4 ring-[#155dfc]/20"
              />
            </div>
          </div>

          {/* Sliders & Live Equation */}
          <div className="space-y-3.5 sm:col-span-6">
            <div>
              <div className="mb-1 flex justify-between font-mono-meta text-[11px]">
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
              <div className="mb-1 flex justify-between font-mono-meta text-[11px]">
                <span className="text-[#635d58]">Inner screenshot radius (R_in)</span>
                <span className="tabular font-semibold text-[#155dfc]">{innerR}px</span>
              </div>
              <input
                type="range"
                min={6}
                max={22}
                value={innerR}
                onChange={(e) => setInnerR(Number(e.target.value))}
                aria-label="Inner screenshot radius"
                className="screeny-slider"
              />
            </div>

            <div className="rounded-[11px] border border-[#e7e5e4] bg-white p-3 font-mono-meta text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-[#635d58]">Outer frame radius (R_out)</span>
                <span
                  className={`tabular font-semibold ${concentric ? 'text-[#155dfc]' : 'text-[#ff4f17]'}`}
                >
                  {outerR}px
                </span>
              </div>
              <div className="mt-1 text-[10.5px] text-[#928c88]">
                {concentric
                  ? `R_out = ${innerR} + ${padding} = ${outerR}px (shared arc center)`
                  : `R_out = ${innerR}px ≠ ${innerR + padding}px (pinched diagonal gap)`}
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="font-mono-meta mt-2.5 text-center text-[11.5px] text-[#928c88]">
        Fig 5. Magnified top-left corner · Concentric geometry keeps diagonal padding visually constant
      </figcaption>
    </figure>
  );
};
