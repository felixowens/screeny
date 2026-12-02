import React, { useEffect, useId, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export interface MascotProps {
  /** Visual height in px */
  size?: number;
  variant?: 'hero' | 'badge';
  mood?: 'idle' | 'capturing' | 'celebrating' | 'recording';
  interactive?: boolean;
  /** Play a gentle mechanical shutter snap on mount */
  introSnap?: boolean;
  onClick?: () => void;
  className?: string;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - clamp(t, 0, 1), 3);
}

function easeInOutQuad(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

/**
 * Compact milled-ceramic Pocket Camera mark (matches Chrome toolbar icon 1:1).
 */
const CameraBadge: React.FC<{ size: number; mood?: MascotProps['mood']; className?: string }> = ({
  size,
  mood,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`select-none ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cb-shell" x1="32" y1="4" x2="32" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2B2826" />
        <stop offset="100%" stopColor="#161413" />
      </linearGradient>
      <linearGradient id="cb-glass" x1="22" y1="24" x2="42" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="55%" stopColor="#155DFC" />
        <stop offset="100%" stopColor="#0C2D84" />
      </linearGradient>
      <clipPath id="cb-body-clip">
        <rect x="11" y="13" width="42" height="38" rx="10" />
      </clipPath>
    </defs>

    {/* Anodized graphite outer squircle */}
    <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#cb-shell)" />
    {/* Seamless milled ceramic camera chassis */}
    <g clipPath="url(#cb-body-clip)">
      <rect x="11" y="13" width="42" height="38" rx="10" fill="#FFFFFF" />
      <rect x="11" y="13" width="42" height="13" fill="#F0EEEB" />
      <line x1="11" y1="26" x2="53" y2="26" stroke="#1A1817" strokeOpacity="0.08" strokeWidth="1" />
    </g>
    {/* Optical rangefinder window */}
    <rect x="16" y="17.5" width="9" height="5" rx="2" fill="#1A1817" />
    {/* Iconic Signal-Red shutter button */}
    <circle cx="44.5" cy="19.5" r="4" fill="#FF4F17" />
    <circle cx="43.5" cy="18.5" r="1.2" fill="#FFD6C7" opacity="0.7" />
    {/* Recording pulse dot when in Flow mode */}
    {mood === 'recording' && <circle cx="29" cy="20" r="2.1" fill="#FF3B30" />}
    {/* Precision multi-element cobalt lens */}
    <circle cx="32" cy="35" r="13.2" fill="#1A1817" />
    <circle cx="32" cy="35" r="10.4" fill="none" stroke="#A6A09B" strokeOpacity="0.35" strokeWidth="1.2" />
    <circle cx="32" cy="35" r="9.4" fill="url(#cb-glass)" />
    <circle cx="32" cy="35" r="4.6" fill="#0F1426" />
    {/* Specular glass glints */}
    <circle cx="28.8" cy="31.8" r="2.5" fill="#EFF6FF" />
    <circle cx="35.1" cy="37.8" r="1.15" fill="#BFDBFE" opacity="0.8" />
  </svg>
);

/**
 * Sculptural, Teenage-Engineering / Leica-inspired Screeny Pocket Camera.
 * Features a 60/120fps requestAnimationFrame multi-element optical parallax rig,
 * 6-blade mechanical iris shutter, tactile signal-red shutter button,
 * and a 4-beat storyboard that ejects a crisp mini framed screenshot on click/snap.
 */
export const ScreenyMascot: React.FC<MascotProps> = ({
  size = 112,
  variant = 'hero',
  mood = 'idle',
  interactive = true,
  introSnap = false,
  onClick,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const uid = useId().replace(/:/g, '');

  const svgRef = useRef<SVGSVGElement>(null);
  const cameraGroupRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);
  const shutterBtnRef = useRef<SVGGElement>(null);
  const lensBarrelRef = useRef<SVGGElement>(null);
  const irisGroupRef = useRef<SVGGElement>(null);
  const opticCoreRef = useRef<SVGGElement>(null);
  const specularRef = useRef<SVGGElement>(null);
  const flashBloomRef = useRef<SVGCircleElement>(null);
  const bracketsRef = useRef<SVGGElement>(null);
  const printCardRef = useRef<SVGGElement>(null);
  const statusLedRef = useRef<SVGCircleElement>(null);

  const rig = useRef({
    targetX: 0,
    targetY: 0,
    lookX: 0,
    lookY: 0,
    velX: 0,
    velY: 0,

    // Mechanical shutter storyboard
    snapActive: false,
    snapElapsed: 0,
    snapCount: 0,
    pressing: false,

    // Hover & drag tilt
    hovered: false,
    mood,
    time: 0,
  });

  useEffect(() => {
    rig.current.mood = mood;
    if (mood === 'celebrating' && !reduced) {
      triggerShutterSnap();
    }
  }, [mood, reduced]);

  function triggerShutterSnap() {
    if (reduced) return;
    const s = rig.current;
    s.snapActive = true;
    s.snapElapsed = 0;
    s.snapCount += 1;
  }

  useEffect(() => {
    if (variant !== 'hero' || !introSnap || reduced) return;
    const t = window.setTimeout(() => triggerShutterSnap(), 420);
    return () => window.clearTimeout(t);
  }, [variant, introSnap, reduced]);

  // Global cursor tracking for multi-element optical glass parallax
  useEffect(() => {
    if (variant !== 'hero' || !interactive || reduced) return;
    const onMove = (e: PointerEvent) => {
      const el = svgRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.56;
      rig.current.targetX = clamp((e.clientX - cx) / 220, -1, 1);
      rig.current.targetY = clamp((e.clientY - cy) / 200, -1, 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [variant, interactive, reduced]);

  // Master 60/120fps optical & mechanical storyboard loop
  useEffect(() => {
    if (variant !== 'hero') return;
    let rafId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const s = rig.current;
      s.time += dt;

      // Critically damped spring for optical tracking
      const k = 160;
      const d = 20;
      s.velX += ((s.targetX - s.lookX) * k - s.velX * d) * dt;
      s.velY += ((s.targetY - s.lookY) * k - s.velY * d) * dt;
      s.lookX += s.velX * dt;
      s.lookY += s.velY * dt;

      let camY = reduced ? 0 : Math.sin(s.time * 2.0) * 2.2;
      let camRot = reduced ? 0 : s.lookX * 2.4;
      let camScaleX = 1;
      let camScaleY = 1;
      let shutterDepress = s.pressing ? 1 : 0;
      let irisClose = s.pressing ? 0.55 : s.mood === 'capturing' ? 0.65 : 0; // 0 = open, 1 = closed
      let flashAlpha = 0;
      let bracketTight = s.hovered || s.pressing ? 1 : 0;
      let printY = 42;
      let printRot = 0;
      let printAlpha = 0;
      let printScale = 0.86;

      // 4-Beat Mechanical Shutter + Polaroid Frame Eject Storyboard
      if (s.snapActive && !reduced) {
        s.snapElapsed += dt;
        const t = s.snapElapsed;

        if (t < 0.14) {
          // BEAT 1 · Focus Lock + Shutter Press + Iris Close
          const p = easeInOutQuad(t / 0.14);
          bracketTight = 1 + p * 0.55;
          shutterDepress = p;
          irisClose = p * 0.92;
          camY = p * 3.5;
          camScaleX = 1 + p * 0.035;
          camScaleY = 1 - p * 0.04;
        } else if (t < 0.34) {
          // BEAT 2 · Optical Flash Bloom + Mechanical Recoil + Iris Snap Open
          const p = (t - 0.14) / 0.2;
          shutterDepress = 1 - easeOutCubic(p);
          irisClose = Math.max(0, 0.92 * (1 - easeOutCubic(p * 1.4)));
          flashAlpha = Math.sin(p * Math.PI) * 0.95;
          const recoil = Math.sin(p * Math.PI);
          camY = 3.5 * (1 - p) - recoil * 4.5;
          camScaleX = 1 - recoil * 0.025;
          camScaleY = 1 + recoil * 0.035;
          camRot += recoil * -2.2;
          bracketTight = 1.55 - p * 0.55;
        } else if (t < 1.35) {
          // BEAT 3 · Miniature Framed Screenshot Ejects Cleanly out Top Slot & Floats Up
          const p = (t - 0.34) / 1.01;
          const rise = easeOutCubic(Math.min(1, p * 1.55));
          printY = 34 - rise * 66;
          printRot = rise * (s.snapCount % 2 === 0 ? 7 : -7);
          printScale = 0.86 + rise * 0.14;
          if (p < 0.12) printAlpha = p / 0.12;
          else if (p > 0.72) printAlpha = Math.max(0, 1 - (p - 0.72) / 0.28);
          else printAlpha = 1;

          // Subtle spring settle on camera body
          const decay = Math.exp(-p * 5);
          camY += Math.sin(p * Math.PI * 3) * 1.8 * decay;
        } else {
          s.snapActive = false;
        }
      }

      // Apply camera body transform
      if (cameraGroupRef.current) {
        cameraGroupRef.current.setAttribute(
          'transform',
          `translate(140 ${(116 + camY).toFixed(2)}) rotate(${camRot.toFixed(2)}) scale(${camScaleX.toFixed(
            4,
          )} ${camScaleY.toFixed(4)}) translate(-140 -116)`,
        );
      }

      // Synced ambient shadow
      if (shadowRef.current) {
        const sc = 1 - clamp(-camY / 24, -0.15, 0.35);
        shadowRef.current.setAttribute('transform', `translate(140 184) scale(${sc.toFixed(3)} 1)`);
        shadowRef.current.setAttribute('opacity', (0.12 * sc).toFixed(3));
      }

      // Tactile Signal-Red Shutter Plunger
      if (shutterBtnRef.current) {
        shutterBtnRef.current.setAttribute('transform', `translate(0 ${(shutterDepress * 4.2).toFixed(2)})`);
      }

      // Multi-Element Optical Parallax inside Lens (outer barrel -> iris -> deep core -> dual glints!)
      const lx = s.lookX;
      const ly = s.lookY;
      if (lensBarrelRef.current) {
        lensBarrelRef.current.setAttribute('transform', `translate(${(lx * 1.6).toFixed(2)} ${(ly * 1.2).toFixed(2)})`);
      }
      if (irisGroupRef.current) {
        // When open (irisClose = 0), blades tuck cleanly outside the 29px lens rim so the
        // cobalt-sapphire coated optical glass shines vividly; on snap, blades sweep inward!
        const irisRot = irisClose * 48;
        const bladeReach = 34 - irisClose * 26;
        irisGroupRef.current.setAttribute(
          'transform',
          `translate(${(140 + lx * 2.2).toFixed(2)} ${(122 + ly * 1.8).toFixed(2)}) rotate(${irisRot.toFixed(1)})`,
        );
        irisGroupRef.current.setAttribute('opacity', (irisClose > 0.02 ? 0.96 : 0).toFixed(2));
        const blades = irisGroupRef.current.children;
        for (let i = 0; i < blades.length; i++) {
          blades[i].setAttribute('transform', `rotate(${i * 60}) translate(0 ${(-bladeReach).toFixed(1)})`);
        }
      }
      if (opticCoreRef.current) {
        opticCoreRef.current.setAttribute(
          'transform',
          `translate(${(lx * 4.6).toFixed(2)} ${(ly * 3.8).toFixed(2)})`,
        );
      }
      if (specularRef.current) {
        // Specular glints travel furthest across curved coated glass!
        specularRef.current.setAttribute(
          'transform',
          `translate(${(lx * 6.8).toFixed(2)} ${(ly * 5.4).toFixed(2)})`,
        );
      }

      // Flash bloom
      if (flashBloomRef.current) {
        flashBloomRef.current.setAttribute('opacity', flashAlpha.toFixed(3));
        const fs = 0.65 + flashAlpha * 0.65;
        flashBloomRef.current.setAttribute('transform', `translate(140 122) scale(${fs.toFixed(3)})`);
      }

      // Corner focus lock brackets tightening on hover / press
      if (bracketsRef.current) {
        const bs = 1 - bracketTight * 0.055;
        const bo = 0.28 + clamp(bracketTight, 0, 1) * 0.58;
        bracketsRef.current.setAttribute(
          'transform',
          `translate(140 ${(116 + camY * 0.6).toFixed(2)}) scale(${bs.toFixed(4)}) translate(-140 -116)`,
        );
        bracketsRef.current.setAttribute('opacity', bo.toFixed(3));
      }

      // Ejected miniature framed shot sliding cleanly out of top slot
      if (printCardRef.current) {
        printCardRef.current.setAttribute('opacity', printAlpha.toFixed(3));
        printCardRef.current.setAttribute(
          'transform',
          `translate(140 ${(72 + printY).toFixed(2)}) rotate(${printRot.toFixed(2)}) scale(${printScale.toFixed(
            3,
          )}) translate(-38 -24)`,
        );
      }

      // Subtle breathing LED in recording mode
      if (statusLedRef.current) {
        const pulse = s.mood === 'recording' ? 0.5 + 0.5 * Math.sin(s.time * 5.2) : 1;
        statusLedRef.current.setAttribute('opacity', pulse.toFixed(2));
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [variant, reduced]);

  if (variant === 'badge') {
    return <CameraBadge size={size} mood={mood} className={className} />;
  }

  const svgWidth = Math.round(size * (280 / 200));

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: svgWidth, height: size }}
    >
      <svg
        ref={svgRef}
        width={svgWidth}
        height={size}
        viewBox="0 0 280 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role={interactive ? 'button' : 'img'}
        tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? 'Screeny Pocket Camera — click shutter to snap' : 'Screeny Pocket Camera'}
        onPointerEnter={() => {
          rig.current.hovered = true;
        }}
        onPointerLeave={() => {
          rig.current.hovered = false;
          rig.current.pressing = false;
        }}
        onPointerDown={() => {
          if (!interactive) return;
          rig.current.pressing = true;
        }}
        onPointerUp={() => {
          if (!interactive) return;
          rig.current.pressing = false;
          triggerShutterSnap();
          onClick?.();
        }}
        onKeyDown={(e) => {
          if (!interactive) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerShutterSnap();
            onClick?.();
          }
        }}
        style={{
          overflow: 'visible',
          cursor: interactive ? 'pointer' : 'default',
        }}
        className="focus-ring rounded-2xl"
      >
        <defs>
          <linearGradient id={`chassis-${uid}`} x1="140" y1="64" x2="140" y2="174" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F5F4F2" />
          </linearGradient>
          <linearGradient id={`glass-${uid}`} x1="112" y1="94" x2="168" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#155DFC" />
            <stop offset="100%" stopColor="#0A2775" />
          </linearGradient>
          <radialGradient id={`bloom-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="55%" stopColor="#DBEAFE" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#2488F5" stopOpacity="0" />
          </radialGradient>
          <clipPath id={`body-clip-${uid}`}>
            <rect x="64" y="64" width="152" height="108" rx="26" />
          </clipPath>
          <clipPath id={`lens-clip-${uid}`}>
            <circle cx="140" cy="122" r="29" />
          </clipPath>
          {/* Soft top-slot clip so ejected mini-frame emerges physically out of the camera top */}
          <clipPath id={`slot-clip-${uid}`}>
            <rect x="52" y="-36" width="176" height="104" />
          </clipPath>
        </defs>

        {/* Synced soft studio ground shadow */}
        <ellipse
          ref={shadowRef}
          cx="0"
          cy="0"
          rx="62"
          ry="8.5"
          fill="#1A1817"
          opacity="0.12"
          transform="translate(140 184)"
        />

        {/* Ejected Miniature Framed Shot (emerges cleanly out of the camera's top slot!) */}
        <g clipPath={`url(#slot-clip-${uid})`} style={{ pointerEvents: 'none' }}>
          <g ref={printCardRef} opacity="0" transform="translate(140 106) translate(-38 -24)">
            <rect
              x="0"
              y="0"
              width="76"
              height="52"
              rx="10"
              fill="#FFFFFF"
              stroke="white"
              strokeWidth="6"
              paintOrder="stroke"
            />
            <rect x="0" y="0" width="76" height="52" rx="10" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1.5" />
            {/* Mini browser bar + crisp UI blocks */}
            <circle cx="9" cy="8" r="1.8" fill="#FF5F57" />
            <circle cx="14.5" cy="8" r="1.8" fill="#FEBC2E" />
            <circle cx="20" cy="8" r="1.8" fill="#28C840" />
            <line x1="2" y1="14" x2="74" y2="14" stroke="#F0EEEB" strokeWidth="1" />
            <rect x="8" y="19" width="28" height="24" rx="4.5" fill="#EFF6FF" />
            <circle cx="22" cy="31" r="6" fill="#155DFC" />
            <rect x="41" y="20" width="26" height="5" rx="2.5" fill="#1A1817" fillOpacity="0.8" />
            <rect x="41" y="29" width="20" height="4" rx="2" fill="#D6D3D1" />
            <rect x="41" y="37" width="15" height="5" rx="2.5" fill="#FF4F17" />
          </g>
        </g>

        {/* Precision Viewfinder Corner Focus Brackets (tighten smoothly on hover/press) */}
        <g ref={bracketsRef} stroke="#155DFC" strokeWidth="2.2" strokeLinecap="round" opacity="0.32" style={{ pointerEvents: 'none' }}>
          <path d="M46 66 V54 C46 50 49 47 53 47 H65" />
          <path d="M234 66 V54 C234 50 231 47 227 47 H215" />
          <path d="M46 168 V180 C46 184 49 187 53 187 H65" />
          <path d="M234 168 V180 C234 184 231 187 227 187 H215" />
        </g>

        {/* Main Sculptural Pocket Camera Chassis */}
        <g ref={cameraGroupRef} transform="translate(140 116) translate(-140 -116)">
          {/* Tactile Signal-Red Mechanical Shutter Plunger (top-right) */}
          <g ref={shutterBtnRef}>
            <rect
              x="173"
              y="49"
              width="28"
              height="18"
              rx="7.5"
              fill="#FF4F17"
              stroke="white"
              strokeWidth="10"
              strokeLinejoin="round"
              paintOrder="stroke"
            />
            <rect x="173" y="49" width="28" height="18" rx="7.5" fill="#FF4F17" />
            <rect x="179" y="52" width="14" height="3.2" rx="1.6" fill="#FFD6C7" opacity="0.78" />
          </g>

          {/* Left subtle tactile dial bump */}
          <rect
            x="84"
            y="57"
            width="20"
            height="10"
            rx="4"
            fill="#D6D3D1"
            stroke="white"
            strokeWidth="10"
            strokeLinejoin="round"
            paintOrder="stroke"
          />
          <rect x="84" y="57" width="20" height="10" rx="4" fill="#D6D3D1" />

          {/* Seamless Ceramic Body + White Die-Cut Sticker Rim */}
          <rect
            x="64"
            y="64"
            width="152"
            height="108"
            rx="26"
            fill={`url(#chassis-${uid})`}
            stroke="white"
            strokeWidth="16"
            strokeLinejoin="round"
            paintOrder="stroke"
          />

          {/* Internal milled stone upper deck & crisp hairline seam */}
          <g clipPath={`url(#body-clip-${uid})`}>
            <rect x="64" y="64" width="152" height="108" rx="26" fill={`url(#chassis-${uid})`} />
            <rect x="64" y="64" width="152" height="32" fill="#EFECE8" />
            <line x1="64" y1="96" x2="216" y2="96" stroke="#1A1817" strokeOpacity="0.08" strokeWidth="1.5" />
            {/* Subtle left matte grip texture strip */}
            <rect x="64" y="96" width="26" height="76" fill="#1A1817" fillOpacity="0.025" />
          </g>

          {/* Crisp neutral outer border outline (never harsh black) */}
          <rect x="64.75" y="64.75" width="150.5" height="106.5" rx="25.25" stroke="#1A1817" strokeOpacity="0.14" strokeWidth="1.5" />

          {/* Top-left Optical Rangefinder Window */}
          <rect x="80" y="74" width="24" height="13" rx="4.5" fill="#1A1817" />
          <rect x="83.5" y="77" width="10" height="4" rx="2" fill="#93C5FD" opacity="0.45" />

          {/* Status LED (warm emerald ready / pulsing coral recording) */}
          <circle
            ref={statusLedRef}
            cx="114"
            cy="80.5"
            r="3.2"
            fill={mood === 'recording' ? '#FF3B30' : '#10B981'}
          />

          {/* Tactile etched grip ribs on right side */}
          <g stroke="#1A1817" strokeOpacity="0.14" strokeWidth="1.8" strokeLinecap="round">
            <line x1="196" y1="112" x2="196" y2="148" />
            <line x1="202" y1="115" x2="202" y2="145" />
          </g>

          {/* ================= MULTI-ELEMENT COATED OPTICAL LENS RIG ================= */}
          <g ref={lensBarrelRef}>
            {/* Machined outer lens housing shadow */}
            <circle cx="140" cy="124" r="42" fill="#1A1817" fillOpacity="0.09" />
            {/* Outer anodized graphite barrel */}
            <circle cx="140" cy="122" r="41" fill="#1A1817" />
            {/* Machined metallic focus ring bevel */}
            <circle cx="140" cy="122" r="35.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="2" />
            <circle cx="140" cy="122" r="32.5" fill="#272422" />

            {/* Coated Sapphire-Cobalt Glass Element */}
            <g clipPath={`url(#lens-clip-${uid})`}>
              <circle cx="140" cy="122" r="29" fill={`url(#glass-${uid})`} />

              {/* Subtle violet/cyan lens coating arc */}
              <path
                d="M114 134 C122 148 156 150 167 132"
                stroke="#60A5FA"
                strokeOpacity="0.35"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Inner Optical Core */}
              <g ref={opticCoreRef}>
                <circle cx="140" cy="122" r="16" fill="#0B1120" />
                <circle cx="140" cy="122" r="11" fill="#172554" />
                <circle cx="140" cy="122" r="6.5" fill="#060913" />
              </g>

              {/* 6-Blade Mechanical Aperture Iris (tucked out when open, sweeps cleanly shut on snap!) */}
              <g ref={irisGroupRef} transform="translate(140 122)" opacity="0">
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <path
                    key={deg}
                    d="M-34 -30 L34 -30 L34 6 C12 2 -12 2 -34 6 Z"
                    fill="#181615"
                    stroke="#383431"
                    strokeWidth="0.9"
                    transform={`rotate(${deg}) translate(0 -34)`}
                  />
                ))}
              </g>

              {/* Dual Specular Glass Catchlights (track furthest across curved glass!) */}
              <g ref={specularRef}>
                <circle cx="129.5" cy="111.5" r="7.2" fill="#F0F7FF" fillOpacity="0.92" />
                <circle cx="150.5" cy="132" r="3.2" fill="#BFDBFE" fillOpacity="0.72" />
                <circle cx="123.5" cy="120" r="1.8" fill="#FFFFFF" fillOpacity="0.55" />
              </g>
            </g>

            {/* Inner crisp glass rim */}
            <circle cx="140" cy="122" r="29" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.2" />
          </g>

          {/* Exposure Flash Bloom Overlay */}
          <circle
            ref={flashBloomRef}
            cx="0"
            cy="0"
            r="38"
            fill={`url(#bloom-${uid})`}
            opacity="0"
            transform="translate(140 122) scale(0.65)"
            style={{ pointerEvents: 'none' }}
          />
        </g>
      </svg>
    </div>
  );
};
