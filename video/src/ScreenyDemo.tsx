import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, EASE_IN_OUT, EASE_OUT, EASE_SLOT, FONTS, OVERLAP, SHOTS } from './tokens';
import { Whip } from './transitions';
import { PocketCameraFrame } from './PocketCameraFrame';

export interface ScreenyDemoProps {
  stamp?: boolean;
}

const DOT_GRID_BG: React.CSSProperties = {
  backgroundColor: '#FAFAF9',
  backgroundImage: 'radial-gradient(rgba(26, 24, 23, 0.11) 1.3px, transparent 1.3px)',
  backgroundSize: '26px 26px',
};

/** Clean macOS-style vector cursor with subtle press-down scale & cobalt click ring */
const DemoCursor: React.FC<{ x: number; y: number; clickProgress?: number; opacity?: number }> = ({
  x,
  y,
  clickProgress = 0,
  opacity = 1,
}) => {
  const pressScale = 1 - Math.sin(Math.min(1, clickProgress) * Math.PI) * 0.16;
  const ringScale = 0.4 + clickProgress * 1.4;
  const ringOpacity = clickProgress > 0 && clickProgress < 1 ? (1 - clickProgress) * 0.7 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        opacity,
        pointerEvents: 'none',
        transform: `scale(${pressScale})`,
        transformOrigin: '4px 4px',
        zIndex: 40,
      }}
    >
      {ringOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: -18,
            top: -18,
            width: 36,
            height: 36,
            borderRadius: 999,
            border: '2.5px solid #155DFC',
            opacity: ringOpacity,
            transform: `scale(${ringScale})`,
          }}
        />
      )}
      <svg width="34" height="34" viewBox="0 0 28 28" fill="none" style={{ filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.22))' }}>
        <path
          d="M5 3.5L21.5 13.8L14.2 15.6L10.8 22.8L5 3.5Z"
          fill="#1A1817"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/** Editorial top headline strip with crisp decel entrance */
const EditorialHeading: React.FC<{
  eyebrow: string;
  headline: string;
  accent?: string;
  frame: number;
  start?: number;
}> = ({ eyebrow, headline, accent = COLORS.cobalt, frame, start = 6 }) => {
  const p = interpolate(frame, [start, start + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });
  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        zIndex: 25,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          height: 30,
          padding: '0 14px',
          borderRadius: 999,
          backgroundColor: '#FFFFFF',
          border: '1px solid #E7E5E4',
          boxShadow: '0 2px 8px rgba(26,24,23,0.05)',
          fontFamily: FONTS.mono,
          fontSize: 14,
          fontWeight: 600,
          color: COLORS.secondary,
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: accent }} />
        {eyebrow}
      </div>
      <h2
        style={{
          margin: '14px 0 0',
          fontFamily: FONTS.display,
          fontSize: 52,
          fontWeight: 600,
          letterSpacing: '-0.03em',
          lineHeight: 1.08,
          color: COLORS.ink,
          textAlign: 'center',
        }}
      >
        {headline}
      </h2>
    </div>
  );
};

