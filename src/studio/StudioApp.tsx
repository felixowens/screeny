import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Download, FolderArchive } from 'lucide-react';
import { ScreenyMascot } from '../design/Mascot';
import { MorphIcon, SlotText } from '../design/SlotText';
import { ProgressiveBlur } from '../design/ProgressiveBlur';
import { PillToast, type ToastData } from '../design/Toast';
import { SPRING_PILL, TRANSITION_UI } from '../design/motion';
import {
  canvasToBlob,
  copyCanvasToClipboard,
  exportFlowZip,
  loadImage,
  renderFlowBoardCanvas,
  renderShowcaseCanvas,
  triggerBlobDownload,
} from '../shared/export-canvas';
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
  const [mascotMood, setMascotMood] = useState<'idle' | 'celebrating'>('idle');
  const [toast, setToast] = useState<ToastData | null>(null);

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

  const handleDownloadPng = async () => {
    setExporting('png');
    try {
      const canvas = await renderCurrentCanvas();
      const blob = await canvasToBlob(canvas, 'image/png');
      const name = (tab === 'flow' ? activeFlow?.title : activeCapture?.title) || 'screeny-capture';
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 42);
      triggerBlobDownload(blob, `${slug || 'screeny'}-2x.png`);
      celebrate();
      showToast('Downloaded crisp PNG', {
        meta: `${canvas.width}×${canvas.height}`,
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
      await exportFlowZip(activeFlow, flowSettings);
      celebrate();
      showToast('Exported Mobbin ZIP bundle', {
        meta: `${activeFlow.steps.length} screens + board`,
        tone: 'success',
      });
    } finally {
      setExporting(null);
    }
  };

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

              <button
                type="button"
                disabled={exporting !== null}
                onClick={handleDownloadPng}
                className="press press-compact focus-ring inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f4] px-3.5 font-rounded text-[13px] font-bold text-[#1a1817] hover:bg-[#e7e5e4] disabled:opacity-60"
              >
                <Download className="size-3.5 text-[#635d58]" />
                <SlotText value={exporting === 'png' ? 'Saving…' : 'PNG'} />
              </button>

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
