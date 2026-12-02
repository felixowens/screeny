/**
 * Downloadable vector masters & CSS token snippets matching Screeny's live
 * React components and design tokens 1:1.
 */

export const BADGE_SVG = `<svg width="128" height="128" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cb-shell" x1="32" y1="4" x2="32" y2="60" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2B2826" />
      <stop offset="100%" stop-color="#161413" />
    </linearGradient>
    <linearGradient id="cb-glass" x1="22" y1="24" x2="42" y2="46" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#3B82F6" />
      <stop offset="55%" stop-color="#155DFC" />
      <stop offset="100%" stop-color="#0C2D84" />
    </linearGradient>
    <clipPath id="cb-body-clip">
      <rect x="11" y="13" width="42" height="38" rx="10" />
    </clipPath>
  </defs>
  <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#cb-shell)" />
  <g clip-path="url(#cb-body-clip)">
    <rect x="11" y="13" width="42" height="38" rx="10" fill="#FFFFFF" />
    <rect x="11" y="13" width="42" height="13" fill="#F0EEEB" />
    <line x1="11" y1="26" x2="53" y2="26" stroke="#1A1817" stroke-opacity="0.08" stroke-width="1" />
  </g>
  <rect x="16" y="17.5" width="9" height="5" rx="2" fill="#1A1817" />
  <circle cx="44.5" cy="19.5" r="4" fill="#FF4F17" />
  <circle cx="43.5" cy="18.5" r="1.2" fill="#FFD6C7" opacity="0.7" />
  <circle cx="32" cy="35" r="13.2" fill="#1A1817" />
  <circle cx="32" cy="35" r="10.4" fill="none" stroke="#A6A09B" stroke-opacity="0.35" stroke-width="1.2" />
  <circle cx="32" cy="35" r="9.4" fill="url(#cb-glass)" />
  <circle cx="32" cy="35" r="4.6" fill="#0F1426" />
  <circle cx="28.8" cy="31.8" r="2.5" fill="#EFF6FF" />
  <circle cx="35.1" cy="37.8" r="1.15" fill="#BFDBFE" opacity="0.8" />
</svg>`;

export function buildWordmarkSvg(theme: 'light' | 'dark'): string {
  const textFill = theme === 'dark' ? '#FFFFFF' : '#1A1817';
  const bgRect = theme === 'dark' ? '<rect width="236" height="68" rx="16" fill="#1A1817" />' : '';
  return `<svg width="236" height="68" viewBox="0 0 236 68" fill="none" xmlns="http://www.w3.org/2000/svg">
  ${bgRect}
  <g transform="translate(14 10) scale(0.75)">
    <defs>
      <linearGradient id="wm-shell" x1="32" y1="4" x2="32" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#2B2826" />
        <stop offset="100%" stop-color="#161413" />
      </linearGradient>
      <linearGradient id="wm-glass" x1="22" y1="24" x2="42" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#3B82F6" />
        <stop offset="55%" stop-color="#155DFC" />
        <stop offset="100%" stop-color="#0C2D84" />
      </linearGradient>
      <clipPath id="wm-body-clip">
        <rect x="11" y="13" width="42" height="38" rx="10" />
      </clipPath>
    </defs>
    <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#wm-shell)" stroke="${theme === 'dark' ? '#383431' : 'none'}" stroke-width="1.5" />
    <g clip-path="url(#wm-body-clip)">
      <rect x="11" y="13" width="42" height="38" rx="10" fill="#FFFFFF" />
      <rect x="11" y="13" width="42" height="13" fill="#F0EEEB" />
      <line x1="11" y1="26" x2="53" y2="26" stroke="#1A1817" stroke-opacity="0.08" stroke-width="1" />
    </g>
    <rect x="16" y="17.5" width="9" height="5" rx="2" fill="#1A1817" />
    <circle cx="44.5" cy="19.5" r="4" fill="#FF4F17" />
    <circle cx="32" cy="35" r="13.2" fill="#1A1817" />
    <circle cx="32" cy="35" r="9.4" fill="url(#wm-glass)" />
    <circle cx="32" cy="35" r="4.6" fill="#0F1426" />
    <circle cx="28.8" cy="31.8" r="2.5" fill="#EFF6FF" />
    <circle cx="35.1" cy="37.8" r="1.15" fill="#BFDBFE" opacity="0.8" />
  </g>
  <text x="76" y="43" fill="${textFill}" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif" font-size="28" font-weight="600" letter-spacing="-0.85">Screeny</text>
</svg>`;
}

export const BRAND_TOKENS_CSS = `:root {
  /* Warm paper & stone surfaces */
  --bg-canvas: #ffffff;
  --bg-quiet: #fafaf9;
  --bg-stone: #f5f5f4;
  --hairline: #e7e5e4;

  /* Warm graphite ink hierarchy */
  --ink-primary: #1a1817;
  --ink-secondary: #635d58;
  --ink-tertiary: #928c88;

  /* Hardware & semantic accents */
  --brand-shutter: #ff4f17;
  --brand-cobalt: #155dfc;
  --accent-sky: #0ea5e9;
  --accent-emerald: #10b981;
  --accent-violet: #7c3aed;
  --accent-orange: #f97316;
  --accent-indigo: #6366f1;

  /* Motion physics */
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-spring-release: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-slot: cubic-bezier(0.5, 0, 0, 1);
  --ease-pop: cubic-bezier(0.34, 1.3, 0.64, 1);
}
`;

export function downloadTextFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
