import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Clock, Copy } from 'lucide-react';
import { ScreenyMascot } from '../design/Mascot';
import { ProgressiveBlur } from '../design/ProgressiveBlur';
import { MorphIcon, SlotText } from '../design/SlotText';
import {
  CompressionTimingSpread,
  MemoryBenchmarksSpread,
  MemoryHeroIllustration,
  MemoryHierarchySpread,
} from './MemorySpreads';

type SectionId = 'premature' | 'numbers' | 'drift' | 'hierarchy' | 'build';

const TOC_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'premature', label: 'Compressing too early' },
  { id: 'numbers', label: 'What the numbers showed' },
  { id: 'drift', label: 'When summaries rot' },
  { id: 'hierarchy', label: 'A cache, not a brain' },
  { id: 'build', label: 'What I’d build first' },
];

const POST_MARKDOWN = `# The Bitter Lesson for Agent Memory

Why keeping raw event logs and letting models query them beats specialized memory pipelines—and where caches still matter.

Based on Arjun Kumar's benchmark study at Hatchery (https://hatchery.build/blog/the-bitter-lesson-for-agent-memory).

## Compressing too early
Most agent memory stacks (Mem0, Supermemory, custom graph extractors) run an LLM pass on ingest. They distill each turn into atomic facts, embed them, drop the original wording, and inject top-k vector hits later. That forces compression before anyone knows what future query will arrive. Flatten a passing remark like "still doing Blue Bottle if I'm out early enough" into "user likes coffee," and no vector lookup can recover the condition three years later.

## What the numbers showed
Hatchery tested the opposite: zero encoding, zero offline consolidation, just an append-only SQLite event log with FTS5 and read-only SQL tools.
- On DolphinBench (GPT-5.6 Luna), raw logs scored 85.7% for $4.73, ahead of Mem0 (70.7% / $96.21) and Supermemory (59.2% / $345.64). On GPT-6.1 Sol, raw logs hit 93.8% for $36.38, beating bare 500K in-context prompting (91.7% / $309.15).
- Moving from GPT-6 Luna to GPT-6.1 Sol added +6.4 points on BEAM-100K, +9.9 on BEAM-1M, and +13.8 on BEAM-10M because stronger models write better SQL queries.
- Adding a "dreaming" reflection wiki between tasks helped smaller models on CL-Bench (+0.227 on Sonnet 5.5, +0.134 on Haiku 5.5), then disappeared on frontier models (-0.004 on GPT-6.1 Terra, -0.011 on Opus 5.5).

## When summaries rot
During a mid-run SQL schema migration leaving three price columns (prc, prc_usd, prc_v2), a model relying on a reflection wiki guessed wrong across four queries because its notes never recorded the post-migration column for that metric. Searching the raw log landed directly on events around the migration boundary and solved the query in one SELECT.

## A cache, not a brain
Biological brains compress aggressively because wetware cannot store lossless video. Computers have cheap disk. Once an immutable SQLite event log is the source of truth, memory becomes a standard three-tier hierarchy:
- L0 (Hot Cache): Materialized values in context (like timezone) linked to source log IDs for clean invalidation. Zero hops.
- L1 (Index): FTS5 tables and disposable episode summaries that point into the log. One hop.
- L2 (Event Log): Verbatim append-only history, never overwritten.

## What I'd build first
Start with an immutable SQLite event log, FTS5, and a read-only SQL tool. Add an L0 cache only where turn latency actually hurts, and treat every summary or wiki page as a disposable index you can rebuild whenever the next model drops.
`;