// =============================================================================
// SHOT 1 · HOOK (0..114) — Pocket Camera optical snap + kinetic promise
// =============================================================================
const ShotHook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camSpring = spring({ frame: f - 4, fps, config: { damping: 24, stiffness: 220, mass: 0.9 } });
  const titleIn = interpolate(f, [24, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });
  const subIn = interpolate(f, [34, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });

  // Subtle living optical light drift across the cobalt lens
  const lookX = interpolate(f, [0, 45, 95], [-0.45, 0.35, 0.1], { extrapolateRight: 'clamp' });
  const lookY = interpolate(f, [0, 50, 95], [-0.25, 0.2, -0.05], { extrapolateRight: 'clamp' });

  const proofCards = [
    { x: -330, y: 26, rot: -13, accent: '#7C3AED', soft: '#F5F3FF', badge: '01', delay: 8 },
    { x: -175, y: -14, rot: -6, accent: '#155DFC', soft: '#EFF6FF', badge: '02', delay: 5 },
    { x: 175, y: -14, rot: 6, accent: '#10B981', soft: '#ECFDF5', badge: '03', delay: 5 },
    { x: 330, y: 26, rot: 13, accent: '#FF4F17', soft: '#FFF1EB', badge: '04', delay: 8 },
  ];

  return (
    <Whip side="out" at={SHOTS.hook.dur - OVERLAP} dur={OVERLAP} id="whip-1-out">
      <AbsoluteFill style={{ ...DOT_GRID_BG, alignItems: 'center', justifyContent: 'center' }}>
        {/* Centered Hero Stage */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: -24 }}>
          <div style={{ position: 'relative', width: 920, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Dashed viewfinder drafting frame */}
            <div
              style={{
                position: 'absolute',
                width: 780,
                height: 240,
                borderRadius: 34,
                border: '2px dashed #D6D3D1',
                opacity: interpolate(f, [0, 18], [0, 0.85], { extrapolateRight: 'clamp' }),
              }}
            />

            {/* Fanned crisp proof cards */}
            {proofCards.map((c) => {
              const sp = spring({ frame: f - c.delay, fps, config: { damping: 22, stiffness: 180 } });
              return (
                <div
                  key={c.badge}
                  style={{
                    position: 'absolute',
                    width: 190,
                    height: 134,
                    borderRadius: 20,
                    background: '#FFFFFF',
                    border: '1.5px solid #E7E5E4',
                    boxShadow: '0 14px 36px rgba(26,24,23,0.08)',
                    padding: 12,
                    transform: `translate(${c.x * sp}px, ${(c.y - 6) * sp}px) rotate(${c.rot * sp}deg) scale(${0.8 + 0.2 * sp})`,
                    opacity: Math.min(1, sp * 1.4),
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: '#E7E5E4' }} />
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: '#E7E5E4' }} />
                    <span style={{ marginLeft: 'auto', fontFamily: FONTS.rounded, fontSize: 13, fontWeight: 700, color: c.accent }}>
                      {c.badge}
                    </span>
                  </div>
                  <div style={{ height: 82, borderRadius: 11, background: c.soft, padding: 10, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div style={{ height: 8, width: '64%', borderRadius: 99, background: c.accent, opacity: 0.78 }} />
                    <div style={{ display: 'flex', gap: 6 }}>
                      <div style={{ flex: 1, height: 34, borderRadius: 7, background: '#FFFFFF' }} />
                      <div style={{ flex: 1, height: 34, borderRadius: 7, background: '#FFFFFF' }} />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Sculptural Screeny Pocket Camera snapping cleanly at frame 26 */}
            <div style={{ position: 'relative', zIndex: 10, transform: `scale(${0.84 + 0.16 * camSpring}) translateY(${(1 - camSpring) * 18}px)` }}>
              <PocketCameraFrame snapFrame={f - 26} lookX={lookX} lookY={lookY} scale={1.36} idPrefix="hook" />
            </div>
          </div>

          {/* Crisp Display Headline + Subtitle */}
          <h1
            style={{
              margin: '26px 0 0',
              fontFamily: FONTS.display,
              fontSize: 82,
              fontWeight: 600,
              letterSpacing: '-0.035em',
              lineHeight: 1.04,
              color: COLORS.ink,
              opacity: titleIn,
              transform: `translateY(${(1 - titleIn) * 20}px)`,
            }}
          >
            Screenshots worth shipping.
          </h1>
          <p
            style={{
              margin: '18px 0 0',
              fontFamily: FONTS.display,
              fontSize: 28,
              fontWeight: 400,
              letterSpacing: '-0.015em',
              color: COLORS.secondary,
              opacity: subIn,
              transform: `translateY(${(1 - subIn) * 14}px)`,
            }}
          >
            Crisp 2× full pages and Mobbin product flows, straight from Chrome.
          </p>
        </div>
      </AbsoluteFill>
    </Whip>
  );
};

// =============================================================================
// SHOT 2 · CAPTURE PROOF (102..282) — Real 3x Popup + Sticky-Free Full-Page Stitch
// =============================================================================
const ShotCapture: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Frame 0..12: Whip in
  // Frame 20..50: Cursor glides onto "Full page" row in real 3x Popup -> switches idle -> fullpage hover at f=40, clicks at f=50
  // Frame 55..140: Target webpage scrolls cleanly inside browser viewport while sticky header pins on slice 1 and hides cleanly on slices 2..4!
  const popupEnter = spring({ frame: f - 8, fps, config: { damping: 24, stiffness: 220 } });
  const browserEnter = spring({ frame: f - 12, fps, config: { damping: 24, stiffness: 200 } });

  const hoveredFull = f >= 38;
  const clickedFull = f >= 50;

  // Cursor path from bottom-right of popup onto "Full page" button
  const cMove = interpolate(f, [18, 44], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT });
  const cursorX = interpolate(cMove, [0, 1], [540, 342]);
  const cursorY = interpolate(cMove, [0, 1], [770, 566]);
  const cursorClick = interpolate(f, [49, 57], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorOpacity = interpolate(f, [14, 22, 62, 72], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Live clean page scroll after click (f=56..140) — stops with cards + dark footer cleanly composed
  const scrollP = interpolate(f, [56, 138], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT });
  const scrollOffset = scrollP * 370;
  const stitchProgress = interpolate(f, [56, 144], [12, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const hudStatus =
    f < 78 ? 'Pinning header · 1 / 4' : f < 108 ? 'Stripping sticky · 2 / 4' : f < 136 ? 'Stitching 4 / 4' : 'Stitched · 2× PNG';
  const hudVisible = interpolate(f, [54, 62], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_OUT });

  // Subtle shutter rim confirm pulse at f=140
  const flashRim = interpolate(f, [138, 142, 152], [0, 0.85, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Whip side="in" at={0} dur={OVERLAP} id="whip-2-in">
      <Whip side="out" at={SHOTS.capture.dur - OVERLAP} dur={OVERLAP} id="whip-2-out">
        <AbsoluteFill style={DOT_GRID_BG}>
          <EditorialHeading eyebrow="FULL-PAGE CAPTURE" headline="Strip sticky headers automatically." frame={f} start={10} />

          {/* Split Stage: Real 3x Screeny Popup (left) + Target Browser Viewport (right) */}
          <div style={{ position: 'absolute', top: 232, left: 110, right: 110, bottom: 72, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 52 }}>
            {/* Real 3x Screeny Extension Popup */}
            <div
              style={{
                width: 416,
                height: 660,
                borderRadius: 24,
                overflow: 'hidden',
                background: '#FFFFFF',
                border: '1px solid rgba(26,24,23,0.1)',
                boxShadow: '0 24px 64px rgba(26,24,23,0.12), 0 4px 14px rgba(26,24,23,0.06)',
                transform: `translateY(${(1 - popupEnter) * 32}px) scale(${clickedFull ? 0.985 : 1})`,
                opacity: Math.min(1, popupEnter * 1.4),
                position: 'relative',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile(hoveredFull ? 'captures/popup-fullpage.png' : 'captures/popup-idle.png')}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Live Simulated Browser Viewport demonstrating sticky-header stripping + Shadow DOM HUD */}
            <div
              style={{
                flex: 1,
                maxWidth: 1120,
                height: 660,
                borderRadius: 24,
                overflow: 'hidden',
                background: '#FFFFFF',
                border: '1px solid rgba(26,24,23,0.1)',
                boxShadow: '0 24px 64px rgba(26,24,23,0.11), 0 4px 14px rgba(26,24,23,0.05)',
                transform: `translateY(${(1 - browserEnter) * 38}px)`,
                opacity: Math.min(1, browserEnter * 1.4),
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Crisp Chrome Browser Top Bar */}
              <div style={{ height: 48, background: '#FAFAF9', borderBottom: '1px solid #E7E5E4', display: 'flex', alignItems: 'center', padding: '0 18px', gap: 8, flexShrink: 0 }}>
                <span style={{ width: 11, height: 11, borderRadius: 999, background: '#FF5F57' }} />
                <span style={{ width: 11, height: 11, borderRadius: 999, background: '#FEBC2E' }} />
                <span style={{ width: 11, height: 11, borderRadius: 999, background: '#28C840' }} />
                <div style={{ margin: '0 auto', padding: '5px 24px', borderRadius: 9, background: '#EFEFED', fontFamily: FONTS.mono, fontSize: 13, color: COLORS.secondary }}>
                  acme.design/changelog
                </div>
                <div style={{ width: 48 }} />
              </div>

              {/* Scrolling Page Body */}
              <div style={{ position: 'relative', flex: 1, overflow: 'hidden', background: '#FFFFFF' }}>
                <div style={{ transform: `translateY(${-scrollOffset}px)`, padding: '0 72px 80px' }}>
                  {/* Sticky Header — Pinned ONLY at top (scrollOffset = 0), never repeats! */}
                  <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F0EEEB' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 26, height: 26, borderRadius: 8, background: COLORS.ink }} />
                      <span style={{ fontFamily: FONTS.display, fontSize: 17, fontWeight: 600, color: COLORS.ink }}>Acme Studio</span>
                    </div>
                    <div style={{ display: 'flex', gap: 22, fontFamily: FONTS.display, fontSize: 14, color: COLORS.secondary }}>
                      <span>Product</span>
                      <span>Changelog</span>
                      <span>Pricing</span>
                    </div>
                    <div style={{ padding: '7px 14px', borderRadius: 999, background: COLORS.cobalt, color: '#FFFFFF', fontFamily: FONTS.rounded, fontSize: 13, fontWeight: 700 }}>
                      Get started
                    </div>
                  </div>

                  {/* Hero Section */}
                  <div style={{ padding: '52px 0 40px', textAlign: 'center' }}>
                    <span style={{ display: 'inline-block', padding: '5px 14px', borderRadius: 999, background: '#EFF6FF', color: COLORS.cobalt, fontFamily: FONTS.rounded, fontSize: 13, fontWeight: 700 }}>
                      RELEASE 2.4
                    </span>
                    <div style={{ marginTop: 16, fontFamily: FONTS.display, fontSize: 42, fontWeight: 600, letterSpacing: '-0.03em', color: COLORS.ink }}>
                      Design systems that stay sharp
                    </div>
                    <div style={{ marginTop: 10, fontFamily: FONTS.display, fontSize: 18, color: COLORS.secondary }}>
                      Clean scroll stitching without duplicated navbars or floating chat widgets.
                    </div>
                  </div>

                  {/* Feature Cards Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 26 }}>
                    {[
                      { title: 'Optical precision', tag: '2× DPR', col: '#155DFC', soft: '#EFF6FF' },
                      { title: 'SPA scroll detection', tag: 'Nested', col: '#7C3AED', soft: '#F5F3FF' },
                      { title: 'Privacy blur prep', tag: 'Instant', col: '#10B981', soft: '#ECFDF5' },
                      { title: 'Mobbin ZIP export', tag: 'Manifest', col: '#FF4F17', soft: '#FFF1EB' },
                    ].map((card) => (
                      <div key={card.title} style={{ padding: 24, borderRadius: 18, background: '#FAFAF9', border: '1px solid #E7E5E4' }}>
                        <span style={{ display: 'inline-block', padding: '4px 10px', borderRadius: 999, background: card.soft, color: card.col, fontFamily: FONTS.rounded, fontSize: 12, fontWeight: 700 }}>
                          {card.tag}
                        </span>
                        <div style={{ marginTop: 12, fontFamily: FONTS.display, fontSize: 20, fontWeight: 600, color: COLORS.ink }}>{card.title}</div>
                        <div style={{ marginTop: 10, height: 10, width: '82%', borderRadius: 99, background: '#E7E5E4' }} />
                        <div style={{ marginTop: 8, height: 10, width: '58%', borderRadius: 99, background: '#EFECE8' }} />
                      </div>
                    ))}
                  </div>

                  {/* Lower Editorial Banner */}
                  <div style={{ padding: 34, borderRadius: 22, background: COLORS.ink, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: 600 }}>One seamless 2× stitch, top to bottom.</div>
                      <div style={{ marginTop: 6, fontFamily: FONTS.display, fontSize: 15, color: '#A6A09B' }}>Zero repeating headers. Zero scrollbar artifacts.</div>
                    </div>
                    <div style={{ padding: '10px 20px', borderRadius: 999, background: COLORS.shutterRed, fontFamily: FONTS.rounded, fontSize: 14, fontWeight: 700 }}>
                      Open Studio
                    </div>
                  </div>
                </div>

                {/* Optical cobalt shutter confirmation rim */}
                {flashRim > 0.01 && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      boxShadow: `inset 0 0 0 4px rgba(21,93,252,${flashRim}), inset 0 0 44px rgba(255,255,255,${flashRim * 0.55})`,
                      pointerEvents: 'none',
                    }}
                  />
                )}

                {/* Screeny Dark Shadow DOM Capture Capsule */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: 24,
                    transform: `translateX(-50%) translateY(${(1 - hudVisible) * 20}px) scale(${0.94 + 0.06 * hudVisible})`,
                    opacity: hudVisible,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 12,
                    height: 48,
                    padding: '0 18px 0 12px',
                    borderRadius: 999,
                    background: 'rgba(26,24,23,0.95)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    boxShadow: '0 16px 38px rgba(0,0,0,0.28)',
                    color: '#FFFFFF',
                  }}
                >
                  {/* Mini optical lens icon */}
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="4" width="20" height="16" rx="5.5" fill="#FFFFFF" fillOpacity="0.14" />
                    <circle cx="17.5" cy="7.5" r="1.8" fill="#FF4F17" />
                    <circle cx="11.5" cy="12.5" r="5" fill="#155DFC" />
                    <circle cx="11.5" cy="12.5" r="2.2" fill="#0B1120" />
                    <circle cx="10.1" cy="11.1" r="1.1" fill="#EFF6FF" />
                  </svg>
                  <span style={{ fontFamily: FONTS.rounded, fontSize: 15, fontWeight: 700, fontVariantNumeric: 'tabular-nums', minWidth: 176 }}>
                    {hudStatus}
                  </span>
                  <div style={{ width: 96, height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.16)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${stitchProgress}%`, borderRadius: 999, background: 'linear-gradient(90deg, #155DFC, #38BDF8)' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DemoCursor x={cursorX} y={cursorY} clickProgress={cursorClick} opacity={cursorOpacity} />
        </AbsoluteFill>
      </Whip>
    </Whip>
  );
};

// =============================================================================
// SHOT 3 · SHOWCASE STUDIO (270..432) — Real 2x Studio + Copy PNG -> Copied Toast
// =============================================================================
const ShotShowcase: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEnter = spring({ frame: f - 6, fps, config: { damping: 26, stiffness: 200 } });

  // Gentle controlled camera push-in onto the Studio Showcase (preserves top headline clearance)
  const zoom = interpolate(f, [18, 92], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IN_OUT,
  });
  const panX = interpolate(f, [18, 92], [0, -18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IN_OUT,
  });
  const panY = interpolate(f, [18, 92], [0, 12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IN_OUT,
  });

  // Cursor moves cleanly onto top-right "Copy PNG" button and clicks at f=86
  const cMove = interpolate(f, [42, 82], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT });
  const cursorX = interpolate(cMove, [0, 1], [1140, 1525]);
  const cursorY = interpolate(cMove, [0, 1], [500, 268]);
  const cursorClick = interpolate(f, [84, 92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorOpacity = interpolate(f, [36, 44, 118, 128], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const isCopied = f >= 88;
  const toastIn = interpolate(f, [88, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_SLOT });

  return (
    <Whip side="in" at={0} dur={OVERLAP} id="whip-3-in">
      <Whip side="out" at={SHOTS.showcase.dur - OVERLAP} dur={OVERLAP} id="whip-3-out">
        <AbsoluteFill style={DOT_GRID_BG}>
          <EditorialHeading eyebrow="X.COM & DEMO STUDIO" headline="Frame once. Paste anywhere." accent={COLORS.shutterRed} frame={f} start={10} />

          {/* Real 2x Screeny Studio Showcase Window */}
          <div style={{ position: 'absolute', top: 220, left: 0, right: 0, bottom: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                width: 1264,
                height: 790,
                borderRadius: 24,
                overflow: 'hidden',
                background: '#FFFFFF',
                border: '1px solid rgba(26,24,23,0.1)',
                boxShadow: '0 28px 72px rgba(26,24,23,0.13), 0 4px 16px rgba(26,24,23,0.06)',
                transform: `translateY(${(1 - cardEnter) * 28}px) scale(${zoom}) translate(${panX}px, ${panY}px)`,
                transformOrigin: '50% 35%',
                opacity: Math.min(1, cardEnter * 1.4),
                position: 'relative',
              }}
            >
              <Img
                src={staticFile('captures/studio-showcase.png')}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />

              {/* Crisp Copied Button State Overlay aligned 1:1 over real Copy PNG button */}
              {isCopied && (
                <div
                  style={{
                    position: 'absolute',
                    top: 9.5,
                    right: 17.5,
                    width: 97,
                    height: 31.5,
                    borderRadius: 999,
                    background: COLORS.ink,
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    fontFamily: FONTS.rounded,
                    fontSize: 11.5,
                    fontWeight: 700,
                    boxShadow: '0 2px 10px rgba(26,24,23,0.22)',
                  }}
                >
                  <span style={{ color: '#6EE7B7' }}>✓</span>
                  <span>Copied</span>
                </div>
              )}

              {/* Crisp Agenti-quette-style Concentric Pill Toast */}
              {toastIn > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 66,
                    left: '50%',
                    transform: `translateX(-50%) translateY(${(1 - toastIn) * -14}px) scale(${0.95 + 0.05 * toastIn})`,
                    opacity: toastIn,
                    height: 44,
                    padding: '0 16px 0 12px',
                    borderRadius: 999,
                    background: '#FFFFFF',
                    border: '1.5px solid #E7E5E4',
                    boxShadow: '0 10px 30px rgba(26,24,23,0.12)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    fontFamily: FONTS.rounded,
                    fontSize: 14,
                    fontWeight: 700,
                    color: COLORS.ink,
                  }}
                >
                  <span style={{ width: 22, height: 22, borderRadius: 999, background: 'rgba(16,185,129,0.16)', color: '#059669', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>
                    ✓
                  </span>
                  <span>Copied 2× PNG to clipboard</span>
                  <span style={{ fontVariantNumeric: 'tabular-nums', color: COLORS.tertiary, fontWeight: 600 }}>2400×1350</span>
                </div>
              )}
            </div>
          </div>

          <DemoCursor x={cursorX} y={cursorY} clickProgress={cursorClick} opacity={cursorOpacity} />
        </AbsoluteFill>
      </Whip>
    </Whip>
  );
};

// =============================================================================
// SHOT 4 · MOBBIN FLOW BOARD (420..606) — Cycles Mobbin Grid -> Flow Strip -> Fanned Cover
// =============================================================================
const ShotFlowBoard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const boardEnter = spring({ frame: f - 6, fps, config: { damping: 26, stiffness: 210 } });

  // Deliberate inspection holds on each real Flow Board layout:
  // 0..68: Mobbin Grid
  // 68..124: X.com Flow Strip (cursor clicks pill at f=68)
  // 124..186: Fanned Cover (cursor clicks pill at f=124)
  const layoutIdx = f < 68 ? 0 : f < 124 ? 1 : 2;
  const srcList = [
    'captures/studio-mobbin-grid.png',
    'captures/studio-flow-strip.png',
    'captures/studio-fanned-cover.png',
  ];

  // Cursor clicks layout switcher pills at f=68 and f=124
  let cursorX = 760;
  let cursorY = 330;
  let cursorClick = 0;
  if (f < 92) {
    const p = interpolate(f, [42, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT });
    cursorX = interpolate(p, [0, 1], [670, 795]);
    cursorY = interpolate(p, [0, 1], [410, 326]);
    cursorClick = interpolate(f, [66, 74], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  } else {
    const p = interpolate(f, [98, 121], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT });
    cursorX = interpolate(p, [0, 1], [795, 932]);
    cursorY = interpolate(p, [0, 1], [326, 326]);
    cursorClick = interpolate(f, [122, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  }
  const cursorOpacity = interpolate(f, [36, 44, 150, 162], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Clean fade out for final dissolve into Shot 5
  const exitFade = interpolate(f, [SHOTS.flowBoard.dur - OVERLAP, SHOTS.flowBoard.dur], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activePillLabel = layoutIdx === 0 ? 'Mobbin Grid' : layoutIdx === 1 ? 'X.com Flow Strip' : 'Fanned Cover · Mobbin ZIP';

  return (
    <Whip side="in" at={0} dur={OVERLAP} id="whip-4-in">
      <AbsoluteFill style={{ ...DOT_GRID_BG, opacity: exitFade }}>
        <EditorialHeading eyebrow="MULTI-STEP PRODUCT FLOWS" headline="Record flows. Export Mobbin ZIPs." accent={COLORS.violet} frame={f} start={10} />

        {/* Real 2x Screeny Flow Board Window */}
        <div style={{ position: 'absolute', top: 220, left: 0, right: 0, bottom: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              width: 1264,
              height: 790,
              borderRadius: 24,
              overflow: 'hidden',
              background: '#FFFFFF',
              border: '1px solid rgba(26,24,23,0.1)',
              boxShadow: '0 28px 72px rgba(26,24,23,0.13), 0 4px 16px rgba(26,24,23,0.06)',
              transform: `translateY(${(1 - boardEnter) * 26}px)`,
              opacity: Math.min(1, boardEnter * 1.4),
              position: 'relative',
            }}
          >
            <Img
              src={staticFile(srcList[layoutIdx])}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {/* Bottom-left subtle active mode badge */}
            <div
              style={{
                position: 'absolute',
                left: 26,
                bottom: 24,
                padding: '8px 16px',
                borderRadius: 999,
                background: 'rgba(26,24,23,0.92)',
                color: '#FFFFFF',
                fontFamily: FONTS.rounded,
                fontSize: 14,
                fontWeight: 700,
                boxShadow: '0 10px 26px rgba(0,0,0,0.22)',
              }}
            >
              {activePillLabel}
            </div>
          </div>
        </div>

        <DemoCursor x={cursorX} y={cursorY} clickProgress={cursorClick} opacity={cursorOpacity} />
      </AbsoluteFill>
    </Whip>
  );
};

// =============================================================================
// SHOT 5 · CLOSE & CTA (594..720) — Calm Brand Resolution
// =============================================================================
const ShotClose: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(f, [0, OVERLAP], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const markSpring = spring({ frame: f - 6, fps, config: { damping: 24, stiffness: 200 } });
  const textIn = interpolate(f, [18, 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_OUT });
  const ctaIn = interpolate(f, [32, 48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_OUT });

  return (
    <AbsoluteFill style={{ ...DOT_GRID_BG, opacity: fadeIn, alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ transform: `scale(${0.86 + 0.14 * markSpring}) translateY(${(1 - markSpring) * 14}px)` }}>
          <PocketCameraFrame snapFrame={f - 36} lookX={0.18} lookY={-0.1} scale={1.32} idPrefix="close" />
        </div>

        <h1
          style={{
            margin: '18px 0 0',
            fontFamily: FONTS.display,
            fontSize: 78,
            fontWeight: 600,
            letterSpacing: '-0.035em',
            color: COLORS.ink,
            opacity: textIn,
            transform: `translateY(${(1 - textIn) * 16}px)`,
          }}
        >
          Screeny
        </h1>

        <p
          style={{
            margin: '12px 0 0',
            fontFamily: FONTS.mono,
            fontSize: 21,
            color: COLORS.secondary,
            opacity: textIn,
            transform: `translateY(${(1 - textIn) * 12}px)`,
          }}
        >
          2× Retina PNG · Mobbin Flows · 100% Local
        </p>

        <div
          style={{
            marginTop: 34,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            height: 60,
            padding: '0 30px',
            borderRadius: 999,
            background: COLORS.ink,
            color: '#FFFFFF',
            fontFamily: FONTS.rounded,
            fontSize: 21,
            fontWeight: 700,
            boxShadow: '0 14px 36px rgba(26,24,23,0.2)',
            opacity: ctaIn,
            transform: `translateY(${(1 - ctaIn) * 14}px) scale(${0.96 + 0.04 * ctaIn})`,
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 999, background: COLORS.shutterRed }} />
          Install Chrome Extension
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ScreenyDemo: React.FC<ScreenyDemoProps> = ({ stamp = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentShot =
    frame < SHOTS.capture.start
      ? '1 · Hook'
      : frame < SHOTS.showcase.start
        ? '2 · Capture'
        : frame < SHOTS.flowBoard.start
          ? '3 · Showcase'
          : frame < SHOTS.close.start
            ? '4 · Flow Board'
            : '5 · Close';

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.canvas }}>
      {/* Procedural tactile SFX + restrained ambient soundtrack */}
      <Audio src={staticFile('audio/screeny-sfx.wav')} />

      <Sequence from={SHOTS.hook.start} durationInFrames={SHOTS.hook.dur} name="1. Hook">
        <ShotHook />
      </Sequence>

      <Sequence from={SHOTS.capture.start} durationInFrames={SHOTS.capture.dur} name="2. Capture">
        <ShotCapture />
      </Sequence>

      <Sequence from={SHOTS.showcase.start} durationInFrames={SHOTS.showcase.dur} name="3. Showcase">
        <ShotShowcase />
      </Sequence>

      <Sequence from={SHOTS.flowBoard.start} durationInFrames={SHOTS.flowBoard.dur} name="4. Flow Board">
        <ShotFlowBoard />
      </Sequence>

      <Sequence from={SHOTS.close.start} durationInFrames={SHOTS.close.dur} name="5. Close">
        <ShotClose />
      </Sequence>

      {/* Contact-sheet review burn-in stamp */}
      {stamp && (
        <div
          style={{
            position: 'absolute',
            left: 20,
            bottom: 18,
            padding: '6px 14px',
            borderRadius: 8,
            background: 'rgba(26,24,23,0.86)',
            color: '#FFFFFF',
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            zIndex: 999,
          }}
        >
          f{String(frame).padStart(3, '0')} · {(frame / fps).toFixed(1)}s · {currentShot}
        </div>
      )}
    </AbsoluteFill>
  );
};
