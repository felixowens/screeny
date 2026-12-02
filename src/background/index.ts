import type {
  ActiveFlowState,
  CaptureItem,
  ContentCommand,
  FlowSession,
  FlowStep,
  RuntimeMessage,
  ScrollMetrics,
} from '../shared/types';
import {
  DEFAULT_FLOW_STATE,
  getActiveFlowState,
  getFlow,
  makeId,
  safeHostname,
  saveCapture,
  saveFlow,
  setActiveFlowState,
} from '../shared/storage';
import { cropElementCapture, processViewportCapture, stitchFullPage, type StitchSlice } from '../shared/stitch';

// Rate-limit guard for chrome.tabs.captureVisibleTab (~2 calls/sec ceiling)
let lastCaptureTimestamp = 0;
const MIN_CAPTURE_INTERVAL_MS = 560;
let isCapturing = false;

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

async function captureVisibleTabSafe(windowId: number): Promise<string> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const elapsed = Date.now() - lastCaptureTimestamp;
    if (elapsed < MIN_CAPTURE_INTERVAL_MS) {
      await sleep(MIN_CAPTURE_INTERVAL_MS - elapsed);
    }
    try {
      lastCaptureTimestamp = Date.now();
      return await chrome.tabs.captureVisibleTab(windowId, { format: 'png' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND') && attempt < 3) {
        await sleep(620);
        continue;
      }
      throw err;
    }
  }
  throw new Error('Could not capture visible tab after retries');
}

async function getActiveTab(explicitTabId?: number): Promise<chrome.tabs.Tab> {
  if (explicitTabId !== undefined) {
    return chrome.tabs.get(explicitTabId);
  }
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) throw new Error('No active tab found');
  return tab;
}

async function ensureContentScript(tabId: number): Promise<void> {
  try {
    await chrome.tabs.sendMessage(tabId, { type: 'PING' } as ContentCommand);
  } catch {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ['content.js'],
    });
  }
}

async function sendToTab<T = { ok: boolean }>(tabId: number, cmd: ContentCommand): Promise<T> {
  await ensureContentScript(tabId);
  return chrome.tabs.sendMessage(tabId, cmd) as Promise<T>;
}

async function openStudioTab(target?: { captureId?: string; flowId?: string; tab?: 'showcase' | 'flow' | 'library' }) {
  const params = new URLSearchParams();
  if (target?.captureId) params.set('capture', target.captureId);
  if (target?.flowId) params.set('flow', target.flowId);
  if (target?.tab) params.set('tab', target.tab);
  const query = params.toString() ? `?${params.toString()}` : '';
  const url = chrome.runtime.getURL(`studio.html${query}`);

  const existing = await chrome.tabs.query({ url: `${chrome.runtime.getURL('studio.html')}*` });
  if (existing[0]?.id) {
    await chrome.tabs.update(existing[0].id, { url, active: true });
    if (existing[0].windowId) {
      await chrome.windows.update(existing[0].windowId, { focused: true });
    }
  } else {
    await chrome.tabs.create({ url });
  }
}

// -----------------------------------------------------------------------------
// Core Capture Pipelines
// -----------------------------------------------------------------------------
async function captureViewportPipeline(tab: chrome.tabs.Tab): Promise<{
  dataUrl: string;
  thumbDataUrl: string;
  width: number;
  height: number;
  title: string;
  url: string;
}> {
  if (!tab.id || tab.windowId === undefined) throw new Error('Invalid tab');
  try {
    await sendToTab(tab.id, { type: 'SET_HUD_HIDDEN', hidden: true });
  } catch {
    // Pages like chrome:// or restricted tabs cannot run content script
  }
  const raw = await captureVisibleTabSafe(tab.windowId);
  try {
    await sendToTab(tab.id, { type: 'SHUTTER_FLASH' });
  } catch {
    // ignore
  }
  const processed = await processViewportCapture(raw);
  return {
    ...processed,
    title: tab.title || safeHostname(tab.url || ''),
    url: tab.url || '',
  };
}

