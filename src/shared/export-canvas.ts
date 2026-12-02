import { zipSync, strToU8, type Zippable } from 'fflate';
import {
  DEFAULT_EXPORT_OPTIONS,
  exportOptimizedImage,
  type ExportOptions,
} from './image-optimize';
import type {
  BackdropId,
  BlurRect,
  CalloutPin,
  CaptureItem,
  FlowBoardSettings,
  FlowSession,
  ShowcaseSettings,
} from './types';

export interface BackdropDef {
  id: BackdropId;
  name: string;
  swatch: string;
  dark?: boolean;
}

export const BACKDROPS: BackdropDef[] = [
  { id: 'studio-white', name: 'Studio White', swatch: '#FFFFFF' },
  { id: 'warm-stone', name: 'Warm Stone', swatch: '#F5F5F4' },
  { id: 'dot-grid', name: 'Editorial Grid', swatch: 'radial-gradient(rgba(26,24,23,0.22) 1px, transparent 1px) 0 0 / 7px 7px, #fafaf9' },
  { id: 'agent-citrus', name: 'Citrus Glow', swatch: 'linear-gradient(135deg, #FFF0E6 0%, #FFD6BE 52%, #FFE8CC 100%)' },
  { id: 'cobalt-mist', name: 'Cobalt Mist', swatch: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 52%, #E0E7FF 100%)' },
  { id: 'mint-glass', name: 'Mint Glass', swatch: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 55%, #E0F2FE 100%)' },
  { id: 'lavender-dusk', name: 'Lavender', swatch: 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 55%, #FCE7F3 100%)' },
  { id: 'midnight-ink', name: 'Midnight Ink', swatch: 'linear-gradient(135deg, #1E1C1B 0%, #141211 100%)', dark: true },
  { id: 'transparent', name: 'Transparent', swatch: 'repeating-conic-gradient(#e7e5e4 0% 25%, #ffffff 0% 50%) 50% / 12px 12px' },
];

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rr = Math.max(0, Math.min(r, Math.min(w, h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function paintBackdrop(ctx: CanvasRenderingContext2D, id: BackdropId, w: number, h: number) {
  if (id === 'transparent') {
    ctx.clearRect(0, 0, w, h);
    return;
  }

  if (id === 'studio-white') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (id === 'warm-stone') {
    ctx.fillStyle = '#F5F5F4';
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (id === 'dot-grid') {
    ctx.fillStyle = '#FAFAF9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(26, 24, 23, 0.12)';
    const step = 28;
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return;
  }

  const grad = ctx.createLinearGradient(0, 0, w, h);
  switch (id) {
    case 'agent-citrus':
      grad.addColorStop(0, '#FFF2E8');
      grad.addColorStop(0.5, '#FFDCC7');
      grad.addColorStop(1, '#FFECD6');
      break;
    case 'cobalt-mist':
      grad.addColorStop(0, '#EFF6FF');
      grad.addColorStop(0.55, '#DBEAFE');
      grad.addColorStop(1, '#E0E7FF');
      break;
    case 'mint-glass':
      grad.addColorStop(0, '#ECFDF5');
      grad.addColorStop(0.55, '#D1FAE5');
      grad.addColorStop(1, '#E0F2FE');
      break;
    case 'lavender-dusk':
      grad.addColorStop(0, '#F5F3FF');
      grad.addColorStop(0.55, '#EDE9FE');
      grad.addColorStop(1, '#FCE7F3');
      break;
    case 'midnight-ink':
      grad.addColorStop(0, '#23201E');
      grad.addColorStop(1, '#141211');
      break;
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient warm radial highlight for editorial depth
  if (id !== 'midnight-ink') {
    const rad = ctx.createRadialGradient(w * 0.28, h * 0.18, 0, w * 0.28, h * 0.18, Math.max(w, h) * 0.72);
    rad.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
    rad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  } else {
    const rad = ctx.createRadialGradient(w * 0.5, 0, 0, w * 0.5, 0, Math.max(w, h) * 0.75);
    rad.addColorStop(0, 'rgba(255, 90, 31, 0.12)');
    rad.addColorStop(1, 'rgba(255, 90, 31, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  }
}

export async function renderShowcaseCanvas(
  capture: CaptureItem,
  settings: ShowcaseSettings,
  callouts: CalloutPin[] = [],
  blurRects: BlurRect[] = [],
): Promise<HTMLCanvasElement> {
  const img = await loadImage(capture.dataUrl);
  const srcW = img.naturalWidth || capture.width || 1440;
  const srcH = img.naturalHeight || capture.height || 900;

  // Apply trimTop / trimBottom
  const cropTopPx = Math.round(srcH * Math.max(0, Math.min(0.45, settings.trimTop)));
  const cropBottomPx = Math.round(srcH * Math.max(0, Math.min(0.45, settings.trimBottom)));
  const trimmedH = Math.max(120, srcH - cropTopPx - cropBottomPx);

  // Normalize working resolution to a crisp 2x export space (target base width ~1600px)
  const targetImgW = Math.min(2400, Math.max(1200, srcW));
  const imgScale = (targetImgW / srcW) * settings.scale;
  const drawW = Math.round(srcW * imgScale);
  const drawH = Math.round(trimmedH * imgScale);

  const pad = Math.round(settings.padding * 2);
  const browserBarH =
    settings.frameStyle === 'browser-clean' || settings.frameStyle === 'browser-url' ? 72 : 0;
  const bezelPad = settings.frameStyle === 'mobile-bezel' ? 28 : 0;
  const captionH = settings.showCaption && settings.caption.trim() ? 66 : 0;

  const frameW = drawW + bezelPad * 2;
  const frameH = drawH + browserBarH + bezelPad * 2;

  let canvasW = frameW + pad * 2;
  let canvasH = frameH + pad * 2 + captionH;

  if (settings.aspect !== 'auto') {
    const ratios: Record<Exclude<ShowcaseSettings['aspect'], 'auto'>, number> = {
      '16:9': 16 / 9,
      '4:3': 4 / 3,
      '1:1': 1,
      '4:5': 4 / 5,
    };
    const desired = ratios[settings.aspect];
    const current = canvasW / canvasH;
    if (current < desired) {
      canvasW = Math.round(canvasH * desired);
    } else {
      canvasH = Math.round(canvasW / desired);
    }
  }

  // Clamp canvas height safely for ultra-long full-page captures
  const MAX_OUT = 14000;
  const downscale = canvasH > MAX_OUT ? MAX_OUT / canvasH : 1;

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(canvasW * downscale);
  canvas.height = Math.round(canvasH * downscale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D context unavailable');
  ctx.scale(downscale, downscale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  paintBackdrop(ctx, settings.backdrop, canvasW, canvasH);

  const fx = Math.round((canvasW - frameW) / 2);
  const fy = Math.round((canvasH - captionH - frameH) / 2);
  const innerR = Math.round(settings.radius * 2);
  const outerR = settings.frameStyle === 'mobile-bezel' ? innerR + bezelPad : innerR;
  const isDarkBg = settings.backdrop === 'midnight-ink';

  // Layered ambient shadow
  if (settings.shadow > 0 && settings.frameStyle !== 'none') {
    const s = settings.shadow / 100;
    ctx.save();
    drawRoundedRectPath(ctx, fx, fy, frameW, frameH, outerR);
    ctx.shadowColor = isDarkBg ? `rgba(0, 0, 0, ${0.55 * s})` : `rgba(26, 24, 23, ${0.18 * s})`;
    ctx.shadowBlur = Math.round(64 * s);
    ctx.shadowOffsetY = Math.round(28 * s);
    ctx.fillStyle = settings.frameStyle === 'mobile-bezel' ? '#1A1817' : '#FFFFFF';
    ctx.fill();
    ctx.restore();
  }

  // Frame shell
  ctx.save();
  drawRoundedRectPath(ctx, fx, fy, frameW, frameH, outerR);
  ctx.clip();

  if (settings.frameStyle === 'mobile-bezel') {
    ctx.fillStyle = '#1A1817';
    ctx.fillRect(fx, fy, frameW, frameH);
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(fx, fy, frameW, frameH);
  }

  // macOS Browser chrome header
  if (browserBarH > 0) {
    ctx.fillStyle = isDarkBg ? '#262321' : '#FAFAF9';
    ctx.fillRect(fx, fy, frameW, browserBarH);

    // Subtle hairline separator under bar
    ctx.fillStyle = isDarkBg ? 'rgba(255,255,255,0.08)' : '#E7E5E4';
    ctx.fillRect(fx, fy + browserBarH - 1.5, frameW, 1.5);

    // Traffic lights
    const dotY = fy + browserBarH / 2;
    const dots = ['#FF5F57', '#FEBC2E', '#28C840'];
    dots.forEach((col, i) => {
      ctx.beginPath();
      ctx.arc(fx + 34 + i * 26, dotY, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
    });

    if (settings.frameStyle === 'browser-url') {
      const pillW = Math.min(540, frameW * 0.44);
      const pillH = 38;
      const pillX = fx + (frameW - pillW) / 2;
      const pillY = fy + (browserBarH - pillH) / 2;
      drawRoundedRectPath(ctx, pillX, pillY, pillW, pillH, 10);
      ctx.fillStyle = isDarkBg ? 'rgba(255,255,255,0.08)' : '#EFEFED';
      ctx.fill();

      ctx.font = '500 18px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
      ctx.fillStyle = isDarkBg ? 'rgba(255,255,255,0.72)' : '#635D58';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const displayUrl = (settings.browserUrl || capture.hostname).slice(0, 48);
      ctx.fillText(displayUrl, fx + frameW / 2, dotY + 0.5);
    }
  }

  // Draw the captured screenshot image
  const ix = fx + bezelPad;
  const iy = fy + bezelPad + browserBarH;

  ctx.save();
  if (settings.frameStyle === 'mobile-bezel') {
    drawRoundedRectPath(ctx, ix, iy, drawW, drawH, innerR);
    ctx.clip();
  }
  ctx.drawImage(img, 0, cropTopPx, srcW, trimmedH, ix, iy, drawW, drawH);

  // Apply privacy blur rectangles
  for (const br of blurRects) {
    const bx = ix + br.x * drawW;
    const by = iy + br.y * drawH;
    const bw = br.w * drawW;
    const bh = br.h * drawH;
    ctx.save();
    drawRoundedRectPath(ctx, bx, by, bw, bh, 12);
    ctx.clip();
    ctx.filter = 'blur(20px)';
    ctx.drawImage(img, 0, cropTopPx, srcW, trimmedH, ix, iy, drawW, drawH);
    ctx.filter = 'none';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.restore();
  }
  ctx.restore();

  ctx.restore(); // end outer frame clip

  // Subtle pure-neutral 1px/1.5px image outline (never tinted)
  if (settings.frameStyle !== 'none') {
    ctx.save();
    drawRoundedRectPath(ctx, fx + 0.75, fy + 0.75, frameW - 1.5, frameH - 1.5, outerR);
    ctx.strokeStyle = isDarkBg ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.09)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Draw numbered callout pins (high contrast, crisp white sticker rim)
  for (const pin of callouts) {
    const px = ix + pin.x * drawW;
    const py = iy + pin.y * drawH;
    ctx.save();
    ctx.shadowColor = 'rgba(26, 24, 23, 0.24)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.arc(px, py, 24, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(px, py, 19.5, 0, Math.PI * 2);
    ctx.fillStyle = pin.color || '#FF5A1F';
    ctx.fill();

    ctx.font = '700 20px ui-rounded, "SF Pro Rounded", -apple-system, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(pin.number), px, py + 1);

    if (pin.label.trim()) {
      ctx.font = '600 18px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
      const tw = ctx.measureText(pin.label).width;
      const pillW = tw + 26;
      const pillH = 36;
      const lx = px + 30;
      const ly = py - pillH / 2;
      ctx.save();
      ctx.shadowColor = 'rgba(26, 24, 23, 0.16)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;
      drawRoundedRectPath(ctx, lx, ly, pillW, pillH, 18);
      ctx.fillStyle = '#1A1817';
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(pin.label, lx + 13, py + 0.5);
    }
  }

  // Agenti-quette monospace footer caption
  if (captionH > 0) {
    ctx.font = '500 20px "SF Mono", ui-monospace, Menlo, monospace';
    ctx.fillStyle = isDarkBg ? 'rgba(255, 255, 255, 0.55)' : '#928C88';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(settings.caption.trim(), canvasW / 2, canvasH - pad * 0.55 - 12);
  }

  return canvas;
}

/**
 * Renders a multi-step Flow Board (Mobbin Grid, Horizontal Flow Strip, or Agenti-quette Fanned Deck)
 * to a high-DPI export canvas.
 */
export async function renderFlowBoardCanvas(
  flow: FlowSession,
  settings: FlowBoardSettings,
): Promise<HTMLCanvasElement> {
  const images = await Promise.all(flow.steps.map((s) => loadImage(s.dataUrl)));
  const isDarkBg = settings.backdrop === 'midnight-ink';
  const pad = Math.round(settings.padding * 2);
  const gap = Math.round(settings.gap * 2);
  const headerH = settings.showHeader ? 124 : 0;

  // --- LAYOUT 3: Agenti-quette Fanned Showcase Deck (16:9 viral X.com hero) ---
  if (settings.layout === 'fanned-deck') {
    const canvasW = 2400;
    const canvasH = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = canvasW;
    canvas.height = canvasH;
    const ctx = canvas.getContext('2d')!;
    paintBackdrop(ctx, settings.backdrop, canvasW, canvasH);

    const visibleSteps = flow.steps.slice(0, 5);
    const visibleImgs = images.slice(0, 5);
    const n = visibleSteps.length;
    const cardW = n <= 3 ? 860 : 720;
    const cardH = Math.round(cardW * 0.64);
    const cx = canvasW / 2;
    const cy = canvasH * 0.56 + (settings.showHeader ? 24 : 0);

    if (settings.showHeader) {
      ctx.font = '600 44px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
      ctx.fillStyle = isDarkBg ? '#FFFFFF' : '#1A1817';
      ctx.textAlign = 'center';
      ctx.fillText(flow.title, cx, 118);

      ctx.font = '500 22px "SF Mono", ui-monospace, Menlo, monospace';
      ctx.fillStyle = isDarkBg ? 'rgba(255,255,255,0.56)' : '#928C88';
      ctx.fillText(`${flow.steps.length} screens · captured with Screeny`, cx, 164);
    }

    // Draw outer cards first, center hero card last on top
    const indices = Array.from({ length: n }, (_, i) => i).sort(
      (a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2),
    );

    for (const i of indices) {
      const offset = i - (n - 1) / 2;
      const angle = offset * 0.115; // gentle arc fan
      const tx = cx + offset * (n <= 3 ? 370 : 300);
      const ty = cy + Math.abs(offset) * Math.abs(offset) * 34;
      const scale = 1 - Math.abs(offset) * 0.06;

      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      const x = -cardW / 2;
      const y = -cardH / 2;
      const r = 28;

      // White sticker outline + ambient shadow
      ctx.save();
      ctx.shadowColor = isDarkBg ? 'rgba(0,0,0,0.48)' : 'rgba(26,24,23,0.16)';
      ctx.shadowBlur = 46;
      ctx.shadowOffsetY = 22;
      drawRoundedRectPath(ctx, x - 8, y - 8, cardW + 16, cardH + 16, r + 8);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.restore();

      ctx.save();
      drawRoundedRectPath(ctx, x, y, cardW, cardH, r);
      ctx.clip();
      const img = visibleImgs[i];
      const cropH = Math.min(img.naturalHeight, Math.round(img.naturalWidth * (cardH / cardW)));
      ctx.drawImage(img, 0, 0, img.naturalWidth, cropH, x, y, cardW, cardH);
      ctx.restore();

      drawRoundedRectPath(ctx, x, y, cardW, cardH, r);
      ctx.strokeStyle = 'rgba(0,0,0,0.09)';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (settings.showStepBadges) {
        drawRoundedRectPath(ctx, x + 20, y + 20, 44, 34, 17);
        ctx.fillStyle = '#1A1817';
        ctx.fill();
        ctx.font = '700 17px ui-rounded, "SF Pro Rounded", sans-serif';
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(i + 1).padStart(2, '0'), x + 42, y + 38);
      }

      ctx.restore();
    }
    return canvas;
  }

  // --- LAYOUT 1 & 2: Mobbin Grid & Horizontal Flow Strip ---
  const isStrip = settings.layout === 'flow-strip';
  const cols = isStrip ? Math.max(1, flow.steps.length) : settings.columns;
  const rows = isStrip ? 1 : Math.ceil(flow.steps.length / cols);

  const cardW = isStrip ? 740 : cols === 2 ? 960 : cols === 3 ? 720 : 560;
  const browserH = settings.frameStyle === 'browser-clean' ? 42 : 0;
  const captionAreaH = settings.showCaptions ? 64 : 0;

  // Compute uniform card image height for clean Mobbin alignment
  const firstRatio = images[0] ? images[0].naturalHeight / Math.max(1, images[0].naturalWidth) : 0.625;
  const clampedRatio = Math.min(settings.maxStepHeightRatio, Math.max(0.55, firstRatio));
  const imgH = Math.round(cardW * clampedRatio);
  const cellH = browserH + imgH + captionAreaH;

  const connectorGap = isStrip && settings.showConnectors ? Math.max(gap, 92) : gap;
  const canvasW = pad * 2 + cols * cardW + Math.max(0, cols - 1) * connectorGap;
  const canvasH = pad * 2 + headerH + rows * cellH + Math.max(0, rows - 1) * gap;

  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  paintBackdrop(ctx, settings.backdrop, canvasW, canvasH);

  // Editorial header
  if (settings.showHeader) {
    ctx.font = '600 40px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
    ctx.fillStyle = isDarkBg ? '#FFFFFF' : '#1A1817';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(flow.title, pad, pad + 44);

    ctx.font = '500 20px "SF Mono", ui-monospace, Menlo, monospace';
    ctx.fillStyle = isDarkBg ? 'rgba(255,255,255,0.55)' : '#928C88';
    const host = flow.steps[0]?.hostname || 'flow';
    ctx.fillText(`${flow.steps.length} steps · ${host} · Screeny`, pad, pad + 82);
  }

  const r = Math.round(settings.radius * 1.5);

  for (let i = 0; i < flow.steps.length; i++) {
    const step = flow.steps[i];
    const img = images[i];
    const col = i % cols;
    const row = Math.floor(i / cols);

    const x = pad + col * (cardW + connectorGap);
    const y = pad + headerH + row * (cellH + gap);
    const frameH = browserH + imgH;

    // Soft layered shadow
    if (settings.frameStyle !== 'none') {
      ctx.save();
      drawRoundedRectPath(ctx, x, y, cardW, frameH, r);
      ctx.shadowColor = isDarkBg ? 'rgba(0,0,0,0.45)' : 'rgba(26,24,23,0.10)';
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 12;
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    drawRoundedRectPath(ctx, x, y, cardW, frameH, r);
    ctx.clip();

    if (browserH > 0) {
      ctx.fillStyle = isDarkBg ? '#262321' : '#FAFAF9';
      ctx.fillRect(x, y, cardW, browserH);
      ctx.fillStyle = isDarkBg ? 'rgba(255,255,255,0.08)' : '#E7E5E4';
      ctx.fillRect(x, y + browserH - 1.5, cardW, 1.5);
      ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, d) => {
        ctx.beginPath();
        ctx.arc(x + 22 + d * 18, y + browserH / 2, 5, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.fill();
      });
    }

    const srcCropH = Math.min(img.naturalHeight, Math.round(img.naturalWidth * (imgH / cardW)));
    ctx.drawImage(img, 0, 0, img.naturalWidth, srcCropH, x, y + browserH, cardW, imgH);
    ctx.restore();

    // Pure neutral 1px outline
    drawRoundedRectPath(ctx, x + 0.75, y + 0.75, cardW - 1.5, frameH - 1.5, r);
    ctx.strokeStyle = isDarkBg ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.09)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Step badge
    if (settings.showStepBadges) {
      const bx = x + 16;
      const by = y + browserH + 16;
      drawRoundedRectPath(ctx, bx, by, 42, 30, 15);
      ctx.fillStyle = 'rgba(26, 24, 23, 0.88)';
      ctx.fill();
      ctx.font = '700 15px ui-rounded, "SF Pro Rounded", sans-serif';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1).padStart(2, '0'), bx + 21, by + 15.5);
    }

    // Caption below card
    if (settings.showCaptions) {
      ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
      ctx.fillStyle = isDarkBg ? '#FFFFFF' : '#1A1817';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(`${String(i + 1).padStart(2, '0')} · ${step.label}`, x + 4, y + frameH + 34);

      ctx.font = '500 15px "SF Mono", ui-monospace, Menlo, monospace';
      ctx.fillStyle = isDarkBg ? 'rgba(255,255,255,0.48)' : '#928C88';
      ctx.fillText(step.hostname, x + 4, y + frameH + 56);
    }

    // Directional flow arrow connector between horizontal steps
    if (isStrip && settings.showConnectors && i < flow.steps.length - 1) {
      const ax1 = x + cardW + 20;
      const ax2 = x + cardW + connectorGap - 20;
      const ay = y + frameH / 2;
      ctx.save();
      ctx.strokeStyle = isDarkBg ? 'rgba(255,255,255,0.34)' : 'rgba(26,24,23,0.24)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(ax1, ay);
      ctx.lineTo(ax2, ay);
      ctx.moveTo(ax2 - 11, ay - 9);
      ctx.lineTo(ax2, ay);
      ctx.lineTo(ax2 - 11, ay + 9);
      ctx.stroke();
      ctx.restore();
    }
  }

  return canvas;
}

export async function canvasToBlob(
  canvas: HTMLCanvasElement,
  mime: 'image/png' | 'image/jpeg' | 'image/webp' = 'image/png',
  quality = 0.94,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to encode canvas'));
    }, mime, quality);
  });
}

export async function copyCanvasToClipboard(canvas: HTMLCanvasElement): Promise<void> {
  const blob = await canvasToBlob(canvas, 'image/png');
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 42) || 'screeny'
  );
}

async function dataUrlToOptimizedBytes(
  dataUrl: string,
  options: ExportOptions,
): Promise<{ bytes: Uint8Array; ext: 'png' | 'webp' | 'jpg' }> {
  const img = await loadImage(dataUrl);
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || 1440;
  c.height = img.naturalHeight || 900;
  const ctx = c.getContext('2d')!;
  ctx.drawImage(img, 0, 0);
  const exported = await exportOptimizedImage(c, options);
  return {
    bytes: new Uint8Array(await exported.blob.arrayBuffer()),
    ext: exported.ext,
  };
}

/**
 * Exports an optimized Mobbin-ready ZIP bundle containing:
 * - screens/01-<step>.<ext>, 02-<step>.<ext>, ... (individual optimized screens)
 * - flow-board.<ext> (the composed Flow Board presentation)
 * - flow.json (structured metadata manifest)
 */
export async function exportFlowZip(
  flow: FlowSession,
  boardSettings: FlowBoardSettings,
  exportOptions: ExportOptions = DEFAULT_EXPORT_OPTIONS,
): Promise<{ totalBytes: number; ext: string }> {
  const files: Zippable = {};
  const manifestSteps = [];

  for (let i = 0; i < flow.steps.length; i++) {
    const step = flow.steps[i];
    const num = String(i + 1).padStart(2, '0');
    const encoded = await dataUrlToOptimizedBytes(step.dataUrl, exportOptions);
    const name = `${num}-${slugify(step.label)}.${encoded.ext}`;
    // Store already-compressed images at level 0 so ZIP packing is instant
    files[`screens/${name}`] = [encoded.bytes, { level: 0 }];
    manifestSteps.push({
      index: i + 1,
      file: `screens/${name}`,
      label: step.label,
      url: step.url,
      kind: step.kind,
      width: step.width,
      height: step.height,
    });
  }

  const boardCanvas = await renderFlowBoardCanvas(flow, boardSettings);
  const boardEncoded = await exportOptimizedImage(boardCanvas, exportOptions);
  const boardBytes = new Uint8Array(await boardEncoded.blob.arrayBuffer());
  files[`flow-board.${boardEncoded.ext}`] = [boardBytes, { level: 0 }];

  const manifest = {
    title: flow.title,
    exportedAt: new Date().toISOString(),
    generator: 'Screeny',
    format: exportOptions.format,
    scale: `${exportOptions.scale}x`,
    stepCount: flow.steps.length,
    steps: manifestSteps,
  };
  files['flow.json'] = [strToU8(JSON.stringify(manifest, null, 2)), { level: 6 }];

  const zipped = zipSync(files);
  const zipBytes = new Uint8Array(zipped.byteLength);
  zipBytes.set(zipped);
  const blob = new Blob([zipBytes], { type: 'application/zip' });
  triggerBlobDownload(blob, `${slugify(flow.title)}-mobbin-bundle.zip`);
  return { totalBytes: blob.size, ext: boardEncoded.ext };
}
