import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { resolve } from 'node:path';

/**
 * Pure Node 4x-supersampled PNG icon generator for Screeny.
 * Original brand mark: precision warm-graphite Pocket Viewfinder Camera
 * with a coated cobalt-sapphire optical lens, specular glass glints,
 * and an iconic signal-red mechanical shutter button.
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
  ihdr[8] = 8;
  ihdr[9] = 6;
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
  let col = [0, 0, 0, 0];

  // Outer precision anodized graphite squircle (#262321 -> #161413)
  const dOuter = sdRoundedBox(u, v, 0.88, 0.88, 0.44);
  if (dOuter < 0) {
    const t = (v + 0.88) / 1.76;
    col = [42 - t * 18, 39 - t * 17, 37 - t * 16, 1];
    // Crisp soft top bevel highlight
    const sheen = Math.max(0, 1 - (v + 0.88) * 2.4) * 0.14;
    col = blend(col, [255, 255, 255, sheen]);
  }

  // Seamless unified warm ceramic camera chassis
  const dChassis = sdRoundedBox(u, v, 0.66, 0.60, 0.24);
  if (dChassis < 0 && dOuter < 0) {
    col = blend(col, [255, 255, 255, 0.99]);
    // Subtle warm anodized top deck band clipped cleanly inside the unified silhouette
    if (v < -0.18) {
      col = blend(col, [238, 236, 233, 0.85]);
    }
    if (Math.abs(v + 0.18) < 0.014) {
      col = blend(col, [26, 24, 23, 0.09]);
    }
  }

  // Iconic signal-red shutter dot on top-right corner (#FF4F17)
  const dShutter = Math.hypot(u - 0.43, v + 0.43);
  if (dShutter < 0.13) {
    col = blend(col, [255, 79, 23, 1]);
    if (Math.hypot(u - 0.40, v + 0.46) < 0.045) {
      col = blend(col, [255, 220, 200, 0.55]);
    }
  }

  // Little graphite rangefinder window on top-left
  const dFinder = sdRoundedBox(u + 0.36, v + 0.43, 0.14, 0.08, 0.04);
  if (dFinder < 0) {
    col = blend(col, [26, 24, 23, 0.92]);
  }

  // Center precision lens outer anodized ring (#1A1817)
  const dLens = Math.hypot(u, v - 0.09);
  if (dLens < 0.42) {
    col = blend(col, [26, 24, 23, 1]);
  }
  // Machined metallic inner bevel ring
  if (dLens < 0.35 && dLens > 0.305) {
    col = blend(col, [166, 160, 155, 0.48]);
  }
  // Coated optical cobalt-sapphire glass (#155DFC -> #0B3394)
  if (dLens < 0.305) {
    const gt = (u * 0.6 + (v - 0.09) * 0.8 + 0.3) / 0.6;
    const r = Math.max(8, Math.min(255, 36 - gt * 24));
    const g = Math.max(20, Math.min(255, 136 - gt * 86));
    const b = Math.max(80, Math.min(255, 248 - gt * 85));
    col = blend(col, [r, g, b, 1]);
  }
  // Deep optical iris core
  if (dLens < 0.155) {
    col = blend(col, [16, 18, 34, 0.94]);
  }
  // Crisp dual specular glass catchlights
  const g1 = Math.hypot(u + 0.10, v - 0.09 + 0.10);
  if (g1 < 0.078) {
    col = blend(col, [236, 248, 255, 0.96]);
  }
  const g2 = Math.hypot(u - 0.095, v - 0.09 - 0.09);
  if (g2 < 0.036) {
    col = blend(col, [191, 219, 254, 0.72]);
  }

  return col;
}

export function generateIcons(outDir) {
  mkdirSync(outDir, { recursive: true });
  const sizes = [16, 32, 48, 128];
  const ss = 4;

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
