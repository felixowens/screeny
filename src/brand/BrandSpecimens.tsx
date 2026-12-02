import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Camera,
  Check,
  Copy,
  Download,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ScreenyMascot, type MascotProps } from '../design/Mascot';
import { HeroViewfinderStage, type HeroPreviewMode } from '../design/HeroViewfinderStage';
import {
  ElementPin,
  FlowPin,
  FullPagePin,
  PrepZapPin,
  StudioPin,
  ViewportPin,
} from '../design/ModeIcons';
import { MorphIcon, SlotText } from '../design/SlotText';
import {
  EASE_OUT,
  SPRING_FAN,
  SPRING_PILL,
  SPRING_SNAPPY,
  TRANSITION_UI,
  organicDelay,
} from '../design/motion';

// =============================================================================
// 1. POCKET CAMERA MARK & OPTICAL ANATOMY STAGE
// =============================================================================
type SurfaceTheme = 'paper' | 'stone' | 'ink';
type MarkTab = 'interactive' | 'blueprint' | 'moods';

export const MarkAnatomyStage: React.FC = () => {
  const [surface, setSurface] = useState<SurfaceTheme>('paper');
  const [tab, setTab] = useState<MarkTab>('interactive');
  const [snapCount, setSnapCount] = useState(0);

  const isDark = surface === 'ink';
  const stageStyle =
    surface === 'paper'
      ? {
          backgroundColor: '#FFFFFF',
          backgroundImage: 'radial-gradient(rgba(26, 24, 23, 0.11) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }
      : surface === 'stone'
        ? {
            backgroundColor: '#F5F5F4',
            backgroundImage: 'radial-gradient(rgba(26, 24, 23, 0.12) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }
        : {
            backgroundColor: '#1A1817',
            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          };

  const moods: Array<{ id: NonNullable<MascotProps['mood']>; label: string; note: string }> = [
    { id: 'idle', label: 'Idle', note: 'Optical parallax active' },
    { id: 'capturing', label: 'Capturing', note: 'Iris closes + recoil' },
    { id: 'recording', label: 'Recording', note: 'Flow tally LED on' },
    { id: 'celebrating', label: 'Saved', note: 'Proof card ejects' },
  ];

  return (
    <div className="flex flex-col">
      {/* Top Specimen Controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
        {/* View Tabs */}
        <div className="inline-flex items-center gap-0.5 rounded-full border border-[#e7e5e4] bg-[#fafaf9] p-0.5">
          {([
            { id: 'interactive', label: 'Interactive Rig' },
            { id: 'blueprint', label: 'Optical Blueprint' },
            { id: 'moods', label: 'Mood States' },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`press press-compact focus-ring relative z-10 cursor-pointer rounded-full px-3.5 py-1.5 font-rounded text-[12px] font-bold ${
                tab === item.id ? 'text-white' : 'text-[#635d58] hover:text-[#1a1817]'
              }`}
            >
              {tab === item.id && (
                <motion.span
                  layoutId="brand-mark-tab"
                  transition={SPRING_PILL}
                  className="absolute inset-0 -z-10 rounded-full bg-[#1a1817]"
                />
              )}
              {item.label}
            </button>
          ))}
        </div>

        {/* Surface Swatch Selector */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e5e4] bg-white px-2.5 py-1">
          <span className="font-mono-meta mr-1 text-[10.5px] text-[#928c88]">Surface</span>
          {([
            { id: 'paper', label: 'Warm Paper (#FFFFFF)', swatch: '#FFFFFF' },
            { id: 'stone', label: 'Quiet Stone (#F5F5F4)', swatch: '#F5F5F4' },
            { id: 'ink', label: 'Anodized Ink (#1A1817)', swatch: '#1A1817' },
          ] as const).map((s) => (
            <button
              key={s.id}
              type="button"
              title={s.label}
              aria-label={s.label}
              onClick={() => setSurface(s.id)}
              style={{ backgroundColor: s.swatch }}
              className={`press press-compact focus-ring size-5 cursor-pointer rounded-full border ${
                surface === s.id
                  ? 'border-[#155dfc] ring-2 ring-[#155dfc]/25'
                  : 'border-[#d6d3d1]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Stage */}
      <div
        style={stageStyle}
        className={`relative flex min-h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-[22px] border p-8 transition-colors duration-200 ${
          isDark ? 'border-white/12 text-white' : 'border-[#e7e5e4] text-[#1a1817]'
        }`}
      >
        {tab === 'interactive' && (
          <div className="flex flex-col items-center">
            <ScreenyMascot
              size={168}
              introSnap
              onClick={() => setSnapCount((c) => c + 1)}
            />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span
                className={`font-mono-meta rounded-full px-3 py-1 text-[11px] ${
                  isDark
                    ? 'border border-white/14 bg-white/8 text-white/75'
                    : 'border border-[#e7e5e4] bg-white/92 text-[#635d58]'
                }`}
              >
                Move cursor to test 3-layer optical parallax · Click red shutter to fire
              </span>
              {snapCount > 0 && (
                <span className="tabular font-mono-meta rounded-full bg-[#ff4f17] px-2.5 py-1 text-[11px] font-semibold text-white">
                  <SlotText value={`${snapCount} ${snapCount === 1 ? 'exposure' : 'exposures'}`} />
                </span>
              )}
            </div>
          </div>
        )}

        {tab === 'blueprint' && (
          <div className="relative flex w-full max-w-[660px] flex-col items-center justify-center py-4 sm:flex-row sm:gap-10">
            {/* Camera centered inside clearspace optical guide */}
            <div className="relative flex size-[236px] shrink-0 items-center justify-center">
              {/* Outer 1x Clearspace dashed boundary */}
              <div
                className={`pointer-events-none absolute inset-1 rounded-[28px] border border-dashed ${
                  isDark ? 'border-[#60a5fa]/45' : 'border-[#155dfc]/35'
                }`}
              />
              {/* Optical axis crosshairs */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-1/2 h-px ${
                  isDark ? 'bg-white/12' : 'bg-[#155dfc]/14'
                }`}
              />
              <div
                className={`pointer-events-none absolute inset-y-0 left-1/2 w-px ${
                  isDark ? 'bg-white/12' : 'bg-[#155dfc]/14'
                }`}
              />
              {/* Clearspace corner tag */}
              <span
                className={`font-mono-meta absolute top-2.5 left-3.5 rounded px-1.5 py-0.5 text-[9.5px] font-semibold ${
                  isDark ? 'bg-[#155dfc]/25 text-[#93c5fd]' : 'bg-[#eff6ff] text-[#155dfc]'
                }`}
              >
                clearspace ≥ 0.5× lens
              </span>

              <ScreenyMascot size={148} interactive />
            </div>

            {/* Technical Optical Callouts List */}
            <div className="mt-5 grid w-full max-w-[300px] grid-cols-1 gap-2 sm:mt-0">
              {[
                {
                  dot: '#FF4F17',
                  title: 'Signal-Red Plunger',
                  spec: '+3.5px tactile depression on click',
                },
                {
                  dot: '#FFFFFF',
                  ring: true,
                  title: 'Milled Ceramic Shell',
                  spec: '#FFFFFF body · #F0EEEB top deck',
                },
                {
                  dot: '#1A1817',
                  title: 'Anodized Barrel',
                  spec: '0.35× cursor parallax depth',
                },
                {
                  dot: '#155DFC',
                  title: 'Coated Sapphire Glass',
                  spec: '0.85× iris · 1.40× specular glint',
                },
              ].map((spec) => (
                <div
                  key={spec.title}
                  className={`flex items-start gap-2.5 rounded-[12px] border px-3 py-2 ${
                    isDark
                      ? 'border-white/12 bg-white/[0.05]'
                      : 'border-[#e7e5e4] bg-white/95'
                  }`}
                >
                  <span
                    className={`mt-1 size-2.5 shrink-0 rounded-full ${
                      spec.ring
                        ? 'ring-1 ring-[#d6d3d1]'
                        : isDark && spec.dot === '#1A1817'
                          ? 'ring-1 ring-white/30'
                          : ''
                    }`}
                    style={{ backgroundColor: spec.dot }}
                  />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-medium leading-tight">{spec.title}</div>
                    <div
                      className={`font-mono-meta mt-0.5 text-[10.5px] ${
                        isDark ? 'text-white/60' : 'text-[#928c88]'
                      }`}
                    >
                      {spec.spec}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'moods' && (
          <div className="grid w-full max-w-[700px] grid-cols-2 gap-4 sm:grid-cols-4">
            {moods.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col items-center rounded-[16px] border p-4 text-center ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04]'
                    : 'border-[#e7e5e4] bg-white/92 shadow-xs'
                }`}
              >
                <div className="flex h-[96px] items-center justify-center">
                  <ScreenyMascot size={82} mood={m.id} />
                </div>
                <div className="mt-2 text-[13px] font-medium">{m.label}</div>
                <div
                  className={`font-mono-meta mt-0.5 text-[10px] ${
                    isDark ? 'text-white/55' : 'text-[#928c88]'
                  }`}
                >
                  {m.note}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// =============================================================================
// 2. MODE-REACTIVE HERO VIEWFINDER INTERACTIVE DEMO
// =============================================================================
export const ViewfinderModesLab: React.FC = () => {
  const [mode, setMode] = useState<HeroPreviewMode>('idle');

  const modes: Array<{ id: HeroPreviewMode; label: string; color: string }> = [
    { id: 'idle', label: 'Idle Proof Sheet', color: '#1A1817' },
    { id: 'full-page', label: 'Full Page', color: '#155DFC' },
    { id: 'viewport', label: 'Viewport', color: '#0EA5E9' },
    { id: 'element', label: 'Pick Element', color: '#10B981' },
    { id: 'flow', label: 'Record Flow', color: '#7C3AED' },
  ];

  return (
    <div className="stage-dot-grid flex flex-col items-center rounded-[20px] border border-[#e7e5e4] px-5 pt-6 pb-5">
      <div className="w-full max-w-[440px]">
        <HeroViewfinderStage mode={mode} />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#e7e5e4] bg-white p-1 shadow-xs">
        {modes.map((item) => {
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              onMouseEnter={() => setMode(item.id)}
              className={`press press-compact focus-ring relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-rounded text-[12px] font-bold ${
                active ? 'text-white' : 'text-[#635d58] hover:text-[#1a1817]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="brand-viewfinder-pill"
                  transition={SPRING_PILL}
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              )}
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: active ? '#FFFFFF' : item.color }}
              />
              {item.label}
            </button>
          );
        })}
      </div>

      <p className="font-mono-meta mt-3 text-center text-[11.5px] text-[#928c88]">
        Hover or click any mode · Popup hero demonstrates the hovered action live instead of decorative chrome
      </p>
    </div>
  );
};

