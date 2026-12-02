import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { resolve } from 'node:path';

/**
 * Pure Node 4x-supersampled PNG icon generator for Screeny.
 * Draws a warm vermilion squircle with a crisp viewfinder frame and playful shutter-lens buddy.
 */

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function blend(dst, src) {
  const sa = src[3];
  const da = dst[3];
  const outA = sa + da * (1 - sa);
  if (outA <= 0) return [0, 0, 0, 0];
  return [
    (src[0] * sa + dst[0] * da * (1 - sa)) / outA,
    (src[1] * sa + dst[1] * da * (1 - sa)) / outA,
    (src[2] * sa + dst[2] * da * (1 - sa)) / outA,
    outA,
  ];
}

function sampleIcon(u, v) {
  // u, v in [-1, 1]
  let col = [0, 0, 0, 0];

  // Outer warm squircle (#FF5A1F -> #EA430B subtle top-to-bottom warmth)
  const dOuter = sdRoundedBox(u, v, 0.88, 0.88, 0.44);
  if (dOuter < 0) {
    const t = (v + 0.88) / 1.76;
    const r = 255 - t * 14;
    const g = 100 - t * 28;
    const b = 32 - t * 18;
    col = [r, g, b, 1];

    // Subtle top highlight sheen inside squircle
    const highlight = Math.max(0, 1 - (v + 0.88) * 2.2) * 0.14;
    col = blend(col, [255, 255, 255, highlight]);
  }

  // Crisp white rounded viewfinder pill body in center
  const dFrame = sdRoundedBox(u, v + 0.02, 0.56, 0.42, 0.19);
  if (dFrame < 0) {
    col = blend(col, [255, 255, 255, 0.98]);
  }

  // Inner dark warm ink visor (#1A1817)
  const dVisor = sdRoundedBox(u, v + 0.02, 0.41, 0.27, 0.13);
  if (dVisor < 0) {
    col = blend(col, [26, 24, 23, 1]);
  }

  // Playful pair of expressive white eyes inside the visor (Screeny mascot!)
  const leftEye = sdRoundedBox(u + 0.155, v + 0.015, 0.085, 0.115, 0.075);
  const rightEye = sdRoundedBox(u - 0.155, v + 0.015, 0.085, 0.115, 0.075);
  if (leftEye < 0 || rightEye < 0) {
    col = blend(col, [255, 255, 255, 1]);
  }

  // Tiny glint dot in eyes
  const glintL = Math.hypot(u + 0.185, v + 0.06);
  const glintR = Math.hypot(u - 0.125, v + 0.06);
  if (glintL < 0.032 || glintR < 0.032) {
    col = blend(col, [255, 180, 130, 0.6]);
  }

  // Little camera shutter bump on top right
  const dShutter = sdRoundedBox(u - 0.30, v + 0.49, 0.12, 0.055, 0.045);
  if (dShutter < 0 && dOuter < 0) {
    col = blend(col, [255, 255, 255, 0.96]);
  }

  return col;
}

export function generateIcons(outDir) {
  mkdirSync(outDir, { recursive: true });
  const sizes = [16, 32, 48, 128];
  const ss = 4; // 4x4 supersampling

  for (const size of sizes) {
    const rgba = Buffer.alloc(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        let r = 0, g = 0, b = 0, a = 0;
        for (let sy = 0; sy < ss; sy++) {
          for (let sx = 0; sx < ss; sx++) {
            const u = ((x + (sx + 0.5) / ss) / size) * 2 - 1;
            const v = ((y + (sy + 0.5) / ss) / size) * 2 - 1;
            const c = sampleIcon(u, v);
            r += c[0] * c[3];
            g += c[1] * c[3];
            b += c[2] * c[3];
            a += c[3];
          }
        }
        const n = ss * ss;
        const outA = a / n;
        const idx = (y * size + x) * 4;
        if (outA > 0.0001) {
          rgba[idx] = Math.min(255, Math.round(r / a));
          rgba[idx + 1] = Math.min(255, Math.round(g / a));
          rgba[idx + 2] = Math.min(255, Math.round(b / a));
          rgba[idx + 3] = Math.min(255, Math.round(outA * 255));
        }
      }
    }
    writeFileSync(resolve(outDir, `icon-${size}.png`), encodePng(size, size, rgba));
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  generateIcons(resolve(process.cwd(), 'public/icons'));
  console.log('Generated icons in public/icons');
}
