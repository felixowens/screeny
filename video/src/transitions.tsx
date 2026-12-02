import type { ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

const prog = (f: number, start: number, dur: number, ease = (t: number) => t) =>
  ease(interpolate(f, [start, start + dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

const WHIP = Easing.bezier(0.75, 0, 0.2, 1);

/**
 * Directional vertical Whip cut with mid-move vertical motion blur smear.
 * Wrap outgoing shot with side="out" at its exit frame; incoming shot with side="in" at frame 0.
 */
export function Whip({
  children,
  side,
  at = 0,
  dur,
  id,
}: {
  children: ReactNode;
  side: 'in' | 'out';
  at?: number;
  dur: number;
  id: string;
}) {
  const f = useCurrentFrame();
  const { height } = useVideoConfig();
  const p = prog(f, at, dur, WHIP);

  if ((side === 'out' && p <= 0) || (side === 'in' && p >= 1)) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const smear = Math.sin(p * Math.PI) ** 2 * 26;
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
        <filter id={id} x="0" y="-10%" width="100%" height="120%">
          <feGaussianBlur stdDeviation={`0 ${smear.toFixed(2)}`} />
        </filter>
      </svg>
      <AbsoluteFill
        style={{
          transform: `translateY(${(side === 'out' ? -p : 1 - p) * height}px)`,
          filter: smear > 0.35 ? `url(#${id})` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    </>
  );
}
