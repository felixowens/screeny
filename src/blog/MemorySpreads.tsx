import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ScreenyMascot } from '../design/Mascot';
import { SPRING_FAN, SPRING_PILL, TRANSITION_UI } from '../design/motion';

// =============================================================================
// 0. BESPOKE HERO ILLUSTRATION (SCREENY OPTICAL IDENTITY × APPEND-ONLY LOG)
//    Ceramic Pocket Camera badge centered over a scrolling ribbon of immutable
//    event log frames with a Cobalt query beam locking onto a past event.
// =============================================================================
export const MemoryHeroIllustration: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-[156px] w-full max-w-[560px] items-center justify-center overflow-hidden select-none">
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
          height="148"
          viewBox="0 0 540 148"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          {/* Continuous append-only timeline spine */}
          <line
            x1="24"
            y1="74"
            x2="516"
            y2="74"
            stroke="#D6D3D1"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />

          {/* Past event log records along left side (symmetrical 15px gap from center badge) */}
          {[
            { x: 72, seq: '0412', hit: false },
            { x: 150, seq: '1042', hit: true },
          ].map((ev) => (
            <g key={ev.seq}>
              <rect
                x={ev.x}
                y="42"
                width="64"
                height="64"
                rx="10"
                fill={ev.hit ? '#EFF6FF' : '#FAFAF9'}
                stroke={ev.hit ? '#155DFC' : '#E7E5E4'}
                strokeWidth={ev.hit ? '1.4' : '1.1'}
              />
              <text
                x={ev.x + 10}
                y="57"
                fill={ev.hit ? '#155DFC' : '#928C88'}
                fontSize="8.5"
                fontWeight={ev.hit ? '600' : '400'}
                fontFamily="'SF Mono', ui-monospace, monospace"
              >
                #{ev.seq}
              </text>
              <rect
                x={ev.x + 10}
                y="65"
                width="44"
                height="4.5"
                rx="2.25"
                fill={ev.hit ? '#155DFC' : '#D6D3D1'}
                fillOpacity={ev.hit ? '0.6' : '0.9'}
              />
              <rect
                x={ev.x + 10}
                y="75"
                width="34"
                height="4.5"
                rx="2.25"
                fill={ev.hit ? '#155DFC' : '#E7E5E4'}
                fillOpacity={ev.hit ? '0.35' : '1'}
              />
              <rect
                x={ev.x + 10}
                y="88"
                width="24"
                height="6"
                rx="3"
                fill={ev.hit ? '#FF4F17' : '#E7E5E4'}
                fillOpacity={ev.hit ? '0.85' : '0.7'}
              />
            </g>
          ))}

          {/* Right side: derived cache + query output plates */}
          {[
            { x: 326, label: 'L1', accent: '#155DFC', soft: '#EFF6FF' },
            { x: 404, label: 'L0', accent: '#FF4F17', soft: '#FFF1EB' },
          ].map((tier) => (
            <g key={tier.label}>
              <rect
                x={tier.x}
                y="44"
                width="64"
                height="60"
                rx="10"
                fill="#FFFFFF"
                stroke={tier.accent}
                strokeOpacity="0.35"
                strokeWidth="1.2"
                strokeDasharray={tier.label === 'L1' ? '3 2.5' : 'none'}
              />
              <rect x={tier.x + 10} y="54" width="20" height="10" rx="5" fill={tier.soft} />
              <text
                x={tier.x + 20}
                y="62"
                textAnchor="middle"
                fill={tier.accent}
                fontSize="8.5"
                fontWeight="600"
                fontFamily="'SF Mono', ui-monospace, monospace"
              >
                {tier.label}
              </text>
              <rect x={tier.x + 10} y="72" width="44" height="5" rx="2.5" fill="#1A1817" fillOpacity="0.18" />
              <rect x={tier.x + 10} y="82" width="32" height="5" rx="2.5" fill="#1A1817" fillOpacity="0.1" />
            </g>
          ))}

          {/* Pointer arc linking matched event #1042 straight to L0 cache */}
          <path
            d="M182 42 C182 10, 436 10, 436 44"
            stroke="#155DFC"
            strokeOpacity="0.45"
            strokeWidth="1.35"
            strokeDasharray="3 3"
          />
          <circle cx="182" cy="42" r="3" fill="#155DFC" />
          <circle cx="436" cy="44" r="3" fill="#FF4F17" />
        </svg>
      </div>

      {/* Center Screeny ceramic badge inside quiet viewfinder frame */}
      <motion.div
        initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={SPRING_FAN}
        className="relative z-10 flex size-[82px] items-center justify-center rounded-[20px] border border-[#e7e5e4] bg-white shadow-[0_10px_28px_rgba(26,24,23,0.08)]"
      >
        <ScreenyMascot variant="badge" size={50} interactive={false} />
      </motion.div>
    </div>
  );
};

