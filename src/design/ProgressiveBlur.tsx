import React from 'react';

interface ProgressiveBlurProps {
  edge?: 'bottom' | 'top';
  height?: number;
  className?: string;
}

/**
 * 4-step stacked progressive backdrop blur extracted from agentiquette.dev:
 * 4 overlapping layers with stepped mask-image gradients so scrolling content
 * dissolves smoothly like frosted glass instead of hitting a hard edge.
 */
export const ProgressiveBlur: React.FC<ProgressiveBlurProps> = ({
  edge = 'bottom',
  height = 56,
  className = '',
}) => {
  const dir = edge === 'bottom' ? 'to bottom' : 'to top';
  const layers = [
    { blur: 1, start: '0%', end: '28%' },
    { blur: 2, start: '25%', end: '55%' },
    { blur: 4, start: '50%', end: '80%' },
    { blur: 7, start: '74%', end: '100%' },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${edge === 'bottom' ? 'bottom-0' : 'top-0'} inset-x-0 ${className}`}
      style={{ height, position: 'absolute', zIndex: 20 }}
    >
      {layers.map((l) => (
        <div
          key={l.blur}
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${l.blur}px)`,
            WebkitBackdropFilter: `blur(${l.blur}px)`,
            maskImage: `linear-gradient(${dir}, rgba(0,0,0,0) ${l.start}, rgba(0,0,0,1) ${l.end})`,
            WebkitMaskImage: `linear-gradient(${dir}, rgba(0,0,0,0) ${l.start}, rgba(0,0,0,1) ${l.end})`,
          }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background:
            edge === 'bottom'
              ? 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.82) 100%)'
              : 'linear-gradient(to top, rgba(255,255,255,0) 0%, rgba(255,255,255,0.82) 100%)',
        }}
      />
    </div>
  );
};
