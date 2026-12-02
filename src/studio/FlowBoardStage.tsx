import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Expand,
  Grid2x2,
  ImagePlus,
  Layers,
  Rows3,
  Trash2,
  X,
} from 'lucide-react';
import { BACKDROPS } from '../shared/export-canvas';
import { SPRING_FAN, SPRING_PILL, TRANSITION_UI } from '../design/motion';
import type { FlowBoardSettings, FlowLayoutMode, FlowSession, FlowStep } from '../shared/types';

interface FlowBoardStageProps {
  flow: FlowSession;
  onUpdateFlow: (next: FlowSession) => void;
  settings: FlowBoardSettings;
  onChangeSettings: (patch: Partial<FlowBoardSettings>) => void;
  onOpenStepInShowcase: (step: FlowStep) => void;
  onAddStepFiles: (files: FileList) => void;
}

export const FlowBoardStage: React.FC<FlowBoardStageProps> = ({
  flow,
  onUpdateFlow,
  settings,
  onChangeSettings,
  onOpenStepInShowcase,
  onAddStepFiles,
}) => {
  const [inspectStep, setInspectStep] = useState<FlowStep | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const backdropDef = useMemo(
    () => BACKDROPS.find((b) => b.id === settings.backdrop) ?? BACKDROPS[1],
    [settings.backdrop],
  );
  const isDarkBg = Boolean(backdropDef.dark);

  const stageBgStyle = useMemo<React.CSSProperties>(() => {
    if (settings.backdrop === 'dot-grid') {
      return {
        backgroundColor: '#fafaf9',
        backgroundImage: 'radial-gradient(rgba(26,24,23,0.12) 1.1px, transparent 1.1px)',
        backgroundSize: '18px 18px',
      };
    }
    return { background: backdropDef.swatch };
  }, [settings.backdrop, backdropDef]);

  const moveStep = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= flow.steps.length) return;
    const next = [...flow.steps];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onUpdateFlow({ ...flow, steps: next, updatedAt: Date.now() });
  };

  const renameStep = (stepId: string, label: string) => {
    onUpdateFlow({
      ...flow,
      steps: flow.steps.map((s) => (s.id === stepId ? { ...s, label } : s)),
      updatedAt: Date.now(),
    });
  };

  const removeStep = (stepId: string) => {
    if (flow.steps.length <= 1) return;
    onUpdateFlow({
      ...flow,
      steps: flow.steps.filter((s) => s.id !== stepId),
      updatedAt: Date.now(),
    });
  };

  const fanSteps = flow.steps.slice(0, 5);

  return (
    <div className="flex min-h-[calc(100vh-58px)] flex-col lg:flex-row">
      {/* Main Flow Canvas */}
      <div className="stage-dot-grid relative flex flex-1 flex-col items-center overflow-auto px-6 py-8 pb-20">
        {/* Top Layout Switcher Pill */}
        <div className="mb-6 inline-flex items-center gap-1 rounded-full border border-[#e7e5e4] bg-white p-1 shadow-[0_2px_10px_rgba(26,24,23,0.05)]">
          {([
            { id: 'mobbin-grid', label: 'Mobbin Grid', Icon: Grid2x2 },
            { id: 'flow-strip', label: 'X.com Flow Strip', Icon: Rows3 },
            { id: 'fanned-deck', label: 'Fanned Cover', Icon: Layers },
          ] as Array<{ id: FlowLayoutMode; label: string; Icon: React.FC<{ className?: string }> }>).map(
            ({ id, label, Icon }) => {
              const active = settings.layout === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeSettings({ layout: id })}
                  className={`press press-compact focus-ring relative z-10 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3.5 font-rounded text-[12.5px] font-bold ${
                    active ? 'text-white' : 'text-[#635d58] hover:text-[#1a1817]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="flow-layout-pill"
                      transition={SPRING_PILL}
                      className="absolute inset-0 -z-10 rounded-full bg-[#1a1817]"
                    />
                  )}
                  <Icon className="size-3.5" />
                  <span>{label}</span>
                </button>
              );
            },
          )}
        </div>

        {/* Live Composed Flow Board Preview */}
        <div
          style={{
            ...stageBgStyle,
            padding: `${Math.round(settings.padding * 0.68)}px`,
          }}
          className="relative w-full max-w-[1060px] overflow-x-auto rounded-[24px] shadow-[0_1px_2px_rgba(26,24,23,0.05),0_12px_36px_rgba(26,24,23,0.08),0_0_0_1px_rgba(26,24,23,0.08)]"
        >
          {/* Editorial Flow Header */}
          {settings.showHeader && (
            <div className={`mb-6 ${settings.layout === 'fanned-deck' ? 'text-center' : ''}`}>
              <input
                type="text"
                value={flow.title}
                onChange={(e) => onUpdateFlow({ ...flow, title: e.target.value, updatedAt: Date.now() })}
                className={`focus-ring w-full max-w-[440px] rounded-[8px] bg-transparent text-[22px] font-semibold tracking-[-0.025em] outline-none ${
                  settings.layout === 'fanned-deck' ? 'text-center' : ''
                } ${isDarkBg ? 'text-white' : 'text-[#1a1817]'}`}
              />
              <div
                className={`tabular font-mono-meta mt-1 text-[12px] ${
                  isDarkBg ? 'text-white/55' : 'text-[#928c88]'
                }`}
              >
                {flow.steps.length} screens · {flow.steps[0]?.hostname || 'flow'} · Screeny
              </div>
            </div>
          )}

          {/* MODE 3: Agenti-quette Fanned Showcase Deck */}
          {settings.layout === 'fanned-deck' ? (
            <div className="relative mx-auto flex h-[380px] w-full max-w-[880px] items-center justify-center">
              {fanSteps.map((step, i) => {
                const offset = i - (fanSteps.length - 1) / 2;
                const angle = offset * 7.2;
                const tx = offset * (fanSteps.length <= 3 ? 165 : 126);
                const ty = Math.abs(offset) * Math.abs(offset) * 14;
                const scale = 1 - Math.abs(offset) * 0.06;
                const zIndex = 20 - Math.round(Math.abs(offset) * 5);

                return (
                  <motion.div
                    key={step.id}
                    layout
                    initial={{ opacity: 0, scale: 0.84, y: 20 }}
                    animate={{ opacity: 1, x: tx, y: ty, rotate: angle, scale }}
                    whileHover={{ y: ty - 14, scale: scale * 1.04, zIndex: 40 }}
                    transition={SPRING_FAN}
                    onClick={() => setInspectStep(step)}
                    style={{ zIndex }}
                    className="absolute w-[300px] cursor-pointer rounded-[18px] bg-white p-1.5 shadow-[0_14px_38px_rgba(26,24,23,0.18)]"
                  >
                    <div className="img-outline relative aspect-[16/10] overflow-hidden rounded-[13px] bg-[#fafaf9]">
                      <img
                        src={step.dataUrl}
                        alt={step.label}
                        className="h-full w-full object-cover object-top"
                      />
                      {settings.showStepBadges && (
                        <span className="tabular font-rounded absolute top-2.5 left-2.5 inline-flex h-6 items-center rounded-full bg-[#1a1817]/88 px-2 text-[11px] font-bold text-white">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            /* MODE 1 (Mobbin Grid) & MODE 2 (Horizontal X.com Flow Strip) */
            <div
              className={
                settings.layout === 'flow-strip'
                  ? 'flex items-start pb-2'
                  : 'grid items-start'
              }
              style={
                settings.layout === 'mobbin-grid'
                  ? {
                      gridTemplateColumns: `repeat(${settings.columns}, minmax(0, 1fr))`,
                      gap: `${settings.gap}px`,
                    }
                  : { gap: `${settings.showConnectors ? 10 : settings.gap}px` }
              }
            >
              {flow.steps.map((step, i) => (
                <React.Fragment key={step.id}>
                  <motion.div
                    layout
                    transition={TRANSITION_UI}
                    className={`group relative flex flex-col ${
                      settings.layout === 'flow-strip' ? 'w-[280px] shrink-0' : 'w-full'
                    }`}
                  >
                    {/* Card Surface */}
                    <div
                      style={{ borderRadius: `${settings.radius}px` }}
                      className={`relative overflow-hidden bg-white ${
                        settings.frameStyle !== 'none'
                          ? isDarkBg
                            ? 'shadow-[0_10px_28px_rgba(0,0,0,0.45)] ring-1 ring-white/12'
                            : 'shadow-[0_6px_20px_rgba(26,24,23,0.08)] ring-1 ring-black/8'
                          : ''
                      }`}
                    >
                      {settings.frameStyle === 'browser-clean' && (
                        <div
                          className={`flex h-6 items-center gap-1 px-2.5 ${
                            isDarkBg
                              ? 'bg-[#262321] border-b border-white/10'
                              : 'bg-[#fafaf9] border-b border-[#e7e5e4]'
                          }`}
                        >
                          <span className="size-1.5 rounded-full bg-[#ff5f57]" />
                          <span className="size-1.5 rounded-full bg-[#febc2e]" />
                          <span className="size-1.5 rounded-full bg-[#28c840]" />
                        </div>
                      )}

                      <div
                        className="relative overflow-hidden bg-[#fafaf9]"
                        style={{ aspectRatio: `1 / ${Math.min(settings.maxStepHeightRatio, 1.45)}` }}
                      >
                        <img
                          src={step.dataUrl}
                          alt={step.label}
                          className="h-full w-full object-cover object-top"
                        />

                        {/* Step badge */}
                        {settings.showStepBadges && (
                          <span className="tabular font-rounded absolute top-2.5 left-2.5 inline-flex h-6 items-center rounded-full bg-[#1a1817]/88 px-2 text-[11px] font-bold text-white shadow-sm">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        )}

                        {/* Hover quick-actions overlay */}
                        <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1 rounded-full bg-[#1a1817]/88 px-1.5 py-1 opacity-0 backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100">
                          <div className="flex items-center gap-0.5">
                            <button
                              type="button"
                              disabled={i === 0}
                              onClick={() => moveStep(i, -1)}
                              title="Move step left"
                              className="press inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white disabled:opacity-30"
                            >
                              <ArrowLeft className="size-3" />
                            </button>
                            <button
                              type="button"
                              disabled={i === flow.steps.length - 1}
                              onClick={() => moveStep(i, 1)}
                              title="Move step right"
                              className="press inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white disabled:opacity-30"
                            >
                              <ArrowRight className="size-3" />
                            </button>
                          </div>
                          <div className="flex items-center gap-0.5">
                            <button
                              type="button"
                              onClick={() => onOpenStepInShowcase(step)}
                              title="Frame this step in Showcase"
                              className="press inline-flex h-6 cursor-pointer items-center rounded-full bg-white/15 px-2 font-rounded text-[10.5px] font-bold text-white hover:bg-white/25"
                            >
                              Frame
                            </button>
                            <button
                              type="button"
                              onClick={() => setInspectStep(step)}
                              title="Inspect full screen"
                              className="press inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
                            >
                              <Expand className="size-3" />
                            </button>
                            {flow.steps.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeStep(step.id)}
                                title="Remove step"
                                className="press inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-white/70 hover:bg-[#ff5e63]/30 hover:text-[#ff8f92]"
                              >
                                <Trash2 className="size-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Inline editable step caption */}
                    {settings.showCaptions && (
                      <div className="mt-2.5 px-0.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`tabular font-mono-meta text-[11px] ${
                              isDarkBg ? 'text-white/45' : 'text-[#928c88]'
                            }`}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <input
                            type="text"
                            value={step.label}
                            onChange={(e) => renameStep(step.id, e.target.value)}
                            className={`focus-ring min-w-0 flex-1 rounded px-1 text-[13.5px] font-medium tracking-[-0.01em] bg-transparent outline-none ${
                              isDarkBg ? 'text-white' : 'text-[#1a1817]'
                            }`}
                          />
                        </div>
                        <div
                          className={`font-mono-meta pl-6 text-[11px] ${
                            isDarkBg ? 'text-white/40' : 'text-[#928c88]'
                          }`}
                        >
                          {step.hostname}
                        </div>
                      </div>
                    )}
                  </motion.div>

                  {/* Directional Flow Connector */}
                  {settings.layout === 'flow-strip' &&
                    settings.showConnectors &&
                    i < flow.steps.length - 1 && (
                      <div className="flex h-[180px] shrink-0 items-center justify-center px-1">
                        <ChevronRight
                          className={`size-5 ${isDarkBg ? 'text-white/35' : 'text-[#1a1817]/25'}`}
                        />
                      </div>
                    )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Flow Inspector */}
      <aside className="warm-scroll w-full shrink-0 overflow-y-auto bg-white px-5 py-5 hairline-t lg:h-[calc(100vh-58px)] lg:w-[328px] lg:border-t-0 lg:border-l lg:border-[#e7e5e4]">
        <div className="mb-5 flex items-center justify-between pb-4 hairline-b">
          <div>
            <div className="text-[14.5px] font-medium text-[#1a1817]">Flow Board</div>
            <div className="tabular font-mono-meta mt-0.5 text-[11px] text-[#928c88]">
              {flow.steps.length} steps · Mobbin & X.com
            </div>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) onAddStepFiles(e.target.files);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="press press-compact focus-ring inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f4] px-2.5 font-rounded text-[12px] font-bold text-[#635d58] hover:bg-[#e7e5e4] hover:text-[#1a1817]"
          >
            <ImagePlus className="size-3.5" />
            Add PNG
          </button>
        </div>

        {/* Backdrop Swatches */}
        <div className="mb-5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[12px] font-medium text-[#928c88]">Board backdrop</span>
            <span className="font-mono-meta text-[11px] text-[#635d58]">{backdropDef.name}</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {BACKDROPS.map((b) => (
              <button
                key={b.id}
                type="button"
                title={b.name}
                onClick={() => onChangeSettings({ backdrop: b.id })}
                style={{ background: b.swatch }}
                className={`press press-compact focus-ring h-9 cursor-pointer rounded-[10px] border ${
                  settings.backdrop === b.id
                    ? 'border-[#1a1817] ring-2 ring-[#1a1817]/15'
                    : 'border-[#e7e5e4] hover:border-[#a6a09b]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Columns (Mobbin Grid) */}
        {settings.layout === 'mobbin-grid' && (
          <div className="mb-5">
            <span className="mb-2 block text-[12px] font-medium text-[#928c88]">Grid columns</span>
            <div className="grid grid-cols-3 gap-1.5">
              {([2, 3, 4] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => onChangeSettings({ columns: c })}
                  className={`press press-compact focus-ring tabular font-rounded cursor-pointer rounded-[9px] py-1.5 text-[12.5px] font-bold ${
                    settings.columns === c
                      ? 'bg-[#1a1817] text-white'
                      : 'bg-[#f5f5f4] text-[#635d58] hover:bg-[#ecebe9]'
                  }`}
                >
                  {c} cols
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Card Chrome */}
        {settings.layout !== 'fanned-deck' && (
          <div className="mb-5">
            <span className="mb-2 block text-[12px] font-medium text-[#928c88]">Step frame</span>
            <div className="grid grid-cols-3 gap-1.5">
              {([
                { id: 'hairline-card', label: 'Card' },
                { id: 'browser-clean', label: 'Browser' },
                { id: 'none', label: 'Clean' },
              ] as const).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onChangeSettings({ frameStyle: f.id })}
                  className={`press press-compact focus-ring cursor-pointer rounded-[9px] py-1.5 text-[12.5px] font-medium ${
                    settings.frameStyle === f.id
                      ? 'bg-[#1a1817] text-white'
                      : 'bg-[#f5f5f4] text-[#635d58] hover:bg-[#ecebe9]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sliders */}
        <div className="mb-5 space-y-3.5 border-t border-[#e7e5e4] pt-4">
          {[
            {
              label: 'Board padding',
              val: settings.padding,
              display: `${settings.padding}px`,
              min: 16,
              max: 96,
              step: 4,
              onChange: (v: number) => onChangeSettings({ padding: v }),
            },
            {
              label: 'Card spacing',
              val: settings.gap,
              display: `${settings.gap}px`,
              min: 10,
              max: 48,
              step: 2,
              onChange: (v: number) => onChangeSettings({ gap: v }),
            },
            {
              label: 'Corner radius',
              val: settings.radius,
              display: `${settings.radius}px`,
              min: 0,
              max: 24,
              step: 1,
              onChange: (v: number) => onChangeSettings({ radius: v }),
            },
          ].map((s) => (
            <div key={s.label}>
              <div className="mb-1.5 flex items-center justify-between text-[12.5px]">
                <span className="text-[#635d58]">{s.label}</span>
                <span className="tabular font-mono-meta text-[11.5px] text-[#928c88]">{s.display}</span>
              </div>
              <input
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={s.val}
                onChange={(e) => s.onChange(Number(e.target.value))}
                className="screeny-slider"
              />
            </div>
          ))}
        </div>

        {/* Toggles */}
        <div className="space-y-2 border-t border-[#e7e5e4] pt-4">
          {[
            { key: 'showHeader' as const, label: 'Flow title header' },
            { key: 'showStepBadges' as const, label: 'Numbered step pills' },
            { key: 'showCaptions' as const, label: 'Step labels & domains' },
            { key: 'showConnectors' as const, label: 'Directional strip arrows' },
          ].map(({ key, label }) => {
            const on = settings[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => onChangeSettings({ [key]: !on })}
                className="press press-wide focus-ring flex w-full cursor-pointer items-center justify-between rounded-[10px] px-2.5 py-2 text-[13px] text-[#1a1817] hover:bg-[#fafaf9]"
              >
                <span>{label}</span>
                <span
                  className={`inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
                    on ? 'bg-[#1a1817]' : 'bg-[#e7e5e4]'
                  }`}
                >
                  <span
                    className={`size-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                      on ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Lightbox Full-Screen Step Inspector */}
      <AnimatePresence>
        {inspectStep && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setInspectStep(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1817]/75 p-8 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={TRANSITION_UI}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] max-w-[1100px] overflow-hidden rounded-[20px] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 py-3 hairline-b">
                <div>
                  <div className="text-[14px] font-semibold text-[#1a1817]">{inspectStep.label}</div>
                  <div className="font-mono-meta text-[11px] text-[#928c88]">{inspectStep.url}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectStep(null)}
                  className="press press-compact focus-ring inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f4] text-[#635d58] hover:bg-[#e7e5e4] hover:text-[#1a1817]"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="warm-scroll max-h-[76vh] overflow-y-auto p-4 bg-[#fafaf9]">
                <img
                  src={inspectStep.dataUrl}
                  alt={inspectStep.label}
                  className="img-outline mx-auto block max-w-full rounded-[12px]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