async function captureFullPagePipeline(
  tab: chrome.tabs.Tab,
  hideSticky = true,
): Promise<{
  dataUrl: string;
  thumbDataUrl: string;
  width: number;
  height: number;
  dpr: number;
  title: string;
  url: string;
}> {
  if (!tab.id || tab.windowId === undefined) throw new Error('Invalid tab');
  if (isCapturing) throw new Error('Capture already in progress');
  isCapturing = true;

  try {
    const prep = await sendToTab<{ ok: boolean; metrics?: ScrollMetrics; error?: string }>(tab.id, {
      type: 'PREPARE_FULL_PAGE',
      hideSticky,
    });
    if (!prep.ok || !prep.metrics) {
      throw new Error(prep.error || 'Could not inspect scroll layout on this page');
    }

    const metrics = prep.metrics;
    const stepHeight = Math.max(120, metrics.containerRect.height);
    const maxLogicalHeight = Math.min(metrics.scrollHeight, Math.floor(16384 / Math.max(1, metrics.dpr)));

    // Build exact scroll stops so final slice lands cleanly on bottom
    const stops: number[] = [];
    if (maxLogicalHeight <= stepHeight + 8) {
      stops.push(0);
    } else {
      let y = 0;
      while (y + stepHeight < maxLogicalHeight) {
        stops.push(y);
        y += stepHeight;
      }
      const lastStop = Math.max(0, maxLogicalHeight - stepHeight);
      if (stops.length === 0 || lastStop > stops[stops.length - 1] + 2) {
        stops.push(lastStop);
      }
    }

    const slices: StitchSlice[] = [];
    for (let i = 0; i < stops.length; i++) {
      const scrolled = await sendToTab<{ ok: boolean; actualY: number }>(tab.id, {
        type: 'SCROLL_TO_SLICE',
        y: stops[i],
        sliceIndex: i,
        totalSlices: stops.length,
        hideSticky,
      });

      // Hide HUD completely while grabbing frame
      await sendToTab(tab.id, { type: 'SET_HUD_HIDDEN', hidden: true });
      const dataUrl = await captureVisibleTabSafe(tab.windowId);
      await sendToTab(tab.id, { type: 'SET_HUD_HIDDEN', hidden: false });

      const actualY = scrolled.actualY ?? stops[i];
      // Guard against sites that refuse to scroll further
      if (i > 0 && Math.abs(actualY - slices[slices.length - 1].scrollY) < 2) {
        break;
      }
      slices.push({ dataUrl, scrollY: actualY });
    }

    const actualTotalHeight =
      slices.length === 1
        ? stepHeight
        : Math.min(maxLogicalHeight, slices[slices.length - 1].scrollY + stepHeight);

    const stitched = await stitchFullPage({
      slices,
      viewportWidth: metrics.viewportWidth,
      viewportHeight: metrics.viewportHeight,
      totalHeight: actualTotalHeight,
      dpr: metrics.dpr,
      cropContainer: metrics.isNestedScroller ? metrics.containerRect : null,
    });

    await sendToTab(tab.id, { type: 'FINISH_FULL_PAGE', success: true });
    return {
      ...stitched,
      dpr: metrics.dpr,
      title: metrics.title,
      url: metrics.url,
    };
  } catch (err) {
    try {
      await sendToTab(tab.id, { type: 'FINISH_FULL_PAGE', success: false });
    } catch {
      // ignore
    }
    throw err;
  } finally {
    isCapturing = false;
  }
}

// -----------------------------------------------------------------------------
// Flow Session Management
// -----------------------------------------------------------------------------
async function syncFlowHudToTab(state: ActiveFlowState) {
  if (!state.tabId) return;
  try {
    await sendToTab(state.tabId, { type: 'SYNC_FLOW_HUD', state });
  } catch {
    // Tab may be navigating or on a restricted chrome:// URL
  }
}

