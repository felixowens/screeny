import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Copy, Download, FolderArchive } from 'lucide-react';
import { ScreenyMascot } from '../design/Mascot';
import { MorphIcon, SlotText } from '../design/SlotText';
import { ProgressiveBlur } from '../design/ProgressiveBlur';
import { PillToast, type ToastData } from '../design/Toast';
import { SPRING_PILL, TRANSITION_UI } from '../design/motion';
import {
  copyCanvasToClipboard,
  exportFlowZip,
  loadImage,
  renderFlowBoardCanvas,
  renderShowcaseCanvas,
  triggerBlobDownload,
} from '../shared/export-canvas';
import {
  DEFAULT_EXPORT_OPTIONS,
  exportOptimizedImage,
  formatBytes,
  type ExportFormat,
  type ExportOptions,
} from '../shared/image-optimize';
import {
  deleteCapture,
  deleteFlow,
  listCaptures,
  listFlows,
  makeId,
  saveCapture,
  saveFlow,
} from '../shared/storage';
import { createDemoCapture, createDemoFlow } from '../shared/demo-data';
import type {
  BlurRect,
  CalloutPin,
  CaptureItem,
  FlowBoardSettings,
  FlowSession,
  FlowStep,
  ShowcaseSettings,
} from '../shared/types';
import { ShowcaseStage } from './ShowcaseStage';
import { FlowBoardStage } from './FlowBoardStage';
import { LibraryView } from './LibraryView';

type StudioTab = 'showcase' | 'flow' | 'library';

const DEFAULT_SHOWCASE: ShowcaseSettings = {
  backdrop: 'cobalt-mist',
  frameStyle: 'browser-url',
  aspect: 'auto',
  padding: 56,
  radius: 14,
  shadow: 70,
  scale: 0.94,
  browserUrl: '',
  caption: 'Captured at 2× with Screeny',
  showCaption: true,
  trimTop: 0,
  trimBottom: 0,
};

const DEFAULT_FLOW_BOARD: FlowBoardSettings = {
  layout: 'mobbin-grid',
  backdrop: 'warm-stone',
  columns: 2,
  gap: 24,
  padding: 44,
  radius: 14,
  showStepBadges: true,
  showCaptions: true,
  showConnectors: true,
  showHeader: true,
  frameStyle: 'hairline-card',
  maxStepHeightRatio: 0.72,
};

const EXPORT_PREFS_KEY = 'screeny_export_opts_v1';

const FORMAT_META: Array<{
  id: ExportFormat;
  short: string;
  label: string;
  note: string;
}> = [
  { id: 'png-compact', short: 'PNG', label: 'Compact PNG', note: '8-bit palette · ~70% smaller .png' },
  { id: 'webp', short: 'WebP', label: 'WebP', note: 'Smallest · ~88% smaller, sharp at 2×' },
  { id: 'png-lossless', short: 'PNG', label: 'Lossless PNG', note: 'RGB24 + Paeth · 0% quality loss' },
  { id: 'jpeg', short: 'JPG', label: 'JPEG', note: 'Universal · best for photo feeds' },
];

function loadSavedExportOptions(): ExportOptions {
  try {
    const raw = localStorage.getItem(EXPORT_PREFS_KEY);
    if (!raw) return DEFAULT_EXPORT_OPTIONS;
    const parsed = JSON.parse(raw) as Partial<ExportOptions>;
    const validFormats: ExportFormat[] = ['png-compact', 'webp', 'png-lossless', 'jpeg'];
    return {
      format: validFormats.includes(parsed.format as ExportFormat)
        ? (parsed.format as ExportFormat)
        : DEFAULT_EXPORT_OPTIONS.format,
      scale: parsed.scale === 1 ? 1 : 2,
      quality:
        typeof parsed.quality === 'number' && parsed.quality >= 0.6 && parsed.quality <= 0.98
          ? parsed.quality
          : DEFAULT_EXPORT_OPTIONS.quality,
    };
  } catch {
    return DEFAULT_EXPORT_OPTIONS;
  }
}

