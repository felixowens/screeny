import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';
import { EASE_FAST } from './motion';

export interface ToastData {
  id: string;
  message: string;
  meta?: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: 'default' | 'success';
}

interface PillToastProps {
  toast: ToastData | null;
  onDismiss: () => void;
}

/**
 * Agenti-quette-inspired concentric pill-in-pill floating toast:
 * 40px outer pill (border-radius 999px, 1.5px hairline) with 28px inner action pill.
 */
export const PillToast: React.FC<PillToastProps> = ({ toast, onDismiss }) => {
  const reduced = useReducedMotion();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-[70px] z-50 flex justify-center px-4"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.96 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: EASE_FAST }}
            className="pointer-events-auto inline-flex h-10 max-w-full items-center gap-2 rounded-full border-[1.5px] border-[#e7e5e4] bg-white pl-3 pr-1.5 font-rounded text-[13px] font-semibold text-[#1a1817] shadow-[0_6px_24px_rgba(26,24,23,0.10)]"
          >
            <span
              className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full ${
                toast.tone === 'success'
                  ? 'bg-[#00c46a]/15 text-[#00a357]'
                  : 'bg-[#ff5a1f]/12 text-[#ff5a1f]'
              }`}
            >
              {toast.tone === 'success' ? <Check className="size-3.5 stroke-[2.6]" /> : <Sparkles className="size-3" />}
            </span>
            <span className="truncate">{toast.message}</span>
            {toast.meta && (
              <span className="tabular text-[#928c88]">{toast.meta}</span>
            )}
            {toast.actionLabel && toast.onAction ? (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.();
                  onDismiss();
                }}
                className="press press-compact focus-ring ml-0.5 inline-flex h-7 shrink-0 cursor-pointer items-center rounded-full bg-[#f5f5f4] px-2.5 font-rounded text-[12px] font-bold text-[#635d58] hover:bg-[#e7e5e4] hover:text-[#1a1817]"
              >
                {toast.actionLabel}
              </button>
            ) : (
              <span className="w-1.5" />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
