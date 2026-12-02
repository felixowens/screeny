import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronRight,
  EyeOff,
  Layers,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
  Zap,
} from 'lucide-react';
import { ScreenyMascot } from '../design/Mascot';
import {
  ElementPin,
  FlowPin,
  FullPagePin,
  PrepZapPin,
  StudioPin,
  ViewportPin,
} from '../design/ModeIcons';
import { ProgressiveBlur } from '../design/ProgressiveBlur';
import { SlotText } from '../design/SlotText';
import { SPRING_FAN, SPRING_PILL, TRANSITION_UI } from '../design/motion';
import { isExtensionContext, sendRuntimeMessage, type PopupRuntimeState } from '../shared/messaging';
import { DEFAULT_FLOW_STATE, listCaptures, listFlows } from '../shared/storage';
import { createDemoCapture, createDemoFlow } from '../shared/demo-data';
import type { ActiveFlowState, CaptureItem, FlowSession } from '../shared/types';

type PopupTab = 'capture' | 'recents';

const HERO_ARC = [
  { key: 'prep', angle: -26, x: -102, y: 12, scale: 0.84, opacity: 0.68, Icon: PrepZapPin },
  { key: 'elem', angle: -13, x: -53, y: -4, scale: 0.94, opacity: 0.94, Icon: ElementPin },
  { key: 'full', angle: 0, x: 0, y: -12, scale: 0.98, opacity: 0.98, Icon: FullPagePin },
  { key: 'view', angle: 13, x: 53, y: -4, scale: 0.94, opacity: 0.94, Icon: ViewportPin },
  { key: 'flow', angle: 26, x: 102, y: 12, scale: 0.84, opacity: 0.68, Icon: FlowPin },
];

