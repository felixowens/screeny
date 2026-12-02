import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight, ImagePlus, Trash2 } from 'lucide-react';
import { ScreenyMascot } from '../design/Mascot';
import { ElementPin, FlowPin, FullPagePin, StudioPin, ViewportPin } from '../design/ModeIcons';
import { SPRING_FAN } from '../design/motion';
import type { CaptureItem, FlowSession } from '../shared/types';

interface LibraryViewProps {
  captures: CaptureItem[];
  flows: FlowSession[];
  onSelectCapture: (cap: CaptureItem) => void;
  onSelectFlow: (flow: FlowSession) => void;
  onDeleteCapture: (id: string) => void;
  onDeleteFlow: (id: string) => void;
  onImportImage: (file: File) => void;
}

const ARC_ITEMS = [
  { key: 's', angle: -24, x: -130, y: 12, scale: 0.85, opacity: 0.68, Icon: StudioPin },
  { key: 'e', angle: -12, x: -66, y: -4, scale: 0.94, opacity: 0.94, Icon: ElementPin },
  { key: 'f', angle: 0, x: 0, y: -14, scale: 0.98, opacity: 0.98, Icon: FullPagePin },
  { key: 'v', angle: 12, x: 66, y: -4, scale: 0.94, opacity: 0.94, Icon: ViewportPin },
  { key: 'fl', angle: 24, x: 130, y: 12, scale: 0.85, opacity: 0.68, Icon: FlowPin },
];

