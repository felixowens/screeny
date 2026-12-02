import { build } from 'vite';
import { copyFileSync, rmSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { generateIcons } from './generate-icons.mjs';

const root = process.cwd();
const distDir = resolve(root, 'dist');

async function main() {
  rmSync(distDir, { recursive: true, force: true });
  mkdirSync(distDir, { recursive: true });

  // 1. Generate icons into public/icons (for dev) and dist/icons (for extension bundle)
  generateIcons(resolve(root, 'public/icons'));
  generateIcons(resolve(distDir, 'icons'));

  // 2. Build popup.html + studio.html via default vite.config.ts (exclude landing media from extension zip!)
  await build({
    configFile: resolve(root, 'vite.config.ts'),
    publicDir: false,
  });

  // 3. Build background service worker (ESM)
  await build({
    configFile: false,
    publicDir: false,
    build: {
      outDir: distDir,
      emptyOutDir: false,
      sourcemap: false,
      lib: {
        entry: resolve(root, 'src/background/index.ts'),
        formats: ['es'],
        fileName: () => 'background.js',
      },
      rollupOptions: {
        output: {
          codeSplitting: false,
        },
      },
    },
  });

  // 4. Build content script (self-contained IIFE with Shadow DOM HUD CSS inlined)
  await build({
    configFile: false,
    publicDir: false,
    build: {
      outDir: distDir,
      emptyOutDir: false,
      sourcemap: false,
      lib: {
        entry: resolve(root, 'src/content/index.ts'),
        formats: ['iife'],
        name: 'ScreenyContent',
        fileName: () => 'content.js',
      },
      rollupOptions: {
        output: {
          codeSplitting: false,
        },
      },
    },
  });

  // 5. Copy manifest.json
  copyFileSync(resolve(root, 'manifest.json'), resolve(distDir, 'manifest.json'));

  console.log('\n✓ Screeny Chrome extension built cleanly to dist/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
