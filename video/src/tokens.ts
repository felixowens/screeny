import { Easing } from 'remotion';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const OVERLAP = 12;

export const SHOTS = {
  hook: { start: 0, dur: 114 },           // 0..114  (0.0–3.8s)
  capture: { start: 102, dur: 180 },      // 102..282 (3.4–9.4s)
  showcase: { start: 270, dur: 162 },     // 270..432 (9.0–14.4s)
  flowBoard: { start: 420, dur: 186 },    // 420..606 (14.0–20.2s)
  close: { start: 594, dur: 126 },        // 594..720 (19.8–24.0s)
} as const;

export const TOTAL_FRAMES = SHOTS.close.start + SHOTS.close.dur; // 720 frames = 24.0s

export const COLORS = {
  canvas: '#FFFFFF',
  quiet: '#FAFAF9',
  stone: '#F5F5F4',
  ink: '#1A1817',
  secondary: '#635D58',
  tertiary: '#928C88',
  hairline: '#E7E5E4',
  cobalt: '#155DFC',
  blue: '#2488F5',
  shutterRed: '#FF4F17',
  emerald: '#10B981',
  violet: '#7C3AED',
} as const;

export const FONTS = {
  display: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", system-ui, sans-serif',
  rounded: 'ui-rounded, "SF Pro Rounded", -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
  mono: '"SF Mono", ui-monospace, Menlo, Monaco, monospace',
} as const;

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_SLOT = Easing.bezier(0.5, 0, 0, 1);