function formatRelative(ts: number): string {
  const diffMin = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  captures,
  flows,
  onSelectCapture,
  onSelectFlow,
  onDeleteCapture,
  onDeleteFlow,
  onImportImage,
}) => {
  const reduced = useReducedMotion();
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div className="mx-auto max-w-[620px] px-6 pt-12 pb-28">
      {/* Editorial Hero inspired directly by agentiquette.dev's home arc + mascot */}
      <section className="flex flex-col items-center pb-10 text-center">
        <div className="relative flex h-[108px] w-full items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 6%, black 24%, black 76%, transparent 94%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 6%, black 24%, black 76%, transparent 94%)',
            }}
          >
            {ARC_ITEMS.map(({ key, angle, x, y, scale, opacity, Icon }, i) => (
              <motion.div
                key={key}
                initial={reduced ? { opacity } : { x: 0, y: 16, rotate: 0, scale: 0.72, opacity: 0 }}
                animate={{ x, y: y - 14, rotate: angle, scale, opacity }}
                transition={{ ...SPRING_FAN, delay: reduced ? 0 : 0.04 + Math.abs(i - 2) * 0.045 }}
                className="absolute"
              >
                <div className="rounded-[15px] bg-white p-[3px] shadow-[0_6px_16px_rgba(26,24,23,0.10)]">
                  <Icon size={44} />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="relative z-10 mt-10">
            <ScreenyMascot size={60} />
          </div>
        </div>

        <h1 className="text-balance mt-3 text-[24px] font-medium leading-[1.2] tracking-[-0.03em] text-[#1a1817]">
          Screeny Library
        </h1>
        <p className="text-pretty mt-2 max-w-[420px] text-[15px] leading-[1.55] text-[#635d58]">
          Your captured pages and multi-step flows, stored locally at full 2× Retina fidelity. Paste any image with{' '}
          <kbd className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[12px] text-[#1a1817]">⌘V</kbd> or
          import below.
        </p>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onImportImage(f);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="press press-compact focus-ring mt-4 inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-[#f5f5f4] px-4 font-rounded text-[13px] font-bold text-[#1a1817] hover:bg-[#e7e5e4]"
        >
          <ImagePlus className="size-4 text-[#635d58]" />
          Import PNG into Studio
        </button>
      </section>

      {/* Flows Section */}
      <section className="mb-10">
        <div className="flex items-center justify-between pb-2.5 hairline-b">
          <h2 className="text-[14px] font-medium text-[#635d58]">Product Flows</h2>
          <span className="tabular font-mono-meta text-[12px] text-[#928c88]">{flows.length}</span>
        </div>

        {flows.length === 0 ? (
          <div className="py-8 text-center text-[14px] text-[#928c88]">
            No flows yet — click the Screeny icon and choose Record Flow.
          </div>
        ) : (
          <div className="divide-y divide-[#e7e5e4]">
            {flows.map((flow) => (
              <div
                key={flow.id}
                onClick={() => onSelectFlow(flow)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectFlow(flow);
                  }
                }}
                className="press press-wide row-hover focus-ring group flex cursor-pointer items-center gap-4 rounded-[12px] px-3 py-4"
              >
                {/* Mini fanned stack */}
                <div className="relative flex h-12 w-16 shrink-0 items-center justify-center">
                  {flow.steps.slice(0, 3).map((step, idx) => (
                    <img
                      key={step.id}
                      src={step.thumbDataUrl || step.dataUrl}
                      alt=""
                      className="img-outline absolute h-10 w-14 rounded-[7px] border-2 border-white object-cover object-top shadow-sm"
                      style={{
                        transform:
                          idx === 0
                            ? 'rotate(-7deg) translateX(-4px)'
                            : idx === 1
                              ? 'rotate(0deg)'
                              : 'rotate(7deg) translateX(4px)',
                        zIndex: idx + 1,
                      }}
                    />
                  ))}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="truncate text-[16px] font-medium tracking-[-0.015em] text-[#1a1817]">
                    {flow.title}
                  </div>
                  <div className="tabular mt-0.5 text-[13.5px] text-[#635d58]">
                    {flow.steps.length} {flow.steps.length === 1 ? 'screen' : 'screens'} · {formatRelative(flow.updatedAt)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteFlow(flow.id);
                  }}
                  title="Delete flow"
                  className="press press-compact focus-ring inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[#c3bdbb] opacity-0 transition-opacity hover:bg-[#e7e5e4] hover:text-[#ff5e63] group-hover:opacity-100"
                >
                  <Trash2 className="size-4" />
                </button>
                <ChevronRight className="row-chevron size-4 shrink-0 text-[#c3bdbb]" />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Single Captures Section */}
      <section>
        <div className="flex items-center justify-between pb-2.5 hairline-b">
          <h2 className="text-[14px] font-medium text-[#635d58]">Single Captures</h2>
          <span className="tabular font-mono-meta text-[12px] text-[#928c88]">{captures.length}</span>
        </div>

        {captures.length === 0 ? (
          <div className="py-8 text-center text-[14px] text-[#928c88]">
            No captures yet — snap any full page, viewport, or component.
          </div>
        ) : (
          <div className="divide-y divide-[#e7e5e4]">
            {captures.map((cap) => (
              <div
                key={cap.id}
                onClick={() => onSelectCapture(cap)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCapture(cap);
                  }
                }}
                className="press press-wide row-hover focus-ring group flex cursor-pointer items-center gap-4 rounded-[12px] px-3 py-4"
              >
                <img
                  src={cap.thumbDataUrl || cap.dataUrl}
                  alt={cap.title}
                  className="img-outline h-11 w-16 shrink-0 rounded-[8px] object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[16px] font-medium tracking-[-0.015em] text-[#1a1817]">
                    {cap.title}
                  </div>
                  <div className="tabular font-mono-meta mt-0.5 text-[12px] text-[#928c88]">
                    {cap.width}×{cap.height} · {cap.kind} · {formatRelative(cap.createdAt)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCapture(cap.id);
                  }}
                  title="Delete capture"
                  className="press press-compact focus-ring inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[#c3bdbb] opacity-0 transition-opacity hover:bg-[#e7e5e4] hover:text-[#ff5e63] group-hover:opacity-100"
                >
                  <Trash2 className="size-4" />
                </button>
                <ChevronRight className="row-chevron size-4 shrink-0 text-[#c3bdbb]" />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