// =============================================================================
// 3. COLOR GRAMMAR SPECIMENS (CLICK TO COPY HEX)
// =============================================================================
interface SwatchSpec {
  name: string;
  hex: string;
  token: string;
  role: string;
  lightText?: boolean;
  bordered?: boolean;
}

const NEUTRAL_SWATCHES: SwatchSpec[] = [
  { name: 'Paper Canvas', hex: '#FFFFFF', token: '--bg-canvas', role: 'Primary surface', bordered: true },
  { name: 'Quiet Wash', hex: '#FAFAF9', token: '--bg-quiet', role: 'Row hover & stage', bordered: true },
  { name: 'Warm Stone', hex: '#F5F5F4', token: '--bg-stone', role: 'Secondary pills', bordered: true },
  { name: 'Hairline', hex: '#E7E5E4', token: '--hairline', role: '1px crisp dividers' },
  { name: 'Secondary Ink', hex: '#635D58', token: '--ink-secondary', role: 'Body & subtitles', lightText: true },
  { name: 'Warm Graphite', hex: '#1A1817', token: '--ink-primary', role: 'Display ink & lens barrel', lightText: true },
];

const ACCENT_SWATCHES: SwatchSpec[] = [
  { name: 'Signal Shutter', hex: '#FF4F17', token: '--brand-shutter', role: 'Shutter plunger & callouts', lightText: true },
  { name: 'Optical Cobalt', hex: '#155DFC', token: '--accent-cobalt', role: 'Sapphire lens & Full Page', lightText: true },
  { name: 'Viewport Sky', hex: '#0EA5E9', token: '--accent-sky', role: 'Viewport crop & presets', lightText: true },
  { name: 'Element Emerald', hex: '#10B981', token: '--accent-emerald', role: 'DOM picker & success', lightText: true },
  { name: 'Flow Violet', hex: '#7C3AED', token: '--accent-violet', role: 'Mobbin flow recorder', lightText: true },
  { name: 'Zap Orange', hex: '#F97316', token: '--accent-orange', role: 'Banner & widget zapper', lightText: true },
  { name: 'Privacy Indigo', hex: '#6366F1', token: '--accent-indigo', role: 'Non-destructive blur', lightText: true },
];

