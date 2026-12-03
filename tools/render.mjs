// Renders source/front-page.html to entry.png (1024 x 1024) with headless Chrome, then reports the
// file's size so it can be checked against the contest's limits (1 MiB, 1024 x 1024 pixels).
//
//   node tools/render.mjs [path-to-chrome]

import { execFileSync } from 'node:child_process';
import { statSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const page = pathToFileURL(join(root, 'source', 'front-page.html')).href;
const out = join(root, 'entry.png');
const chrome = process.argv[2] ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1024,1024',
  `--screenshot=${out}`,
  page,
], { stdio: 'ignore' });

const png = readFileSync(out);
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
console.log(`entry.png: ${width}x${height}, ${statSync(out).size} bytes`);
