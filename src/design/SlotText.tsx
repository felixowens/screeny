import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SPRING_ICON_SWAP, TRANSITION_SLOT } from './motion';

interface SlotTextProps {
  value: string | number;
  className?: string;
}

/**
 * Blur-bridged vertical slot transition modeled after agentiquette.dev's
 * .slot-in / .slot-out keyframes (translateY + filter: blur(3px) -> 0).
 */
export const SlotText: React.FC<SlotTextProps> = ({ value, className = '' }) => {
  const reduced = useReducedMotion();
  return (
    <span className={`relative inline-flex overflow-y-hidden px-1 align-middle ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={String(value)}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: '75%', filter: 'blur(3px)' }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: '0%', filter: 'blur(0px)' }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: '-75%', filter: 'blur(3px)' }}
          transition={TRANSITION_SLOT}
          className="inline-block whitespace-nowrap"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

interface MorphIconProps {
  iconKey: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Contextual icon morph (scale 0.25 -> 1, opacity 0 -> 1, blur 4px -> 0, bounce 0)
 * for state transitions like Copy -> Checkmark or Record -> Pause.
 */
export const MorphIcon: React.FC<MorphIconProps> = ({ iconKey, children, className = '' }) => {
  const reduced = useReducedMotion();
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={iconKey}
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
          transition={SPRING_ICON_SWAP}
          className="inline-flex items-center justify-center"
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