const SwatchCard: React.FC<{ item: SwatchSpec }> = ({ item }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.hex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="press press-wide focus-ring group flex cursor-pointer flex-col overflow-hidden rounded-[14px] border border-[#e7e5e4] bg-white text-left transition-shadow hover:shadow-[0_6px_18px_rgba(26,24,23,0.06)]"
    >
      <div
        className={`relative flex h-[76px] w-full items-end justify-between p-2.5 ${
          item.bordered ? 'border-b border-[#f0eeeb]' : ''
        }`}
        style={{ backgroundColor: item.hex }}
      >
        <span
          className={`font-mono-meta rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
            item.lightText
              ? 'bg-black/22 text-white backdrop-blur-xs'
              : 'bg-[#1a1817]/[0.07] text-[#1a1817]'
          }`}
        >
          <SlotText value={copied ? 'Copied' : item.hex} />
        </span>
        <span
          className={`flex size-6 items-center justify-center rounded-full opacity-0 transition-opacity group-hover:opacity-100 ${
            item.lightText ? 'bg-white/18 text-white' : 'bg-[#1a1817]/8 text-[#1a1817]'
          }`}
        >
          <MorphIcon iconKey={copied ? 'ok' : 'cp'}>
            {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          </MorphIcon>
        </span>
      </div>

      <div className="p-3">
        <div className="text-[13.5px] font-medium tracking-[-0.015em] text-[#1a1817]">{item.name}</div>
        <div className="mt-0.5 text-[12px] text-[#635d58]">{item.role}</div>
        <div className="font-mono-meta mt-1.5 text-[10.5px] text-[#928c88]">{item.token}</div>
      </div>
    </button>
  );
};

