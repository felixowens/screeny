import type { CaptureItem, FlowSession, FlowStep } from './types';

/**
 * Generates crisp, realistic product UI mock screenshots via inline SVG -> data URL
 * so Screeny Studio looks genuinely editorial & testable immediately on first run
 * or in standalone preview (?demo=1), with zero external network dependencies.
 */

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderDemoScreenSvg(opts: {
  title: string;
  badge: string;
  accent: string;
  accentSoft: string;
  subtitle: string;
  variant: 'hero' | 'pricing' | 'onboarding' | 'workspace' | 'fullpage';
}): string {
  const height = opts.variant === 'fullpage' ? 1480 : 900;
  const w = 1440;

  const extraFullPage =
    opts.variant === 'fullpage'
      ? `
      <g transform="translate(220, 820)">
        <text x="0" y="0" font-family="-apple-system, SF Pro Display, sans-serif" font-size="14" font-weight="600" fill="#928C88">CHAPTERS</text>
        <line x1="0" y1="18" x2="1000" y2="18" stroke="#E7E5E4" stroke-width="1"/>
        ${[
          { name: '01 · Full-page sticky stripping', sub: 'Pins headers on slice 0, hides overlays on slices 1..N', col: '#FF5A1F', y: 42 },
          { name: '02 · Mobbin flow capture', sub: 'Record multi-step journeys with a draggable floating pill', col: '#7C3AED', y: 140 },
          { name: '03 · Nested SPA scroll detection', sub: 'Works on Linear, Notion, and Agenti-quette app shells', col: '#155DFC', y: 238 },
          { name: '04 · 2x Studio export &amp; ZIP', sub: 'Copy crisp PNG straight to X.com or export Mobbin bundles', col: '#00C46A', y: 336 },
        ]
          .map(
            (row) => `
          <g transform="translate(0, ${row.y})">
            <rect x="0" y="0" width="1000" height="82" rx="16" fill="#FAFAF9"/>
            <rect x="18" y="19" width="44" height="44" rx="12" fill="${row.col}"/>
            <circle cx="40" cy="41" r="9" fill="#FFFFFF" fill-opacity="0.92"/>
            <text x="80" y="38" font-family="-apple-system, SF Pro Display, sans-serif" font-size="19" font-weight="600" fill="#1A1817">${row.name}</text>
            <text x="80" y="61" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" fill="#635D58">${row.sub}</text>
            <path d="M962 35 L970 41 L962 47" stroke="#928C88" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          </g>
        `,
          )
          .join('')}
      </g>
      <g transform="translate(220, 1300)">
        <rect x="0" y="0" width="1000" height="120" rx="22" fill="#1A1817"/>
        <text x="42" y="54" font-family="-apple-system, SF Pro Display, sans-serif" font-size="22" font-weight="600" fill="#FFFFFF">Ready to ship crisp product demos?</text>
        <text x="42" y="84" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" fill="#A6A09B">Export at native 2x DPR with concentric frames and tabular metadata.</text>
        <rect x="812" y="36" width="150" height="48" rx="24" fill="${opts.accent}"/>
        <text x="887" y="66" text-anchor="middle" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="15" font-weight="700" fill="#FFFFFF">Open Studio →</text>
      </g>`
      : '';

  const centerVisual =
    opts.variant === 'pricing'
      ? `
      <g transform="translate(180, 340)">
        ${[
          { plan: 'Starter', price: '$0', desc: 'Unlimited viewport &amp; full-page snaps', hi: false, x: 0 },
          { plan: 'Studio Pro', price: '$12', desc: 'Mobbin flow boards, 2x frames &amp; ZIP', hi: true, x: 370 },
          { plan: 'Design Team', price: '$29', desc: 'Shared presets, brand palettes &amp; sync', hi: false, x: 740 },
        ]
          .map(
            (c) => `
          <g transform="translate(${c.x}, 0)">
            <rect width="340" height="390" rx="24" fill="${c.hi ? '#1A1817' : '#FAFAF9'}" stroke="${c.hi ? '#1A1817' : '#E7E5E4'}" stroke-width="1.5"/>
            <text x="32" y="54" font-family="-apple-system, SF Pro Display, sans-serif" font-size="18" font-weight="600" fill="${c.hi ? '#FFFFFF' : '#1A1817'}">${c.plan}</text>
            <text x="32" y="114" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="48" font-weight="700" fill="${c.hi ? '#FFFFFF' : '#1A1817'}">${c.price}<tspan font-size="18" font-weight="500" fill="${c.hi ? '#A6A09B' : '#928C88'}">/mo</tspan></text>
            <text x="32" y="152" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" fill="${c.hi ? '#D6D3D1' : '#635D58'}">${c.desc}</text>
            <rect x="32" y="190" width="276" height="1" fill="${c.hi ? '#33302E' : '#E7E5E4'}"/>
            <rect x="32" y="218" width="180" height="12" rx="6" fill="${c.hi ? '#3C3836' : '#E7E5E4'}"/>
            <rect x="32" y="246" width="220" height="12" rx="6" fill="${c.hi ? '#3C3836' : '#E7E5E4'}"/>
            <rect x="32" y="274" width="150" height="12" rx="6" fill="${c.hi ? '#3C3836' : '#E7E5E4'}"/>
            <rect x="32" y="316" width="276" height="44" rx="14" fill="${c.hi ? opts.accent : '#FFFFFF'}" stroke="${c.hi ? 'none' : '#E7E5E4'}"/>
            <text x="170" y="344" text-anchor="middle" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="15" font-weight="700" fill="${c.hi ? '#FFFFFF' : '#1A1817'}">${c.hi ? 'Continue with Pro' : 'Choose plan'}</text>
          </g>
        `,
          )
          .join('')}
      </g>`
      : opts.variant === 'onboarding'
        ? `
      <g transform="translate(360, 320)">
        <rect width="720" height="440" rx="28" fill="#FFFFFF" stroke="#E7E5E4" stroke-width="1.5"/>
        <text x="48" y="64" font-family="-apple-system, SF Pro Display, sans-serif" font-size="22" font-weight="600" fill="#1A1817">Choose your workspace aesthetic</text>
        <text x="48" y="92" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" fill="#635D58">You can switch palettes and framing styles anytime in Studio.</text>
        <g transform="translate(48, 126)">
          <rect width="194" height="168" rx="18" fill="#FFF4EE" stroke="${opts.accent}" stroke-width="2.5"/>
          <rect x="20" y="22" width="154" height="90" rx="12" fill="#FFFFFF"/>
          <circle cx="97" cy="67" r="22" fill="${opts.accent}"/>
          <text x="20" y="144" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" font-weight="600" fill="#1A1817">Warm Citrus</text>
        </g>
        <g transform="translate(263, 126)">
          <rect width="194" height="168" rx="18" fill="#F5F5F4" stroke="#E7E5E4" stroke-width="1.5"/>
          <rect x="20" y="22" width="154" height="90" rx="12" fill="#FFFFFF"/>
          <circle cx="97" cy="67" r="22" fill="#155DFC"/>
          <text x="20" y="144" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" font-weight="600" fill="#1A1817">Cobalt Editorial</text>
        </g>
        <g transform="translate(478, 126)">
          <rect width="194" height="168" rx="18" fill="#F5F5F4" stroke="#E7E5E4" stroke-width="1.5"/>
          <rect x="20" y="22" width="154" height="90" rx="12" fill="#1A1817"/>
          <circle cx="97" cy="67" r="22" fill="#00C46A"/>
          <text x="20" y="144" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" font-weight="600" fill="#1A1817">Midnight Mint</text>
        </g>
        <rect x="48" y="340" width="624" height="52" rx="16" fill="#1A1817"/>
        <text x="360" y="372" text-anchor="middle" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="16" font-weight="700" fill="#FFFFFF">Create Workspace →</text>
      </g>`
        : opts.variant === 'workspace'
          ? `
      <g transform="translate(140, 290)">
        <rect width="1160" height="520" rx="24" fill="#FAFAF9" stroke="#E7E5E4" stroke-width="1.5"/>
        <rect x="0" y="0" width="240" height="520" rx="24" fill="#F5F5F4"/>
        <rect x="24" y="28" width="120" height="14" rx="7" fill="#1A1817" fill-opacity="0.85"/>
        <rect x="24" y="72" width="192" height="36" rx="10" fill="#FFFFFF"/>
        <rect x="38" y="85" width="90" height="10" rx="5" fill="${opts.accent}"/>
        <rect x="24" y="122" width="160" height="10" rx="5" fill="#D6D3D1"/>
        <rect x="24" y="152" width="140" height="10" rx="5" fill="#D6D3D1"/>
        <rect x="24" y="182" width="170" height="10" rx="5" fill="#D6D3D1"/>
        <g transform="translate(280, 32)">
          <rect width="260" height="146" rx="18" fill="#FFFFFF" stroke="#E7E5E4"/>
          <text x="24" y="42" font-family="-apple-system, SF Pro Display, sans-serif" font-size="13" font-weight="500" fill="#928C88">Captures this week</text>
          <text x="24" y="96" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="42" font-weight="700" fill="#1A1817">128</text>
          <rect x="136" y="72" width="68" height="24" rx="12" fill="#E8FAF0"/>
          <text x="170" y="88" text-anchor="middle" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="12" font-weight="700" fill="#00A357">+24%</text>

          <rect x="284" width="260" height="146" rx="18" fill="#FFFFFF" stroke="#E7E5E4"/>
          <text x="308" y="42" font-family="-apple-system, SF Pro Display, sans-serif" font-size="13" font-weight="500" fill="#928C88">Saved product flows</text>
          <text x="308" y="96" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="42" font-weight="700" fill="#1A1817">19</text>
          <rect x="384" y="72" width="84" height="24" rx="12" fill="${opts.accentSoft}"/>
          <text x="426" y="88" text-anchor="middle" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="12" font-weight="700" fill="${opts.accent}">Mobbin</text>

          <rect x="568" width="268" height="146" rx="18" fill="#FFFFFF" stroke="#E7E5E4"/>
          <text x="592" y="42" font-family="-apple-system, SF Pro Display, sans-serif" font-size="13" font-weight="500" fill="#928C88">Resolution</text>
          <text x="592" y="96" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="42" font-weight="700" fill="#1A1817">2× PNG</text>

          <rect y="174" width="836" height="278" rx="18" fill="#FFFFFF" stroke="#E7E5E4"/>
          <text x="28" y="216" font-family="-apple-system, SF Pro Display, sans-serif" font-size="16" font-weight="600" fill="#1A1817">Recent flow boards</text>
          <rect x="28" y="242" width="246" height="180" rx="14" fill="#FFF4EE"/>
          <rect x="294" y="242" width="246" height="180" rx="14" fill="#EFF6FF"/>
          <rect x="560" y="242" width="246" height="180" rx="14" fill="#F3E8FF"/>
        </g>
      </g>`
          : `
      <g transform="translate(220, 330)">
        <rect width="1000" height="410" rx="28" fill="#FAFAF9" stroke="#E7E5E4" stroke-width="1.5"/>
        <!-- Clean editorial proof-sheet preview inside demo hero -->
        <g transform="translate(110, 56)">
          <rect x="0" y="22" width="220" height="170" rx="18" fill="#FFFFFF" stroke="#E7E5E4" stroke-width="1.5"/>
          <rect x="18" y="42" width="100" height="10" rx="5" fill="#7C3AED" fill-opacity="0.7"/>
          <rect x="18" y="64" width="184" height="96" rx="10" fill="#F5F3FF"/>

          <rect x="260" y="0" width="260" height="205" rx="20" fill="#FFFFFF" stroke="${opts.accent}" stroke-width="2"/>
          <rect x="282" y="24" width="110" height="12" rx="6" fill="${opts.accent}"/>
          <rect x="282" y="48" width="216" height="132" rx="12" fill="${opts.accentSoft}"/>

          <rect x="560" y="22" width="220" height="170" rx="18" fill="#FFFFFF" stroke="#E7E5E4" stroke-width="1.5"/>
          <rect x="578" y="42" width="100" height="10" rx="5" fill="#10B981" fill-opacity="0.7"/>
          <rect x="578" y="64" width="184" height="96" rx="10" fill="#ECFDF5"/>
        </g>
        <rect x="280" y="304" width="440" height="58" rx="29" fill="#1A1817"/>
        <circle cx="316" cy="333" r="9" fill="#10B981"/>
        <text x="342" y="339" font-family="-apple-system, SF Pro Display, sans-serif" font-size="17" font-weight="500" fill="#FFFFFF">Capturing crisp 2× slices · 4 of 4 done</text>
      </g>`;

  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${height}" viewBox="0 0 ${w} ${height}">
      <rect width="${w}" height="${height}" fill="#FFFFFF"/>
      <!-- Top pill nav -->
      <g transform="translate(570, 32)">
        <rect width="128" height="36" rx="10" fill="#F5F5F4"/>
        <text x="64" y="23" text-anchor="middle" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" font-weight="600" fill="#1A1817">Overview</text>
        <text x="176" y="23" text-anchor="middle" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" font-weight="500" fill="#635D58">Flows</text>
        <text x="252" y="23" text-anchor="middle" font-family="-apple-system, SF Pro Display, sans-serif" font-size="15" font-weight="500" fill="#635D58">Pricing</text>
      </g>
      <line x1="0" y1="88" x2="${w}" y2="88" stroke="#F0EEEC" stroke-width="1"/>
      <!-- Hero copy -->
      <g transform="translate(720, 152)" text-anchor="middle">
        <rect x="-78" y="-30" width="156" height="30" rx="15" fill="${opts.accentSoft}"/>
        <text x="0" y="-10" font-family="-apple-system, SF Pro Rounded, sans-serif" font-size="13" font-weight="700" fill="${opts.accent}">${escapeXml(opts.badge)}</text>
        <text x="0" y="44" font-family="-apple-system, SF Pro Display, sans-serif" font-size="44" font-weight="600" letter-spacing="-1.4" fill="#1A1817">${escapeXml(opts.title)}</text>
        <text x="0" y="84" font-family="-apple-system, SF Pro Display, sans-serif" font-size="19" fill="#635D58">${escapeXml(opts.subtitle)}</text>
      </g>
      ${centerVisual}
      ${extraFullPage}
    </svg>
  `);
}

export function createDemoCapture(): CaptureItem {
  const dataUrl = renderDemoScreenSvg({
    title: 'Design-grade screenshots, zero friction',
    badge: 'FULL PAGE · 2× RETINA',
    accent: '#155DFC',
    accentSoft: '#EFF6FF',
    subtitle: 'Automatic sticky-header stripping, nested scroll support, and Mobbin flow exports.',
    variant: 'fullpage',
  });
  return {
    id: 'demo_cap_fullpage',
    kind: 'full-page',
    title: 'Screeny Product Overview',
    url: 'https://screeny.design/overview',
    hostname: 'screeny.design',
    width: 1440,
    height: 1480,
    dpr: 2,
    dataUrl,
    thumbDataUrl: dataUrl,
    createdAt: Date.now() - 1000 * 60 * 8,
  };
}

export function createDemoFlow(): FlowSession {
  const now = Date.now();
  const defs: Array<{
    id: string;
    label: string;
    subtitle: string;
    url: string;
    title: string;
    badge: string;
    accent: string;
    accentSoft: string;
    variant: 'hero' | 'pricing' | 'onboarding' | 'workspace';
  }> = [
    {
      id: 'demo_step_1',
      label: 'Landing Hero',
      subtitle: 'First impression & core value prop',
      url: 'https://acme.design/',
      title: 'Ship joyful product craft',
      badge: '01 · LANDING',
      accent: '#FF5A1F',
      accentSoft: '#FFF1EB',
      variant: 'hero',
    },
    {
      id: 'demo_step_2',
      label: 'Plan Selection',
      subtitle: 'Transparent pricing tiers',
      url: 'https://acme.design/pricing',
      title: 'Simple pricing that scales',
      badge: '02 · PRICING',
      accent: '#155DFC',
      accentSoft: '#EFF6FF',
      variant: 'pricing',
    },
    {
      id: 'demo_step_3',
      label: 'Theme Setup',
      subtitle: 'Personalize workspace aesthetic',
      url: 'https://acme.design/onboarding/theme',
      title: 'Make it feel like yours',
      badge: '03 · ONBOARDING',
      accent: '#7C3AED',
      accentSoft: '#F3E8FF',
      variant: 'onboarding',
    },
    {
      id: 'demo_step_4',
      label: 'Studio Workspace',
      subtitle: 'First-run dashboard ready to go',
      url: 'https://acme.design/app',
      title: 'Welcome to your studio',
      badge: '04 · WORKSPACE',
      accent: '#00C46A',
      accentSoft: '#E8FAF0',
      variant: 'workspace',
    },
  ];

  const steps: FlowStep[] = defs.map((d, i) => {
    const dataUrl = renderDemoScreenSvg({
      title: d.title,
      badge: d.badge,
      accent: d.accent,
      accentSoft: d.accentSoft,
      subtitle: d.subtitle,
      variant: d.variant,
    });
    return {
      id: d.id,
      label: d.label,
      subtitle: d.subtitle,
      url: d.url,
      hostname: 'acme.design',
      kind: 'viewport',
      width: 1440,
      height: 900,
      dpr: 2,
      dataUrl,
      thumbDataUrl: dataUrl,
      capturedAt: now - (4 - i) * 35_000,
    };
  });

  return {
    id: 'demo_flow_onboarding',
    title: 'Acme Onboarding Flow',
    description: '4-step signup & workspace personalization flow',
    createdAt: now - 1000 * 60 * 15,
    updatedAt: now - 1000 * 60 * 4,
    steps,
  };
}
