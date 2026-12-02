export type CaptureKind = 'full-page' | 'viewport' | 'element';

export interface CaptureItem {
  id: string;
  kind: CaptureKind;
  title: string;
  url: string;
  hostname: string;
  width: number;
  height: number;
  dpr: number;
  dataUrl: string;
  thumbDataUrl?: string;
  createdAt: number;
  flowId?: string;
}

export interface FlowStep {
  id: string;
  label: string;
  subtitle?: string;
  url: string;
  hostname: string;
  kind: CaptureKind;
  width: number;
  height: number;
  dpr: number;
  dataUrl: string;
  thumbDataUrl?: string;
  capturedAt: number;
}

export interface FlowSession {
  id: string;
  title: string;
  description?: string;
  createdAt: number;
  updatedAt: number;
  steps: FlowStep[];
}

export interface ActiveFlowState {
  active: boolean;
  flowId: string | null;
  tabId: number | null;
  title: string;
  captureKind: 'viewport' | 'full-page';
  autoCaptureOnNavigate: boolean;
  hideStickyOnFullPage: boolean;
  stepsCount: number;
  recentThumbs: string[];
  lastStepLabel: string;
}

export type BackdropId =
  | 'studio-white'
  | 'warm-stone'
  | 'agent-citrus'
  | 'cobalt-mist'
  | 'mint-glass'
  | 'lavender-dusk'
  | 'midnight-ink'
  | 'dot-grid'
  | 'transparent';

export type FrameStyle = 'browser-clean' | 'browser-url' | 'hairline-card' | 'mobile-bezel' | 'none';

export type AspectPreset = 'auto' | '16:9' | '4:3' | '1:1' | '4:5';

export type FlowLayoutMode = 'mobbin-grid' | 'flow-strip' | 'fanned-deck';

export interface CalloutPin {
  id: string;
  x: number; // 0..1 relative to image width
  y: number; // 0..1 relative to image height
  number: number;
  label: string;
  color: string;
}

export interface BlurRect {
  id: string;
  x: number; // 0..1
  y: number; // 0..1
  w: number; // 0..1
  h: number; // 0..1
}

export interface ShowcaseSettings {
  backdrop: BackdropId;
  frameStyle: FrameStyle;
  aspect: AspectPreset;
  padding: number; // px in canvas logical space (24..140)
  radius: number; // inner image radius (0..28)
  shadow: number; // 0..100
  scale: number; // 0.6..1.0
  browserUrl: string;
  caption: string;
  showCaption: boolean;
  trimTop: number; // 0..0.4
  trimBottom: number; // 0..0.4
}

export interface FlowBoardSettings {
  layout: FlowLayoutMode;
  backdrop: BackdropId;
  columns: 2 | 3 | 4;
  gap: number;
  padding: number;
  radius: number;
  showStepBadges: boolean;
  showCaptions: boolean;
  showConnectors: boolean;
  showHeader: boolean;
  frameStyle: 'hairline-card' | 'browser-clean' | 'none';
  maxStepHeightRatio: number; // 1.0..2.6 (crops tall steps neatly in Mobbin grid)
}

export interface CaptureOptions {
  hideSticky?: boolean;
  maxHeight?: number;
}

// Runtime messages between Popup, Background Service Worker, Content Script, and Studio
export type RuntimeMessage =
  | { type: 'CAPTURE_FULL_PAGE'; tabId?: number; options?: CaptureOptions; openStudio?: boolean }
  | { type: 'CAPTURE_VIEWPORT'; tabId?: number; openStudio?: boolean }
  | { type: 'START_ELEMENT_PICKER'; tabId?: number }
  | { type: 'TOGGLE_PAGE_PREP'; tabId?: number; mode: 'zap' | 'blur' | 'off' }
  | { type: 'START_FLOW'; tabId?: number; title?: string; captureKind?: 'viewport' | 'full-page'; autoCapture?: boolean }
  | { type: 'FLOW_SNAP_STEP'; tabId?: number; kind?: 'viewport' | 'full-page' }
  | { type: 'FLOW_SET_OPTIONS'; captureKind?: 'viewport' | 'full-page'; autoCaptureOnNavigate?: boolean; hideStickyOnFullPage?: boolean }
  | { type: 'FINISH_FLOW'; openStudio?: boolean }
  | { type: 'CANCEL_FLOW' }
  | { type: 'GET_STATE' }
  | { type: 'OPEN_STUDIO'; target?: { captureId?: string; flowId?: string; tab?: 'showcase' | 'flow' | 'library' } }
  | { type: 'RESIZE_VIEWPORT'; width: number; height: number }
  | { type: 'ELEMENT_PICKED'; rect: { x: number; y: number; width: number; height: number; dpr: number }; label: string; url: string; title: string }
  | { type: 'CONTENT_FLOW_SNAP'; kind?: 'viewport' | 'full-page' }
  | { type: 'CONTENT_FLOW_FINISH' }
  | { type: 'CONTENT_FLOW_CANCEL' }
  | { type: 'CONTENT_FLOW_TOGGLE_AUTO'; value: boolean }
  | { type: 'CONTENT_FLOW_SET_KIND'; kind: 'viewport' | 'full-page' }
  | { type: 'CONTENT_FLOW_OPEN_PREP'; mode: 'zap' | 'blur' };

export type ContentCommand =
  | { type: 'PING' }
  | { type: 'PREPARE_FULL_PAGE'; hideSticky: boolean }
  | { type: 'SCROLL_TO_SLICE'; y: number; sliceIndex: number; totalSlices: number; hideSticky: boolean }
  | { type: 'SET_HUD_HIDDEN'; hidden: boolean }
  | { type: 'FINISH_FULL_PAGE'; success: boolean; message?: string }
  | { type: 'ENTER_ELEMENT_PICKER' }
  | { type: 'SET_PREP_MODE'; mode: 'zap' | 'blur' | 'off' }
  | { type: 'SYNC_FLOW_HUD'; state: ActiveFlowState }
  | { type: 'SHUTTER_FLASH'; label?: string };

export interface ScrollMetrics {
  scrollWidth: number;
  scrollHeight: number;
  viewportWidth: number;
  viewportHeight: number;
  dpr: number;
  containerRect: { left: number; top: number; width: number; height: number };
  isNestedScroller: boolean;
  title: string;
  url: string;
}