export const ColorPaletteSpecimens: React.FC = () => (
  <div className="space-y-8">
    {/* Surface Discipline Ratio Bar */}
    <div className="rounded-[16px] border border-[#e7e5e4] bg-[#fafaf9] p-4">
      <div className="mb-2 flex items-center justify-between text-[12px]">
        <span className="font-medium text-[#1a1817]">Surface Ratio Discipline</span>
        <span className="font-mono-meta text-[11px] text-[#928c88]">
          85% paper · 11% graphite ink · 4% semantic accents
        </span>
      </div>
      <div className="flex h-3.5 w-full overflow-hidden rounded-full ring-1 ring-[#e7e5e4]">
        <div className="h-full bg-white" style={{ width: '65%' }} title="Canvas White #FFFFFF" />
        <div className="h-full bg-[#f5f5f4] border-l border-[#e7e5e4]" style={{ width: '20%' }} title="Quiet Stone #F5F5F4" />
        <div className="h-full bg-[#1a1817]" style={{ width: '11%' }} title="Warm Graphite #1A1817" />
        <div className="h-full bg-[#155dfc]" style={{ width: '2.2%' }} title="Optical Cobalt #155DFC" />
        <div className="h-full bg-[#ff4f17]" style={{ width: '1.8%' }} title="Signal Shutter #FF4F17" />
      </div>
    </div>

    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-[14px] font-medium text-[#1a1817]">Warm Paper &amp; Graphite Neutrals</h3>
        <span className="font-mono-meta text-[11px] text-[#928c88]">Click any swatch to copy HEX</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {NEUTRAL_SWATCHES.map((item) => (
          <SwatchCard key={item.name} item={item} />
        ))}
      </div>
    </div>

    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-[14px] font-medium text-[#1a1817]">Hardware &amp; Semantic Tool Accents</h3>
        <span className="font-mono-meta text-[11px] text-[#928c88]">Reserved for focal status &amp; mode identity</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {ACCENT_SWATCHES.map((item) => (
          <SwatchCard key={item.name} item={item} />
        ))}
      </div>
    </div>
  </div>
);

// =============================================================================
// 4. 3-LAYER DUOTONE + DASHED ICON SYSTEM INSPECTOR
// =============================================================================
const ICON_SPECS = [
  { id: 'full-page', name: 'Full Page', hex: '#155DFC', motionNote: 'Sheet lifts · tail settles', Component: FullPagePin },
  { id: 'viewport', name: 'Viewport', hex: '#0EA5E9', motionNote: 'Crop ring tightens · reticle locks', Component: ViewportPin },
  { id: 'element', name: 'Pick Element', hex: '#10B981', motionNote: 'Card pops · corner handles expand', Component: ElementPin },
  { id: 'flow', name: 'Record Flow', hex: '#7C3AED', motionNote: 'Back & front cards fan outward', Component: FlowPin },
  { id: 'prep', name: 'Zap Clean', hex: '#F97316', motionNote: 'Faceted bolt over dashed overlay', Component: PrepZapPin },
  { id: 'studio', name: 'Studio Grid', hex: '#155DFC', motionNote: '3-weight panel hierarchy', Component: StudioPin },
];

export const IconAnatomyLab: React.FC = () => {
  const [showLit, setShowLit] = useState(true);
  const [showShaded, setShowShaded] = useState(true);
  const [showDashed, setShowDashed] = useState(true);
  const [pulseHover, setPulseHover] = useState(false);

  return (
    <div>
      {/* Scoped layer inspection styles targeting real production SVG geometry */}
      <style>{`
        .icon-lab-hide-lit svg [fill="currentColor"]:not([opacity]),
        .icon-lab-hide-lit svg [fill="#FFFFFF"] {
          opacity: 0.06 !important;
          transition: opacity 180ms ease;
        }
        .icon-lab-hide-shaded svg [fill="currentColor"][opacity] {
          opacity: 0.06 !important;
          transition: opacity 180ms ease;
        }
        .icon-lab-hide-dashed svg [stroke-dasharray] {
          opacity: 0.06 !important;
          transition: opacity 180ms ease;
        }
        .icon-lab-force-hover .icon-part-scroll-sheet { transform: translateY(-1.4px); }
        .icon-lab-force-hover .icon-part-scroll-tail { transform: translateY(0.9px); opacity: 0.9; }
        .icon-lab-force-hover .icon-part-crop-ring { transform: scale(0.92); opacity: 0.95; }
        .icon-lab-force-hover .icon-part-reticle { transform: scale(1.18); }
        .icon-lab-force-hover .icon-part-card-pop { transform: scale(1.08); }
        .icon-lab-force-hover .icon-part-handles { transform: scale(1.05); }
        .icon-lab-force-hover .icon-part-flow-back { transform: translateX(-1.4px) rotate(-18deg); }
        .icon-lab-force-hover .icon-part-flow-front { transform: translateX(1.3px) rotate(4deg); }
      `}</style>

      {/* Layer Inspector Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 rounded-[14px] border border-[#e7e5e4] bg-[#fafaf9] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#635d58]">
            <Layers className="size-3.5 text-[#928c88]" />
            Inspect layers:
          </span>
          {[
            { label: 'Lit Facet (1.0)', active: showLit, toggle: () => setShowLit((v) => !v) },
            { label: 'Shaded Plane (0.50)', active: showShaded, toggle: () => setShowShaded((v) => !v) },
            { label: 'Dashed Guide (0.55)', active: showDashed, toggle: () => setShowDashed((v) => !v) },
          ].map((layer) => (
            <button
              key={layer.label}
              type="button"
              onClick={layer.toggle}
              className={`press press-compact focus-ring cursor-pointer rounded-full px-2.5 py-1 font-mono-meta text-[11px] font-medium transition-colors ${
                layer.active
                  ? 'bg-[#1a1817] text-white'
                  : 'bg-white text-[#928c88] ring-1 ring-[#e7e5e4] hover:text-[#1a1817]'
              }`}
            >
              {layer.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPulseHover((v) => !v)}
          className={`press press-compact focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-rounded text-[11.5px] font-bold ${
            pulseHover
              ? 'bg-[#155dfc] text-white'
              : 'bg-white text-[#1a1817] ring-1 ring-[#e7e5e4] hover:bg-[#f5f5f4]'
          }`}
        >
          <Sparkles className="size-3" />
          {pulseHover ? 'Hover state locked' : 'Preview hover motion'}
        </button>
      </div>

      {/* 6 Free-Floating Icon Specimen Cards */}
      <div
        className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${
          !showLit ? 'icon-lab-hide-lit' : ''
        } ${!showShaded ? 'icon-lab-hide-shaded' : ''} ${
          !showDashed ? 'icon-lab-hide-dashed' : ''
        } ${pulseHover ? 'icon-lab-force-hover' : ''}`}
      >
        {ICON_SPECS.map(({ id, name, hex, motionNote, Component }) => (
          <div
            key={id}
            className="row-hover group flex flex-col rounded-[16px] border border-[#e7e5e4] bg-white p-4 transition-colors"
          >
            <div className="stage-dot-grid flex h-[112px] items-center justify-center gap-7 rounded-[12px] border border-[#f0eeeb]">
              {/* Large macro inspection size */}
              <div className="flex flex-col items-center gap-1.5">
                <Component size={44} />
                <span className="font-mono-meta text-[9.5px] text-[#928c88]">44px</span>
              </div>
              <span className="h-9 w-px bg-[#e7e5e4]" />
              {/* Actual UI size free-floating */}
              <div className="flex flex-col items-center gap-1.5">
                <Component size={24} />
                <span className="font-mono-meta text-[9.5px] text-[#928c88]">24px UI</span>
              </div>
            </div>

            <div className="mt-3 flex items-start justify-between gap-2">
              <div>
                <div className="text-[14px] font-medium text-[#1a1817]">{name}</div>
                <div className="mt-0.5 text-[12px] text-[#635d58]">{motionNote}</div>
              </div>
              <span className="font-mono-meta inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f4] px-2 py-0.5 text-[10.5px] text-[#635d58]">
                <span className="size-2 rounded-full" style={{ backgroundColor: hex }} />
                {hex}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// =============================================================================
// 5. TACTILE MOTION & PHYSICS PLAYGROUND
// =============================================================================
const SLOT_STATES = [
  { key: 'copy', label: 'Copy PNG', icon: 'copy' },
  { key: 'stitch', label: 'Stitching 2×', icon: 'cam' },
  { key: 'copied', label: 'Copied PNG', icon: 'check' },
  { key: 'zip', label: 'Exported ZIP', icon: 'dl' },
] as const;

export const MotionPhysicsLab: React.FC = () => {
  const [holding, setHolding] = useState(false);
  const [slotIdx, setSlotIdx] = useState(0);
  const [raceEnd, setRaceEnd] = useState(false);
  const [staggerKey, setStaggerKey] = useState(0);

  const slot = SLOT_STATES[slotIdx];

  const triggerRace = () => {
    setRaceEnd((v) => !v);
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {/* Lab 1: Asymmetric Press Physics */}
      <div className="flex flex-col justify-between rounded-[18px] border border-[#e7e5e4] bg-white p-5">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-medium text-[#1a1817]">Asymmetric Press Physics</h3>
            <span className="font-mono-meta rounded-full bg-[#f5f5f4] px-2 py-0.5 text-[10.5px] text-[#635d58]">
              .press
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[#635d58]">
            Fast 110ms compression on press, softer 200ms cubic release so every click feels machined.
          </p>
        </div>

        <div className="stage-dot-grid my-5 flex h-[132px] flex-col items-center justify-center gap-3 rounded-[14px] border border-[#f0eeeb]">
          <button
            type="button"
            onPointerDown={() => setHolding(true)}
            onPointerUp={() => setHolding(false)}
            onPointerLeave={() => setHolding(false)}
            onPointerCancel={() => setHolding(false)}
            className="press focus-ring inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[#1a1817] px-6 font-rounded text-[14.5px] font-bold text-white shadow-[0_8px_22px_rgba(26,24,23,0.18)]"
          >
            <span className="size-2.5 rounded-full bg-[#ff4f17]" />
            Press &amp; hold shutter
          </button>
          <span className="font-mono-meta text-[11px] text-[#928c88]">
            {holding ? 'scale: 0.96 · 110ms ease-out ↓' : 'scale: 1.00 · 200ms spring-release ↑'}
          </span>
        </div>

        <div className="font-mono-meta flex justify-between text-[11px] text-[#928c88]">
          <span>down: 110ms ease-out</span>
          <span>up: cubic-bezier(0.22, 1, 0.36, 1)</span>
        </div>
      </div>

      {/* Lab 2: Blur-Bridged SlotText & MorphIcon */}
      <div className="flex flex-col justify-between rounded-[18px] border border-[#e7e5e4] bg-white p-5">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-medium text-[#1a1817]">Blur-Bridged Slot Swaps</h3>
            <span className="font-mono-meta rounded-full bg-[#f5f5f4] px-2 py-0.5 text-[10.5px] text-[#635d58]">
              SlotText
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[#635d58]">
            Label &amp; icon transitions bridge through a 3px optical blur instead of snapping harshly.
          </p>
        </div>

        <div className="stage-dot-grid my-5 flex h-[132px] flex-col items-center justify-center gap-3 rounded-[14px] border border-[#f0eeeb]">
          <button
            type="button"
            onClick={() => setSlotIdx((i) => (i + 1) % SLOT_STATES.length)}
            className="press press-compact focus-ring inline-flex h-11 min-w-[164px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#155dfc] px-5 font-rounded text-[14px] font-bold text-white shadow-[0_8px_22px_rgba(21,93,252,0.24)]"
          >
            <MorphIcon iconKey={slot.key}>
              {slot.icon === 'copy' && <Copy className="size-4" />}
              {slot.icon === 'cam' && <Camera className="size-4" />}
              {slot.icon === 'check' && <Check className="size-4" />}
              {slot.icon === 'dl' && <Download className="size-4" />}
            </MorphIcon>
            <SlotText value={slot.label} />
          </button>
          <span className="font-mono-meta text-[11px] text-[#928c88]">
            Click pill to cycle states ({slotIdx + 1}/{SLOT_STATES.length})
          </span>
        </div>

        <div className="font-mono-meta flex justify-between text-[11px] text-[#928c88]">
          <span>ease: (0.5, 0, 0, 1)</span>
          <span>icon: 0.30s bounce 0</span>
        </div>
      </div>

      {/* Lab 3: Calibrated Spring Curves Race */}
      <div className="flex flex-col justify-between rounded-[18px] border border-[#e7e5e4] bg-white p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[15px] font-medium text-[#1a1817]">Spring &amp; Easing Curves</h3>
            <p className="mt-1 text-[13px] text-[#635d58]">
              Four named transitions cover every surface—zero arbitrary magic numbers.
            </p>
          </div>
          <button
            type="button"
            onClick={triggerRace}
            className="press press-compact focus-ring inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f4] px-3 font-rounded text-[12px] font-bold text-[#1a1817] hover:bg-[#e7e5e4]"
          >
            <Play className="size-3 fill-current" />
            Fire
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {[
            { name: 'SPRING_SNAPPY', spec: '520 / 36', color: '#1A1817', transition: SPRING_SNAPPY },
            { name: 'SPRING_PILL', spec: '0.38s · b 0.14', color: '#155DFC', transition: SPRING_PILL },
            { name: 'SPRING_FAN', spec: '340 / 26', color: '#7C3AED', transition: SPRING_FAN },
            { name: 'EASE_OUT', spec: '(0.23,1,0.32,1)', color: '#FF4F17', transition: TRANSITION_UI },
          ].map((curve) => (
            <div key={curve.name} className="space-y-1">
              <div className="flex items-center justify-between font-mono-meta text-[10.5px]">
                <span className="font-semibold text-[#1a1817]">{curve.name}</span>
                <span className="text-[#928c88]">{curve.spec}</span>
              </div>
              <div
                className={`relative flex h-6 items-center rounded-full bg-[#f5f5f4] px-1 ${
                  raceEnd ? 'justify-end' : 'justify-start'
                }`}
              >
                <motion.span
                  layout
                  transition={curve.transition}
                  className="block size-4 rounded-full shadow-xs"
                  style={{ backgroundColor: curve.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lab 4: Non-Uniform Organic Stagger vs Linear */}
      <div className="flex flex-col justify-between rounded-[18px] border border-[#e7e5e4] bg-white p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[15px] font-medium text-[#1a1817]">Organic Stagger Rhythm</h3>
            <p className="mt-1 text-[13px] text-[#635d58]">
              Shrinking 0.82× gap decay feels gathered and human instead of metronomic.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setStaggerKey((k) => k + 1)}
            className="press press-compact focus-ring inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f4] px-3 font-rounded text-[12px] font-bold text-[#1a1817] hover:bg-[#e7e5e4]"
          >
            <RotateCcw className="size-3" />
            Replay
          </button>
        </div>

        <div key={staggerKey} className="stage-dot-grid mt-4 space-y-4 rounded-[14px] border border-[#f0eeeb] p-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between font-mono-meta text-[10.5px]">
              <span className="font-semibold text-[#155dfc]">Screeny organicDelay()</span>
              <span className="text-[#928c88]">0 → 45 → 82 → 112 → 137ms</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={`org-${i}`}
                  initial={{ opacity: 0, y: 12, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ ...SPRING_FAN, delay: organicDelay(i) }}
                  className="flex h-11 items-center justify-center rounded-[10px] bg-[#155dfc] font-rounded text-[11px] font-bold text-white shadow-xs"
                >
                  0{i + 1}
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between font-mono-meta text-[10.5px]">
              <span className="text-[#635d58]">Linear fixed 90ms step</span>
              <span className="text-[#928c88]">0 → 90 → 180 → 270 → 360ms</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={`lin-${i}`}
                  initial={{ opacity: 0, y: 12, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.24, ease: EASE_OUT, delay: i * 0.09 }}
                  className="flex h-11 items-center justify-center rounded-[10px] border border-[#e7e5e4] bg-white font-rounded text-[11px] font-bold text-[#635d58]"
                >
                  0{i + 1}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
