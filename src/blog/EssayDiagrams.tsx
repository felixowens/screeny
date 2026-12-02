import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ScreenyMascot } from '../design/Mascot';
import { SPRING_FAN } from '../design/motion';

/**
 * Bespoke Screeny Essay Hero Illustration:
 * Original Ceramic Pocket Camera framed inside cobalt crop handles,
 * flanked symmetrically by translucent viewport slices & seam guides fading into white.
 */
export const EssayHeroIllustration: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-[164px] w-full max-w-[560px] items-center justify-center overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent 2%, black 18%, black 82%, transparent 98%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 2%, black 18%, black 82%, transparent 98%)',
        }}
      >
        <svg
          width="540"
          height="156"
          viewBox="0 0 540 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <line
            x1="28"
            y1="78"
            x2="512"
            y2="78"
            stroke="#155DFC"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          <rect
            x="44"
            y="44"
            width="86"
            height="62"
            rx="10"
            fill="#FAFAF9"
            stroke="#155DFC"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <rect x="54" y="54" width="38" height="5" rx="2.5" fill="#155DFC" fillOpacity="0.18" />
          <rect x="54" y="65" width="66" height="16" rx="4" fill="#EFF6FF" />
          <rect x="54" y="86" width="30" height="10" rx="3" fill="#E7E5E4" fillOpacity="0.7" />
          <rect x="89" y="86" width="31" height="10" rx="3" fill="#E7E5E4" fillOpacity="0.7" />

          <rect
            x="146"
            y="26"
            width="54"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke="#7C3AED"
            strokeOpacity="0.3"
            strokeWidth="1.2"
            strokeDasharray="2.5 2.5"
          />
          <circle cx="157" cy="37" r="2.2" fill="#7C3AED" fillOpacity="0.55" />
          <rect x="163" y="35" width="26" height="4" rx="2" fill="#7C3AED" fillOpacity="0.22" />
          <rect x="155" y="46" width="36" height="14" rx="4" fill="#F5F3FF" />

          <rect
            x="136"
            y="92"
            width="62"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke="#10B981"
            strokeOpacity="0.34"
            strokeWidth="1.2"
          />
          <rect x="145" y="102" width="28" height="4" rx="2" fill="#10B981" fillOpacity="0.45" />
          <rect x="145" y="111" width="44" height="14" rx="4" fill="#ECFDF5" />

          <rect
            x="342"
            y="34"
            width="92"
            height="74"
            rx="10"
            fill="#FFFFFF"
            stroke="#155DFC"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <rect x="353" y="45" width="42" height="5" rx="2.5" fill="#155DFC" fillOpacity="0.32" />
          <rect x="353" y="56" width="70" height="20" rx="5" fill="#EFF6FF" />
          <line
            x1="342"
            y1="84"
            x2="434"
            y2="84"
            stroke="#FF4F17"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <rect x="353" y="91" width="32" height="9" rx="3" fill="#F5F5F4" />
          <rect x="390" y="91" width="33" height="9" rx="3" fill="#F5F5F4" />

          <rect
            x="448"
            y="54"
            width="52"
            height="44"
            rx="8"
            fill="#FAFAF9"
            stroke="#FF4F17"
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeDasharray="2.5 2.5"
          />
          <rect x="457" y="64" width="22" height="4" rx="2" fill="#FF4F17" fillOpacity="0.35" />
          <rect x="457" y="73" width="34" height="16" rx="4" fill="#FFF1EB" />

          <rect
            x="386"
            y="18"
            width="56"
            height="28"
            rx="7"
            fill="#FFFFFF"
            stroke="#E7E5E4"
            strokeWidth="1.2"
          />
          <rect x="396" y="29" width="36" height="5" rx="2.5" fill="#D6D3D1" />

          <rect x="116" y="118" width="5" height="5" rx="1" transform="rotate(45 116 118)" fill="#155DFC" fillOpacity="0.35" />
          <rect x="424" y="122" width="5" height="5" rx="1" transform="rotate(45 424 122)" fill="#FF4F17" fillOpacity="0.45" />
          <circle cx="332" cy="116" r="2.5" fill="#10B981" fillOpacity="0.5" />
        </svg>
      </div>

      <motion.div
        initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={SPRING_FAN}
        className="relative z-10 flex size-[122px] items-center justify-center rounded-[22px] border-[1.5px] border-[#155dfc]/35 bg-white/90 shadow-[0_8px_28px_rgba(21,93,252,0.08)] backdrop-blur-xs"
      >
        <span className="pointer-events-none absolute -top-1.5 -left-1.5 size-2.5 rounded-[3px] border-[1.5px] border-[#155dfc] bg-white" />
        <span className="pointer-events-none absolute -top-1.5 -right-1.5 size-2.5 rounded-[3px] border-[1.5px] border-[#155dfc] bg-white" />
        <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 size-2.5 rounded-[3px] border-[1.5px] border-[#155dfc] bg-white" />
        <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 size-2.5 rounded-[3px] border-[1.5px] border-[#155dfc] bg-white" />

        <ScreenyMascot size={92} introSnap />
      </motion.div>
    </div>
  );
};
