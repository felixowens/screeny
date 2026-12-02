import hudCss from './hud.css?inline';
import type { ActiveFlowState, ContentCommand, ScrollMetrics } from '../shared/types';

declare global {
  interface Window {
    __screenyContentLoaded?: boolean;
  }
}

// Guard against duplicate script injection on same page
if (!window.__screenyContentLoaded) {
  window.__screenyContentLoaded = true;
  initScreenyContent();
}

interface StickyBackup {
  el: HTMLElement;
  visibility: string;
  transition: string;
}

interface PrepAction {
  el: HTMLElement;
  mode: 'zap' | 'blur';
  prevOpacity: string;
  prevVisibility: string;
  prevFilter: string;
  prevPointerEvents: string;
}

function initScreenyContent() {
  const HOST_ID = 'screeny-hud-root';

  let host: HTMLDivElement | null = null;
  let shadow: ShadowRoot | null = null;
  let hudLayer: HTMLDivElement | null = null;
  let shutterEl: HTMLDivElement | null = null;
  let progressAnchor: HTMLDivElement | null = null;
  let flowAnchor: HTMLDivElement | null = null;
  let prepAnchor: HTMLDivElement | null = null;
  let pickerBox: HTMLDivElement | null = null;
  let pickerTag: HTMLDivElement | null = null;

  // Scroll / sticky capture state
  let activeScroller: HTMLElement | null = null;
  let savedScrollTop = 0;
  let savedScrollBehavior = '';
  let cleanStyleTag: HTMLStyleElement | null = null;
  let stickyBackups: StickyBackup[] = [];
  let stickyHiddenActive = false;

  // Interactive modes
  let interactiveMode: 'none' | 'element-picker' | 'zap' | 'blur' = 'none';
  let hoveredEl: HTMLElement | null = null;
  const prepStack: PrepAction[] = [];

  // Flow HUD state & drag offset
  let flowState: ActiveFlowState | null = null;
  let pillOffsetX = 0;
  let pillOffsetY = 0;

  function ensureShadowRoot(): ShadowRoot {
    if (shadow && host && document.documentElement.contains(host)) {
      return shadow;
    }
    host = document.createElement('div');
    host.id = HOST_ID;
    host.setAttribute('data-screeny-ignore', 'true');
    shadow = host.attachShadow({ mode: 'closed' });

    const style = document.createElement('style');
    style.textContent = hudCss;
    shadow.appendChild(style);

    hudLayer = document.createElement('div');
    hudLayer.className = 'hud-layer';
    shadow.appendChild(hudLayer);

    shutterEl = document.createElement('div');
    shutterEl.className = 'shutter-flash';
    hudLayer.appendChild(shutterEl);

    document.documentElement.appendChild(host);
    return shadow;
  }

  function setHudHidden(hidden: boolean) {
    if (!hudLayer) return;
    hudLayer.classList.toggle('is-hidden', hidden);
  }

  function triggerShutterFlash() {
    ensureShadowRoot();
    if (!shutterEl) return;
    shutterEl.classList.add('is-active');
    window.setTimeout(() => shutterEl?.classList.remove('is-active'), 110);
  }

  // ---------------------------------------------------------------------------
  // Smart Scroll Container Detection (handles both window and SPA nested scrollers)
  // ---------------------------------------------------------------------------
  function findPrimaryScroller(): { el: HTMLElement | null; isNested: boolean } {
    const docEl = document.scrollingElement as HTMLElement | null;
    if (docEl && docEl.scrollHeight > window.innerHeight + 24) {
      return { el: docEl, isNested: false };
    }

    // Scan large visible scrollable containers (e.g., agentiquette.dev, Notion, Linear)
    const minW = window.innerWidth * 0.55;
    const minH = window.innerHeight * 0.55;
    let best: HTMLElement | null = null;
    let bestExtra = 24;

    const candidates = document.querySelectorAll<HTMLElement>('div, main, section, article');
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (el.id === HOST_ID) continue;
      const extra = el.scrollHeight - el.clientHeight;
      if (extra <= bestExtra) continue;
      const style = getComputedStyle(el);
      if (style.overflowY !== 'auto' && style.overflowY !== 'scroll') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width >= minW && rect.height >= minH) {
        best = el;
        bestExtra = extra;
      }
    }

    if (best) {
      return { el: best, isNested: true };
    }
    return { el: docEl ?? document.documentElement, isNested: false };
  }

  function hideStickyElements() {
    if (stickyHiddenActive) return;
    stickyHiddenActive = true;
    stickyBackups = [];

    const all = document.querySelectorAll<HTMLElement>('*');
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      if (el.id === HOST_ID || el.closest(`#${HOST_ID}`)) continue;
      const style = getComputedStyle(el);
      if (style.position === 'fixed' || style.position === 'sticky') {
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        const rect = el.getBoundingClientRect();
        // Skip full-screen background wrappers that happen to be fixed
        if (rect.width >= window.innerWidth * 0.96 && rect.height >= window.innerHeight * 0.92) {
          continue;
        }
        stickyBackups.push({
          el,
          visibility: el.style.visibility,
          transition: el.style.transition,
        });
        el.style.setProperty('transition', 'none', 'important');
        el.style.setProperty('visibility', 'hidden', 'important');
      }
    }
  }

  function restoreStickyElements() {
    if (!stickyHiddenActive) return;
    for (const item of stickyBackups) {
      item.el.style.visibility = item.visibility;
      item.el.style.transition = item.transition;
    }
    stickyBackups = [];
    stickyHiddenActive = false;
  }

  function injectCaptureCleanStyle() {
    if (cleanStyleTag) return;
    cleanStyleTag = document.createElement('style');
    cleanStyleTag.id = 'screeny-capture-clean';
    cleanStyleTag.textContent = `
      html, body, * { scroll-behavior: auto !important; }
      ::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
      * { scrollbar-width: none !important; }
    `;
    document.head.appendChild(cleanStyleTag);
  }

  function removeCaptureCleanStyle() {
    cleanStyleTag?.remove();
    cleanStyleTag = null;
  }

  function showProgressCapsule(sliceIndex: number, totalSlices: number, statusText?: string) {
    ensureShadowRoot();
    if (!hudLayer) return;

    if (!progressAnchor) {
      progressAnchor = document.createElement('div');
      progressAnchor.className = 'pill-anchor';
      hudLayer.appendChild(progressAnchor);
    }

    const pct = Math.max(8, Math.min(100, Math.round(((sliceIndex + 1) / Math.max(1, totalSlices)) * 100)));
    const label = statusText ?? `Stitching ${sliceIndex + 1} / ${totalSlices}`;

    progressAnchor.innerHTML = `
      <div class="pill" style="padding: 6px 14px 6px 10px;">
        <span class="hud-lens-mark">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="4" width="20" height="16" rx="5.5" fill="#FFFFFF" fill-opacity="0.14"/>
            <circle cx="17.5" cy="7.5" r="1.8" fill="#FF4F17"/>
            <circle cx="11.5" cy="12.5" r="5" fill="#155DFC"/>
            <circle cx="11.5" cy="12.5" r="2.2" fill="#0B1120"/>
            <circle cx="10.1" cy="11.1" r="1.1" fill="#EFF6FF"/>
          </svg>
        </span>
        <span class="step-count">${label}</span>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }

  function removeProgressCapsule() {
    progressAnchor?.remove();
    progressAnchor = null;
  }

  // ---------------------------------------------------------------------------
  // Full-Page Capture Steps (driven by Background Service Worker)
  // ---------------------------------------------------------------------------
  async function handlePrepareFullPage(): Promise<ScrollMetrics> {
    const found = findPrimaryScroller();
    activeScroller = found.el;
    savedScrollTop = activeScroller ? activeScroller.scrollTop : window.scrollY;
    savedScrollBehavior = document.documentElement.style.scrollBehavior;

    injectCaptureCleanStyle();

    if (activeScroller) {
      activeScroller.scrollTop = 0;
    } else {
      window.scrollTo(0, 0);
    }
    await nextFrames(2);

    const rect = activeScroller && found.isNested
      ? activeScroller.getBoundingClientRect()
      : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

    const scrollHeight = activeScroller
      ? Math.max(activeScroller.scrollHeight, rect.height)
      : Math.max(document.documentElement.scrollHeight, window.innerHeight);

    showProgressCapsule(0, Math.max(1, Math.ceil(scrollHeight / Math.max(1, rect.height))), 'Preparing page…');

    return {
      scrollWidth: Math.round(rect.width),
      scrollHeight: Math.round(scrollHeight),
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      dpr: window.devicePixelRatio || 1,
      containerRect: {
        left: Math.round(rect.left),
        top: Math.round(rect.top),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      },
      isNestedScroller: found.isNested,
      title: document.title || location.hostname,
      url: location.href,
    };
  }

  async function handleScrollToSlice(y: number, sliceIndex: number, totalSlices: number, hideSticky: boolean) {
    if (sliceIndex === 0) {
      restoreStickyElements();
    } else if (hideSticky) {
      hideStickyElements();
    }

    if (activeScroller) {
      activeScroller.scrollTop = y;
    } else {
      window.scrollTo(0, y);
    }

    showProgressCapsule(sliceIndex, totalSlices);
    await nextFrames(3);

    const actualY = activeScroller ? activeScroller.scrollTop : window.scrollY;
    return { actualY };
  }

  async function handleFinishFullPage(success: boolean, message?: string) {
    restoreStickyElements();
    if (activeScroller) {
      activeScroller.scrollTop = savedScrollTop;
    } else {
      window.scrollTo(0, savedScrollTop);
    }
    document.documentElement.style.scrollBehavior = savedScrollBehavior;
    removeCaptureCleanStyle();
    setHudHidden(false);

    if (success) {
      showProgressCapsule(1, 1, message || 'Captured · Opening Studio');
      triggerShutterFlash();
      window.setTimeout(() => removeProgressCapsule(), 950);
    } else {
      removeProgressCapsule();
    }
    activeScroller = null;
  }

  // ---------------------------------------------------------------------------
  // Floating Flow Recorder Pill (draggable bottom-center dark HUD)
  // ---------------------------------------------------------------------------
  function renderFlowHud() {
    if (!flowState || !flowState.active) {
      flowAnchor?.remove();
      flowAnchor = null;
      return;
    }

    ensureShadowRoot();
    if (!hudLayer) return;

    if (!flowAnchor) {
      flowAnchor = document.createElement('div');
      flowAnchor.className = 'pill-anchor';
      hudLayer.appendChild(flowAnchor);
    }

    flowAnchor.style.transform = `translate(calc(-50% + ${pillOffsetX}px), ${pillOffsetY}px)`;

    const thumbs = flowState.recentThumbs.slice(-3);
    const fanAngles = thumbs.length === 1 ? [0] : thumbs.length === 2 ? [-6, 5] : [-9, 0, 8];
    const fanHtml =
      thumbs.length > 0
        ? `<div class="thumb-fan">${thumbs
            .map(
              (src, idx) =>
                `<div class="thumb-card" style="transform: rotate(${fanAngles[idx]}deg)"><img src="${src}" alt=""/></div>`,
            )
            .join('')}</div>`
        : '';

    const countText = `${flowState.stepsCount} ${flowState.stepsCount === 1 ? 'screen' : 'screens'}`;
    const isFull = flowState.captureKind === 'full-page';

    flowAnchor.innerHTML = `
      <div class="pill" data-flow-pill="true">
        <div class="pill-drag" data-drag-handle="true" title="Drag toolbar">
          <svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor">
            <circle cx="3" cy="4" r="1.2"/><circle cx="7" cy="4" r="1.2"/>
            <circle cx="3" cy="8" r="1.2"/><circle cx="7" cy="8" r="1.2"/>
            <circle cx="3" cy="12" r="1.2"/><circle cx="7" cy="12" r="1.2"/>
          </svg>
        </div>
        <span class="rec-dot"></span>
        ${fanHtml}
        <span class="step-count">${countText}</span>
        <span class="pill-sep"></span>
        <button class="pill-btn is-snap" data-action="snap" title="Snap step (Alt+Shift+S)">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
            <circle cx="12" cy="13" r="3"/>
          </svg>
          Snap
        </button>
        <button class="pill-btn" data-action="toggle-kind" title="Switch Viewport / Full Page">
          ${isFull ? 'Full' : 'View'}
        </button>
        <button class="pill-btn ${flowState.autoCaptureOnNavigate ? 'is-on' : ''}" data-action="toggle-auto" title="Auto-capture after page navigations">
          ${flowState.autoCaptureOnNavigate ? '● Auto' : 'Auto'}
        </button>
        <button class="pill-btn" data-action="prep" title="Hide or blur page elements">
          Clean
        </button>
        <button class="pill-btn is-done" data-action="finish" title="Open flow in Screeny Studio">
          Done
        </button>
        <button class="pill-btn is-icon" data-action="cancel" title="Cancel flow">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
    `;

    // Wire actions
    const pill = flowAnchor.querySelector('[data-flow-pill]');
    if (!pill) return;

    pill.querySelector('[data-action="snap"]')?.addEventListener('click', () => {
      chrome.runtime.sendMessage({ type: 'CONTENT_FLOW_SNAP', kind: flowState?.captureKind });
    });
    pill.querySelector('[data-action="toggle-kind"]')?.addEventListener('click', () => {
      const next = flowState?.captureKind === 'full-page' ? 'viewport' : 'full-page';
      chrome.runtime.sendMessage({ type: 'CONTENT_FLOW_SET_KIND', kind: next });
    });
    pill.querySelector('[data-action="toggle-auto"]')?.addEventListener('click', () => {
      chrome.runtime.sendMessage({
        type: 'CONTENT_FLOW_TOGGLE_AUTO',
        value: !flowState?.autoCaptureOnNavigate,
      });
    });
    pill.querySelector('[data-action="prep"]')?.addEventListener('click', () => {
      enterInteractiveMode(interactiveMode === 'zap' ? 'none' : 'zap');
    });
    pill.querySelector('[data-action="finish"]')?.addEventListener('click', () => {
      chrome.runtime.sendMessage({ type: 'CONTENT_FLOW_FINISH' });
    });
    pill.querySelector('[data-action="cancel"]')?.addEventListener('click', () => {
      chrome.runtime.sendMessage({ type: 'CONTENT_FLOW_CANCEL' });
    });

    // Dragging support with pointer capture
    const dragHandle = pill.querySelector<HTMLElement>('[data-drag-handle]');
    if (dragHandle) {
      dragHandle.addEventListener('pointerdown', (ev) => {
        ev.preventDefault();
        dragHandle.setPointerCapture(ev.pointerId);
        const startX = ev.clientX;
        const startY = ev.clientY;
        const baseX = pillOffsetX;
        const baseY = pillOffsetY;

        const onMove = (m: PointerEvent) => {
          pillOffsetX = baseX + (m.clientX - startX);
          pillOffsetY = baseY + (m.clientY - startY);
          if (flowAnchor) {
            flowAnchor.style.transform = `translate(calc(-50% + ${pillOffsetX}px), ${pillOffsetY}px)`;
          }
        };
        const onUp = () => {
          dragHandle.removeEventListener('pointermove', onMove);
          dragHandle.removeEventListener('pointerup', onUp);
        };
        dragHandle.addEventListener('pointermove', onMove);
        dragHandle.addEventListener('pointerup', onUp);
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Interactive Element Picker & Clean Prep (Zap / Blur)
  // ---------------------------------------------------------------------------
  function enterInteractiveMode(mode: 'none' | 'element-picker' | 'zap' | 'blur') {
    interactiveMode = mode;
    hoveredEl = null;

    if (mode === 'none') {
      pickerBox?.remove();
      pickerTag?.remove();
      prepAnchor?.remove();
      pickerBox = null;
      pickerTag = null;
      prepAnchor = null;
      document.removeEventListener('pointermove', onInteractiveMove, true);
      document.removeEventListener('click', onInteractiveClick, true);
      document.removeEventListener('keydown', onInteractiveKey, true);
      document.documentElement.style.cursor = '';
      return;
    }

    ensureShadowRoot();
    if (!hudLayer) return;

    if (!pickerBox) {
      pickerBox = document.createElement('div');
      pickerBox.className = 'picker-box';
      pickerBox.style.opacity = '0';
      hudLayer.appendChild(pickerBox);
    }
    pickerBox.className = `picker-box ${mode === 'zap' ? 'mode-zap' : mode === 'blur' ? 'mode-blur' : ''}`;

    if (!pickerTag) {
      pickerTag = document.createElement('div');
      pickerTag.className = 'picker-tag';
      pickerTag.style.opacity = '0';
      hudLayer.appendChild(pickerTag);
    }

    renderPrepBar();

    document.documentElement.style.cursor = 'crosshair';
    document.addEventListener('pointermove', onInteractiveMove, true);
    document.addEventListener('click', onInteractiveClick, true);
    document.addEventListener('keydown', onInteractiveKey, true);
  }

  function renderPrepBar() {
    if (!hudLayer || interactiveMode === 'none') return;
    if (!prepAnchor) {
      prepAnchor = document.createElement('div');
      prepAnchor.className = 'pill-anchor';
      prepAnchor.style.bottom = flowState?.active ? '78px' : '22px';
      hudLayer.appendChild(prepAnchor);
    }

    if (interactiveMode === 'element-picker') {
      prepAnchor.innerHTML = `
        <div class="pill" style="padding: 5px 6px 5px 14px;">
          <span class="step-count">Pick an element to capture</span>
          <span class="step-sub">Esc to cancel</span>
          <button class="pill-btn is-done" data-prep="exit">Cancel</button>
        </div>
      `;
    } else {
      const zapCount = prepStack.filter((p) => p.mode === 'zap').length;
      const blurCount = prepStack.filter((p) => p.mode === 'blur').length;
      const status =
        prepStack.length > 0 ? `${zapCount} hidden · ${blurCount} blurred` : 'Click elements to tidy page';
      prepAnchor.innerHTML = `
        <div class="pill">
          <button class="pill-btn ${interactiveMode === 'zap' ? 'is-snap' : ''}" data-prep="zap">Zap Hide</button>
          <button class="pill-btn ${interactiveMode === 'blur' ? 'is-snap' : ''}" data-prep="blur" style="${
            interactiveMode === 'blur' ? 'background:#7c3aed;' : ''
          }">Privacy Blur</button>
          <span class="step-sub" style="max-width:140px;">${status}</span>
          ${prepStack.length > 0 ? `<button class="pill-btn" data-prep="undo">Undo</button>` : ''}
          ${prepStack.length > 0 ? `<button class="pill-btn" data-prep="reset">Reset</button>` : ''}
          <button class="pill-btn is-done" data-prep="exit">Done</button>
        </div>
      `;
    }

    prepAnchor.querySelector('[data-prep="zap"]')?.addEventListener('click', () => enterInteractiveMode('zap'));
    prepAnchor.querySelector('[data-prep="blur"]')?.addEventListener('click', () => enterInteractiveMode('blur'));
    prepAnchor.querySelector('[data-prep="undo"]')?.addEventListener('click', () => undoPrepAction());
    prepAnchor.querySelector('[data-prep="reset"]')?.addEventListener('click', () => resetAllPrepActions());
    prepAnchor.querySelector('[data-prep="exit"]')?.addEventListener('click', () => enterInteractiveMode('none'));
  }

  function undoPrepAction() {
    const last = prepStack.pop();
    if (!last) return;
    last.el.style.opacity = last.prevOpacity;
    last.el.style.visibility = last.prevVisibility;
    last.el.style.filter = last.prevFilter;
    last.el.style.pointerEvents = last.prevPointerEvents;
    renderPrepBar();
  }

  function resetAllPrepActions() {
    while (prepStack.length > 0) {
      undoPrepAction();
    }
  }

  function onInteractiveMove(ev: PointerEvent) {
    if (interactiveMode === 'none') return;
    const target = document.elementFromPoint(ev.clientX, ev.clientY) as HTMLElement | null;
    if (!target || target.id === HOST_ID || target.closest(`#${HOST_ID}`)) {
      if (pickerBox) pickerBox.style.opacity = '0';
      if (pickerTag) pickerTag.style.opacity = '0';
      hoveredEl = null;
      return;
    }

    hoveredEl = target;
    const r = target.getBoundingClientRect();
    if (pickerBox) {
      pickerBox.style.opacity = '1';
      pickerBox.style.transform = `translate3d(${Math.round(r.left)}px, ${Math.round(r.top)}px, 0)`;
      pickerBox.style.width = `${Math.max(4, Math.round(r.width))}px`;
      pickerBox.style.height = `${Math.max(4, Math.round(r.height))}px`;
    }
    if (pickerTag) {
      const tagName = target.tagName.toLowerCase();
      const actionLabel =
        interactiveMode === 'element-picker' ? tagName : interactiveMode === 'zap' ? 'Hide' : 'Blur';
      pickerTag.innerHTML = `<span>${actionLabel}</span><span class="tag-dim">${Math.round(r.width)} × ${Math.round(
        r.height,
      )}</span>`;
      const ty = r.top > 34 ? r.top - 30 : Math.min(window.innerHeight - 30, r.bottom + 6);
      const tx = Math.max(8, Math.min(window.innerWidth - 170, r.left));
      pickerTag.style.opacity = '1';
      pickerTag.style.transform = `translate3d(${Math.round(tx)}px, ${Math.round(ty)}px, 0)`;
    }
  }

  function onInteractiveClick(ev: MouseEvent) {
    if (interactiveMode === 'none') return;
    const path = ev.composedPath();
    if (host && path.includes(host)) return;

    ev.preventDefault();
    ev.stopPropagation();

    const el = hoveredEl;
    if (!el) return;

    if (interactiveMode === 'element-picker') {
      const rect = el.getBoundingClientRect();
      const label =
        el.getAttribute('aria-label') ||
        (el.tagName.toLowerCase() + (el.id ? `#${el.id}` : ''));
      enterInteractiveMode('none');
      setHudHidden(true);
      window.setTimeout(() => {
        chrome.runtime.sendMessage({
          type: 'ELEMENT_PICKED',
          rect: {
            x: Math.max(0, rect.left),
            y: Math.max(0, rect.top),
            width: Math.min(window.innerWidth - Math.max(0, rect.left), rect.width),
            height: Math.min(window.innerHeight - Math.max(0, rect.top), rect.height),
            dpr: window.devicePixelRatio || 1,
          },
          label,
          url: location.href,
          title: document.title || location.hostname,
        });
      }, 60);
      return;
    }

    // Zap or Privacy Blur
    prepStack.push({
      el,
      mode: interactiveMode,
      prevOpacity: el.style.opacity,
      prevVisibility: el.style.visibility,
      prevFilter: el.style.filter,
      prevPointerEvents: el.style.pointerEvents,
    });

    if (interactiveMode === 'zap') {
      el.style.setProperty('opacity', '0', 'important');
      el.style.setProperty('visibility', 'hidden', 'important');
      el.style.setProperty('pointer-events', 'none', 'important');
    } else {
      el.style.setProperty('filter', 'blur(9px)', 'important');
    }
    renderPrepBar();
  }

  function onInteractiveKey(ev: KeyboardEvent) {
    if (ev.key === 'Escape') {
      ev.preventDefault();
      enterInteractiveMode('none');
    } else if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'z' && interactiveMode !== 'element-picker') {
      ev.preventDefault();
      undoPrepAction();
    }
  }

  function nextFrames(count = 2): Promise<void> {
    return new Promise((resolve) => {
      const step = (left: number) => {
        if (left <= 0) resolve();
        else requestAnimationFrame(() => step(left - 1));
      };
      step(count);
    });
  }

  // ---------------------------------------------------------------------------
  // Listen for commands from Background Service Worker
  // ---------------------------------------------------------------------------
  chrome.runtime.onMessage.addListener((cmd: ContentCommand, _sender, sendResponse) => {
    (async () => {
      switch (cmd.type) {
        case 'PING':
          sendResponse({ ok: true, width: window.innerWidth, height: window.innerHeight });
          break;
        case 'PREPARE_FULL_PAGE': {
          const metrics = await handlePrepareFullPage();
          sendResponse({ ok: true, metrics });
          break;
        }
        case 'SCROLL_TO_SLICE': {
          const res = await handleScrollToSlice(cmd.y, cmd.sliceIndex, cmd.totalSlices, cmd.hideSticky);
          sendResponse({ ok: true, ...res });
          break;
        }
        case 'SET_HUD_HIDDEN': {
          setHudHidden(cmd.hidden);
          await nextFrames(2);
          sendResponse({ ok: true });
          break;
        }
        case 'FINISH_FULL_PAGE': {
          await handleFinishFullPage(cmd.success, cmd.message);
          sendResponse({ ok: true });
          break;
        }
        case 'ENTER_ELEMENT_PICKER': {
          enterInteractiveMode('element-picker');
          sendResponse({ ok: true });
          break;
        }
        case 'SET_PREP_MODE': {
          enterInteractiveMode(cmd.mode === 'off' ? 'none' : cmd.mode);
          sendResponse({ ok: true });
          break;
        }
        case 'SYNC_FLOW_HUD': {
          flowState = cmd.state;
          renderFlowHud();
          sendResponse({ ok: true });
          break;
        }
        case 'SHUTTER_FLASH': {
          setHudHidden(false);
          triggerShutterFlash();
          sendResponse({ ok: true });
          break;
        }
      }
    })().catch((err) => {
      sendResponse({ ok: false, error: err instanceof Error ? err.message : String(err) });
    });
    return true;
  });
}
