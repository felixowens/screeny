import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/**
 * Custom vibrant Duolingo / Agenti-quette-inspired multi-tone enamel pin icons.
 * Used as the hero fanned arc tiles and capture mode badges.
 */

export const FullPagePin: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
    <rect width="40" height="40" rx="11" fill="#FF5A1F" />
    <rect x="10.5" y="7.5" width="19" height="25" rx="4.5" fill="#FFFFFF" fillOpacity="0.96" />
    <rect x="14" y="11.5" width="12" height="3" rx="1.5" fill="#FF5A1F" />
    <rect x="14" y="17" width="12" height="6.5" rx="2" fill="#FFCEB8" />
    <rect x="14" y="26" width="8" height="2.5" rx="1.25" fill="#FF9266" />
    <path
      d="M27.5 24.5L30.5 27.5L27.5 30.5"
      stroke="#FF5A1F"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0"
    />
  </svg>
);

export const ViewportPin: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
    <rect width="40" height="40" rx="11" fill="#155DFC" />
    <rect x="8.5" y="10.5" width="23" height="19" rx="4.5" fill="#FFFFFF" fillOpacity="0.96" />
    <circle cx="13" cy="14.5" r="1.4" fill="#FF5E63" />
    <circle cx="17" cy="14.5" r="1.4" fill="#FBBF24" />
    <circle cx="21" cy="14.5" r="1.4" fill="#00C46A" />
    <rect x="11.5" y="18" width="17" height="8.5" rx="2.5" fill="#BFD7FF" />
    <circle cx="20" cy="22.25" r="2.3" fill="#155DFC" />
  </svg>
);

export const ElementPin: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
    <rect width="40" height="40" rx="11" fill="#00C46A" />
    <rect
      x="9.5"
      y="9.5"
      width="21"
      height="21"
      rx="5"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeDasharray="4 3"
    />
    <rect x="14" y="14" width="12" height="12" rx="3.2" fill="#FFFFFF" />
    <circle cx="11" cy="11" r="2.2" fill="#FFFFFF" />
    <circle cx="29" cy="29" r="2.2" fill="#FFFFFF" />
  </svg>
);

export const FlowPin: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
    <rect width="40" height="40" rx="11" fill="#7C3AED" />
    <rect
      x="14.5"
      y="9"
      width="15"
      height="19"
      rx="4"
      transform="rotate(8 14.5 9)"
      fill="#C4B5FD"
    />
    <rect
      x="10.5"
      y="10.5"
      width="16"
      height="20"
      rx="4.2"
      transform="rotate(-5 10.5 10.5)"
      fill="#FFFFFF"
    />
    <circle cx="19" cy="19.5" r="3.2" fill="#7C3AED" />
    <path d="M18.2 18.1L21 19.5L18.2 20.9V18.1Z" fill="#FFFFFF" />
  </svg>
);

export const PrepZapPin: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
    <rect width="40" height="40" rx="11" fill="#FF5E63" />
    <path
      d="M22.2 8.8L12.5 21.5H19.6L17.8 31.2L27.5 18.5H20.4L22.2 8.8Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const StudioPin: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
    <rect width="40" height="40" rx="11" fill="#EC4899" />
    <rect x="9" y="10" width="22" height="20" rx="5" fill="#FFFFFF" fillOpacity="0.96" />
    <rect x="12.5" y="13.5" width="9" height="13" rx="2.2" fill="#FBCFE8" />
    <rect x="23.5" y="13.5" width="4" height="5.5" rx="1.6" fill="#EC4899" />
    <rect x="23.5" y="21" width="4" height="5.5" rx="1.6" fill="#F472B6" />
  </svg>
);