export const AgentMemoryApp: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('premature');
  const [showRail, setShowRail] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowRail(window.scrollY > 260);

      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 40;
      if (atBottom) {
        setActiveSection('build');
        return;
      }

      let current: SectionId = 'premature';
      for (const item of TOC_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 180) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(POST_MARKDOWN);
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-[#1a1817]">
      {/* Quiet Floating Left-Margin TOC Rail */}
      <aside
        aria-label="Article sections"
        className={`fixed top-16 left-6 z-30 hidden w-[176px] transition-opacity duration-250 xl:block ${
          showRail ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <a
          href="./index.html"
          className="press focus-ring mb-6 inline-flex items-center gap-1.5 rounded-[7px] py-1 text-[13.5px] text-[#928c88] no-underline hover:text-[#1a1817]"
        >
          <ArrowLeft className="size-3.5" />
          Screeny
        </a>

        <nav className="space-y-1.5">
          {TOC_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`focus-ring block w-full cursor-pointer rounded-[6px] py-1 text-left text-[13.5px] leading-[1.4] transition-colors ${
                  active
                    ? 'font-medium text-[#1a1817]'
                    : 'font-normal text-[#928c88] hover:text-[#635d58]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Centered Editorial Reading Spine */}
      <article className="mx-auto max-w-[628px] px-6 pt-12 pb-36">
        {/* Top Utility Strip */}
        <div className="flex items-center justify-between text-[13.5px] text-[#928c88]">
          <a
            href="./index.html"
            className="press focus-ring inline-flex items-center gap-1.5 rounded-[7px] py-1 text-[#928c88] no-underline hover:text-[#1a1817]"
          >
            <ArrowLeft className="size-3.5" />
            Screeny
          </a>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-[#c3bdbb]" />
              4 min read
            </span>
            <span className="h-3.5 w-px bg-[#e7e5e4]" />
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="press press-compact focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] py-1 text-[#928c88] hover:text-[#1a1817]"
            >
              <MorphIcon iconKey={copiedMd ? 'ok' : 'cp'}>
                {copiedMd ? <Check className="size-3.5 text-[#10b981]" /> : <Copy className="size-3.5" />}
              </MorphIcon>
              <SlotText value={copiedMd ? 'Copied' : 'Copy'} />
            </button>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="mt-7">
          <MemoryHeroIllustration />
        </div>

        {/* Title & Compact Framing Note */}
        <header className="mt-3 text-center">
          <h1 className="text-balance text-[26px] font-medium leading-[1.2] tracking-[-0.03em] text-[#1a1817] sm:text-[30px]">
            The Bitter Lesson for Agent Memory
          </h1>
          <p className="text-pretty mx-auto mt-2.5 max-w-[470px] text-[15.5px] leading-[1.55] text-[#635d58]">
            Why keeping raw event logs and letting models query them beats bespoke memory pipelines—and where caches still matter.
          </p>

          <div className="mt-7 rounded-[16px] bg-[#f5f5f4] px-6 py-4.5 text-[14.5px] leading-[1.6] text-[#635d58]">
            Arjun Kumar at{' '}
            <a
              href="https://hatchery.build/blog/the-bitter-lesson-for-agent-memory"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#1a1817] underline decoration-[#d6d3d1] underline-offset-3 hover:decoration-[#1a1817]"
            >
              Hatchery
            </a>{' '}
            published a 4,400-word benchmark study comparing specialized agent memory stacks against plain SQLite event logs. Here is the short version of what held up, why it lines up with boring database engineering, and what I’d actually ship.
          </div>
        </header>

        <hr className="my-10 border-0 border-t border-[#f0eeeb]" />

        {/* ================= SECTION 1 ================= */}
        <section id="premature" className="scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Most memory stacks compress too early
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            A lot of agent memory products—Mem0, Supermemory, custom entity graphs—do their heaviest work at ingest time. After every turn, an extraction model distills the conversation into atomic facts, embeds them into a vector store, and drops the original phrasing. Later, the harness pulls top-
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1 py-0.5 text-[13.5px] text-[#1a1817]">
              k
            </code>{' '}
            matches and stuffs them into the prompt.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Anyone who has maintained a production data warehouse recognizes the trap immediately: you are forcing lossy compression before you know what future query will show up. If someone mentions in passing in 2023,{' '}
            <em>“still doing Blue Bottle if I’m out early enough,”</em> and your extractor flattens that into{' '}
            <em>“likes coffee,”</em> no embedding similarity score can bring the conditional back three years later when they ask you to order a morning latte.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Hatchery tested the dumbest possible baseline instead: zero extraction, zero offline summarization, just an append-only SQLite event log with{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              FTS5
            </code>{' '}
            full-text search and a read-only SQL tool.
          </p>

          <CompressionTimingSpread />
        </section>

        {/* ================= SECTION 2 ================= */}
        <section id="numbers" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            What the numbers showed
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Across five benchmarks—DolphinBench, LongMemEval V1 and V2, BEAM up to 10M tokens, and Continual Learning Bench—letting the model search its own raw logs beat or matched specialized memory systems for a fraction of the bill. On DolphinBench (GPT-5.6 Luna), raw logs passed{' '}
            <strong className="font-medium text-[#1a1817]">85.7% of tasks for $4.73</strong>, ahead of Mem0 (70.7% for $96.21) and Supermemory (59.2% for $345.64). Stepping up to GPT-6.1 Sol pushed raw logs to 93.8% for $36.38—beating bare 500K in-context prompting (91.7%) at roughly a ninth of the bill ($309.15).
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            The scaling curve is the real point. Upgrading from GPT-6 Luna to GPT-6.1 Sol added +6.4 points at 100K tokens, +9.9 at 1M, and +13.8 at 10M tokens. Stronger models simply write better queries, so a raw-log setup gets better on every frontier release without rewriting an extraction schema.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Even more telling was their “dreaming” experiment—running an offline reflection pass between tasks to maintain a linked markdown wiki. On Continual Learning Bench’s stateful SQL suite, that wiki gave real lifts to smaller models (+0.227 on Sonnet 5.5, +0.134 on Haiku 5.5). On the strongest models, the advantage disappeared completely (-0.004 on GPT-6.1 Terra, -0.011 on Opus 5.5). Offline consolidation acted like training wheels for weaker searchers.
          </p>

          <MemoryBenchmarksSpread />
        </section>

        {/* ================= SECTION 3 ================= */}
        <section id="drift" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Why pre-written summaries rot when reality drifts
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            One trace from their SQL benchmark makes the failure mode concrete. Halfway through the episode, a schema migration leaves an inventory table with three price columns:{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              prc
            </code>
            ,{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              prc_usd
            </code>
            , and{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              prc_v2
            </code>
            . A model leaning on its dreaming wiki burns four queries and still gets the answer wrong because its notes never recorded which column survived for that specific calculation.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            The raw-log run searches{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              “electronics price”
            </code>
            , sees the migration around events 67–68, pulls the verbatim tail after position 76, and answers in one{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              SELECT
            </code>
            . Summaries hold up well for predictable questions. They break quietly the moment a schema, policy, or preference shifts underneath them.
          </p>
        </section>

        {/* ================= SECTION 4 ================= */}
        <section id="hierarchy" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Treat memory like a CPU cache, not a brain
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            That doesn’t mean every user-facing turn should trigger four SQL round-trips. If someone asks to book a 10am meeting, re-scanning a year of transcripts just to confirm they live in Lisbon wastes time and tokens.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Where agent memory design gets overcomplicated is borrowing constraints from biology. Human brains have to compress aggressively because wetware can’t replay lossless footage of last March. Computers don’t have that problem—an agent’s entire multi-year history fits in a few megabytes of SQLite. Once the append-only log stays intact at the bottom, everything above it simplifies into a plain three-tier cache hierarchy:
          </p>

          <MemoryHierarchySpread />
        </section>

        {/* ================= SECTION 5 ================= */}
        <section id="build" className="mt-14 scroll-mt-16">
          <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#1a1817]">
            What I’d actually build first
          </h2>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            If you’re shipping an agent product today, skip the bespoke graph-extraction vendor on day one. Log every turn and tool result verbatim into SQLite, index it with{' '}
            <code className="font-mono-meta rounded bg-[#f5f5f4] px-1.5 py-0.5 text-[13.5px] text-[#1a1817]">
              FTS5
            </code>
            , expose a read-only query tool, and measure where latency actually hurts in real sessions.
          </p>
          <p className="mt-4 text-[16px] leading-[1.8] text-[#635d58]">
            Add a tiny L0 hot cache only for values the agent reads on almost every turn, with explicit pointers back to the source event IDs so contradictions invalidate cleanly. Keep any summaries or wikis strictly disposable—something you can wipe and regenerate the afternoon a better model ships. The immutable log is the durable asset; everything else is just an index.
          </p>

          {/* Quiet Cross-Post & Site Footer Card */}
          <div className="mt-10 rounded-[20px] border border-[#e7e5e4] bg-[#fafaf9] p-5">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <ScreenyMascot variant="badge" size={34} interactive={false} />
                <div className="min-w-0">
                  <div className="text-[14.5px] font-medium tracking-[-0.015em] text-[#1a1817]">
                    More from Screeny Engineering
                  </div>
                  <div className="text-[13px] text-[#635d58]">
                    Read our screenshot pipeline teardown or open Studio.
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href="./blog.html"
                  className="press press-compact focus-ring inline-flex h-9 shrink-0 items-center rounded-full bg-white px-3.5 font-rounded text-[12.5px] font-bold text-[#1a1817] no-underline ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
                >
                  Screenshot Post
                </a>
                <a
                  href="./studio.html?demo=1"
                  className="press press-compact focus-ring inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#1a1817] px-4 font-rounded text-[12.5px] font-bold text-white no-underline hover:bg-[#2c2927]"
                >
                  Open Studio
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </article>

      {/* 4-Layer Progressive Bottom Blur */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-16">
        <ProgressiveBlur edge="bottom" height={64} />
      </div>
    </div>
  );
};
