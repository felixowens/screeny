import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  EyeOff,
  ImagePlus,
  MousePointer2,
  Pin,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { BACKDROPS } from '../shared/export-canvas';
import { SPRING_PILL, TRANSITION_UI } from '../design/motion';
import type {
  AspectPreset,
  BlurRect,
  CalloutPin,
  CaptureItem,
  FrameStyle,
  ShowcaseSettings,
} from '../shared/types';

interface ShowcaseStageProps {
  capture: CaptureItem;
  settings: ShowcaseSettings;
  onChangeSettings: (patch: Partial<ShowcaseSettings>) => void;
  callouts: CalloutPin[];
  onChangeCallouts: React.Dispatch<React.SetStateAction<CalloutPin[]>>;
  blurRects: BlurRect[];
  onChangeBlurRects: React.Dispatch<React.SetStateAction<BlurRect[]>>;
  onImportImage: (file: File) => void;
}

type ToolMode = 'select' | 'pin' | 'blur';

const PIN_COLORS = ['#FF5A1F', '#155DFC', '#7C3AED', '#00C46A', '#1A1817'];

export const ShowcaseStage: React.FC<ShowcaseStageProps> = ({
  capture,
  settings,
  onChangeSettings,
  callouts,
  onChangeCallouts,
  blurRects,
  onChangeBlurRects,
  onImportImage,
}) => {
  const [tool, setTool] = useState<ToolMode>('select');
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);
  const [dragBlur, setDragBlur] = useState<{ startX: number; startY: number; curX: number; curY: number } | null>(
    null,
  );
  const imgAreaRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const backdropDef = useMemo(
    () => BACKDROPS.find((b) => b.id === settings.backdrop) ?? BACKDROPS[1],
    [settings.backdrop],
  );
  const isDarkBg = Boolean(backdropDef.dark);

  const aspectStyle = useMemo<React.CSSProperties>(() => {
    if (settings.aspect === 'auto') return {};
    const map: Record<Exclude<AspectPreset, 'auto'>, string> = {
      '16:9': '16 / 9',
      '4:3': '4 / 3',
      '1:1': '1 / 1',
      '4:5': '4 / 5',
    };
    return { aspectRatio: map[settings.aspect] };
  }, [settings.aspect]);

  const stageBgStyle = useMemo<React.CSSProperties>(() => {
    if (settings.backdrop === 'dot-grid') {
      return {
        backgroundColor: '#fafaf9',
        backgroundImage: 'radial-gradient(rgba(26,24,23,0.12) 1.1px, transparent 1.1px)',
        backgroundSize: '18px 18px',
      };
    }
    return { background: backdropDef.swatch };
  }, [settings.backdrop, backdropDef]);

  const getRelativePoint = (e: React.PointerEvent) => {
    const el = imgAreaRef.current;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
      y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)),
    };
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    const pt = getRelativePoint(e);
    if (!pt) return;

    if (tool === 'pin') {
      e.preventDefault();
      const nextNum = callouts.length + 1;
      const newPin: CalloutPin = {
        id: `pin_${Date.now()}`,
        x: pt.x,
        y: pt.y,
        number: nextNum,
        label: '',
        color: PIN_COLORS[(nextNum - 1) % PIN_COLORS.length],
      };
      onChangeCallouts((prev) => [...prev, newPin]);
      setSelectedPinId(newPin.id);
      return;
    }

    if (tool === 'blur') {
      e.preventDefault();
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      setDragBlur({ startX: pt.x, startY: pt.y, curX: pt.x, curY: pt.y });
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragBlur) return;
    const pt = getRelativePoint(e);
    if (!pt) return;
    setDragBlur((prev) => (prev ? { ...prev, curX: pt.x, curY: pt.y } : null));
  };

  const handlePointerUp = () => {
    if (!dragBlur) return;
    const x = Math.min(dragBlur.startX, dragBlur.curX);
    const y = Math.min(dragBlur.startY, dragBlur.curY);
    const w = Math.abs(dragBlur.curX - dragBlur.startX);
    const h = Math.abs(dragBlur.curY - dragBlur.startY);
    if (w > 0.02 && h > 0.015) {
      onChangeBlurRects((prev) => [...prev, { id: `blur_${Date.now()}`, x, y, w, h }]);
    }
    setDragBlur(null);
  };

  const bezelPad = settings.frameStyle === 'mobile-bezel' ? 12 : 0;
  const innerRadius = settings.radius;
  const outerRadius = settings.frameStyle === 'mobile-bezel' ? innerRadius + bezelPad : innerRadius;
  const shadowStrength = settings.shadow / 100;
  const frameShadow =
    settings.frameStyle === 'none' || settings.shadow === 0
      ? 'none'
      : isDarkBg
        ? `0 ${Math.round(18 * shadowStrength)}px ${Math.round(48 * shadowStrength)}px rgba(0,0,0,${0.55 * shadowStrength}), 0 0 0 1px rgba(255,255,255,0.12)`
        : `0 ${Math.round(16 * shadowStrength)}px ${Math.round(44 * shadowStrength)}px rgba(26,24,23,${0.16 * shadowStrength}), 0 2px 6px rgba(26,24,23,${0.06 * shadowStrength}), 0 0 0 1px rgba(0,0,0,0.09)`;

  const selectedPin = callouts.find((p) => p.id === selectedPinId) ?? null;

  return (
    <div className="flex min-h-[calc(100vh-58px)] flex-col lg:flex-row">
      {/* Left/Center Editorial Canvas Stage */}
      <div className="stage-dot-grid relative flex flex-1 flex-col items-center justify-center overflow-auto px-6 py-10 pb-24">
        {/* Live Composed Presentation Canvas */}
        <motion.div
          layout
          transition={TRANSITION_UI}
          style={{
            ...stageBgStyle,
            ...aspectStyle,
            padding: `${Math.round(settings.padding * 0.72)}px`,
          }}
          className="relative flex w-full max-w-[880px] flex-col items-center justify-center overflow-hidden rounded-[22px] shadow-[0_1px_2px_rgba(26,24,23,0.05),0_12px_36px_rgba(26,24,23,0.08),0_0_0_1px_rgba(26,24,23,0.08)]"
        >
          {/* Frame Shell */}
          <div
            style={{
              width: `${Math.round(settings.scale * 100)}%`,
              borderRadius: `${outerRadius}px`,
              padding: `${bezelPad}px`,
              background: settings.frameStyle === 'mobile-bezel' ? '#1a1817' : '#ffffff',
              boxShadow: frameShadow,
              transition: 'width 200ms cubic-bezier(0.23,1,0.32,1), border-radius 180ms ease, box-shadow 200ms ease',
            }}
            className="relative overflow-hidden"
          >
            {/* Optional macOS Browser Chrome */}
            {(settings.frameStyle === 'browser-clean' || settings.frameStyle === 'browser-url') && (
              <div
                className={`flex h-9 items-center justify-between px-3.5 ${
                  isDarkBg ? 'bg-[#262321] border-b border-white/10' : 'bg-[#fafaf9] border-b border-[#e7e5e4]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>
                {settings.frameStyle === 'browser-url' && (
                  <div
                    className={`max-w-[260px] truncate rounded-[7px] px-3 py-0.5 text-[11.5px] font-medium ${
                      isDarkBg ? 'bg-white/10 text-white/75' : 'bg-[#efefed] text-[#635d58]'
                    }`}
                  >
                    {settings.browserUrl || capture.hostname}
                  </div>
                )}
                <div className="w-10" />
              </div>
            )}

            {/* Image + Interactive Annotations Surface */}
            <div
              ref={imgAreaRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{
                borderRadius: settings.frameStyle === 'mobile-bezel' ? `${innerRadius}px` : undefined,
                cursor: tool === 'select' ? 'default' : 'crosshair',
              }}
              className="relative overflow-hidden select-none bg-white"
            >
              <div
                className="relative w-full overflow-hidden"
                style={{
                  clipPath: `inset(${settings.trimTop * 100}% 0 ${settings.trimBottom * 100}% 0)`,
                  marginTop: settings.trimTop > 0 ? `-${settings.trimTop * 100}%` : undefined,
                  marginBottom: settings.trimBottom > 0 ? `-${settings.trimBottom * 100}%` : undefined,
                }}
              >
                <img
                  src={capture.dataUrl}
                  alt={capture.title}
                  draggable={false}
                  className="block h-auto w-full select-none"
                />
              </div>

              {/* Privacy Blur Boxes */}
              {blurRects.map((br) => (
                <div
                  key={br.id}
                  style={{
                    left: `${br.x * 100}%`,
                    top: `${br.y * 100}%`,
                    width: `${br.w * 100}%`,
                    height: `${br.h * 100}%`,
                  }}
                  className="group absolute rounded-[8px] border border-white/50 bg-white/15 backdrop-blur-md"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onChangeBlurRects((prev) => prev.filter((item) => item.id !== br.id));
                    }}
                    title="Remove blur box"
                    className="absolute -top-2.5 -right-2.5 hidden size-5 cursor-pointer items-center justify-center rounded-full bg-[#1a1817] text-white shadow group-hover:flex"
                  >
                    ×
                  </button>
                </div>
              ))}

              {/* Active drag-blur preview */}
              {dragBlur && (
                <div
                  style={{
                    left: `${Math.min(dragBlur.startX, dragBlur.curX) * 100}%`,
                    top: `${Math.min(dragBlur.startY, dragBlur.curY) * 100}%`,
                    width: `${Math.abs(dragBlur.curX - dragBlur.startX) * 100}%`,
                    height: `${Math.abs(dragBlur.curY - dragBlur.startY) * 100}%`,
                  }}
                  className="pointer-events-none absolute rounded-[8px] border-2 border-[#7c3aed] bg-[#7c3aed]/15 backdrop-blur-sm"
                />
              )}

              {/* Numbered Callout Pins */}
              {callouts.map((pin) => {
                const isSelected = pin.id === selectedPinId;
                return (
                  <div
                    key={pin.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPinId(pin.id);
                    }}
                    style={{
                      left: `${pin.x * 100}%`,
                      top: `${pin.y * 100}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={SPRING_PILL}
                      className="flex items-center gap-1.5"
                    >
                      <span
                        style={{ backgroundColor: pin.color }}
                        className={`tabular font-rounded inline-flex size-7 items-center justify-center rounded-full border-2 border-white text-[12px] font-bold text-white shadow-md ${
                          isSelected ? 'ring-2 ring-[#2488f5] ring-offset-1' : ''
                        }`}
                      >
                        {pin.number}
                      </span>
                      {pin.label && (
                        <span className="rounded-full bg-[#1a1817] px-2.5 py-1 text-[11.5px] font-semibold whitespace-nowrap text-white shadow-md">
                          {pin.label}
                        </span>
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Agenti-quette Monospace Caption */}
          {settings.showCaption && settings.caption.trim() && (
            <div
              className={`font-mono-meta mt-4 text-center text-[12px] tracking-[-0.01em] ${
                isDarkBg ? 'text-white/55' : 'text-[#928c88]'
              }`}
            >
              {settings.caption}
            </div>
          )}
        </motion.div>

        {/* Floating Bottom Annotation Dock — Dark Warm Ink Pill (matching /animating HUD) */}
        <div className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-[#1a1817]/95 p-1.5 text-white shadow-[0_12px_32px_rgba(26,24,23,0.28)] backdrop-blur-md lg:left-[calc((100%-328px)/2)]">
          {([
            { id: 'select', label: 'Inspect', Icon: MousePointer2 },
            { id: 'pin', label: 'Callout Pin', Icon: Pin },
            { id: 'blur', label: 'Blur Region', Icon: EyeOff },
          ] as const).map(({ id, label, Icon }) => {
            const active = tool === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTool(id)}
                className={`press press-compact focus-ring relative inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 font-rounded text-[12.5px] font-bold ${
                  active ? 'text-[#1a1817]' : 'text-white/78 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="studio-tool-pill"
                    transition={SPRING_PILL}
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                  />
                )}
                <Icon className="size-3.5" />
                <span>{label}</span>
              </button>
            );
          })}

          {(callouts.length > 0 || blurRects.length > 0) && (
            <>
              <span className="mx-0.5 h-4 w-px bg-white/15" />
              <button
                type="button"
                onClick={() => {
                  onChangeCallouts([]);
                  onChangeBlurRects([]);
                  setSelectedPinId(null);
                }}
                title="Clear all annotations"
                className="press press-compact focus-ring inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-2.5 font-rounded text-[12px] font-semibold text-white/65 hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="size-3.5" />
                Clear
              </button>
            </>
          )}
        </div>
      </div>

      {/* Right Editorial Inspector Sidebar */}
      <aside className="warm-scroll w-full shrink-0 overflow-y-auto bg-white px-5 py-5 hairline-t lg:h-[calc(100vh-58px)] lg:w-[328px] lg:border-t-0 lg:border-l lg:border-[#e7e5e4]">
        {/* Capture metadata pill + Import own image */}
        <div className="mb-5 flex items-center justify-between gap-2 pb-4 hairline-b">
          <div className="min-w-0">
            <div className="truncate text-[14.5px] font-medium tracking-[-0.015em] text-[#1a1817]">
              {capture.title}
            </div>
            <div className="tabular font-mono-meta mt-0.5 text-[11px] text-[#928c88]">
              {capture.width} × {capture.height} · {capture.kind}
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onImportImage(f);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Import local screenshot"
            className="press press-compact focus-ring inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f4] px-2.5 font-rounded text-[12px] font-bold text-[#635d58] hover:bg-[#e7e5e4] hover:text-[#1a1817]"
          >
            <ImagePlus className="size-3.5" />
            Import
          </button>
        </div>

        {/* Selected Callout Pin Inspector */}
        {selectedPin && (
          <div className="mb-5 rounded-[14px] bg-[#fafaf9] p-3 ring-1 ring-[#e7e5e4]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-rounded text-[12px] font-bold text-[#1a1817]">
                Callout #{selectedPin.number}
              </span>
              <button
                type="button"
                onClick={() => {
                  onChangeCallouts((prev) =>
                    prev
                      .filter((p) => p.id !== selectedPin.id)
                      .map((p, idx) => ({ ...p, number: idx + 1 })),
                  );
                  setSelectedPinId(null);
                }}
                className="press press-compact focus-ring inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-[#928c88] hover:bg-[#e7e5e4] hover:text-[#ff5e63]"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
            <input
              type="text"
              value={selectedPin.label}
              onChange={(e) => {
                const val = e.target.value;
                onChangeCallouts((prev) =>
                  prev.map((p) => (p.id === selectedPin.id ? { ...p, label: val } : p)),
                );
              }}
              placeholder="Optional callout label…"
              className="focus-ring w-full rounded-[9px] border border-[#e7e5e4] bg-white px-2.5 py-1.5 text-[13px] text-[#1a1817] placeholder:text-[#c3bdbb]"
            />
          </div>
        )}

        {/* Backdrop Swatches */}
        <div className="mb-5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[12px] font-medium text-[#928c88]">Backdrop</span>
            <span className="font-mono-meta text-[11px] text-[#635d58]">{backdropDef.name}</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {BACKDROPS.map((b) => {
              const active = settings.backdrop === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  title={b.name}
                  onClick={() => onChangeSettings({ backdrop: b.id })}
                  style={{ background: b.swatch }}
                  className={`press press-compact focus-ring h-9 cursor-pointer rounded-[10px] border transition-shadow ${
                    active
                      ? 'border-[#1a1817] ring-2 ring-[#1a1817]/15'
                      : 'border-[#e7e5e4] hover:border-[#a6a09b]'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Frame Style */}
        <div className="mb-5">
          <span className="mb-2 block text-[12px] font-medium text-[#928c88]">Frame style</span>
          <div className="grid grid-cols-3 gap-1.5">
            {([
              { id: 'browser-clean', label: 'Browser' },
              { id: 'browser-url', label: 'URL Bar' },
              { id: 'hairline-card', label: 'Card' },
              { id: 'mobile-bezel', label: 'Mobile' },
              { id: 'none', label: 'Clean Cut' },
            ] as Array<{ id: FrameStyle; label: string }>).map((f) => {
              const active = settings.frameStyle === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onChangeSettings({ frameStyle: f.id })}
                  className={`press press-compact focus-ring cursor-pointer rounded-[9px] px-2 py-1.5 text-[12.5px] font-medium ${
                    active
                      ? 'bg-[#1a1817] text-white'
                      : 'bg-[#f5f5f4] text-[#635d58] hover:bg-[#ecebe9] hover:text-[#1a1817]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          {settings.frameStyle === 'browser-url' && (
            <input
              type="text"
              value={settings.browserUrl}
              onChange={(e) => onChangeSettings({ browserUrl: e.target.value })}
              placeholder="agentiquette.dev"
              className="focus-ring mt-2 w-full rounded-[9px] border border-[#e7e5e4] bg-[#fafaf9] px-2.5 py-1.5 font-mono-meta text-[12px] text-[#1a1817]"
            />
          )}
        </div>

        {/* Aspect Ratio */}
        <div className="mb-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[12px] font-medium text-[#928c88]">Aspect ratio</span>
            <span className="font-mono-meta text-[10.5px] text-[#c3bdbb]">X.com / Mobbin</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {(['auto', '16:9', '4:3', '1:1', '4:5'] as AspectPreset[]).map((a) => {
              const active = settings.aspect === a;
              return (
                <button
                  key={a}
                  type="button"
                  onClick={() => onChangeSettings({ aspect: a })}
                  className={`press press-compact focus-ring tabular font-rounded cursor-pointer rounded-[9px] py-1.5 text-[12px] font-bold ${
                    active
                      ? 'bg-[#1a1817] text-white'
                      : 'bg-[#f5f5f4] text-[#635d58] hover:bg-[#ecebe9] hover:text-[#1a1817]'
                  }`}
                >
                  {a === 'auto' ? 'Auto' : a}
                </button>
              );
            })}
          </div>
        </div>

        {/* Geometry & Trim Sliders */}
        <div className="mb-5 space-y-3.5 border-t border-[#e7e5e4] pt-4">
          {[
            {
              label: 'Padding',
              val: settings.padding,
              display: `${settings.padding}px`,
              min: 0,
              max: 110,
              step: 2,
              onChange: (v: number) => onChangeSettings({ padding: v }),
            },
            {
              label: 'Corner radius',
              val: settings.radius,
              display: `${settings.radius}px`,
              min: 0,
              max: 26,
              step: 1,
              onChange: (v: number) => onChangeSettings({ radius: v }),
            },
            {
              label: 'Ambient shadow',
              val: settings.shadow,
              display: `${settings.shadow}%`,
              min: 0,
              max: 100,
              step: 5,
              onChange: (v: number) => onChangeSettings({ shadow: v }),
            },
            {
              label: 'Bottom trim',
              val: Math.round(settings.trimBottom * 100),
              display: `${Math.round(settings.trimBottom * 100)}%`,
              min: 0,
              max: 40,
              step: 1,
              onChange: (v: number) => onChangeSettings({ trimBottom: v / 100 }),
            },
          ].map((s) => (
            <div key={s.label}>
              <div className="mb-1.5 flex items-center justify-between text-[12.5px]">
                <span className="text-[#635d58]">{s.label}</span>
                <span className="tabular font-mono-meta text-[11.5px] text-[#928c88]">{s.display}</span>
              </div>
              <input
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={s.val}
                onChange={(e) => s.onChange(Number(e.target.value))}
                className="screeny-slider"
              />
            </div>
          ))}
        </div>

        {/* Monospace Editorial Caption */}
        <div className="border-t border-[#e7e5e4] pt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[12px] font-medium text-[#928c88]">Footer caption</span>
            <button
              type="button"
              onClick={() => onChangeSettings({ showCaption: !settings.showCaption })}
              className={`press press-compact focus-ring cursor-pointer rounded-full px-2.5 py-0.5 font-rounded text-[11px] font-bold ${
                settings.showCaption ? 'bg-[#1a1817] text-white' : 'bg-[#f5f5f4] text-[#928c88]'
              }`}
            >
              {settings.showCaption ? 'Shown' : 'Hidden'}
            </button>
          </div>
          {settings.showCaption && (
            <input
              type="text"
              value={settings.caption}
              onChange={(e) => onChangeSettings({ caption: e.target.value })}
              placeholder="e.g. Onboarding hero · Captured with Screeny"
              className="focus-ring w-full rounded-[9px] border border-[#e7e5e4] bg-[#fafaf9] px-2.5 py-1.5 font-mono-meta text-[12px] text-[#1a1817] placeholder:text-[#c3bdbb]"
            />
          )}
        </div>
      </aside>
    </div>
  );
};
