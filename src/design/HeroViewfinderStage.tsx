import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ScreenyMascot } from './Mascot';
import { EASE_OUT, SPRING_FAN, TRANSITION_UI } from './motion';

export type HeroPreviewMode = 'idle' | 'full-page' | 'viewport' | 'element' | 'flow';

interface HeroViewfinderStageProps {
  mode: HeroPreviewMode;
  compact?: boolean;
  mood?: 'idle' | 'capturing' | 'celebrating' | 'recording';
  introSnap?: boolean;
  onCameraClick?: () => void;
}

/**
 * Screeny's original signature hero composition:
 * - In idle mode: Sculptural Pocket Camera perched cleanly over a fanned proof-sheet
 *   of miniature crisp UI frames inside a subtle dashed viewfinder frame.
 * - On hovering any capture mode: smoothly morphs into a living micro-storyboard
 *   visually demonstrating THAT exact capture capability (scrolling full-page stitch,
 *   tight viewport crop lock, Figma-style element selection marquee, or Mobbin flow arrows).
 */
export const HeroViewfinderStage: React.FC<HeroViewfinderStageProps> = ({
  mode,
  compact = false,
  mood = 'idle',
  introSnap = false,
  onCameraClick,
}) => {
  const reduced = useReducedMotion();
  const stageH = compact ? 104 : 144;

  return (
    <div
      className="relative flex w-full items-center justify-center overflow-visible"
      style={{ height: stageH }}
    >
      {/* Apply soft two-axis fade mask ONLY to the background proof-sheet (keep active mode demos razor-sharp!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={
          mode === 'idle'
            ? {
                maskImage:
                  'linear-gradient(90deg, transparent 2%, black 16%, black 84%, transparent 98%), linear-gradient(to bottom, black 78%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(90deg, transparent 2%, black 16%, black 84%, transparent 98%), linear-gradient(to bottom, black 78%, transparent 100%)',
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in',
              }
            : undefined
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          {mode === 'idle' && (
            <motion.div
              key="idle-proof-sheet"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={TRANSITION_UI}
              className="relative flex h-full w-full items-center justify-center"
            >
              {/* Subtle dashed viewfinder guide ring behind the fanned proof-sheet */}
              <div
                className="absolute rounded-[18px] border border-dashed border-[#d6d3d1]/90"
                style={{
                  width: compact ? 236 : 364,
                  height: compact ? 74 : 98,
                  transform: 'translateY(-4px)',
                }}
              />

              {/* 4 Crisp Fanned Miniature Product-Screen Proof Cards */}
              {[
                { x: compact ? -86 : -132, y: 10, rot: -14, accent: '#7C3AED', soft: '#F3E8FF', badge: '01' },
                { x: compact ? -46 : -70, y: -6, rot: -6.5, accent: '#155DFC', soft: '#EFF6FF', badge: '02' },
                { x: compact ? 46 : 70, y: -6, rot: 6.5, accent: '#10B981', soft: '#ECFDF5', badge: '03' },
                { x: compact ? 86 : 132, y: 10, rot: 14, accent: '#FF4F17', soft: '#FFF1EB', badge: '04' },
              ].map((card, i) => (
                <motion.div
                  key={card.badge}
                  initial={reduced ? { opacity: 1 } : { x: 0, y: 12, rotate: 0, scale: 0.78, opacity: 0 }}
                  animate={{ x: card.x, y: card.y, rotate: card.rot, scale: 1, opacity: 1 }}
                  transition={{ ...SPRING_FAN, delay: reduced ? 0 : 0.04 + Math.abs(i - 1.5) * 0.045 }}
                  style={{
                    width: compact ? 64 : 84,
                    height: compact ? 46 : 60,
                  }}
                  className="absolute rounded-[10px] border border-[#e7e5e4] bg-white p-1.5 shadow-[0_6px_18px_rgba(26,24,23,0.08)]"
                >
                  <div className="flex items-center gap-0.5 mb-1">
                    <span className="size-1 rounded-full bg-[#e7e5e4]" />
                    <span className="size-1 rounded-full bg-[#e7e5e4]" />
                    <span className="ml-auto font-rounded text-[7px] font-bold" style={{ color: card.accent }}>
                      {card.badge}
                    </span>
                  </div>
                  <div
                    className="h-[58%] w-full rounded-[5px] p-1 flex flex-col justify-between"
                    style={{ background: card.soft }}
                  >
                    <div className="h-1.5 w-2/3 rounded-full" style={{ background: card.accent, opacity: 0.75 }} />
                    <div className="flex gap-1">
                      <div className="h-2.5 flex-1 rounded-[3px] bg-white/90" />
                      <div className="h-2.5 flex-1 rounded-[3px] bg-white/90" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {mode === 'full-page' && (
            <motion.div
              key="mode-full-page"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={TRANSITION_UI}
              className="relative flex items-center justify-center"
            >
              {/* Cobalt viewfinder crop window framing a smoothly scrolling tall page */}
              <div className="relative h-[82px] w-[144px] overflow-hidden rounded-[12px] border-[1.5px] border-[#155DFC] bg-white shadow-[0_8px_24px_rgba(21,93,252,0.14)]">
                <motion.div
                  animate={reduced ? {} : { y: [0, -56, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: EASE_OUT }}
                  className="space-y-1.5 p-2"
                >
                  <div className="h-3 w-full rounded bg-[#155DFC]/15" />
                  <div className="h-7 w-full rounded bg-[#EFF6FF] border border-[#155DFC]/20" />
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-6 rounded bg-[#f5f5f4]" />
                    <div className="h-6 rounded bg-[#f5f5f4]" />
                  </div>
                  <div className="h-6 w-full rounded bg-[#155DFC]/12" />
                  <div className="h-7 w-full rounded bg-[#fafaf9] border border-[#e7e5e4]" />
                </motion.div>
                {/* Crisp scanline indicator */}
                <motion.div
                  animate={reduced ? {} : { y: [8, 72, 8] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: EASE_OUT }}
                  className="absolute inset-x-0 top-0 h-[1.5px] bg-[#155DFC]/75 shadow-[0_0_8px_#155DFC]"
                />
              </div>
              <span className="font-mono-meta absolute -top-2.5 -right-7 rounded-full border border-[#155DFC]/20 bg-[#EFF6FF] px-2 py-0.5 text-[9.5px] font-semibold text-[#155DFC] shadow-xs">
                2× stitch
              </span>
            </motion.div>
          )}

          {mode === 'viewport' && (
            <motion.div
              key="mode-viewport"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={TRANSITION_UI}
              className="relative flex items-center justify-center"
            >
              {/* Single crisp 16:9 viewport frame with locking corner brackets */}
              <div className="relative flex h-[78px] w-[142px] flex-col rounded-[11px] border border-[#e7e5e4] bg-white p-2 shadow-[0_8px_22px_rgba(14,165,233,0.14)]">
                <div className="mb-1.5 flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-1.5 rounded-full bg-[#febc2e]" />
                  <span className="size-1.5 rounded-full bg-[#28c840]" />
                  <span className="ml-auto font-mono-meta text-[8.5px] text-[#0EA5E9]">1440×900</span>
                </div>
                <div className="flex-1 rounded-[6px] bg-[#F0F9FF] p-2 flex items-center justify-center">
                  <div className="h-3 w-20 rounded-full bg-[#0EA5E9]/35" />
                </div>
                {/* Animated crop corner locks */}
                <motion.div
                  initial={reduced ? {} : { scale: 1.16, opacity: 0.4 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={SPRING_FAN}
                  className="pointer-events-none absolute -inset-2 rounded-[14px] border-2 border-[#0EA5E9]/70"
                  style={{
                    maskImage:
                      'linear-gradient(to right, black 16px, transparent 16px, transparent calc(100% - 16px), black calc(100% - 16px))',
                  }}
                />
              </div>
            </motion.div>
          )}

          {mode === 'element' && (
            <motion.div
              key="mode-element"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={TRANSITION_UI}
              className="relative flex items-center justify-center"
            >
              {/* Mini page with a highlighted Figma selection box + dimension pill */}
              <div className="relative grid h-[80px] w-[156px] grid-cols-3 gap-1.5 rounded-[11px] border border-[#e7e5e4] bg-[#fafaf9] p-2">
                <div className="rounded-[6px] bg-white border border-[#e7e5e4]" />
                <div className="relative col-span-2 rounded-[6px] bg-white border-[1.5px] border-dashed border-[#10B981] bg-[#ECFDF5]/60 p-1.5">
                  <div className="h-2 w-12 rounded-full bg-[#10B981]/70" />
                  <div className="mt-1.5 h-2 w-16 rounded-full bg-[#10B981]/30" />
                  {/* 4 Figma corner handle squares */}
                  <span className="absolute -top-1 -left-1 size-2 rounded-[2px] border border-[#10B981] bg-white" />
                  <span className="absolute -top-1 -right-1 size-2 rounded-[2px] border border-[#10B981] bg-white" />
                  <span className="absolute -bottom-1 -left-1 size-2 rounded-[2px] border border-[#10B981] bg-white" />
                  <span className="absolute -bottom-1 -right-1 size-2 rounded-[2px] border border-[#10B981] bg-white" />
                  <span className="font-mono-meta absolute -bottom-5 right-0 rounded-full bg-[#1a1817] px-1.5 py-0.5 text-[8.5px] font-semibold text-white">
                    320×180
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {mode === 'flow' && (
            <motion.div
              key="mode-flow"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={TRANSITION_UI}
              className="relative flex items-center justify-center gap-2"
            >
              {[
                { n: '01', bg: '#F5F3FF', bar: '#7C3AED' },
                { n: '02', bg: '#EFF6FF', bar: '#155DFC' },
                { n: '03', bg: '#ECFDF5', bar: '#10B981' },
              ].map((step, idx) => (
                <React.Fragment key={step.n}>
                  <motion.div
                    initial={reduced ? {} : { opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ ...SPRING_FAN, delay: reduced ? 0 : idx * 0.06 }}
                    className="flex h-[68px] w-[58px] flex-col rounded-[9px] border border-[#e7e5e4] bg-white p-1.5 shadow-sm"
                  >
                    <span className="font-rounded text-[8px] font-bold text-[#928c88]">{step.n}</span>
                    <div className="mt-1 flex-1 rounded-[5px] p-1" style={{ background: step.bg }}>
                      <div className="h-1.5 w-3/4 rounded-full" style={{ background: step.bar, opacity: 0.8 }} />
                    </div>
                  </motion.div>
                  {idx < 2 && (
                    <span className="text-[11px] font-bold text-[#7C3AED]/60">→</span>
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sculptural Interactive Screeny Pocket Camera sitting proud in front when idle */}
      <motion.div
        animate={{
          opacity: mode === 'idle' ? 1 : 0,
          scale: mode === 'idle' ? 1 : 0.88,
          y: mode === 'idle' ? (compact ? 6 : 8) : 14,
        }}
        transition={TRANSITION_UI}
        style={{ pointerEvents: mode === 'idle' ? 'auto' : 'none' }}
        className="relative z-10"
      >
        <ScreenyMascot
          size={compact ? 86 : 122}
          mood={mood}
          introSnap={introSnap}
          onClick={onCameraClick}
        />
      </motion.div>
    </div>
  );
};