async function startFlow(
  tab: chrome.tabs.Tab,
  title?: string,
  captureKind: 'viewport' | 'full-page' = 'viewport',
  autoCapture = false,
): Promise<ActiveFlowState> {
  if (!tab.id) throw new Error('No active tab');
  const flowId = makeId('flow');
  const hostname = safeHostname(tab.url || '');
  const flowTitle = title?.trim() || `${hostname} flow`;
  const now = Date.now();

  const session: FlowSession = {
    id: flowId,
    title: flowTitle,
    createdAt: now,
    updatedAt: now,
    steps: [],
  };
  await saveFlow(session);

  const state: ActiveFlowState = {
    active: true,
    flowId,
    tabId: tab.id,
    title: flowTitle,
    captureKind,
    autoCaptureOnNavigate: autoCapture,
    hideStickyOnFullPage: true,
    stepsCount: 0,
    recentThumbs: [],
    lastStepLabel: '',
  };
  await setActiveFlowState(state);
  await syncFlowHudToTab(state);

  // Immediately capture step 1 so starting a flow feels instant & alive!
  return snapFlowStep(tab.id, captureKind);
}

async function snapFlowStep(
  explicitTabId?: number,
  overrideKind?: 'viewport' | 'full-page',
): Promise<ActiveFlowState> {
  const state = await getActiveFlowState();
  if (!state.active || !state.flowId) {
    throw new Error('No active flow session');
  }
  const tabId = explicitTabId ?? state.tabId ?? undefined;
  const tab = await getActiveTab(tabId);
  const kind = overrideKind ?? state.captureKind;

  const snap =
    kind === 'full-page'
      ? await captureFullPagePipeline(tab, state.hideStickyOnFullPage)
      : { ...(await captureViewportPipeline(tab)), dpr: 2 };

  const flow = await getFlow(state.flowId);
  if (!flow) throw new Error('Flow record not found');

  const stepNum = flow.steps.length + 1;
  const cleanTitle = (snap.title || safeHostname(snap.url)).split('—')[0].split('|')[0].trim().slice(0, 36);
  const step: FlowStep = {
    id: makeId('step'),
    label: cleanTitle || `Step ${stepNum}`,
    url: snap.url,
    hostname: safeHostname(snap.url),
    kind,
    width: snap.width,
    height: snap.height,
    dpr: snap.dpr,
    dataUrl: snap.dataUrl,
    thumbDataUrl: snap.thumbDataUrl,
    capturedAt: Date.now(),
  };

  flow.steps.push(step);
  flow.updatedAt = Date.now();
  await saveFlow(flow);

  const nextState: ActiveFlowState = {
    ...state,
    tabId: tab.id ?? state.tabId,
    stepsCount: flow.steps.length,
    recentThumbs: [...state.recentThumbs, snap.thumbDataUrl || snap.dataUrl].slice(-4),
    lastStepLabel: step.label,
  };
  await setActiveFlowState(nextState);
  await syncFlowHudToTab(nextState);
  return nextState;
}

async function finishFlow(openStudio = true): Promise<string | null> {
  const state = await getActiveFlowState();
  const flowId = state.flowId;
  const tabId = state.tabId;

  const idle: ActiveFlowState = { ...DEFAULT_FLOW_STATE };
  await setActiveFlowState(idle);

  if (tabId) {
    try {
      await sendToTab(tabId, { type: 'SYNC_FLOW_HUD', state: idle });
    } catch {
      // ignore
    }
  }

  if (flowId && openStudio) {
    await openStudioTab({ flowId, tab: 'flow' });
  }
  return flowId;
}

// Re-hydrate Flow HUD (and optionally auto-capture) when the tracked tab navigates
chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.status !== 'complete') return;
  (async () => {
    const state = await getActiveFlowState();
    if (!state.active || state.tabId !== tabId) return;
    await syncFlowHudToTab(state);
    if (state.autoCaptureOnNavigate && !isCapturing) {
      await sleep(850);
      const latest = await getActiveFlowState();
      if (latest.active && latest.tabId === tabId && latest.autoCaptureOnNavigate) {
        await snapFlowStep(tabId).catch(() => {});
      }
    }
  })();
});

