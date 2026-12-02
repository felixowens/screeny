import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/**
 * Screeny Unified Duotone + Dashed Drafting Icon System (viewBox="1.8 1.8 20.4 20.4").
 *
 * Every icon obeys one strict 3-layer geometric grammar in a single hue:
 *  1. Lit primary facet (opacity 1.0)
 *  2. Shaded secondary facet (opacity 0.50)
 *  3. Fine rounded dashed drafting/crop/continuation guide (opacity 0.55)
 *
 * Designed to breathe directly on pure white rows (no boxy containers), with
 * per-part living GPU hover micro-animations triggered by `.group:hover`.
 */

export const FullPagePin: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="1.8 1.8 20.4 20.4"
    overflow="visible"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`text-[#155DFC] ${className}`}
  >
    {/* Dashed continuation sheet showing full vertical scroll */}
    <path
      className="icon-part-scroll-tail"
      d="M5.6 15.6V19.6A1.8 1.8 0 0 0 7.4 21.4H16.6A1.8 1.8 0 0 0 18.4 19.6V15.6"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="1.85 2.45"
      opacity="0.58"
    />
    {/* Upper scrolling page — faceted 2-tone left/right split */}
    <g className="icon-part-scroll-sheet">
      <path
        d="M12 2.6H6.8A1.8 1.8 0 0 0 5 4.4V13.4A1.8 1.8 0 0 0 6.8 15.2H12V2.6Z"
        fill="currentColor"
      />
      <path
        d="M12 2.6H17.2A1.8 1.8 0 0 1 19 4.4V13.4A1.8 1.8 0 0 1 17.2 15.2H12V2.6Z"
        fill="currentColor"
        opacity="0.5"
      />
      {/* Crisp white mini header bar cutout */}
      <rect x="7.4" y="5.1" width="9.2" height="2" rx="1" fill="#FFFFFF" opacity="0.92" />
      <rect x="7.4" y="8.7" width="6.2" height="1.6" rx="0.8" fill="#FFFFFF" opacity="0.65" />
    </g>
  </svg>
);

export const ViewportPin: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="1.8 1.8 20.4 20.4"
    overflow="visible"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`text-[#0EA5E9] ${className}`}
  >
    {/* Dashed outer optical viewfinder ring */}
    <rect
      className="icon-part-crop-ring"
      x="2.4"
      y="4.2"
      width="19.2"
      height="15.6"
      rx="3.2"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeDasharray="2.1 2.4"
      opacity="0.55"
    />
    {/* Faceted 16:9 viewport frame (diagonal lit/shaded split) */}
    <path
      d="M6.4 6.8H17.6A1.5 1.5 0 0 1 19.1 8.3V15.7A1.5 1.5 0 0 1 17.6 17.2H6.4A1.5 1.5 0 0 1 4.9 15.7V8.3A1.5 1.5 0 0 1 6.4 6.8Z"
      fill="currentColor"
      opacity="0.48"
    />
    <path
      d="M6.4 6.8H17.6A1.5 1.5 0 0 1 18.8 7.4L5.6 16.9A1.5 1.5 0 0 1 4.9 15.7V8.3A1.5 1.5 0 0 1 6.4 6.8Z"
      fill="currentColor"
    />
    {/* Crisp lens aperture center reticle */}
    <circle className="icon-part-reticle" cx="12" cy="12" r="2.2" fill="#FFFFFF" />
  </svg>
);

export const ElementPin: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="1.8 1.8 20.4 20.4"
    overflow="visible"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`text-[#10B981] ${className}`}
  >
    {/* Figma-style dashed selection marquee */}
    <rect
      x="3.6"
      y="3.6"
      width="16.8"
      height="16.8"
      rx="2.6"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeDasharray="1.8 2.35"
      opacity="0.58"
    />
    {/* 4 crisp selection anchor handles */}
    <g className="icon-part-handles" fill="currentColor">
      <rect x="2.2" y="2.2" width="3" height="3" rx="0.85" />
      <rect x="18.8" y="2.2" width="3" height="3" rx="0.85" />
      <rect x="2.2" y="18.8" width="3" height="3" rx="0.85" />
      <rect x="18.8" y="18.8" width="3" height="3" rx="0.85" />
    </g>
    {/* Faceted selected UI component card inside marquee */}
    <g className="icon-part-card-pop">
      <path d="M12 7.2H8.4A1.4 1.4 0 0 0 7 8.6V15.4A1.4 1.4 0 0 0 8.4 16.8H12V7.2Z" fill="currentColor" />
      <path
        d="M12 7.2H15.6A1.4 1.4 0 0 1 17 8.6V15.4A1.4 1.4 0 0 1 15.6 16.8H12V7.2Z"
        fill="currentColor"
        opacity="0.5"
      />
    </g>
  </svg>
);

export const FlowPin: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="1.8 1.8 20.4 20.4"
    overflow="visible"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`text-[#7C3AED] ${className}`}
  >
    {/* Back dashed ghost screen fanning left */}
    <rect
      className="icon-part-flow-back"
      x="2.8"
      y="5.6"
      width="8.4"
      height="12.2"
      rx="2"
      transform="rotate(-14 7 12)"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeDasharray="1.7 2.25"
      opacity="0.58"
    />
    {/* Middle shaded screen (opacity 0.5) */}
    <rect
      className="icon-part-flow-mid"
      x="7.6"
      y="4.2"
      width="9"
      height="13.2"
      rx="2.1"
      transform="rotate(-3 12 11)"
      fill="currentColor"
      opacity="0.5"
    />
    {/* Front solid hero screen fanning right */}
    <g className="icon-part-flow-front">
      <rect
        x="11.6"
        y="4.6"
        width="9"
        height="13.4"
        rx="2.1"
        transform="rotate(9 16 11.3)"
        fill="currentColor"
      />
      <rect
        x="13.9"
        y="7.6"
        width="4.4"
        height="1.6"
        rx="0.8"
        transform="rotate(9 16 11.3)"
        fill="#FFFFFF"
        opacity="0.9"
      />
    </g>
  </svg>
);

export const PrepZapPin: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="1.8 1.8 20.4 20.4"
    overflow="visible"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`text-[#F97316] ${className}`}
  >
    {/* Dashed ghost overlay being dismissed */}
    <rect
      x="3.2"
      y="12.6"
      width="17.6"
      height="7.6"
      rx="2.2"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeDasharray="1.8 2.35"
      opacity="0.55"
    />
    {/* Faceted lightning/clean bolt */}
    <path d="M13.2 2.6L6.6 11.8H11.6L10.6 18.6L13.2 14.8V2.6Z" fill="currentColor" />
    <path d="M13.2 2.6V14.8L17.4 9.2H12.4L13.2 2.6Z" fill="currentColor" opacity="0.52" />
  </svg>
);

export const StudioPin: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="1.8 1.8 20.4 20.4"
    overflow="visible"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`text-[#155DFC] ${className}`}
  >
    <rect
      x="2.8"
      y="3.6"
      width="18.4"
      height="16.8"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeDasharray="1.9 2.3"
      opacity="0.55"
    />
    <rect x="5.4" y="6.2" width="7.4" height="11.6" rx="1.8" fill="currentColor" />
    <rect x="14.2" y="6.2" width="4.4" height="5.2" rx="1.3" fill="currentColor" opacity="0.55" />
    <rect x="14.2" y="12.6" width="4.4" height="5.2" rx="1.3" fill="currentColor" opacity="0.35" />
  </svg>
);