export const PopupApp: React.FC = () => {
  const reduced = useReducedMotion();
  const [tab, setTab] = useState<PopupTab>('capture');
  const [flowState, setFlowState] = useState<ActiveFlowState>(DEFAULT_FLOW_STATE);
  const [activeHost, setActiveHost] = useState<string>('agentiquette.dev');
  const [hideSticky, setHideSticky] = useState(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [mascotMood, setMascotMood] = useState<'idle' | 'capturing' | 'celebrating' | 'recording'>('idle');
  const [whisperVisible, setWhisperVisible] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [captures, setCaptures] = useState<CaptureItem[]>([]);
  const [flows, setFlows] = useState<FlowSession[]>([]);

  const isDemo = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return !isExtensionContext() || new URLSearchParams(window.location.search).has('demo');
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const state = await sendRuntimeMessage<PopupRuntimeState>({ type: 'GET_STATE' });
        if (!mounted) return;
        if (state?.flowState) {
          setFlowState(state.flowState);
          if (state.flowState.active) setMascotMood('recording');
        }
        if (state?.activeTab?.url) {
          try {
            setActiveHost(new URL(state.activeTab.url).hostname.replace(/^www\./, ''));
          } catch {
            setActiveHost(state.activeTab.title || 'current tab');
          }
        }
      } catch {
        // Ignore in preview
      }

      const [savedCaptures, savedFlows] = await Promise.all([listCaptures(12), listFlows(10)]);
      if (!mounted) return;
      if (savedCaptures.length === 0 && savedFlows.length === 0 && isDemo) {
        setCaptures([createDemoCapture()]);
        setFlows([createDemoFlow()]);
      } else {
        setCaptures(savedCaptures);
        setFlows(savedFlows);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [isDemo]);

  const triggerStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage((cur) => (cur === msg ? null : cur)), 2400);
  };

  const runCapture = async (action: 'full-page' | 'viewport' | 'element' | 'start-flow') => {
    setBusyAction(action);
    setMascotMood('capturing');

    if (isDemo && !isExtensionContext()) {
      await new Promise((r) => setTimeout(r, 420));
      setBusyAction(null);
      setMascotMood('celebrating');
      if (action === 'start-flow') {
        const next: ActiveFlowState = {
          ...flowState,
          active: true,
          flowId: 'demo_flow_onboarding',
          stepsCount: 2,
          lastStepLabel: 'Pricing Tiers',
          recentThumbs: [createDemoFlow().steps[0].dataUrl, createDemoFlow().steps[1].dataUrl],
        };
        setFlowState(next);
        setMascotMood('recording');
        triggerStatus('Flow active · 2 screens snapped');
      } else {
        triggerStatus(
          action === 'full-page'
            ? 'Full page stitched at 2×'
            : action === 'viewport'
              ? 'Viewport snapped at 2×'
              : 'Element picker ready on page',
        );
        window.setTimeout(() => setMascotMood('idle'), 900);
      }
      return;
    }

    try {
      if (action === 'full-page') {
        await sendRuntimeMessage({ type: 'CAPTURE_FULL_PAGE', options: { hideSticky }, openStudio: true });
        window.close();
      } else if (action === 'viewport') {
        await sendRuntimeMessage({ type: 'CAPTURE_VIEWPORT', openStudio: true });
        window.close();
      } else if (action === 'element') {
        await sendRuntimeMessage({ type: 'START_ELEMENT_PICKER' });
        window.close();
      } else if (action === 'start-flow') {
        const res = await sendRuntimeMessage<{ ok: boolean; flowState?: ActiveFlowState }>({
          type: 'START_FLOW',
          title: `${activeHost} flow`,
          captureKind: 'viewport',
        });
        if (res?.flowState) setFlowState(res.flowState);
        window.close();
      }
    } catch (err) {
      setBusyAction(null);
      setMascotMood('idle');
      triggerStatus(err instanceof Error ? err.message : 'Cannot capture this tab');
    }
  };

  const openStudio = async (target?: { captureId?: string; flowId?: string; tab?: 'showcase' | 'flow' | 'library' }) => {
    if (!isExtensionContext()) {
      const qs = new URLSearchParams({ demo: '1' });
      if (target?.tab) qs.set('tab', target.tab);
      window.open(`./studio.html?${qs.toString()}`, '_blank');
      return;
    }
    await sendRuntimeMessage({ type: 'OPEN_STUDIO', target });
    window.close();
  };

  const triggerPrep = async (mode: 'zap' | 'blur') => {
    if (!isExtensionContext()) {
      triggerStatus(mode === 'zap' ? 'Zap mode activated on page' : 'Privacy blur ready on page');
      return;
    }
    await sendRuntimeMessage({ type: 'TOGGLE_PAGE_PREP', mode });
    window.close();
  };

  const resizePreset = async (width: number, height: number, label: string) => {
    if (!isExtensionContext()) {
      triggerStatus(`Resized viewport to ${label} (${width}×${height})`);
      return;
    }
    await sendRuntimeMessage({ type: 'RESIZE_VIEWPORT', width, height });
    triggerStatus(`Viewport set to ${width}×${height}`);
  };

  const handleFlowSnap = async () => {
    if (!isExtensionContext()) {
      setFlowState((prev) => ({ ...prev, stepsCount: prev.stepsCount + 1 }));
      setMascotMood('celebrating');
      window.setTimeout(() => setMascotMood('recording'), 650);
      return;
    }
    const res = await sendRuntimeMessage<{ ok: boolean; flowState?: ActiveFlowState }>({ type: 'FLOW_SNAP_STEP' });
    if (res?.flowState) setFlowState(res.flowState);
    window.close();
  };

  const handleFlowFinish = async () => {
    if (!isExtensionContext()) {
      setFlowState(DEFAULT_FLOW_STATE);
      setMascotMood('celebrating');
      openStudio({ tab: 'flow' });
      return;
    }
    await sendRuntimeMessage({ type: 'FINISH_FLOW', openStudio: true });
    window.close();
  };

  const recentCount = captures.length + flows.length;

  return (
    <div className="relative flex h-[576px] w-[368px] flex-col overflow-hidden bg-white text-[#1a1817]">
      {/* Top Bar — Agenti-quette centered pill navigation */}
      <header className="relative z-20 flex h-[52px] shrink-0 items-center justify-between px-4 hairline-b bg-white/95 backdrop-blur-sm">
        <div className="w-8" />
        <nav aria-label="Popup views" className="relative inline-flex items-center gap-1 rounded-[10px] p-0.5">
          {([
            { id: 'capture', label: 'Capture' },
            { id: 'recents', label: 'Library' },
          ] as const).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`press press-compact focus-ring relative z-10 inline-flex h-[30px] cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 text-[14px] tracking-[-0.02em] ${
                  active ? 'font-medium text-[#1a1817]' : 'font-normal text-[#635d58] hover:text-[#1a1817]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="popup-nav-pill"
                    transition={SPRING_PILL}
                    className="absolute inset-0 -z-10 rounded-[8px] bg-[#1a1817]/[0.06]"
                  />
                )}
                <span>{item.label}</span>
                {item.id === 'recents' && recentCount > 0 && (
                  <span className="tabular font-rounded text-[11px] font-bold text-[#928c88]">{recentCount}</span>
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => openStudio({ tab: 'showcase' })}
          title="Open Screeny Studio"
          className="press press-compact hit-extend focus-ring inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f4] text-[#635d58] hover:bg-[#e7e5e4] hover:text-[#1a1817]"
        >
          <ArrowUpRight className="size-4" />
        </button>
      </header>

      {/* Main Scrollable Surface */}
      <div className="warm-scroll relative flex-1 overflow-y-auto overflow-x-hidden pb-10">
        <AnimatePresence mode="popLayout" initial={false}>
          {tab === 'capture' ? (
            <motion.div
              key="capture-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={TRANSITION_UI}
            >
              {/* Hero Fanned Arc + Interactive Mascot */}
              <section
                className="relative flex flex-col items-center px-4 pt-5 pb-3"
                onMouseEnter={() => setWhisperVisible(true)}
                onMouseLeave={() => setWhisperVisible(false)}
              >
                <div className="relative flex h-[84px] w-full items-center justify-center">
                  {/* Radial edge mask over fanned mode arc */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    style={{
                      maskImage: 'linear-gradient(90deg, transparent 4%, black 22%, black 78%, transparent 96%)',
                      WebkitMaskImage:
                        'linear-gradient(90deg, transparent 4%, black 22%, black 78%, transparent 96%)',
                    }}
                  >
                    {HERO_ARC.map(({ key, angle, x, y, scale, opacity, Icon }, i) => (
                      <motion.div
                        key={key}
                        initial={reduced ? { opacity } : { x: 0, y: 12, rotate: 0, scale: 0.72, opacity: 0 }}
                        animate={{ x, y: y - 10, rotate: angle, scale, opacity }}
                        transition={{ ...SPRING_FAN, delay: reduced ? 0 : 0.04 + Math.abs(i - 2) * 0.04 }}
                        className="absolute"
                      >
                        <div className="rounded-[12px] p-[2px] bg-white shadow-[0_4px_12px_rgba(26,24,23,0.10)]">
                          <Icon size={36} />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Interactive Screeny Mascot sitting proud in front of the arc */}
                  <div className="relative z-10 mt-8">
                    <ScreenyMascot
                      size={52}
                      mood={mascotMood}
                      onClick={() => triggerStatus('Ready to capture at 2× Retina')}
                    />
                  </div>
                </div>

                {/* Title + Whisper / Status slot */}
                <h1 className="mt-1 text-[20px] font-medium tracking-[-0.03em] text-[#1a1817]">Screeny</h1>
                <div className="mt-0.5 flex h-[18px] items-center justify-center text-[12.5px] text-[#635d58]">
                  <SlotText
                    value={
                      statusMessage
                        ? statusMessage
                        : whisperVisible
                          ? 'Every capture opens crisp in Studio'
                          : `Ready on ${activeHost}`
                    }
                  />
                </div>
              </section>

              {/* Active Flow Recording Capsule */}
              <AnimatePresence>
                {flowState.active && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={TRANSITION_UI}
                    className="mx-4 mb-3 rounded-[16px] bg-[#1a1817] p-3 text-white shadow-[0_8px_24px_rgba(26,24,23,0.18)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-block size-2 rounded-full bg-[#ff5a1f] shadow-[0_0_0_3px_rgba(255,90,31,0.28)]" />
                        <span className="font-rounded text-[13px] font-bold">Flow Recording</span>
                      </div>
                      <span className="tabular font-rounded rounded-full bg-white/12 px-2 py-0.5 text-[11.5px] font-bold text-white/90">
                        <SlotText value={`${flowState.stepsCount} ${flowState.stepsCount === 1 ? 'screen' : 'screens'}`} />
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleFlowSnap}
                        className="press focus-ring flex-1 cursor-pointer rounded-full bg-[#ff5a1f] py-1.5 font-rounded text-[12.5px] font-bold text-white hover:bg-[#ff6d38]"
                      >
                        Snap Step
                      </button>
                      <button
                        type="button"
                        onClick={handleFlowFinish}
                        className="press focus-ring flex-1 cursor-pointer rounded-full bg-white py-1.5 font-rounded text-[12.5px] font-bold text-[#1a1817] hover:bg-[#f5f5f4]"
                      >
                        Finish → Studio
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Capture Mode List — Agenti-quette Chapter List craftsmanship */}
              <div className="px-4">
                <div className="flex items-center justify-between pb-1.5 pt-1 hairline-b">
                  <span className="text-[12px] font-medium text-[#928c88]">Capture</span>
                  <button
                    type="button"
                    onClick={() => setHideSticky((v) => !v)}
                    className={`press press-compact focus-ring inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 font-rounded text-[11px] font-semibold ${
                      hideSticky
                        ? 'bg-[#ff5a1f]/10 text-[#d9460f]'
                        : 'bg-[#f5f5f4] text-[#928c88]'
                    }`}
                    title="Automatically hide fixed headers & chat widgets on slices 2..N"
                  >
                    <span className={`size-1.5 rounded-full ${hideSticky ? 'bg-[#ff5a1f]' : 'bg-[#c3bdbb]'}`} />
                    Strip sticky {hideSticky ? 'on' : 'off'}
                  </button>
                </div>

                <div>
                  {[
                    {
                      id: 'full-page' as const,
                      title: 'Full page',
                      desc: 'Scroll & stitch cleanly at 2× DPR',
                      kbd: '⌥⇧F',
                      Icon: FullPagePin,
                    },
                    {
                      id: 'viewport' as const,
                      title: 'Visible viewport',
                      desc: 'Instant crisp frame of current view',
                      kbd: '⌥⇧S',
                      Icon: ViewportPin,
                    },
                    {
                      id: 'element' as const,
                      title: 'Pick element',
                      desc: 'Hover any card, modal or section',
                      kbd: 'Pick',
                      Icon: ElementPin,
                    },
                    {
                      id: 'start-flow' as const,
                      title: 'Record flow',
                      desc: 'Multi-step Mobbin & X flows',
                      kbd: '⌥⇧R',
                      Icon: FlowPin,
                    },
                  ].map(({ id, title, desc, kbd, Icon }, idx) => {
                    const isLoading = busyAction === id;
                    return (
                      <div key={id} className={idx > 0 ? 'border-t border-[#e7e5e4]/80 py-0.5' : 'py-0.5'}>
                        <button
                          type="button"
                          disabled={busyAction !== null}
                          onClick={() => runCapture(id)}
                          className="press press-wide row-hover focus-ring group flex w-full cursor-pointer items-center gap-3 rounded-[12px] px-2 py-2 text-left disabled:opacity-60"
                        >
                          <div className="row-icon shrink-0">
                            <Icon size={34} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[14.5px] font-medium leading-[1.25] tracking-[-0.015em] text-[#1a1817]">
                              {isLoading ? 'Working…' : title}
                            </div>
                            <div className="truncate text-[12.5px] leading-[1.35] text-[#635d58]">{desc}</div>
                          </div>
                          <span className="font-mono-meta rounded-[6px] bg-[#f5f5f4] px-1.5 py-0.5 text-[10.5px] text-[#928c88]">
                            {kbd}
                          </span>
                          <ChevronRight className="row-chevron size-4 shrink-0 text-[#c3bdbb]" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Page Prep & Mobbin Viewport Presets */}
                <div className="mt-3 pt-2.5 hairline-t">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[12px] font-medium text-[#928c88]">Tidy before snapping</span>
                    <span className="font-mono-meta text-[10.5px] text-[#c3bdbb]">non-destructive</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => triggerPrep('zap')}
                      className="press focus-ring flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-[#fafaf9] text-[13px] font-medium text-[#1a1817] ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
                    >
                      <Zap className="size-3.5 text-[#ff5e63]" />
                      Zap banner
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPrep('blur')}
                      className="press focus-ring flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-[#fafaf9] text-[13px] font-medium text-[#1a1817] ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]"
                    >
                      <EyeOff className="size-3.5 text-[#7c3aed]" />
                      Privacy blur
                    </button>
                  </div>
                </div>

                {/* Canonical Mobbin Viewport Sizes */}
                <div className="mt-3 pt-2.5 hairline-t">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[12px] font-medium text-[#928c88]">Mobbin viewport sizes</span>
                    <span className="font-mono-meta text-[10.5px] text-[#c3bdbb]">resize tab</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { label: '1440', sub: 'Desktop', w: 1440, h: 900, Icon: Monitor },
                      { label: '1280', sub: 'Laptop', w: 1280, h: 800, Icon: Tablet },
                      { label: '390', sub: 'Mobile', w: 390, h: 844, Icon: Smartphone },
                    ].map(({ label, sub, w, h, Icon }) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => resizePreset(w, h, sub)}
                        className="press press-compact focus-ring flex cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-[#f5f5f4] px-2 py-2 text-[#1a1817] hover:bg-[#ecebe9]"
                      >
                        <Icon className="size-3.5 text-[#635d58]" />
                        <span className="tabular font-rounded text-[12.5px] font-bold">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="recents-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={TRANSITION_UI}
              className="px-4 pt-3"
            >
              {/* Saved Flows */}
              <div className="mb-4">
                <div className="mb-1.5 flex items-center justify-between pb-1 hairline-b">
                  <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#928c88]">
                    <Layers className="size-3.5" />
                    Product flows
                  </span>
                  <span className="tabular font-mono-meta text-[11px] text-[#c3bdbb]">{flows.length}</span>
                </div>
                {flows.length === 0 ? (
                  <div className="rounded-[12px] bg-[#fafaf9] p-4 text-center text-[13px] text-[#928c88]">
                    No flows recorded yet. Start one from Capture.
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {flows.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => openStudio({ flowId: f.id, tab: 'flow' })}
                        className="press press-wide row-hover focus-ring flex w-full cursor-pointer items-center gap-3 rounded-[12px] p-2 text-left"
                      >
                        <div className="relative flex h-11 w-14 shrink-0 items-center justify-center">
                          {f.steps.slice(0, 2).map((s, idx) => (
                            <img
                              key={s.id}
                              src={s.thumbDataUrl || s.dataUrl}
                              alt=""
                              className="img-outline absolute h-9 w-12 rounded-[6px] border border-white object-cover shadow-sm"
                              style={{
                                transform: idx === 0 ? 'rotate(-5deg) translateX(-3px)' : 'rotate(4deg) translateX(3px)',
                                zIndex: idx + 1,
                              }}
                            />
                          ))}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[14px] font-medium text-[#1a1817]">{f.title}</div>
                          <div className="tabular font-mono-meta text-[11px] text-[#928c88]">
                            {f.steps.length} screens · Mobbin ready
                          </div>
                        </div>
                        <ChevronRight className="row-chevron size-4 text-[#c3bdbb]" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent Single Captures */}
              <div>
                <div className="mb-1.5 flex items-center justify-between pb-1 hairline-b">
                  <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#928c88]">
                    <Sparkles className="size-3.5" />
                    Recent captures
                  </span>
                  <span className="tabular font-mono-meta text-[11px] text-[#c3bdbb]">{captures.length}</span>
                </div>
                {captures.length === 0 ? (
                  <div className="rounded-[12px] bg-[#fafaf9] p-4 text-center text-[13px] text-[#928c88]">
                    Snap a page to inspect & frame it in Studio.
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {captures.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => openStudio({ captureId: c.id, tab: 'showcase' })}
                        className="press press-wide row-hover focus-ring flex w-full cursor-pointer items-center gap-3 rounded-[12px] p-2 text-left"
                      >
                        <img
                          src={c.thumbDataUrl || c.dataUrl}
                          alt=""
                          className="img-outline h-10 w-14 shrink-0 rounded-[7px] object-cover object-top"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[14px] font-medium text-[#1a1817]">{c.title}</div>
                          <div className="tabular font-mono-meta text-[11px] text-[#928c88]">
                            {c.width}×{c.height} · {c.kind}
                          </div>
                        </div>
                        <ChevronRight className="row-chevron size-4 text-[#c3bdbb]" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => openStudio({ tab: 'library' })}
                className="press focus-ring mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#1a1817] py-2.5 font-rounded text-[13px] font-bold text-white hover:bg-[#2c2927]"
              >
                <StudioPin size={20} />
                Open Full Studio
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom 4-step progressive blur edge */}
      <ProgressiveBlur edge="bottom" height={34} />
    </div>
  );
};
