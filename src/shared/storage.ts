import type { ActiveFlowState, CaptureItem, FlowSession } from './types';

const DB_NAME = 'screeny-studio-db';
const DB_VERSION = 1;
const STORE_CAPTURES = 'captures';
const STORE_FLOWS = 'flows';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_CAPTURES)) {
        const store = db.createObjectStore(STORE_CAPTURES, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_FLOWS)) {
        const store = db.createObjectStore(STORE_FLOWS, { keyPath: 'id' });
        store.createIndex('updatedAt', 'updatedAt', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txPromise<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveCapture(item: CaptureItem): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORE_CAPTURES, 'readwrite');
  await txPromise(tx.objectStore(STORE_CAPTURES).put(item));
}

export async function getCapture(id: string): Promise<CaptureItem | undefined> {
  const db = await openDb();
  const tx = db.transaction(STORE_CAPTURES, 'readonly');
  return txPromise(tx.objectStore(STORE_CAPTURES).get(id));
}

export async function listCaptures(limit = 40): Promise<CaptureItem[]> {
  const db = await openDb();
  const tx = db.transaction(STORE_CAPTURES, 'readonly');
  const all = (await txPromise(tx.objectStore(STORE_CAPTURES).getAll())) as CaptureItem[];
  return all.sort((a, b) => b.createdAt - a.createdAt).slice(0, limit);
}

export async function deleteCapture(id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORE_CAPTURES, 'readwrite');
  await txPromise(tx.objectStore(STORE_CAPTURES).delete(id));
}

export async function saveFlow(flow: FlowSession): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORE_FLOWS, 'readwrite');
  await txPromise(tx.objectStore(STORE_FLOWS).put(flow));
}

export async function getFlow(id: string): Promise<FlowSession | undefined> {
  const db = await openDb();
  const tx = db.transaction(STORE_FLOWS, 'readonly');
  return txPromise(tx.objectStore(STORE_FLOWS).get(id));
}

export async function listFlows(limit = 30): Promise<FlowSession[]> {
  const db = await openDb();
  const tx = db.transaction(STORE_FLOWS, 'readonly');
  const all = (await txPromise(tx.objectStore(STORE_FLOWS).getAll())) as FlowSession[];
  return all.sort((a, b) => b.updatedAt - a.updatedAt).slice(0, limit);
}

export async function deleteFlow(id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORE_FLOWS, 'readwrite');
  await txPromise(tx.objectStore(STORE_FLOWS).delete(id));
}

export const DEFAULT_FLOW_STATE: ActiveFlowState = {
  active: false,
  flowId: null,
  tabId: null,
  title: 'Product Flow',
  captureKind: 'viewport',
  autoCaptureOnNavigate: false,
  hideStickyOnFullPage: true,
  stepsCount: 0,
  recentThumbs: [],
  lastStepLabel: '',
};

const FLOW_STATE_KEY = 'screeny_active_flow_v1';

export async function getActiveFlowState(): Promise<ActiveFlowState> {
  if (typeof chrome !== 'undefined' && chrome.storage?.session) {
    const res = await chrome.storage.session.get(FLOW_STATE_KEY);
    return (res[FLOW_STATE_KEY] as ActiveFlowState | undefined) ?? { ...DEFAULT_FLOW_STATE };
  }
  try {
    const raw = localStorage.getItem(FLOW_STATE_KEY);
    return raw ? (JSON.parse(raw) as ActiveFlowState) : { ...DEFAULT_FLOW_STATE };
  } catch {
    return { ...DEFAULT_FLOW_STATE };
  }
}

export async function setActiveFlowState(state: ActiveFlowState): Promise<void> {
  if (typeof chrome !== 'undefined' && chrome.storage?.session) {
    await chrome.storage.session.set({ [FLOW_STATE_KEY]: state });
    return;
  }
  try {
    localStorage.setItem(FLOW_STATE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota issues in standalone preview
  }
}

export function makeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export function safeHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'local';
  }
}
