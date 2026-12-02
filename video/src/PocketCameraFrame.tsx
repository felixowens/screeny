import React from 'react';
import { interpolate } from 'remotion';

interface PocketCameraFrameProps {
  /** Local frame number relative to when the shutter snap begins (negative = before snap) */
  snapFrame: number;
  /** Subtle optical parallax coordinates in [-1, 1] */
  lookX?: number;
  lookY?: number;
  scale?: number;
  idPrefix: string;
}

/**
 * 100% Frame-Deterministic Screeny Pocket Camera for Remotion rendering.
 * Zero rAF or wall-clock state: every pixel is a pure function of `snapFrame`, `lookX`, `lookY`.
 */
export const PocketCameraFrame: React.FC<PocketCameraFrameProps> = ({
  snapFrame,
  lookX = 0,
  lookY = 0,
  scale = 1,
  idPrefix,
}) => {
  // 4-Beat deterministic mechanical shutter storyboard (frames @ 30fps):
  // -6..0: focus lock & bracket tighten
  //  0..5: red shutter depress + 6-blade iris sweeps shut
  //  5..12: coated sapphire flash bloom + recoil + iris snaps open
  //  8..42: miniature framed browser card ejects out top slot
  const bracketTight = interpolate(snapFrame, [-8, 0, 5, 16], [0, 0.7, 1.35, 0.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shutterDepress = interpolate(snapFrame, [-1, 3, 9], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const irisClose = interpolate(snapFrame, [0, 4, 10], [0, 0.96, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flashAlpha = interpolate(snapFrame, [4, 7, 13], [0, 0.94, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(snapFrame, [0, 4, 9, 17], [0, 4.5, -5.5, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camScaleY = interpolate(snapFrame, [0, 4, 9, 16], [1, 0.955, 1.03, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camScaleX = interpolate(snapFrame, [0, 4, 9, 16], [1, 1.035, 0.98, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const printRise = interpolate(snapFrame, [9, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const printEased = 1 - Math.pow(1 - printRise, 3);
  const printAlpha = interpolate(snapFrame, [8, 13, 38, 48], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const printY = 38 - printEased * 72;
  const printRot = printEased * -6.5;

  const bladeReach = 34 - irisClose * 26;
  const irisRot = irisClose * 48;

  return (
    <svg
      width={280 * scale}
      height={200 * scale}
      viewBox="0 0 280 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={`ch-${idPrefix}`} x1="140" y1="64" x2="140" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F5F4F2" />
        </linearGradient>
        <linearGradient id={`gl-${idPrefix}`} x1="112" y1="94" x2="168" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="52%" stopColor="#155DFC" />
          <stop offset="100%" stopColor="#0A2775" />
        </linearGradient>
        <radialGradient id={`bl-${idPrefix}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="55%" stopColor="#DBEAFE" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#2488F5" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`bc-${idPrefix}`}>
          <rect x="64" y="64" width="152" height="108" rx="26" />
        </clipPath>
        <clipPath id={`lc-${idPrefix}`}>
          <circle cx="140" cy="122" r="29" />
        </clipPath>
        <clipPath id={`sc-${idPrefix}`}>
          <rect x="44" y="-52" width="192" height="118" />
        </clipPath>
      </defs>

      {/* Studio ground shadow */}
      <ellipse cx="140" cy="184" rx="64" ry="8.5" fill="#1A1817" opacity="0.12" />

      {/* Ejected miniature framed shot sliding cleanly out top slot */}
      <g clipPath={`url(#sc-${idPrefix})`}>
        <g
          opacity={printAlpha}
          transform={`translate(140 ${74 + printY}) rotate(${printRot}) scale(${0.88 + printEased * 0.14}) translate(-42 -26)`}
        >
          <rect x="0" y="0" width="84" height="56" rx="10" fill="#FFFFFF" stroke="white" strokeWidth="6" paintOrder="stroke" />
          <rect x="0" y="0" width="84" height="56" rx="10" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1.5" />
          <circle cx="10" cy="8.5" r="2" fill="#FF5F57" />
          <circle cx="16" cy="8.5" r="2" fill="#FEBC2E" />
          <circle cx="22" cy="8.5" r="2" fill="#28C840" />
          <line x1="2" y1="15" x2="82" y2="15" stroke="#F0EEEB" strokeWidth="1" />
          <rect x="9" y="20" width="30" height="27" rx="5" fill="#EFF6FF" />
          <circle cx="24" cy="33.5" r="6.5" fill="#155DFC" />
          <rect x="45" y="22" width="28" height="5.5" rx="2.75" fill="#1A1817" fillOpacity="0.82" />
          <rect x="45" y="31.5" width="22" height="4.5" rx="2.25" fill="#D6D3D1" />
          <rect x="45" y="40" width="16" height="5.5" rx="2.75" fill="#FF4F17" />
        </g>
      </g>

      {/* Corner viewfinder focus lock brackets */}
      <g
        stroke="#155DFC"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity={0.35 + Math.min(1, bracketTight) * 0.58}
        transform={`translate(140 116) scale(${1 - bracketTight * 0.055}) translate(-140 -116)`}
      >
        <path d="M44 66 V52 C44 48 47 45 51 45 H65" />
        <path d="M236 66 V52 C236 48 233 45 229 45 H215" />
        <path d="M44 168 V182 C44 186 47 189 51 189 H65" />
        <path d="M236 168 V182 C236 186 233 189 229 189 H215" />
      </g>

      {/* Main Ceramic + Graphite Pocket Camera */}
      <g transform={`translate(140 ${116 + camY}) scale(${camScaleX} ${camScaleY}) translate(-140 -116)`}>
        {/* Signal-Red Mechanical Shutter Plunger */}
        <g transform={`translate(0 ${shutterDepress * 4.6})`}>
          <rect x="173" y="49" width="28" height="18" rx="7.5" fill="#FF4F17" stroke="white" strokeWidth="10" strokeLinejoin="round" paintOrder="stroke" />
          <rect x="173" y="49" width="28" height="18" rx="7.5" fill="#FF4F17" />
          <rect x="179" y="52" width="14" height="3.2" rx="1.6" fill="#FFD6C7" opacity="0.8" />
        </g>

        {/* Left dial */}
        <rect x="84" y="57" width="20" height="10" rx="4" fill="#D6D3D1" stroke="white" strokeWidth="10" strokeLinejoin="round" paintOrder="stroke" />
        <rect x="84" y="57" width="20" height="10" rx="4" fill="#D6D3D1" />

        {/* Die-cut white sticker rim + body */}
        <rect x="64" y="64" width="152" height="108" rx="26" fill={`url(#ch-${idPrefix})`} stroke="white" strokeWidth="16" strokeLinejoin="round" paintOrder="stroke" />
        <g clipPath={`url(#bc-${idPrefix})`}>
          <rect x="64" y="64" width="152" height="108" rx="26" fill={`url(#ch-${idPrefix})`} />
          <rect x="64" y="64" width="152" height="32" fill="#EFECE8" />
          <line x1="64" y1="96" x2="216" y2="96" stroke="#1A1817" strokeOpacity="0.08" strokeWidth="1.5" />
          <rect x="64" y="96" width="26" height="76" fill="#1A1817" fillOpacity="0.025" />
        </g>
        <rect x="64.75" y="64.75" width="150.5" height="106.5" rx="25.25" stroke="#1A1817" strokeOpacity="0.14" strokeWidth="1.5" />

        {/* Rangefinder window + ready emerald LED */}
        <rect x="80" y="74" width="24" height="13" rx="4.5" fill="#1A1817" />
        <rect x="83.5" y="77" width="10" height="4" rx="2" fill="#93C5FD" opacity="0.45" />
        <circle cx="114" cy="80.5" r="3.2" fill="#10B981" />

        {/* Tactile grip ribs */}
        <g stroke="#1A1817" strokeOpacity="0.14" strokeWidth="1.8" strokeLinecap="round">
          <line x1="196" y1="112" x2="196" y2="148" />
          <line x1="202" y1="115" x2="202" y2="145" />
        </g>

        {/* Multi-element optical cobalt lens */}
        <g transform={`translate(${lookX * 1.8} ${lookY * 1.4})`}>
          <circle cx="140" cy="124" r="42" fill="#1A1817" fillOpacity="0.09" />
          <circle cx="140" cy="122" r="41" fill="#1A1817" />
          <circle cx="140" cy="122" r="35.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="2" />
          <circle cx="140" cy="122" r="32.5" fill="#272422" />

          <g clipPath={`url(#lc-${idPrefix})`}>
            <circle cx="140" cy="122" r="29" fill={`url(#gl-${idPrefix})`} />
            <path d="M114 134 C122 148 156 150 167 132" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" />
            <g transform={`translate(${lookX * 4.5} ${lookY * 3.6})`}>
              <circle cx="140" cy="122" r="16" fill="#0B1120" />
              <circle cx="140" cy="122" r="11" fill="#172554" />
              <circle cx="140" cy="122" r="6.5" fill="#060913" />
            </g>

            {/* 6-blade iris sweeps shut cleanly on snap */}
            {irisClose > 0.02 && (
              <g transform={`translate(${140 + lookX * 2} ${122 + lookY * 1.6}) rotate(${irisRot})`}>
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <path
                    key={deg}
                    d="M-34 -30 L34 -30 L34 6 C12 2 -12 2 -34 6 Z"
                    fill="#181615"
                    stroke="#383431"
                    strokeWidth="0.9"
                    transform={`rotate(${deg}) translate(0 ${-bladeReach})`}
                  />
                ))}
              </g>
            )}

            {/* Dual specular glass glints tracking ahead */}
            <g transform={`translate(${lookX * 6.8} ${lookY * 5.2})`}>
              <circle cx="129.5" cy="111.5" r="7.2" fill="#F0F7FF" fillOpacity="0.92" />
              <circle cx="150.5" cy="132" r="3.2" fill="#BFDBFE" fillOpacity="0.72" />
              <circle cx="123.5" cy="120" r="1.8" fill="#FFFFFF" fillOpacity="0.55" />
            </g>
          </g>

          <circle cx="140" cy="122" r="29" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.2" />
        </g>

        {/* Optical flash bloom */}
        <circle
          cx="140"
          cy="122"
          r="38"
          fill={`url(#bl-${idPrefix})`}
          opacity={flashAlpha}
          transform={`translate(140 122) scale(${0.65 + flashAlpha * 0.65}) translate(-140 -122)`}
        />
      </g>
    </svg>
  );
};
