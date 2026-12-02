import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const [from = 0, to, every = 24] = process.argv.slice(2).map(Number);
const root = resolve(import.meta.dirname, '..');
const outDir = resolve(root, 'out/review');
mkdirSync(outDir, { recursive: true });

const rangeArgs = to === undefined ? [] : [`--frames=${from}-${to}`];
const rangeMp4 = resolve(outDir, 'range.mp4');
execFileSync(
  'npx',
  [
    'remotion',
    'render',
    'src/index.ts',
    'ScreenyDemo',
    rangeMp4,
    ...rangeArgs,
    '--scale=0.4',
    '--props={"stamp":true}',
    '--log=error',
  ],
  { cwd: root, stdio: 'inherit' },
);

const framesCount = Number(
  execFileSync('ffprobe', [
    '-v',
    'error',
    '-count_frames',
    '-select_streams',
    'v:0',
    '-show_entries',
    'stream=nb_read_frames',
    '-of',
    'csv=p=0',
    rangeMp4,
  ])
    .toString()
    .trim(),
);

const cols = 6;
const tiles = Math.ceil(framesCount / every);
const rows = Math.max(1, Math.ceil(tiles / cols));
const sheetPath = resolve(outDir, `sheet-${from}-${to ?? 'end'}.jpg`);

execFileSync('ffmpeg', [
  '-y',
  '-loglevel',
  'error',
  '-i',
  rangeMp4,
  '-vf',
  `select='not(mod(n\\,${every}))',scale=320:-1,tile=${cols}x${rows}`,
  '-frames:v',
  '1',
  sheetPath,
]);
console.log(sheetPath);
