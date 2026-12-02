import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { EASE_OUT } from './motion';

interface MascotProps {
  size?: number;
  mood?: 'idle' | 'capturing' | 'celebrating' | 'recording';
  interactive?: boolean;
  onClick?: () => void;
  className?: string;
}

const CONFETTI = [
  { angle: -145, dist: 34, color: '#155DFC', size: 5.5, rot: 22 },
  { angle: -108, dist: 38, color: '#00C46A', size: 5, rot: -18 },
  { angle: -72, dist: 38, color: '#7C3AED', size: 5.5, rot: 30 },
  { angle: -35, dist: 34, color: '#FF5E63', size: 5, rot: -25 },
  { angle: 25, dist: 30, color: '#F59E0B', size: 4.5, rot: 14 },
  { angle: 155, dist: 30, color: '#2488F5', size: 4.5, rot: -20 },
];

export const ScreenyMascot: React.FC<MascotProps> = ({
  size = 56,
  mood = 'idle',
  interactive = true,
  onClick,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [blinking, setBlinking] = useState(false);
  const [shutterDown, setShutterDown] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Layered relational depth: eyes track furthest, visor follows slightly, shell leans softly
  const eyeX = useSpring(rawX, { stiffness: 240, damping: 22, mass: 0.5 });
  const eyeY = useSpring(rawY, { stiffness: 240, damping: 22, mass: 0.5 });
  const visorX = useTransform(eyeX, (v) => v * 0.42);
  const visorY = useTransform(eyeY, (v) => v * 0.42);
  const bodyRotate = useTransform(eyeX, [-4, 4], [-3.2, 3.2]);

  useEffect(() => {
    if (!interactive || prefersReduced) return;
    const onMove = (e: PointerEvent) => {
      const el = rootRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 140));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 140));
      rawX.set(dx * 3.6);
      rawY.set(dy * 2.6);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [interactive, prefersReduced, rawX, rawY]);

  // Occasional gentle blink when idle
  useEffect(() => {
    if (prefersReduced) return;
    let timer: number;
    const schedule = () => {
      timer = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => setBlinking(false), 130);
        schedule();
      }, 3400 + Math.random() * 2800);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  useEffect(() => {
    if (mood === 'celebrating') {
      setBurstKey((k) => k + 1);
      setShutterDown(true);
      const t = window.setTimeout(() => setShutterDown(false), 180);
      return () => window.clearTimeout(t);
    }
  }, [mood]);

  const handleClick = () => {
    setShutterDown(true);
    setBlinking(true);
    setBurstKey((k) => k + 1);
    window.setTimeout(() => {
      setShutterDown(false);
      setBlinking(false);
    }, 170);
    onClick?.();
  };

  const isRec = mood === 'recording';
  const isBusy = mood === 'capturing';

  return (
    <div
      ref={rootRef}
      onClick={interactive ? handleClick : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? 'Screeny mascot — click to snap' : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick();
              }
            }
          : undefined
      }
      className={`relative inline-flex items-center justify-center select-none focus-ring rounded-2xl ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Celebratory confetti burst on snap / click */}
      {!prefersReduced && burstKey > 0 && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {CONFETTI.map((c, idx) => {
            const rad = (c.angle * Math.PI) / 180;
            const tx = Math.cos(rad) * (c.dist * (size / 56));
            const ty = Math.sin(rad) * (c.dist * (size / 56));
            return (
              <motion.span
                key={idx}
                initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                animate={{
                  x: tx,
                  y: ty,
                  scale: [0.4, 1.1, 0],
                  opacity: [1, 1, 0],
                  rotate: c.rot * 2,
                }}
                transition={{ duration: 0.56, ease: EASE_OUT }}
                style={{
                  position: 'absolute',
                  width: c.size,
                  height: c.size,
                  borderRadius: 1.5,
                  backgroundColor: c.color,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Ground shadow pulsing in sync with gentle float */}
      <span
        aria-hidden="true"
        className="animate-shadow-pulse pointer-events-none absolute -bottom-1.5 rounded-full"
        style={{
          width: size * 0.58,
          height: size * 0.12,
          background: '#1a1817',
          filter: 'blur(3px)',
        }}
      />

      <motion.div
        className={!prefersReduced && !isBusy ? 'animate-mascot-bob' : ''}
        style={{
          width: size,
          height: size,
          rotate: prefersReduced ? 0 : bodyRotate,
        }}
        animate={
          prefersReduced
            ? {}
            : burstKey > 0
              ? {
                  scale: [1, 0.9, 1.07, 1],
                  y: [0, 2, -5, 0],
                }
              : {}
        }
        transition={{ duration: 0.42, ease: EASE_OUT }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="screeny-shell" x1="32" y1="6" x2="32" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF6B2B" />
              <stop offset="100%" stopColor="#EE480F" />
            </linearGradient>
            <linearGradient id="screeny-sheen" x1="32" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Outer warm-white sticker rim (Agenti-quette signature white sticker outline) */}
          <rect
            x="4"
            y="6"
            width="56"
            height="52"
            rx="18"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="4"
          />

          {/* Main vermilion squircle body */}
          <rect x="6" y="8" width="52" height="48" rx="16" fill="url(#screeny-shell)" />
          <rect x="6" y="8" width="52" height="24" rx="16" fill="url(#screeny-sheen)" />

          {/* Tactile shutter button on top-right */}
          <motion.rect
            x="38"
            y="12"
            width="10"
            height="4.5"
            rx="2.25"
            fill="#FFFFFF"
            animate={{ y: shutterDown ? 14 : 12 }}
            transition={{ duration: 0.12, ease: EASE_OUT }}
          />

          {/* Camera body pill + visor tracking softly */}
          <motion.g style={{ x: prefersReduced ? 0 : visorX, y: prefersReduced ? 0 : visorY }}>
            {/* White viewfinder chassis */}
            <rect x="13" y="18" width="38" height="28" rx="10" fill="#FFFFFF" />
            {/* Dark warm-ink visor */}
            <rect x="17" y="22" width="30" height="20" rx="7" fill="#1A1817" />

            {/* Recording LED dot when in Flow mode */}
            {isRec && (
              <motion.circle
                cx="42.5"
                cy="25.5"
                r="2.2"
                fill="#FF4D4F"
                animate={{ opacity: [1, 0.35, 1] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}

            {/* Eyes tracking pointer */}
            <motion.g style={{ x: prefersReduced ? 0 : eyeX, y: prefersReduced ? 0 : eyeY }}>
              {blinking || isBusy ? (
                <>
                  <path
                    d="M23.5 32.2C25 30.2 27.5 30.2 29 32.2"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M35 32.2C36.5 30.2 39 30.2 40.5 32.2"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <rect x="23.2" y="27.2" width="5.8" height="9.4" rx="2.9" fill="#FFFFFF" />
                  <rect x="35" y="27.2" width="5.8" height="9.4" rx="2.9" fill="#FFFFFF" />
                  {/* Subtle peachy lens glints */}
                  <circle cx="25.1" cy="29.8" r="1.2" fill="#FFC2A3" />
                  <circle cx="36.9" cy="29.8" r="1.2" fill="#FFC2A3" />
                </>
              )}
            </motion.g>
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
};
