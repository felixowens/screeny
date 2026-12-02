import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TRANSITION_UI } from '../design/motion';

// =============================================================================
// 1. WIDE BREAKOUT SPLIT-PANE ARCHITECTURE STEPPER (1/5 -> 5/5)
//    Clean white hairline container breaking wider than the 580px prose spine.
// =============================================================================
interface ArchStep {
  id: 'trigger' | 'prep' | 'capture' | 'stitch' | 'studio';
  title: string;
  body: string;
}

const ARCH_STEPS: ArchStep[] = [
  {
    id: 'trigger',
    title: 'Popup & shortcuts',
    body: 'Press ⌥⇧F or click a capture mode. The popup sends a typed command to the MV3 service worker and gets out of the way.',
  },
  {
    id: 'prep',
    title: 'Active tab DOM prep',
    body: 'Our content script finds the true scroll container, pins sticky navbars on slice 1, and records every temporary style in a ledger.',
  },
  {
    id: 'capture',
    title: 'Compositor capture loop',
    body: 'The background worker scrolls slice by slice, waits two animation frames for paint settle, and calls captureVisibleTab() at 2× DPR.',
  },
  {
    id: 'stitch',
    title: 'OffscreenCanvas stitcher',
    body: 'Integer physical-pixel blits assemble every slice into one lossless PNG while cropping the overlapping bottom tail cleanly.',
  },
  {
    id: 'studio',
    title: 'Local Studio & IndexedDB',
    body: 'Raw 2× captures save straight to IndexedDB on your machine so Studio can frame, annotate, and export PNGs or Mobbin ZIPs.',
  },
];