// =============================================================================
// SPREAD 1 · WIDE 2-COL MATTE COMPARISON: WRITE-TIME COMPRESSION vs QUERY-TIME
// Shows concrete event loss ("if I'm out early" -> "likes coffee") vs verbatim SQLite log
// =============================================================================
export const CompressionTimingSpread: React.FC = () => (
  <div className="relative left-1/2 my-11 w-[min(820px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[860px]">
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {/* Left: Ingest-Time Extraction (Lossy) */}
      <div className="flex flex-col">
        <div className="mb-3.5 px-1">
          <div className="text-[12.5px] font-medium text-[#928c88]">Write-time compression</div>
          <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.025em] text-[#1a1817]">
            Guess what matters before the query exists.
          </h3>
        </div>

        <div className="flex flex-1 flex-col justify-between rounded-[22px] bg-[#f5f5f4] px-6 pt-6 pb-7">
          <div className="space-y-3">
            {/* Raw remark going in */}
            <div className="rounded-[12px] bg-white px-3.5 py-2.5 ring-1 ring-[#e7e5e4]">
              <div className="font-mono-meta text-[10px] text-[#928c88]">Jan 9, 2023 · raw turn</div>
              <div className="mt-1 text-[12.5px] leading-[1.45] text-[#1a1817]">
                “...still doing <span className="rounded bg-[#fff1eb] px-1 text-[#d93d00]">Blue Bottle</span>{' '}
                <span className="line-through decoration-[#ff4f17]/70 text-[#928c88]">if I’m out early enough</span>”
              </div>
            </div>

            {/* Narrow lossy extraction funnel — clean pill label with zero stroke overlap */}
            <div className="flex flex-col items-center">
              <svg width="200" height="44" viewBox="0 0 200 44" fill="none">
                <path
                  d="M28 2 L84 22 V40 M172 2 L116 22 V40"
                  stroke="#FF4F17"
                  strokeOpacity="0.55"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M96 36 L100 41 L104 36"
                  stroke="#FF4F17"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="52"
                  y="11"
                  width="96"
                  height="18"
                  rx="9"
                  fill="#FFF1EB"
                  stroke="#FF4F17"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                <text
                  x="100"
                  y="23"
                  textAnchor="middle"
                  fill="#D93D00"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="'SF Mono', ui-monospace, monospace"
                >
                  extract facts
                </text>
              </svg>
            </div>

            {/* Flattened vector fact stored */}
            <div className="rounded-[12px] border border-dashed border-[#ff4f17]/40 bg-[#fff5f2] px-3.5 py-2.5">
              <div className="flex items-center justify-between font-mono-meta text-[10px]">
                <span className="text-[#d93d00]">vector store · atomic fact</span>
                <span className="text-[#928c88]">raw dropped</span>
              </div>
              <div className="mt-1 font-mono-meta text-[12px] text-[#1a1817]">
                “User likes coffee”
              </div>
            </div>
          </div>

          <p className="text-balance mt-6 text-center text-[14.5px] leading-[1.45] text-[#635d58]">
            Nuance discarded at ingest <strong className="font-semibold text-[#1a1817]">cannot be recovered</strong> when a specific question lands years later.
          </p>
        </div>
      </div>

      {/* Right: Query-Time Search over Raw Log */}
      <div className="flex flex-col">
        <div className="mb-3.5 px-1">
          <div className="text-[12.5px] font-medium text-[#928c88]">Query-time search</div>
          <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.025em] text-[#1a1817]">
            Keep the log verbatim; filter when asked.
          </h3>
        </div>

        <div className="flex flex-1 flex-col justify-between rounded-[22px] bg-[#f5f5f4] px-6 pt-6 pb-7">
          <div className="space-y-2.5">
            {/* Immutable SQLite event log */}
            <div className="overflow-hidden rounded-[12px] bg-white ring-1 ring-[#e7e5e4]">
              <div className="flex items-center justify-between border-b border-[#f0eeeb] bg-[#fafaf9] px-3 py-1.5 font-mono-meta text-[10px] text-[#928c88]">
                <span>events.sqlite · FTS5</span>
                <span>append-only</span>
              </div>
              <div className="divide-y divide-[#f5f5f4] font-mono-meta text-[10.5px]">
                <div className="flex items-center justify-between px-3 py-2 text-[#928c88]">
                  <span className="truncate">#1041 · Q1 all-hands deck notes…</span>
                </div>
                <div className="flex items-center justify-between bg-[#eff6ff] px-3 py-2 text-[#155dfc]">
                  <span className="truncate font-semibold">#1042 · “still doing blue bottle if out early”</span>
                </div>
                <div className="flex items-center justify-between px-3 py-2 text-[#928c88]">
                  <span className="truncate">#4419 · update Northstar CRM row…</span>
                </div>
              </div>
            </div>

            {/* Query arrow */}
            <div className="flex items-center justify-center gap-1.5 py-0.5 font-mono-meta text-[10px] text-[#155dfc]">
              <span>↑ FTS5(“early” OR “latte”)</span>
              <span>→</span>
              <span className="rounded-full bg-[#155dfc] px-2 py-0.5 font-semibold text-white">
                Blue Bottle
              </span>
            </div>

            {/* Fresh 2026 prompt */}
            <div className="rounded-[12px] bg-white px-3.5 py-2.5 ring-1 ring-[#155dfc]/30">
              <div className="font-mono-meta text-[10px] text-[#155dfc]">Sep 14, 2026 · query time</div>
              <div className="mt-0.5 text-[12.5px] text-[#1a1817]">
                “I’m out early. Order one small latte for pickup.”
              </div>
            </div>
          </div>

          <p className="text-balance mt-6 text-center text-[14.5px] leading-[1.45] text-[#635d58]">
            Searching the raw log defers compression until <strong className="font-semibold text-[#1a1817]">the actual question is known</strong>.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// =============================================================================
// SPREAD 2 · INTERACTIVE BENCHMARKS: DOLPHINBENCH COST/ACCURACY + DREAMING CROSSOVER
// Grounded directly in Hatchery's published numbers (Dec 2026).
// =============================================================================
const DOLPHIN_ROWS = [
  { name: 'Raw logs (SQL + FTS5)', acc: 85.7, cost: 4.73, highlight: true, note: 'Tardigrade · $0 ingest' },
  { name: 'Graphon V1', acc: 84.0, cost: 11.84, highlight: false, note: '2.5× cost · self-reported' },
  { name: 'Mem0', acc: 70.7, cost: 96.21, highlight: false, note: '20× cost · fact vectors' },
  { name: 'Hindsight', acc: 69.5, cost: 84.65, highlight: false, note: '18× cost' },
  { name: 'Honcho', acc: 68.5, cost: 142.85, highlight: false, note: '30× cost' },
  { name: 'Supermemory', acc: 59.2, cost: 345.64, highlight: false, note: '73× cost · temporal graph' },
];

const DREAMING_ROWS = [
  { model: 'Opus 5.5', stateless: 0.422, raw: 0.768, wiki: 0.757, delta: -0.011 },
  { model: 'GPT-6.1 Terra', stateless: 0.282, raw: 0.727, wiki: 0.723, delta: -0.004 },
  { model: 'GPT-6.1 Sol', stateless: 0.368, raw: 0.676, wiki: 0.715, delta: 0.039 },
  { model: 'GPT-6 Luna', stateless: 0.197, raw: 0.442, wiki: 0.560, delta: 0.118 },
  { model: 'Sonnet 5.5', stateless: 0.350, raw: 0.407, wiki: 0.634, delta: 0.227 },
  { model: 'Haiku 5.5', stateless: 0.216, raw: 0.293, wiki: 0.427, delta: 0.134 },
];

export const MemoryBenchmarksSpread: React.FC = () => {
  const [view, setView] = useState<'cost' | 'dreaming'>('cost');

  return (
    <figure className="relative left-1/2 my-11 w-[min(800px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[820px]">
      <div className="rounded-[22px] bg-[#f5f5f4] px-6 pt-6 pb-7 sm:px-8">
        {/* Top Tab Switcher */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-full bg-white p-0.5 ring-1 ring-[#e7e5e4]">
            {([
              { id: 'cost', label: 'DolphinBench (Accuracy vs. Cost)' },
              { id: 'dreaming', label: 'CL-Bench (Dreaming Crossover)' },
            ] as const).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setView(t.id)}
                className={`press press-compact focus-ring relative z-10 cursor-pointer rounded-full px-3 py-1 font-rounded text-[11.5px] font-bold ${
                  view === t.id ? 'text-white' : 'text-[#635d58] hover:text-[#1a1817]'
                }`}
              >
                {view === t.id && (
                  <motion.span
                    layoutId="mem-bench-tab"
                    transition={SPRING_PILL}
                    className="absolute inset-0 -z-10 rounded-full bg-[#1a1817]"
                  />
                )}
                {t.label}
              </button>
            ))}
          </div>

          <span className="font-mono-meta text-[10.5px] text-[#928c88]">
            Source: Hatchery (Dec 2026)
          </span>
        </div>

        {view === 'cost' ? (
          <div className="rounded-[16px] bg-white p-5 ring-1 ring-[#e7e5e4]">
            <div className="mb-3 flex items-center justify-between font-mono-meta text-[10.5px] text-[#928c88]">
              <span>SYSTEM (GPT-5.6 LUNA · 600 TASKS)</span>
              <span>PASS RATE · RUN COST</span>
            </div>

            <div className="space-y-3">
              {DOLPHIN_ROWS.map((row) => (
                <div key={row.name} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2 text-[13px]">
                    <div className="flex items-baseline gap-2">
                      <span className={row.highlight ? 'font-semibold text-[#1a1817]' : 'text-[#635d58]'}>
                        {row.name}
                      </span>
                      <span className="hidden font-mono-meta text-[10.5px] text-[#928c88] sm:inline">
                        {row.note}
                      </span>
                    </div>
                    <div className="tabular font-mono-meta shrink-0 text-[12px]">
                      <span className={row.highlight ? 'font-semibold text-[#155dfc]' : 'text-[#1a1817]'}>
                        {row.acc.toFixed(1)}%
                      </span>
                      <span className="mx-1.5 text-[#d6d3d1]">·</span>
                      <span className={row.highlight ? 'font-semibold text-[#059669]' : 'text-[#928c88]'}>
                        ${row.cost.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#f5f5f4]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${row.acc}%` }}
                      transition={TRANSITION_UI}
                      className={`h-full rounded-full ${row.highlight ? 'bg-[#155dfc]' : 'bg-[#d6d3d1]'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-[16px] bg-white p-5 ring-1 ring-[#e7e5e4]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-meta text-[10.5px] text-[#928c88]">
              <span>40 SQL EPISODES W/ MID-RUN MIGRATION</span>
              <span className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="size-2 rounded-full bg-[#155dfc]" />
                  Raw logs
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="size-2 rounded-full bg-[#ff4f17]" />
                  + Dreaming wiki
                </span>
              </span>
            </div>

            <div className="space-y-3">
              {DREAMING_ROWS.map((row) => {
                const helped = row.delta > 0.04;
                return (
                  <div key={row.model} className="grid grid-cols-12 items-center gap-2">
                    <div className="col-span-4 text-[12.5px] font-medium text-[#1a1817] sm:col-span-3">
                      {row.model}
                    </div>
                    <div className="col-span-5 sm:col-span-6">
                      <div className="space-y-1">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#f5f5f4]">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${row.raw * 100}%` }}
                            transition={TRANSITION_UI}
                            className="h-full rounded-full bg-[#155dfc]"
                          />
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#f5f5f4]">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${row.wiki * 100}%` }}
                            transition={TRANSITION_UI}
                            className="h-full rounded-full bg-[#ff4f17]/75"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-span-3 text-right font-mono-meta text-[11px]">
                      <span
                        className={`tabular inline-block rounded-full px-2 py-0.5 font-semibold ${
                          helped
                            ? 'bg-[#ecfdf5] text-[#059669]'
                            : 'bg-[#f5f5f4] text-[#635d58]'
                        }`}
                      >
                        {row.delta >= 0 ? `+${row.delta.toFixed(3)}` : row.delta.toFixed(3)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <p className="text-balance mt-5 text-center text-[14.5px] leading-[1.45] text-[#635d58]">
          {view === 'cost' ? (
            <>
              Querying raw logs beat specialized vector/graph stacks at <strong className="font-semibold text-[#1a1817]">2.5× to 73× lower cost</strong>—and scaled to 93.8% on GPT-6.1 Sol.
            </>
          ) : (
            <>
              Offline dreaming wikis act as a <strong className="font-semibold text-[#1a1817]">scaffold for smaller models</strong>; on Opus 5.5 and GPT-6.1 Terra, raw logs match or edge them out.
            </>
          )}
        </p>
      </div>
    </figure>
  );
};

// =============================================================================
// SPREAD 3 · INTERACTIVE 3-TIER MEMORY HIERARCHY (L0 CACHE / L1 INDEX / L2 LOG)
// Lets the reader test concrete queries and watch which tier resolves them.
// =============================================================================
type QueryPresetId = 'timezone' | 'migration' | 'exact';

const QUERY_PRESETS: Array<{
  id: QueryPresetId;
  prompt: string;
  tierHit: 'L0' | 'L1' | 'L2';
  hops: string;
  trace: string;
}> = [
  {
    id: 'timezone',
    prompt: '“Book 30m with Morty”',
    tierHit: 'L0',
    hops: '0 hops',
    trace: 'Hits L0 hot cache (Europe/Lisbon · refs #1042, #1187) without touching disk.',
  },
  {
    id: 'migration',
    prompt: '“Electronics price deviation?”',
    tierHit: 'L1',
    hops: '1 hop → L2',
    trace: 'L1 FTS5 index spots items_g2 migration at #67 → reads L2 rows to find prc_v2.',
  },
  {
    id: 'exact',
    prompt: '“Exact error from Tue deploy”',
    tierHit: 'L2',
    hops: 'SQL scan',
    trace: 'Reads verbatim tool stderr straight from L2 SQLite log—zero summary distortion.',
  },
];

export const MemoryHierarchySpread: React.FC = () => {
  const [selectedQuery, setSelectedQuery] = useState<QueryPresetId>('timezone');
  const active = QUERY_PRESETS.find((q) => q.id === selectedQuery) ?? QUERY_PRESETS[0];

  const isTierActive = (tier: 'L0' | 'L1' | 'L2') => {
    if (active.tierHit === 'L0') return tier === 'L0';
    if (active.tierHit === 'L1') return tier === 'L1' || tier === 'L2';
    return tier === 'L2';
  };

  const tiers: Array<{
    id: 'L0' | 'L1' | 'L2';
    title: string;
    latency: string;
    desc: string;
    widthPct: string;
    accent: string;
  }> = [
    {
      id: 'L0',
      title: 'Hot Cache',
      latency: '0 hops · in-context',
      desc: 'Frequently read facts with source event pointers for clean invalidation.',
      widthPct: 'w-full sm:w-[68%]',
      accent: '#FF4F17',
    },
    {
      id: 'L1',
      title: 'Index & Scent',
      latency: '1 hop · FTS5 + episode links',
      desc: 'Disposable summaries & tables that guide search straight to the right range.',
      widthPct: 'w-full sm:w-[84%]',
      accent: '#155DFC',
    },
    {
      id: 'L2',
      title: 'Immutable Event Log',
      latency: 'Lossless SQLite source of truth',
      desc: 'Every raw turn, tool call, and schema change—never overwritten.',
      widthPct: 'w-full',
      accent: '#1A1817',
    },
  ];

  return (
    <figure className="relative left-1/2 my-11 w-[min(800px,calc(100vw-40px))] -translate-x-1/2 xl:w-[780px] 2xl:w-[820px]">
      <div className="rounded-[22px] bg-[#f5f5f4] px-6 pt-6 pb-7 sm:px-8">
        {/* Sample Query Selector Pills */}
        <div className="mb-5 flex flex-wrap items-center justify-center gap-1.5">
          {QUERY_PRESETS.map((q) => {
            const on = q.id === selectedQuery;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setSelectedQuery(q.id)}
                className={`press press-compact focus-ring cursor-pointer rounded-full px-3 py-1 text-[12px] transition-colors ${
                  on
                    ? 'bg-[#1a1817] font-medium text-white'
                    : 'bg-white text-[#635d58] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]'
                }`}
              >
                {q.prompt}
              </button>
            );
          })}
        </div>

        {/* Inverted Pyramid Computer Memory Hierarchy */}
        <div className="flex flex-col items-center gap-2.5">
          {tiers.map((tier) => {
            const lit = isTierActive(tier.id);
            return (
              <div
                key={tier.id}
                className={`${tier.widthPct} rounded-[14px] border bg-white px-4 py-3 transition-all duration-200 ${
                  lit
                    ? 'border-[#1a1817]/25 shadow-[0_6px_20px_rgba(26,24,23,0.07)]'
                    : 'border-[#e7e5e4] opacity-55'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono-meta rounded-full px-2 py-0.5 text-[10.5px] font-semibold text-white"
                      style={{ backgroundColor: lit ? tier.accent : '#A6A09B' }}
                    >
                      {tier.id}
                    </span>
                    <span className="text-[14px] font-semibold tracking-[-0.015em] text-[#1a1817]">
                      {tier.title}
                    </span>
                  </div>
                  <span className="font-mono-meta text-[10.5px] text-[#928c88]">{tier.latency}</span>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#635d58]">{tier.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Trace readout */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="font-mono-meta rounded-full bg-[#1a1817] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
            {active.hops}
          </span>
          <span className="font-mono-meta text-center text-[11.5px] text-[#635d58]">{active.trace}</span>
        </div>

        <p className="text-balance mt-5 text-center text-[14.5px] leading-[1.45] text-[#635d58]">
          The event log is the durable asset; <strong className="font-semibold text-[#1a1817]">caches and summaries are disposable views</strong> built on top.
        </p>
      </div>
    </figure>
  );
};
