import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { generateIcons } from './generate-icons.mjs';

const root = process.cwd();
const outDir = resolve(root, 'dist-site');

async function main() {
  rmSync(outDir, { recursive: true, force: true });
  generateIcons(resolve(root, 'public/icons'));

  await build({
    configFile: false,
    plugins: [react(), tailwindcss()],
    base: './',
    publicDir: resolve(root, 'public'),
    build: {
      outDir,
      emptyOutDir: false,
      sourcemap: false,
      rollupOptions: {
        input: {
          index: resolve(root, 'index.html'),
          brand: resolve(root, 'brand.html'),
          blog: resolve(root, 'blog.html'),
          'agent-memory': resolve(root, 'agent-memory.html'),
          studio: resolve(root, 'studio.html'),
          popup: resolve(root, 'popup.html'),
        },
      },
    },
  });

  console.log('\n✓ Screeny landing page + interactive Studio demo built to dist-site/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