// Keyboard shortcuts
chrome.commands.onCommand.addListener((command) => {
  (async () => {
    const tab = await getActiveTab();
    if (command === 'capture-full-page') {
      const res = await captureFullPagePipeline(tab, true);
      const item: CaptureItem = {
        id: makeId('cap'),
        kind: 'full-page',
        title: res.title,
        url: res.url,
        hostname: safeHostname(res.url),
        width: res.width,
        height: res.height,
        dpr: res.dpr,
        dataUrl: res.dataUrl,
        thumbDataUrl: res.thumbDataUrl,
        createdAt: Date.now(),
      };
      await saveCapture(item);
      await openStudioTab({ captureId: item.id, tab: 'showcase' });
    } else if (command === 'capture-viewport') {
      const flow = await getActiveFlowState();
      if (flow.active && flow.tabId === tab.id) {
        await snapFlowStep(tab.id);
      } else {
        const res = await captureViewportPipeline(tab);
        const item: CaptureItem = {
          id: makeId('cap'),
          kind: 'viewport',
          title: res.title,
          url: res.url,
          hostname: safeHostname(res.url),
          width: res.width,
          height: res.height,
          dpr: 2,
          dataUrl: res.dataUrl,
          thumbDataUrl: res.thumbDataUrl,
          createdAt: Date.now(),
        };
        await saveCapture(item);
        await openStudioTab({ captureId: item.id, tab: 'showcase' });
      }
    } else if (command === 'toggle-flow') {
      const flow = await getActiveFlowState();
      if (flow.active) {
        await finishFlow(true);
      } else {
        await startFlow(tab);
      }
    }
  })().catch((err) => console.error('[Screeny command error]', err));
});

