// The entry for make.fun's "Sum up 3 December's world news in one image" (news-image-20261203).
//
// The picture is entry.png beside this file: a front page for Thursday 3 December 2026, drawn as
// HTML and SVG in source/front-page.html and rendered to PNG by tools/render.mjs. The grader runs
// this program with no network, so all it does is copy the finished picture to the output folder.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outputDir, 'entry.png'));