export const CaptureArchitectureStepper: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const step = ARCH_STEPS[idx];

  const active = (id: ArchStep['id']) => step.id === id;

  const pillClass = (id: ArchStep['id'], interactive = true) =>
    `press press-compact focus-ring rounded-full px-3.5 py-1.5 font-display text-[12.5px] font-medium transition-all duration-200 ${
      interactive ? 'cursor-pointer' : ''
    } ${
      active(id)
        ? 'bg-[#155dfc] text-white shadow-[0_4px_14px_rgba(21,93,252,0.28)]'
        : 'bg-[#eff6ff] text-[#3b82f6] hover:bg-[#dbeafe]'
    }`;

  return (
    <figure className="relative left-1/2 my-10 w-[min(760px,calc(100vw-40px))] -translate-x-1/2">
      <div className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-[#e7e5e4] bg-white shadow-[0_2px_10px_rgba(26,24,23,0.03)] md:grid-cols-12">
        {/* Left narrative stepper column */}
        <div className="flex flex-col justify-between border-b border-[#f0eeeb] p-6 md:col-span-4 md:min-h-[340px] md:border-r md:border-b-0">
          <div>
            <div className="text-[12px] font-medium text-[#155dfc]">Architecture of a capture</div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={TRANSITION_UI}
                className="mt-2.5"
              >
                <h3 className="text-[17px] font-medium tracking-[-0.02em] text-[#1a1817]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#635d58]">{step.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom step counter + circular prev/next */}
          <div className="mt-7 flex items-center justify-between pt-2">
            <span className="tabular font-mono-meta text-[12px] text-[#928c88]">
              {idx + 1}/{ARCH_STEPS.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous architecture step"
                disabled={idx === 0}
                onClick={() => setIdx((v) => Math.max(0, v - 1))}
                className="press press-compact focus-ring flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f4] text-[#1a1817] hover:bg-[#e7e5e4] disabled:cursor-default disabled:opacity-35"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next architecture step"
                disabled={idx === ARCH_STEPS.length - 1}
                onClick={() => setIdx((v) => Math.min(ARCH_STEPS.length - 1, v + 1))}
                className="press press-compact focus-ring flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f4] text-[#1a1817] hover:bg-[#e7e5e4] disabled:cursor-default disabled:opacity-35"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right spacious interactive architecture diagram */}
        <div className="flex items-center justify-center p-6 md:col-span-8">
          <div className="relative w-full max-w-[430px] rounded-[18px] border-[1.75px] border-dashed border-[#2488f5]/65 px-5 pt-9 pb-7">
            {/* Top boundary pill straddling the dashed Chrome MV3 perimeter */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <button
                type="button"
                onClick={() => setIdx(2)}
                className={pillClass('capture')}
              >
                MV3 service worker
              </button>
            </div>

            {/* Primary horizontal flow row: Popup -> Stitcher -> Studio */}
            <div className="mt-4 flex items-center justify-between gap-2">
              <button type="button" onClick={() => setIdx(0)} className={pillClass('trigger')}>
                popup
              </button>

              {/* Connecting arrow 1 */}
              <svg width="48" height="14" viewBox="0 0 48 14" fill="none" className="shrink-0">
                <line
                  x1="2"
                  y1="7"
                  x2="38"
                  y2="7"
                  stroke={active('trigger') || active('capture') ? '#155DFC' : '#BFDBFE'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M36 3.2L43.5 7L36 10.8V3.2Z"
                  fill={active('trigger') || active('capture') ? '#155DFC' : '#BFDBFE'}
                />
              </svg>

              <button type="button" onClick={() => setIdx(3)} className={pillClass('stitch')}>
                stitcher
              </button>

              {/* Connecting arrow 2 */}
              <svg width="48" height="14" viewBox="0 0 48 14" fill="none" className="shrink-0">
                <line
                  x1="2"
                  y1="7"
                  x2="38"
                  y2="7"
                  stroke={active('stitch') || active('studio') ? '#155DFC' : '#BFDBFE'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M36 3.2L43.5 7L36 10.8V3.2Z"
                  fill={active('stitch') || active('studio') ? '#155DFC' : '#BFDBFE'}
                />
              </svg>

              <button type="button" onClick={() => setIdx(4)} className={pillClass('studio')}>
                studio
              </button>
            </div>

            {/* Upward arrow feeding Active Tab DOM Prep into Stitcher */}
            <div className="my-2 flex justify-center">
              <svg width="20" height="46" viewBox="0 0 20 46" fill="none">
                <line
                  x1="10"
                  y1="44"
                  x2="10"
                  y2="10"
                  stroke={active('prep') || active('capture') ? '#155DFC' : '#BFDBFE'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M5.5 11.5L10 3.5L14.5 11.5H5.5Z"
                  fill={active('prep') || active('capture') ? '#155DFC' : '#BFDBFE'}
                />
              </svg>
            </div>

            {/* Bottom supporting subsystems cluster */}
            <div className="flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button type="button" onClick={() => setIdx(1)} className={pillClass('prep')}>
                  DOM scanner
                </button>
                <button type="button" onClick={() => setIdx(1)} className={pillClass('prep')}>
                  sticky ledger
                </button>
                <button type="button" onClick={() => setIdx(4)} className={pillClass('studio')}>
                  IndexedDB
                </button>
              </div>
              <span className="mt-2.5 text-[11.5px] text-[#c3bdbb]">
                click any node or step through locally · 0 cloud hops
              </span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
};

// =============================================================================
// 2. OPEN-AIR ROUNDED-ELBOW FAN-OUT FLOWCHART (NO CARD BOX!)
//    Floats directly on pure white paper between paragraphs.
// =============================================================================
export const ScrollStitchFlowchart: React.FC = () => (
  <figure className="my-10 flex flex-col items-center">
    <svg
      viewBox="0 0 560 238"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[540px] select-none"
      role="img"
      aria-label="Flowchart showing ⌥⇧F splitting into four slices with header pinned on slice 1 and hidden on slices 2 through 4 before rejoining into a single 2x PNG"
    >
      {/* Top node label */}
      <text
        x="280"
        y="20"
        textAnchor="middle"
        fill="#1A1817"
        fontSize="14.5"
        fontWeight="500"
        fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
      >
        press ⌥⇧F
      </text>

      {/* Top vertical stem into horizontal distribution rail */}
      <path
        d="M280 32 V72"
        stroke="#2488F5"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Rounded-elbow fan-out rails to 4 slice columns: x = 76, 212, 348, 484 */}
      <path
        d="M76 98 V82 Q76 72 86 72 H474 Q484 72 484 82 V98"
        stroke="#2488F5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M212 72 V98" stroke="#2488F5" strokeWidth="2" strokeLinecap="round" />
      <path d="M348 72 V98" stroke="#2488F5" strokeWidth="2" strokeLinecap="round" />

      {/* 4 Slice node labels (clean open typography, no heavy boxes) */}
      {[
        { x: 76, title: 'slice 1', sub: '(header on)', accent: true },
        { x: 212, title: 'slice 2', sub: '(header off)', accent: false },
        { x: 348, title: 'slice 3', sub: '(header off)', accent: false },
        { x: 484, title: 'slice 4', sub: '(crop tail)', accent: false },
      ].map((n) => (
        <g key={n.title}>
          <text
            x={n.x}
            y="119"
            textAnchor="middle"
            fill={n.accent ? '#155DFC' : '#1A1817'}
            fontSize="14"
            fontWeight="500"
            fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
          >
            {n.title}
          </text>
          <text
            x={n.x}
            y="135"
            textAnchor="middle"
            fill="#928C88"
            fontSize="11.5"
            fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
          >
            {n.sub}
          </text>
        </g>
      ))}

      {/* Rounded-elbow convergence rails back into single stitched output */}
      <path
        d="M76 146 V162 Q76 172 86 172 H474 Q484 172 484 162 V146"
        stroke="#2488F5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M212 146 V172" stroke="#2488F5" strokeWidth="2" strokeLinecap="round" />
      <path d="M348 146 V172" stroke="#2488F5" strokeWidth="2" strokeLinecap="round" />

      {/* Downward output arrow */}
      <path
        d="M280 172 V202"
        stroke="#2488F5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M274 198 L280 208 L286 198 Z" fill="#2488F5" />

      {/* Bottom outcome label */}
      <text
        x="280"
        y="227"
        textAnchor="middle"
        fill="#1A1817"
        fontSize="14.5"
        fontWeight="500"
        fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
      >
        one clean 2× PNG
      </text>
    </svg>
    <figcaption className="mt-1 text-center text-[12.5px] text-[#928c88]">
      one page, split by viewport height and rejoined without sticky chrome
    </figcaption>
  </figure>
);

// =============================================================================
// 3. OPEN-AIR DASHED-GRID LIFECYCLE CURVE (NO CARD BOX!)
//    Geometric translucent cobalt area chart over a subtle dashed grid.
// =============================================================================
export const CaptureLatencyProfileChart: React.FC = () => {
  const xStops = [48, 164, 280, 396, 512];
  const labels = ['Scan DOM', 'Hide Overlays', '2× Slice Loop', 'Canvas Blit', 'Restore'];

  return (
    <figure className="my-10 flex flex-col items-center">
      <svg
        viewBox="0 0 560 168"
        overflow="visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full max-w-[560px] select-none"
        role="img"
        aria-label="Chart of capture work across five sequential phases peaking during the 2x slice loop"
      >
        {/* Subtle dashed background coordinate grid */}
        {Array.from({ length: 21 }).map((_, i) => {
          const x = 48 + i * 23.2;
          return (
            <line
              key={`vx-${i}`}
              x1={x}
              y1="14"
              x2={x}
              y2="128"
              stroke="#E7E5E4"
              strokeWidth="1"
              strokeDasharray="2.5 2.5"
            />
          );
        })}
        {Array.from({ length: 6 }).map((_, i) => {
          const y = 14 + i * 22.8;
          return (
            <line
              key={`hy-${i}`}
              x1="48"
              y1={y}
              x2="512"
              y2={y}
              stroke="#E7E5E4"
              strokeWidth="1"
              strokeDasharray="2.5 2.5"
            />
          );
        })}

        {/* Translucent cobalt phase profile */}
        <path
          d="M48 128 L164 84 L280 24 L396 78 L512 128 Z"
          fill="#2488F5"
          fillOpacity="0.16"
        />
        <path
          d="M48 128 L164 84 L280 24 L396 78 L512 128 H48 Z"
          stroke="#2488F5"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Crisp phase divider verticals inside the curve */}
        <line x1="164" y1="84" x2="164" y2="128" stroke="#2488F5" strokeWidth="1.5" />
        <line x1="280" y1="24" x2="280" y2="128" stroke="#2488F5" strokeWidth="1.5" />
        <line x1="396" y1="78" x2="396" y2="128" stroke="#2488F5" strokeWidth="1.5" />

        {/* Phase axis labels */}
        {labels.map((label, i) => (
          <text
            key={label}
            x={xStops[i]}
            y="151"
            textAnchor="middle"
            fill="#635D58"
            fontSize="12"
            fontWeight="400"
            fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
          >
            {label}
          </text>
        ))}
      </svg>
      <figcaption className="mt-1 text-center text-[12px] text-[#928c88]">
        where capture latency lives — DOM prep and cleanup stay under 8% of total time
      </figcaption>
    </figure>
  );
};

// =============================================================================
// 4. OPEN-AIR U-BEND PIPELINE FLOWCHART (NO CARD BOX!)
//    Sequential chain of 4 flow-capture stages with crisp rounded cobalt bends.
// =============================================================================
export const FlowPipelineFlowchart: React.FC = () => (
  <figure className="my-10 flex flex-col items-center">
    <svg
      viewBox="0 0 560 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[540px] select-none"
      role="img"
      aria-label="Pipeline diagram from Snap step through Hide HUD, 2x rAF Flush, and captureVisibleTab to Mobbin ZIP"
    >
      {/* Left input & right outcome top labels */}
      <text
        x="62"
        y="22"
        textAnchor="middle"
        fill="#1A1817"
        fontSize="14"
        fontWeight="500"
        fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
      >
        Snap step
      </text>
      <text
        x="498"
        y="22"
        textAnchor="middle"
        fill="#1A1817"
        fontSize="14"
        fontWeight="500"
        fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
      >
        Mobbin ZIP
      </text>

      {/* Left downward rounded elbow into stage 1 */}
      <path
        d="M62 34 V80 Q62 92 74 92 H108"
        stroke="#2488F5"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Horizontal connectors between middle stages */}
      <path d="M210 92 H234" stroke="#2488F5" strokeWidth="2" strokeLinecap="round" />
      <path d="M326 92 H350" stroke="#2488F5" strokeWidth="2" strokeLinecap="round" />

      {/* Right upward rounded elbow with crisp arrowhead into outcome */}
      <path
        d="M452 92 H486 Q498 92 498 80 V40"
        stroke="#2488F5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M492 44 L498 34 L504 44 Z" fill="#2488F5" />

      {/* 3 clean sequential pipeline nodes */}
      {[
        { x: 159, title: 'Hide HUD', sub: '(ShadowRoot)' },
        { x: 280, title: '2× rAF flush', sub: '(~32ms)' },
        { x: 401, title: 'Snap frame', sub: '(2× PNG)' },
      ].map((stage) => (
        <g key={stage.title}>
          <text
            x={stage.x}
            y="95"
            textAnchor="middle"
            fill="#1A1817"
            fontSize="13.5"
            fontWeight="500"
            fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
          >
            {stage.title}
          </text>
          <text
            x={stage.x}
            y="112"
            textAnchor="middle"
            fill="#928C88"
            fontSize="11.5"
            fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
          >
            {stage.sub}
          </text>
        </g>
      ))}
    </svg>
    <figcaption className="mt-1 text-center text-[12.5px] text-[#928c88]">
      each step hands off cleanly so the floating pill never appears in captured pixels
    </figcaption>
  </figure>
);
