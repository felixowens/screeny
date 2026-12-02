/**
 * High-DPI pixel-exact screenshot stitching, cropping, and thumbnail generation.
 * Works natively inside Chrome MV3 Service Workers via OffscreenCanvas + createImageBitmap,
 * and gracefully falls back to HTMLCanvasElement when used in standard pages.
 */

export interface StitchSlice {
  dataUrl: string;
  scrollY: number; // actual achieved scrollY in CSS pixels
}

export interface StitchInput {
  slices: StitchSlice[];
  viewportWidth: number;
  viewportHeight: number;
  totalHeight: number;
  dpr: number;
  cropContainer?: { left: number; top: number; width: number; height: number } | null;
}

export interface StitchResult {
  dataUrl: string;
  thumbDataUrl: string;
  width: number; // physical pixels
  height: number; // physical pixels
}

const MAX_CANVAS_HEIGHT = 16384; // Safe GPU texture / Chrome canvas ceiling

async function dataUrlToBitmap(dataUrl: string): Promise<ImageBitmap> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  return createImageBitmap(blob);
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function canvasToDataUrl(
  canvas: OffscreenCanvas | HTMLCanvasElement,
  type = 'image/png',
  quality?: number,
): Promise<string> {
  if (typeof OffscreenCanvas !== 'undefined' && canvas instanceof OffscreenCanvas) {
    const blob = await canvas.convertToBlob({ type, quality });
    return blobToDataUrl(blob);
  }
  return (canvas as HTMLCanvasElement).toDataURL(type, quality);
}

function makeCanvas(width: number, height: number): OffscreenCanvas | HTMLCanvasElement {
  if (typeof OffscreenCanvas !== 'undefined') {
    return new OffscreenCanvas(Math.max(1, Math.round(width)), Math.max(1, Math.round(height)));
  }
  const el = document.createElement('canvas');
  el.width = Math.max(1, Math.round(width));
  el.height = Math.max(1, Math.round(height));
  return el;
}

export async function createThumbnail(
  source: ImageBitmap | OffscreenCanvas | HTMLCanvasElement,
  maxWidth = 320,
  maxHeight = 240,
): Promise<string> {
  const sw = source.width;
  const sh = source.height;
  // For very tall full-page screenshots, thumbnail the top hero portion (16:10 crop)
  const cropH = Math.min(sh, Math.round(sw * 0.9));
  const scale = Math.min(maxWidth / sw, maxHeight / cropH, 1);
  const tw = Math.max(1, Math.round(sw * scale));
  const th = Math.max(1, Math.round(cropH * scale));

  const thumb = makeCanvas(tw, th);
  const ctx = thumb.getContext('2d') as OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D | null;
  if (!ctx) return '';
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, sw, cropH, 0, 0, tw, th);
  return canvasToDataUrl(thumb, 'image/jpeg', 0.82);
}

export async function stitchFullPage(input: StitchInput): Promise<StitchResult> {
  const { slices, viewportWidth, viewportHeight, totalHeight, cropContainer } = input;
  if (slices.length === 0) {
    throw new Error('No slices provided to stitch');
  }

  const firstBmp = await dataUrlToBitmap(slices[0].dataUrl);
  // Derive true physical scale directly from captured bitmap vs CSS viewport
  const scaleX = firstBmp.width / Math.max(1, viewportWidth);
  const scaleY = firstBmp.height / Math.max(1, viewportHeight);

  const srcLeft = cropContainer ? Math.round(cropContainer.left * scaleX) : 0;
  const srcTop = cropContainer ? Math.round(cropContainer.top * scaleY) : 0;
  const sliceSrcW = cropContainer ? Math.round(cropContainer.width * scaleX) : firstBmp.width;
  const sliceSrcH = cropContainer ? Math.round(cropContainer.height * scaleY) : firstBmp.height;

  const targetH = Math.min(Math.round(totalHeight * scaleY), MAX_CANVAS_HEIGHT);
  const targetW = Math.max(1, sliceSrcW);

  const outCanvas = makeCanvas(targetW, targetH);
  const ctx = outCanvas.getContext('2d') as OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D | null;
  if (!ctx) {
    firstBmp.close();
    throw new Error('Could not acquire 2D canvas context');
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, targetW, targetH);

  // Paint slices in order; each slice draws at its exact physical scrollY coordinate.
  // Because later slices naturally paint over any bottom-overlap region cleanly,
  // seams remain pixel-exact without duplicated 1px strips.
  for (let i = 0; i < slices.length; i++) {
    const bmp = i === 0 ? firstBmp : await dataUrlToBitmap(slices[i].dataUrl);
    const destY = Math.round(slices[i].scrollY * scaleY);
    const remainingH = targetH - destY;
    if (remainingH > 0) {
      const drawH = Math.min(sliceSrcH, remainingH);
      ctx.drawImage(bmp, srcLeft, srcTop, sliceSrcW, drawH, 0, destY, targetW, drawH);
    }
    bmp.close();
  }

  const dataUrl = await canvasToDataUrl(outCanvas, 'image/png');
  const thumbDataUrl = await createThumbnail(outCanvas);
  return {
    dataUrl,
    thumbDataUrl,
    width: targetW,
    height: targetH,
  };
}

export async function cropElementCapture(
  viewportDataUrl: string,
  rect: { x: number; y: number; width: number; height: number; dpr: number },
  viewportWidth: number,
  viewportHeight: number,
): Promise<StitchResult> {
  const bmp = await dataUrlToBitmap(viewportDataUrl);
  const scaleX = bmp.width / Math.max(1, viewportWidth);
  const scaleY = bmp.height / Math.max(1, viewportHeight);

  const sx = Math.max(0, Math.round(rect.x * scaleX));
  const sy = Math.max(0, Math.round(rect.y * scaleY));
  const sw = Math.min(bmp.width - sx, Math.max(1, Math.round(rect.width * scaleX)));
  const sh = Math.min(bmp.height - sy, Math.max(1, Math.round(rect.height * scaleY)));

  const out = makeCanvas(sw, sh);
  const ctx = out.getContext('2d') as OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D | null;
  if (!ctx) {
    bmp.close();
    throw new Error('Could not acquire 2D canvas context');
  }
  ctx.drawImage(bmp, sx, sy, sw, sh, 0, 0, sw, sh);
  bmp.close();

  const dataUrl = await canvasToDataUrl(out, 'image/png');
  const thumbDataUrl = await createThumbnail(out);
  return { dataUrl, thumbDataUrl, width: sw, height: sh };
}

export async function processViewportCapture(viewportDataUrl: string): Promise<StitchResult> {
  const bmp = await dataUrlToBitmap(viewportDataUrl);
  const width = bmp.width;
  const height = bmp.height;
  const thumbDataUrl = await createThumbnail(bmp);
  bmp.close();
  return {
    dataUrl: viewportDataUrl,
    thumbDataUrl,
    width,
    height,
  };
}
