import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Camera, EyeOff, RotateCcw, Zap } from 'lucide-react';
import { SlotText } from '../design/SlotText';
import { SPRING_FAN, SPRING_PILL, TRANSITION_UI } from '../design/motion';

// =============================================================================
// ARTIFACT 1 · Draggable clip-path Before / After Sticky-Header Stripper
// =============================================================================
export const StickyCompareArtifact: React.FC = () => {
  const [split, setSplit] = useState(56); // percentage where Screeny clean side reveals
  const trackRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = Math.max(8, Math.min(92, ((clientX - r.left) / r.width) * 100));
    setSplit(pct);
  };

  const renderTallPage = (brokenSticky: boolean) => (
    <div className="h-full w-full bg-white px-4 py-3.5 select-none">
      {/* Top Navbar (clean on slice 1 in both) */}
      <div className="flex items-center justify-between border-b border-[#e7e5e4] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="size-3.5 rounded-[4px] bg-[#1a1817]" />
          <span className="text-[11.5px] font-semibold text-[#1a1817]">Linear Notes</span>
        </div>
        <div className="flex gap-2.5 text-[10.5px] text-[#928c88]">
          <span>Docs</span>
          <span>Changelog</span>
          <span>Pricing</span>
        </div>
      </div>

      {/* Hero copy */}
      <div className="mt-3.5">
        <div className="text-[15.5px] font-semibold tracking-[-0.02em] text-[#1a1817]">
          Ship product craft faster
        </div>
        <div className="mt-0.5 text-[11.5px] text-[#635d58]">
          Built for teams that inspect every frame.
        </div>
      </div>

      {/* Middle section — broken sticky navbar repeats right across content on normal extensions! */}
      <div className="relative mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-[9px] border border-[#e7e5e4] bg-[#fafaf9] p-2.5">
          <div className="h-2 w-14 rounded-full bg-[#155dfc]/70" />
          <div className="mt-2 h-1.5 w-full rounded-full bg-[#e7e5e4]" />
          <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-[#e7e5e4]" />
        </div>
        <div className="rounded-[9px] border border-[#e7e5e4] bg-[#fafaf9] p-2.5">
          <div className="h-2 w-12 rounded-full bg-[#10b981]/70" />
          <div className="mt-2 h-1.5 w-full rounded-full bg-[#e7e5e4]" />
          <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-[#e7e5e4]" />
        </div>

        {brokenSticky && (
          <div className="absolute inset-x-[-16px] top-[12px] flex items-center justify-between border-y border-[#ff4f17]/35 bg-[#fff5f2]/96 px-4 py-1.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="size-3 rounded-[3px] bg-[#1a1817]" />
              <span className="text-[10.5px] font-semibold text-[#1a1817]">Linear Notes</span>
              <span className="font-mono-meta rounded-full bg-[#ff4f17]/12 px-1.5 py-0.5 text-[9px] font-semibold text-[#d93d00]">
                stuck
              </span>
            </div>
            <span className="font-mono-meta text-[9px] text-[#d93d00]">slice 2</span>
          </div>
        )}
      </div>

      {/* Lower section */}
      <div className="relative mt-3 rounded-[10px] border border-[#e7e5e4] bg-[#fafaf9] p-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[12px] font-semibold text-[#1a1817]">Nested SPA scrollers supported</div>
            <div className="mt-0.5 text-[10.5px] text-[#635d58]">Works on Notion, Linear, and app shells.</div>
          </div>
          <span className="shrink-0 rounded-full bg-[#1a1817] px-2 py-0.5 font-rounded text-[10px] font-bold text-white">
            2× PNG
          </span>
        </div>

        {brokenSticky && (
          <div className="absolute left-3 bottom-1.5 flex items-center gap-1 rounded-full bg-[#ff4f17] px-2 py-0.5 text-[9.5px] font-bold text-white shadow-sm">
            💬 Stray chat widget
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col">
      <div className="stage-dot-grid relative flex h-[320px] w-full flex-col overflow-hidden rounded-[18px] border border-[#e7e5e4] px-5 pt-3.5 pb-4 select-none">
        {/* Clean Side Labels above card — never overlapping content */}
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono-meta inline-flex items-center gap-1.5 rounded-full bg-[#1a1817]/86 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
            <span className="size-1.5 rounded-full bg-[#ff4f17]" />
            Other tools
          </span>
          <span className="font-mono-meta inline-flex items-center gap-1.5 rounded-full bg-[#155dfc] px-2.5 py-0.5 text-[10.5px] font-semibold text-white shadow-xs">
            <span className="size-1.5 rounded-full bg-white" />
            Screeny
          </span>
        </div>

        <div
          ref={trackRef}
          onPointerDown={(e) => {
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons === 1) updateFromClientX(e.clientX);
          }}
          className="relative mx-auto w-full max-w-[520px] flex-1 cursor-ew-resize overflow-hidden rounded-[13px] border border-[#e7e5e4] shadow-[0_10px_28px_rgba(26,24,23,0.08)] touch-none"
        >
          {/* Base layer: Screeny Clean 2x Stitch */}
          {renderTallPage(false)}

          {/* Top clipped layer: Standard broken screenshot with repeating sticky navbar */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            {renderTallPage(true)}
          </div>

          {/* Crisp vertical divider handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#1a1817]"
            style={{ left: `${split}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#1a1817] font-mono-meta text-[11px] font-bold text-white shadow-lg">
              ↔
            </div>
          </div>
        </div>
      </div>
      <p className="font-mono-meta mt-2.5 text-center text-[12px] text-[#928c88]">
        Drag to compare · pins sticky headers on slice 1, hides overlays on slices 2–N
      </p>
    </div>
  );
};

// =============================================================================
// ARTIFACT 2 · Interactive Floating Flow HUD Sandbox
// =============================================================================
const FLOW_POOL = [
  { id: '01', name: 'Landing', accent: '#155DFC', soft: '#EFF6FF' },
  { id: '02', name: 'Pricing', accent: '#7C3AED', soft: '#F5F3FF' },
  { id: '03', name: 'Theme', accent: '#10B981', soft: '#ECFDF5' },
  { id: '04', name: 'Studio', accent: '#FF4F17', soft: '#FFF1EB' },
];

export const FlowHudArtifact: React.FC = () => {
  const [capturedCount, setCapturedCount] = useState(2);
  const [boardView, setBoardView] = useState<'grid' | 'fan'>('grid');

  const steps = FLOW_POOL.slice(0, capturedCount);

  const snapNext = () => {
    setCapturedCount((c) => (c >= 4 ? 1 : c + 1));
  };

  return (
    <div className="flex flex-col">
      <div className="stage-dot-grid relative flex h-[320px] flex-col items-center justify-between overflow-hidden rounded-[18px] border border-[#e7e5e4] px-5 pt-5 pb-4">
        {/* Top Layout Switcher */}
        <div className="inline-flex items-center gap-1 rounded-full border border-[#e7e5e4] bg-white p-0.5 shadow-xs">
          {([
            { id: 'grid', label: 'Mobbin Grid' },
            { id: 'fan', label: 'Fanned Cover' },
          ] as const).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setBoardView(m.id)}
              className={`press press-compact focus-ring relative z-10 cursor-pointer rounded-full px-3 py-1 font-rounded text-[11.5px] font-bold ${
                boardView === m.id ? 'text-white' : 'text-[#635d58] hover:text-[#1a1817]'
              }`}
            >
              {boardView === m.id && (
                <motion.span
                  layoutId="landing-flow-mode"
                  transition={SPRING_PILL}
                  className="absolute inset-0 -z-10 rounded-full bg-[#1a1817]"
                />
              )}
              {m.label}
            </button>
          ))}
        </div>

        {/* Live Animated Flow Cards Stage */}
        <div className="relative flex h-[156px] w-full items-center justify-center">
          <AnimatePresence mode="popLayout">
            {steps.map((s, idx) => {
              const offset = idx - (steps.length - 1) / 2;
              const isFan = boardView === 'fan';
              const tx = isFan ? offset * 76 : offset * 124;
              const ty = isFan ? Math.abs(offset) * Math.abs(offset) * 10 : 0;
              const rot = isFan ? offset * 8.5 : 0;
              return (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity: 0, scale: 0.78, y: 24 }}
                  animate={{ opacity: 1, x: tx, y: ty, rotate: rot, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.82 }}
                  transition={SPRING_FAN}
                  style={{ zIndex: isFan ? 10 + idx : 1 }}
                  className="absolute w-[112px] rounded-[12px] border border-[#e7e5e4] bg-white p-2 shadow-[0_8px_22px_rgba(26,24,23,0.09)]"
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span
                      className="tabular font-rounded rounded-full px-1.5 py-0.2 text-[9.5px] font-bold text-white"
                      style={{ background: '#1a1817' }}
                    >
                      {s.id}
                    </span>
                    <span className="text-[10px] font-medium text-[#635d58]">{s.name}</span>
                  </div>
                  <div
                    className="flex h-[68px] flex-col justify-between rounded-[7px] p-2"
                    style={{ background: s.soft }}
                  >
                    <div className="h-2 w-2/3 rounded-full" style={{ background: s.accent, opacity: 0.85 }} />
                    <div className="flex gap-1.5">
                      <div className="h-6 flex-1 rounded-[4px] bg-white" />
                      <div className="h-6 flex-1 rounded-[4px] bg-white" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Live Miniature Screeny Dark Shadow DOM Flow Pill */}
        <div className="inline-flex h-11 items-center gap-2.5 rounded-full border border-white/12 bg-[#1a1817] pr-1.5 pl-3.5 text-white shadow-[0_12px_30px_rgba(26,24,23,0.24)]">
          <span className="size-2 rounded-full bg-[#ff4f17] shadow-[0_0_0_3px_rgba(255,79,23,0.28)]" />
          <span className="tabular font-rounded text-[12.5px] font-bold">
            <SlotText value={`${capturedCount} ${capturedCount === 1 ? 'screen' : 'screens'}`} />
          </span>
          <span className="h-4 w-px bg-white/15" />
          <button
            type="button"
            onClick={snapNext}
            className="press press-compact focus-ring inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[#ff4f17] px-3.5 font-rounded text-[12px] font-bold text-white hover:bg-[#ff6636]"
          >
            <Camera className="size-3.5" />
            {capturedCount >= 4 ? 'Replay' : 'Snap step'}
          </button>
        </div>
      </div>

      <p className="font-mono-meta mt-2.5 text-center text-[12px] text-[#928c88]">
        Click “Snap step” · Shadow DOM HUD hides automatically during every frame capture
      </p>
    </div>
  );
};

// =============================================================================
// ARTIFACT 3 · Interactive X.com Frame & Callout Composer
// =============================================================================
const MINI_BACKDROPS = [
  { id: 'cobalt', label: 'Cobalt Mist', bg: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 55%, #E0E7FF 100%)', dark: false },
  { id: 'citrus', label: 'Citrus Glow', bg: 'linear-gradient(135deg, #FFF2E8 0%, #FFDCC7 55%, #FFECD6 100%)', dark: false },
  { id: 'mint', label: 'Mint Glass', bg: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 55%, #E0F2FE 100%)', dark: false },
  { id: 'ink', label: 'Midnight Ink', bg: 'linear-gradient(135deg, #23201E 0%, #141211 100%)', dark: true },
];

export const FrameComposerArtifact: React.FC = () => {
  const [bgIdx, setBgIdx] = useState(0);
  const [urlBar, setUrlBar] = useState(true);
  const [pins, setPins] = useState<Array<{ id: number; x: number; y: number }>>([
    { id: 1, x: 74, y: 38 },
  ]);

  const activeBg = MINI_BACKDROPS[bgIdx];

  const handleDropPin = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.max(12, Math.min(88, ((e.clientY - r.top) / r.height) * 100));
    setPins((prev) => (prev.length >= 4 ? [{ id: 1, x, y }] : [...prev, { id: prev.length + 1, x, y }]));
  };

  return (
    <div className="flex flex-col">
      <div className="stage-dot-grid relative flex h-[320px] flex-col items-center justify-between overflow-hidden rounded-[18px] border border-[#e7e5e4] p-5">
        {/* Live Mini Showcase Canvas */}
        <div
          style={{ background: activeBg.bg }}
          className="flex h-[226px] w-full max-w-[460px] items-center justify-center rounded-[15px] p-5 shadow-[0_8px_24px_rgba(26,24,23,0.08)] transition-[background] duration-200"
        >
          <div
            onClick={handleDropPin}
            title="Click anywhere to drop a callout pin"
            className="relative w-full max-w-[360px] cursor-crosshair overflow-hidden rounded-[11px] bg-white shadow-[0_14px_34px_rgba(26,24,23,0.18)] ring-1 ring-black/8 select-none"
          >
            {urlBar && (
              <div
                className={`flex h-6 items-center justify-between px-2.5 ${
                  activeBg.dark ? 'bg-[#262321] border-b border-white/10' : 'bg-[#fafaf9] border-b border-[#e7e5e4]'
                }`}
              >
                <div className="flex gap-1">
                  <span className="size-1.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-1.5 rounded-full bg-[#febc2e]" />
                  <span className="size-1.5 rounded-full bg-[#28c840]" />
                </div>
                <span className={`font-mono-meta text-[9px] ${activeBg.dark ? 'text-white/60' : 'text-[#928c88]'}`}>
                  screeny.design
                </span>
                <span className="w-6" />
              </div>
            )}

            <div className="p-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-2.5 w-24 rounded-full bg-[#1a1817]/85" />
                  <div className="mt-1.5 h-2 w-36 rounded-full bg-[#d6d3d1]" />
                </div>
                <div className="rounded-full bg-[#155dfc] px-2.5 py-1 font-rounded text-[9.5px] font-bold text-white">
                  Copy PNG
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="h-12 rounded-[7px] bg-[#eff6ff]" />
                <div className="h-12 rounded-[7px] bg-[#f5f3ff]" />
                <div className="h-12 rounded-[7px] bg-[#ecfdf5]" />
              </div>
            </div>

            {pins.map((p) => (
              <motion.span
                key={p.id}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={SPRING_PILL}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                className="tabular font-rounded pointer-events-none absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#ff4f17] text-[11px] font-bold text-white shadow-md"
              >
                {p.id}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Compact Controls Row */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-[#e7e5e4] bg-white px-2 py-1 shadow-xs">
            {MINI_BACKDROPS.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                title={b.label}
                onClick={() => setBgIdx(idx)}
                style={{ background: b.bg }}
                className={`press press-compact focus-ring size-6 cursor-pointer rounded-full border ${
                  bgIdx === idx ? 'border-[#1a1817] ring-2 ring-[#1a1817]/15' : 'border-[#e7e5e4]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setUrlBar((v) => !v)}
            className={`press press-compact focus-ring h-8 cursor-pointer rounded-full px-3 font-rounded text-[12px] font-bold ${
              urlBar ? 'bg-[#1a1817] text-white' : 'bg-white text-[#635d58] ring-1 ring-[#e7e5e4]'
            }`}
          >
            URL Bar
          </button>
        </div>
      </div>

      <p className="font-mono-meta mt-2.5 text-center text-[12px] text-[#928c88]">
        Switch backdrops or click the frame to place numbered callouts
      </p>
    </div>
  );
};

// =============================================================================
// ARTIFACT 4 · Non-Destructive Page Prep (Zap Banners & Privacy Blur)
// =============================================================================
export const PagePrepArtifact: React.FC = () => {
  const [mode, setMode] = useState<'zap' | 'blur'>('zap');
  const [zappedCookie, setZappedCookie] = useState(false);
  const [zappedChat, setZappedChat] = useState(false);
  const [blurredEmail, setBlurredEmail] = useState(false);

  const hasChanges = zappedCookie || zappedChat || blurredEmail;

  return (
    <div className="flex flex-col">
      <div className="stage-dot-grid relative flex h-[320px] flex-col items-center justify-between overflow-hidden rounded-[18px] border border-[#e7e5e4] p-5">
        {/* Interactive Mini Webpage */}
        <div className="relative h-[226px] w-full max-w-[460px] overflow-hidden rounded-[14px] border border-[#e7e5e4] bg-white p-4 shadow-[0_8px_24px_rgba(26,24,23,0.06)]">
          <div className="flex items-center justify-between border-b border-[#f0eeeb] pb-2.5">
            <span className="text-[13px] font-semibold text-[#1a1817]">Workspace Billing</span>
            <button
              type="button"
              onClick={() => setBlurredEmail((v) => !v)}
              className={`press focus-ring cursor-pointer rounded-[7px] px-2 py-0.5 font-mono-meta text-[11.5px] text-[#635d58] transition-[filter,background-color] duration-200 ${
                mode === 'blur' ? 'ring-1 ring-dashed ring-[#6366f1] bg-[#eef2ff]/60' : 'hover:bg-[#f5f5f4]'
              }`}
              style={{ filter: blurredEmail ? 'blur(5px)' : 'none' }}
              title="Click to toggle privacy blur"
            >
              alex@acme.design
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-[10px] bg-[#fafaf9] p-3 ring-1 ring-[#e7e5e4]">
              <div className="text-[11px] text-[#928c88]">Current plan</div>
              <div className="mt-0.5 font-rounded text-[18px] font-bold text-[#1a1817]">Studio Pro</div>
            </div>
            <div className="rounded-[10px] bg-[#fafaf9] p-3 ring-1 ring-[#e7e5e4]">
              <div className="text-[11px] text-[#928c88]">Seats</div>
              <div className="tabular mt-0.5 font-rounded text-[18px] font-bold text-[#1a1817]">12 active</div>
            </div>
          </div>

          {/* Annoying Cookie Banner — click to Zap! */}
          <AnimatePresence>
            {!zappedCookie && (
              <motion.button
                type="button"
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, y: 8 }}
                transition={TRANSITION_UI}
                onClick={() => setZappedCookie(true)}
                className={`press focus-ring absolute right-3 bottom-3 left-3 flex cursor-pointer items-center justify-between rounded-[10px] border px-3 py-2 text-left text-[11.5px] shadow-sm ${
                  mode === 'zap'
                    ? 'border-[#f97316] bg-[#fff7ed] text-[#1a1817]'
                    : 'border-[#e7e5e4] bg-[#fafaf9] text-[#635d58]'
                }`}
              >
                <span>We use 47 cookies to track your session.</span>
                <span className="font-rounded rounded-full bg-[#f97316] px-2 py-0.5 text-[10px] font-bold text-white">
                  Zap
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Floating Chat Bubble — click to Zap! */}
          <AnimatePresence>
            {!zappedChat && (
              <motion.button
                type="button"
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={TRANSITION_UI}
                onClick={() => setZappedChat(true)}
                className="press press-compact focus-ring absolute top-[122px] right-3 flex size-9 cursor-pointer items-center justify-center rounded-full bg-[#155dfc] text-[14px] text-white shadow-md ring-2 ring-white"
                title="Click to zap chat bubble"
              >
                💬
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Mode Toggle Pill */}
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-[#e7e5e4] bg-white p-0.5 shadow-xs">
            <button
              type="button"
              onClick={() => setMode('zap')}
              className={`press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-3 font-rounded text-[12px] font-bold ${
                mode === 'zap' ? 'bg-[#f97316] text-white' : 'text-[#635d58] hover:text-[#1a1817]'
              }`}
            >
              <Zap className="size-3" />
              Zap Hide
            </button>
            <button
              type="button"
              onClick={() => setMode('blur')}
              className={`press press-compact focus-ring inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-3 font-rounded text-[12px] font-bold ${
                mode === 'blur' ? 'bg-[#6366f1] text-white' : 'text-[#635d58] hover:text-[#1a1817]'
              }`}
            >
              <EyeOff className="size-3" />
              Privacy Blur
            </button>
          </div>

          {hasChanges && (
            <button
              type="button"
              onClick={() => {
                setZappedCookie(false);
                setZappedChat(false);
                setBlurredEmail(false);
              }}
              className="press press-compact focus-ring inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 font-rounded text-[11.5px] font-bold text-[#635d58] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]"
            >
              <RotateCcw className="size-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      <p className="font-mono-meta mt-2.5 text-center text-[12px] text-[#928c88]">
        Click the cookie banner, chat bubble, or email · non-destructive with ⌘Z undo
      </p>
    </div>
  );
};