// Message router
chrome.runtime.onMessage.addListener((msg: RuntimeMessage, sender, sendResponse) => {
  (async () => {
    switch (msg.type) {
      case 'GET_STATE': {
        const flowState = await getActiveFlowState();
        let activeTab = null;
        try {
          const tab = await getActiveTab();
          activeTab = {
            id: tab.id,
            title: tab.title || '',
            url: tab.url || '',
            width: tab.width,
            height: tab.height,
          };
        } catch {
          activeTab = null;
        }
        sendResponse({ flowState, activeTab });
        break;
      }

      case 'CAPTURE_FULL_PAGE': {
        const tab = await getActiveTab(msg.tabId);
        const res = await captureFullPagePipeline(tab, msg.options?.hideSticky ?? true);
        const item: CaptureItem = {
          id: makeId('cap'),
          kind: 'full-page',
          title: res.title,
          url: res.url,
          hostname: safeHostname(res.url),
          width: res.width,
          height: res.height,
          dpr: res.dpr,
          dataUrl: res.dataUrl,
          thumbDataUrl: res.thumbDataUrl,
          createdAt: Date.now(),
        };
        await saveCapture(item);
        if (msg.openStudio !== false) {
          await openStudioTab({ captureId: item.id, tab: 'showcase' });
        }
        sendResponse({ ok: true, captureId: item.id });
        break;
      }

      case 'CAPTURE_VIEWPORT': {
        const tab = await getActiveTab(msg.tabId);
        const res = await captureViewportPipeline(tab);
        const item: CaptureItem = {
          id: makeId('cap'),
          kind: 'viewport',
          title: res.title,
          url: res.url,
          hostname: safeHostname(res.url),
          width: res.width,
          height: res.height,
          dpr: 2,
          dataUrl: res.dataUrl,
          thumbDataUrl: res.thumbDataUrl,
          createdAt: Date.now(),
        };
        await saveCapture(item);
        if (msg.openStudio !== false) {
          await openStudioTab({ captureId: item.id, tab: 'showcase' });
        }
        sendResponse({ ok: true, captureId: item.id });
        break;
      }

      case 'START_ELEMENT_PICKER': {
        const tab = await getActiveTab(msg.tabId);
        if (!tab.id) throw new Error('No active tab');
        await sendToTab(tab.id, { type: 'ENTER_ELEMENT_PICKER' });
        sendResponse({ ok: true });
        break;
      }

      case 'ELEMENT_PICKED': {
        const tabId = sender.tab?.id;
        const windowId = sender.tab?.windowId;
        if (tabId === undefined || windowId === undefined) throw new Error('Missing tab sender');
        const raw = await captureVisibleTabSafe(windowId);
        const ping = await sendToTab<{ ok: boolean; width: number; height: number }>(tabId, { type: 'PING' });
        const cropped = await cropElementCapture(raw, msg.rect, ping.width || 1440, ping.height || 900);
        await sendToTab(tabId, { type: 'SHUTTER_FLASH' });

        const item: CaptureItem = {
          id: makeId('cap'),
          kind: 'element',
          title: `${msg.title} · ${msg.label}`,
          url: msg.url,
          hostname: safeHostname(msg.url),
          width: cropped.width,
          height: cropped.height,
          dpr: msg.rect.dpr,
          dataUrl: cropped.dataUrl,
          thumbDataUrl: cropped.thumbDataUrl,
          createdAt: Date.now(),
        };
        await saveCapture(item);
        await openStudioTab({ captureId: item.id, tab: 'showcase' });
        sendResponse({ ok: true, captureId: item.id });
        break;
      }

      case 'TOGGLE_PAGE_PREP': {
        const tab = await getActiveTab(msg.tabId);
        if (!tab.id) throw new Error('No active tab');
        await sendToTab(tab.id, { type: 'SET_PREP_MODE', mode: msg.mode });
        sendResponse({ ok: true });
        break;
      }

      case 'START_FLOW': {
        const tab = await getActiveTab(msg.tabId);
        const state = await startFlow(tab, msg.title, msg.captureKind ?? 'viewport', msg.autoCapture ?? false);
        sendResponse({ ok: true, flowState: state });
        break;
      }

      case 'FLOW_SNAP_STEP':
      case 'CONTENT_FLOW_SNAP': {
        const state = await snapFlowStep(sender.tab?.id ?? (msg.type === 'FLOW_SNAP_STEP' ? msg.tabId : undefined), msg.kind);
        sendResponse({ ok: true, flowState: state });
        break;
      }

      case 'FLOW_SET_OPTIONS': {
        const cur = await getActiveFlowState();
        const next: ActiveFlowState = {
          ...cur,
          captureKind: msg.captureKind ?? cur.captureKind,
          autoCaptureOnNavigate: msg.autoCaptureOnNavigate ?? cur.autoCaptureOnNavigate,
          hideStickyOnFullPage: msg.hideStickyOnFullPage ?? cur.hideStickyOnFullPage,
        };
        await setActiveFlowState(next);
        await syncFlowHudToTab(next);
        sendResponse({ ok: true, flowState: next });
        break;
      }

      case 'CONTENT_FLOW_SET_KIND': {
        const cur = await getActiveFlowState();
        const next: ActiveFlowState = { ...cur, captureKind: msg.kind };
        await setActiveFlowState(next);
        await syncFlowHudToTab(next);
        sendResponse({ ok: true, flowState: next });
        break;
      }

      case 'CONTENT_FLOW_TOGGLE_AUTO': {
        const cur = await getActiveFlowState();
        const next: ActiveFlowState = { ...cur, autoCaptureOnNavigate: msg.value };
        await setActiveFlowState(next);
        await syncFlowHudToTab(next);
        sendResponse({ ok: true, flowState: next });
        break;
      }

      case 'FINISH_FLOW':
      case 'CONTENT_FLOW_FINISH': {
        const flowId = await finishFlow(msg.type === 'FINISH_FLOW' ? msg.openStudio !== false : true);
        sendResponse({ ok: true, flowId });
        break;
      }

      case 'CANCEL_FLOW':
      case 'CONTENT_FLOW_CANCEL': {
        await finishFlow(false);
        sendResponse({ ok: true });
        break;
      }

      case 'OPEN_STUDIO': {
        await openStudioTab(msg.target);
        sendResponse({ ok: true });
        break;
      }

      case 'RESIZE_VIEWPORT': {
        const win = await chrome.windows.getCurrent();
        if (win.id) {
          // Account for Chrome toolbar chrome (~88px vertical overhead)
          await chrome.windows.update(win.id, {
            width: msg.width,
            height: msg.height + 88,
            state: 'normal',
          });
        }
        sendResponse({ ok: true });
        break;
      }
    }
  })().catch((err) => {
    sendResponse({ ok: false, error: err instanceof Error ? err.message : String(err) });
  });
  return true;
});