async function fileToDataUrl(file: File): Promise<{ dataUrl: string; width: number; height: number }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
  const img = await loadImage(dataUrl);
  return { dataUrl, width: img.naturalWidth || 1440, height: img.naturalHeight || 900 };
}

export const StudioApp: React.FC = () => {
  const [tab, setTab] = useState<StudioTab>('showcase');
  const [captures, setCaptures] = useState<CaptureItem[]>([]);
  const [flows, setFlows] = useState<FlowSession[]>([]);
  const [activeCapture, setActiveCapture] = useState<CaptureItem | null>(null);
  const [activeFlow, setActiveFlow] = useState<FlowSession | null>(null);

  const [showcaseSettings, setShowcaseSettings] = useState<ShowcaseSettings>(DEFAULT_SHOWCASE);
  const [flowSettings, setFlowSettings] = useState<FlowBoardSettings>(DEFAULT_FLOW_BOARD);
  const [callouts, setCallouts] = useState<CalloutPin[]>([]);
  const [blurRects, setBlurRects] = useState<BlurRect[]>([]);

  const [copyState, setCopyState] = useState<'idle' | 'working' | 'copied'>('idle');
  const [exporting, setExporting] = useState<string | null>(null);
  const [exportOpts, setExportOpts] = useState<ExportOptions>(loadSavedExportOptions);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const [mascotMood, setMascotMood] = useState<'idle' | 'celebrating'>('idle');
  const [toast, setToast] = useState<ToastData | null>(null);

  const updateExportOpts = useCallback((patch: Partial<ExportOptions>) => {
    setExportOpts((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(EXPORT_PREFS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (!exportMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExportMenuOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [exportMenuOpen]);

  const showToast = useCallback((message: string, opts?: Omit<ToastData, 'id' | 'message'>) => {
    const id = `t_${Date.now()}`;
    setToast({ id, message, ...opts });
    window.setTimeout(() => {
      setToast((cur) => (cur?.id === id ? null : cur));
    }, 3200);
  }, []);

  const celebrate = useCallback(() => {
    setMascotMood('celebrating');
    window.setTimeout(() => setMascotMood('idle'), 700);
  }, []);

  // Hydrate captures & flows from IndexedDB (falling back to crisp demo specimens on first launch)
  useEffect(() => {
    let mounted = true;
    (async () => {
      const params = new URLSearchParams(window.location.search);
      const wantedCaptureId = params.get('capture');
      const wantedFlowId = params.get('flow');
      const wantedTab = params.get('tab') as StudioTab | null;

      let savedCaptures = await listCaptures(40);
      let savedFlows = await listFlows(30);
      if (!mounted) return;

      if (savedCaptures.length === 0) {
        const demoCap = createDemoCapture();
        savedCaptures = [demoCap];
      }
      if (savedFlows.length === 0) {
        const demoFlow = createDemoFlow();
        savedFlows = [demoFlow];
      }

      setCaptures(savedCaptures);
      setFlows(savedFlows);

      const initialCap =
        (wantedCaptureId ? savedCaptures.find((c) => c.id === wantedCaptureId) : null) ?? savedCaptures[0];
      const initialFlow =
        (wantedFlowId ? savedFlows.find((f) => f.id === wantedFlowId) : null) ?? savedFlows[0];

      setActiveCapture(initialCap);
      setActiveFlow(initialFlow);
      if (initialCap) {
        setShowcaseSettings((prev) => ({
          ...prev,
          browserUrl: initialCap.hostname,
          caption: `${initialCap.title} · ${initialCap.width}×${initialCap.height}`,
        }));
      }

      if (wantedTab && ['showcase', 'flow', 'library'].includes(wantedTab)) {
        setTab(wantedTab);
      } else if (wantedFlowId) {
        setTab('flow');
      } else {
        setTab('showcase');
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handleImportImage = useCallback(
    async (file: File) => {
      const { dataUrl, width, height } = await fileToDataUrl(file);
      const item: CaptureItem = {
        id: makeId('cap'),
        kind: 'viewport',
        title: file.name.replace(/\.[^.]+$/, '') || 'Imported Screenshot',
        url: 'local://import',
        hostname: 'local',
        width,
        height,
        dpr: 2,
        dataUrl,
        thumbDataUrl: dataUrl,
        createdAt: Date.now(),
      };
      await saveCapture(item);
      setCaptures((prev) => [item, ...prev.filter((c) => c.id !== item.id)]);
      setActiveCapture(item);
      setCallouts([]);
      setBlurRects([]);
      setShowcaseSettings((prev) => ({
        ...prev,
        browserUrl: item.hostname,
        caption: `${item.title} · ${item.width}×${item.height}`,
      }));
      setTab('showcase');
      celebrate();
      showToast('Screenshot imported to Showcase', { tone: 'success' });
    },
    [celebrate, showToast],
  );

  // Global Cmd+V paste image right into Studio!
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            handleImportImage(file);
            return;
          }
        }
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [handleImportImage]);

  const handleAddStepFiles = useCallback(
    async (files: FileList) => {
      if (!activeFlow) return;
      const newSteps: FlowStep[] = [];
      for (const file of Array.from(files)) {
        const { dataUrl, width, height } = await fileToDataUrl(file);
        newSteps.push({
          id: makeId('step'),
          label: file.name.replace(/\.[^.]+$/, '') || 'New Screen',
          url: 'local://import',
          hostname: 'local',
          kind: 'viewport',
          width,
          height,
          dpr: 2,
          dataUrl,
          thumbDataUrl: dataUrl,
          capturedAt: Date.now(),
        });
      }
      const next: FlowSession = {
        ...activeFlow,
        steps: [...activeFlow.steps, ...newSteps],
        updatedAt: Date.now(),
      };
      await saveFlow(next);
      setActiveFlow(next);
      setFlows((prev) => [next, ...prev.filter((f) => f.id !== next.id)]);
      showToast(`Added ${newSteps.length} ${newSteps.length === 1 ? 'screen' : 'screens'} to flow`, {
        tone: 'success',
      });
    },
    [activeFlow, showToast],
  );

  const handleUpdateFlow = useCallback(async (next: FlowSession) => {
    setActiveFlow(next);
    setFlows((prev) => prev.map((f) => (f.id === next.id ? next : f)));
    await saveFlow(next);
  }, []);

  const renderCurrentCanvas = useCallback(async (): Promise<HTMLCanvasElement> => {
    if (tab === 'flow' && activeFlow) {
      return renderFlowBoardCanvas(activeFlow, flowSettings);
    }
    if (activeCapture) {
      return renderShowcaseCanvas(activeCapture, showcaseSettings, callouts, blurRects);
    }
    throw new Error('Nothing selected to export');
  }, [tab, activeFlow, flowSettings, activeCapture, showcaseSettings, callouts, blurRects]);

  const handleCopyPng = async () => {
    if (copyState === 'working') return;
    setCopyState('working');
    try {
      const canvas = await renderCurrentCanvas();
      await copyCanvasToClipboard(canvas);
      setCopyState('copied');
      celebrate();
      showToast('Copied 2× PNG to clipboard', {
        meta: `${canvas.width}×${canvas.height}`,
        tone: 'success',
      });
      window.setTimeout(() => setCopyState('idle'), 1900);
    } catch {
      setCopyState('idle');
      showToast('Clipboard blocked — use Download PNG instead');
    }
  };

  const handleDownloadImage = async (overrideOpts?: ExportOptions) => {
    const opts = overrideOpts ?? exportOpts;
    setExporting('save');
    setExportMenuOpen(false);
    try {
      const canvas = await renderCurrentCanvas();
      const exported = await exportOptimizedImage(canvas, opts);
      const name = (tab === 'flow' ? activeFlow?.title : activeCapture?.title) || 'screeny-capture';
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 42);
      const scaleTag = opts.scale === 2 ? '-2x' : '-1x';
      triggerBlobDownload(exported.blob, `${slug || 'screeny'}${scaleTag}.${exported.ext}`);
      celebrate();
      const fmtLabel = FORMAT_META.find((m) => m.id === opts.format)?.label || 'Image';
      showToast(`Saved ${fmtLabel}`, {
        meta: `${formatBytes(exported.bytes)} · ${exported.width}×${exported.height}`,
        tone: 'success',
      });
    } finally {
      setExporting(null);
    }
  };

  const handleExportZip = async () => {
    if (!activeFlow) return;
    setExporting('zip');
    try {
      const res = await exportFlowZip(activeFlow, flowSettings, exportOpts);
      celebrate();
      showToast('Exported Mobbin ZIP bundle', {
        meta: `${formatBytes(res.totalBytes)} · ${activeFlow.steps.length} screens (.${res.ext})`,
        tone: 'success',
      });
    } finally {
      setExporting(null);
    }
  };

  const activeFormatMeta = FORMAT_META.find((m) => m.id === exportOpts.format) ?? FORMAT_META[0];

  return (
    <div className="min-h-screen bg-white text-[#1a1817]">
      {/* Sticky Agenti-quette Top Bar */}
      <header className="sticky top-0 z-40 flex h-[58px] items-center justify-between bg-white/92 px-5 hairline-b backdrop-blur-md">
        {/* Left: Compact Screeny Buddy + Brand */}
        <button
          type="button"
          onClick={() => setTab('library')}
          className="press focus-ring flex cursor-pointer items-center gap-2.5 rounded-[10px] py-1 pr-2"
        >
          <ScreenyMascot variant="badge" size={30} mood={mascotMood} interactive={false} />
          <span className="text-[16px] font-medium tracking-[-0.03em] text-[#1a1817]">Screeny</span>
        </button>

        {/* Center: Agenti-quette Gliding Segmented Pill Navigation */}
        <nav aria-label="Studio views" className="relative inline-flex items-center gap-1 rounded-[10px] p-0.5">
          {([
            { id: 'showcase', label: 'Showcase' },
            { id: 'flow', label: 'Flow Board', badge: activeFlow?.steps.length },
            { id: 'library', label: 'Library' },
          ] as Array<{ id: StudioTab; label: string; badge?: number }>).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`press press-compact focus-ring relative z-10 inline-flex h-[32px] cursor-pointer items-center gap-1.5 rounded-[8px] px-3 text-[14.5px] tracking-[-0.02em] ${
                  active ? 'font-medium text-[#1a1817]' : 'font-normal text-[#635d58] hover:text-[#1a1817]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="studio-nav-pill"
                    transition={SPRING_PILL}
                    className="absolute inset-0 -z-10 rounded-[8px] bg-[#1a1817]/[0.06]"
                  />
                )}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="tabular font-rounded text-[11.5px] font-bold text-[#928c88]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Primary Export Actions with Blur-Bridged Slot Feedback */}
        <div className="flex items-center gap-2">
          {tab !== 'library' && (
            <>
              {tab === 'flow' && (
                <button
                  type="button"
                  disabled={exporting !== null}
                  onClick={handleExportZip}
                  className="press press-compact focus-ring inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f4] px-3.5 font-rounded text-[13px] font-bold text-[#1a1817] hover:bg-[#e7e5e4] disabled:opacity-60"
                >
                  <FolderArchive className="size-3.5 text-[#7c3aed]" />
                  <SlotText value={exporting === 'zip' ? 'Packing…' : 'Mobbin ZIP'} />
                </button>
              )}

              {/* Split Optimized Export Pill + Anchored Format/Scale Popover */}
              <div ref={exportMenuRef} className="relative flex items-center">
                <div className="inline-flex h-9 items-center overflow-hidden rounded-full bg-[#f5f5f4] ring-1 ring-[#e7e5e4]/70">
                  <button
                    type="button"
                    disabled={exporting !== null}
                    onClick={() => handleDownloadImage()}
                    className="press press-compact focus-ring inline-flex h-full cursor-pointer items-center gap-1.5 pl-3.5 pr-2 font-rounded text-[13px] font-bold text-[#1a1817] hover:bg-[#e7e5e4] disabled:opacity-60"
                  >
                    <Download className="size-3.5 text-[#635d58]" />
                    <SlotText
                      value={
                        exporting === 'save'
                          ? 'Optimizing…'
                          : `${activeFormatMeta.short} ${exportOpts.scale}×`
                      }
                    />
                  </button>
                  <span className="h-4 w-px bg-[#d6d3d1]" />
                  <button
                    type="button"
                    aria-label="Export format and compression options"
                    aria-expanded={exportMenuOpen}
                    disabled={exporting !== null}
                    onClick={() => setExportMenuOpen((v) => !v)}
                    className="press press-compact focus-ring inline-flex h-full cursor-pointer items-center justify-center pr-2.5 pl-1.5 text-[#635d58] hover:bg-[#e7e5e4] hover:text-[#1a1817] disabled:opacity-60"
                  >
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-150 ${
                        exportMenuOpen ? 'rotate-180 text-[#1a1817]' : ''
                      }`}
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {exportMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: -4 }}
                      transition={TRANSITION_UI}
                      style={{ transformOrigin: 'top right' }}
                      className="absolute top-[calc(100%+8px)] right-0 z-50 w-[268px] rounded-[16px] border border-[#e7e5e4] bg-white p-3 shadow-[0_14px_38px_rgba(26,24,23,0.14)]"
                    >
                      <div className="mb-2 flex items-center justify-between px-1">
                        <span className="text-[11.5px] font-medium text-[#635d58]">Export format</span>
                        <span className="font-mono-meta text-[10.5px] text-[#928c88]">Optimized</span>
                      </div>

                      <div className="space-y-1">
                        {FORMAT_META.map((item) => {
                          const selected = exportOpts.format === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => updateExportOpts({ format: item.id })}
                              className={`press press-wide focus-ring flex w-full cursor-pointer items-center justify-between rounded-[10px] px-2.5 py-2 text-left transition-colors ${
                                selected ? 'bg-[#f5f5f4]' : 'hover:bg-[#fafaf9]'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="text-[13px] font-medium text-[#1a1817]">{item.label}</div>
                                <div className="text-[11px] text-[#928c88]">{item.note}</div>
                              </div>
                              {selected && <Check className="size-3.5 shrink-0 text-[#155dfc]" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Resolution toggle */}
                      <div className="mt-3 border-t border-[#f0eeeb] pt-3">
                        <div className="mb-1.5 flex items-center justify-between px-1">
                          <span className="text-[11.5px] font-medium text-[#635d58]">Resolution</span>
                          <span className="font-mono-meta text-[10.5px] text-[#928c88]">
                            {exportOpts.scale === 1 ? '75% fewer px' : 'Retina'}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-1 rounded-[10px] bg-[#f5f5f4] p-0.5">
                          {([2, 1] as const).map((sc) => (
                            <button
                              key={sc}
                              type="button"
                              onClick={() => updateExportOpts({ scale: sc })}
                              className={`press press-compact focus-ring relative z-10 cursor-pointer rounded-[8px] py-1 font-rounded text-[12px] font-bold ${
                                exportOpts.scale === sc ? 'text-[#1a1817]' : 'text-[#635d58] hover:text-[#1a1817]'
                              }`}
                            >
                              {exportOpts.scale === sc && (
                                <motion.span
                                  layoutId="studio-export-scale"
                                  transition={SPRING_PILL}
                                  className="absolute inset-0 -z-10 rounded-[8px] bg-white shadow-xs"
                                />
                              )}
                              {sc === 2 ? '2× Retina' : '1× Web'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Quality slider for WebP / JPEG */}
                      {(exportOpts.format === 'webp' || exportOpts.format === 'jpeg') && (
                        <div className="mt-3 border-t border-[#f0eeeb] pt-3 px-1">
                          <div className="mb-1.5 flex items-center justify-between">
                            <span className="text-[11.5px] font-medium text-[#635d58]">Quality</span>
                            <span className="tabular font-mono-meta text-[11px] font-semibold text-[#1a1817]">
                              {Math.round(exportOpts.quality * 100)}%
                            </span>
                          </div>
                          <input
                            type="range"
                            min={70}
                            max={98}
                            step={2}
                            value={Math.round(exportOpts.quality * 100)}
                            onChange={(e) => updateExportOpts({ quality: Number(e.target.value) / 100 })}
                            aria-label="Export image quality"
                            className="screeny-slider"
                          />
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDownloadImage()}
                        className="press focus-ring mt-3 flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1a1817] font-rounded text-[12.5px] font-bold text-white hover:bg-[#2c2927]"
                      >
                        <Download className="size-3.5" />
                        Save {activeFormatMeta.label} ({exportOpts.scale}×)
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                disabled={copyState === 'working'}
                onClick={handleCopyPng}
                className="press press-compact focus-ring inline-flex h-9 min-w-[110px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1a1817] px-4 font-rounded text-[13px] font-bold text-white shadow-[0_2px_8px_rgba(26,24,23,0.16)] hover:bg-[#2d2927] disabled:opacity-70"
              >
                <MorphIcon iconKey={copyState}>
                  {copyState === 'copied' ? (
                    <Check className="size-3.5 stroke-[2.6] text-[#6ee7b7]" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </MorphIcon>
                <SlotText
                  value={copyState === 'copied' ? 'Copied' : copyState === 'working' ? 'Copying…' : 'Copy PNG'}
                />
              </button>
            </>
          )}
        </div>
      </header>

      {/* Active Studio Surface */}
      <main className="relative">
        <AnimatePresence mode="wait" initial={false}>
          {tab === 'showcase' && activeCapture && (
            <motion.div
              key={`showcase-${activeCapture.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={TRANSITION_UI}
            >
              <ShowcaseStage
                capture={activeCapture}
                settings={showcaseSettings}
                onChangeSettings={(patch) => setShowcaseSettings((prev) => ({ ...prev, ...patch }))}
                callouts={callouts}
                onChangeCallouts={setCallouts}
                blurRects={blurRects}
                onChangeBlurRects={setBlurRects}
                onImportImage={handleImportImage}
              />
            </motion.div>
          )}

          {tab === 'flow' && activeFlow && (
            <motion.div
              key={`flow-${activeFlow.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={TRANSITION_UI}
            >
              <FlowBoardStage
                flow={activeFlow}
                onUpdateFlow={handleUpdateFlow}
                settings={flowSettings}
                onChangeSettings={(patch) => setFlowSettings((prev) => ({ ...prev, ...patch }))}
                onOpenStepInShowcase={(step) => {
                  const asCap: CaptureItem = {
                    id: step.id,
                    kind: step.kind,
                    title: step.label,
                    url: step.url,
                    hostname: step.hostname,
                    width: step.width,
                    height: step.height,
                    dpr: step.dpr,
                    dataUrl: step.dataUrl,
                    thumbDataUrl: step.thumbDataUrl,
                    createdAt: step.capturedAt,
                  };
                  setActiveCapture(asCap);
                  setCallouts([]);
                  setBlurRects([]);
                  setShowcaseSettings((prev) => ({
                    ...prev,
                    browserUrl: step.hostname,
                    caption: `${step.label} · ${step.hostname}`,
                  }));
                  setTab('showcase');
                }}
                onAddStepFiles={handleAddStepFiles}
              />
            </motion.div>
          )}

          {tab === 'library' && (
            <motion.div
              key="library-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={TRANSITION_UI}
              className="relative"
            >
              <LibraryView
                captures={captures}
                flows={flows}
                onSelectCapture={(cap) => {
                  setActiveCapture(cap);
                  setCallouts([]);
                  setBlurRects([]);
                  setShowcaseSettings((prev) => ({
                    ...prev,
                    browserUrl: cap.hostname,
                    caption: `${cap.title} · ${cap.width}×${cap.height}`,
                  }));
                  setTab('showcase');
                }}
                onSelectFlow={(flow) => {
                  setActiveFlow(flow);
                  setTab('flow');
                }}
                onDeleteCapture={async (id) => {
                  await deleteCapture(id);
                  setCaptures((prev) => prev.filter((c) => c.id !== id));
                  showToast('Deleted capture');
                }}
                onDeleteFlow={async (id) => {
                  await deleteFlow(id);
                  setFlows((prev) => prev.filter((f) => f.id !== id));
                  showToast('Deleted flow');
                }}
                onImportImage={handleImportImage}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom 4-layer progressive blur in Library view */}
        {tab === 'library' && (
          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-20">
            <ProgressiveBlur edge="bottom" height={80} />
          </div>
        )}
      </main>

      <PillToast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
};
