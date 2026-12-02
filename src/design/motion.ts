import type { Transition } from 'motion/react';

/**
 * Shared Screeny motion tokens — grounded in Agenti-quette's bezier curves
 * and Emil Kowalski's frequency/purpose choreography discipline.
 */

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_SPRING_RELEASE = [0.22, 1, 0.36, 1] as const;
export const EASE_SLOT = [0.5, 0, 0, 1] as const;
export const EASE_FAST = [0.62, 0.61, 0.02, 1] as const;
export const EASE_POP = [0.34, 1.3, 0.64, 1] as const;

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 520,
  damping: 36,
  mass: 0.85,
};

export const SPRING_PILL: Transition = {
  type: 'spring',
  duration: 0.38,
  bounce: 0.14,
};

export const SPRING_FAN: Transition = {
  type: 'spring',
  stiffness: 340,
  damping: 26,
  mass: 0.9,
};

export const SPRING_ICON_SWAP: Transition = {
  type: 'spring',
  duration: 0.3,
  bounce: 0,
};

export const TRANSITION_UI: Transition = {
  duration: 0.22,
  ease: EASE_OUT,
};

export const TRANSITION_SLOT: Transition = {
  duration: 0.26,
  ease: EASE_SLOT,
};

/**
 * Non-uniform organic stagger delays (shrinking gaps, never metronomic).
 */
export function organicDelay(index: number, base = 0.045): number {
  let total = 0;
  for (let i = 0; i < index; i++) {
    total += base * Math.pow(0.82, i);
  }
  return Math.min(total, 0.24);
}
