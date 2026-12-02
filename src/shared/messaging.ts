import type { ActiveFlowState, RuntimeMessage } from './types';
import { DEFAULT_FLOW_STATE } from './storage';

export function isExtensionContext(): boolean {
  return typeof chrome !== 'undefined' && Boolean(chrome.runtime?.id);
}

export async function sendRuntimeMessage<T = unknown>(msg: RuntimeMessage): Promise<T> {
  if (!isExtensionContext()) {
    // Graceful mock response for standalone Vite dev preview (?demo=1)
    if (msg.type === 'GET_STATE') {
      return { flowState: { ...DEFAULT_FLOW_STATE }, activeTab: { title: 'Agenti-quette', url: 'https://www.agentiquette.dev/' } } as T;
    }
    return { ok: true, demo: true } as T;
  }
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(msg, (response) => {
      const err = chrome.runtime.lastError;
      if (err) {
        reject(new Error(err.message));
      } else {
        resolve(response as T);
      }
    });
  });
}

export interface PopupRuntimeState {
  flowState: ActiveFlowState;
  activeTab: { id?: number; title: string; url: string; width?: number; height?: number } | null;
}
