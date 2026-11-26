// The Internet in One Word (Node 22, standard library only).
// One word for the whole internet: "Doomscroll" — the endless scroll
// through feeds, outrage and cat videos that the whole internet has
// become. This program writes exactly that word to the output file
// make.fun grades, so both graded runs write exactly the same bytes.
// The output is deterministic: one fixed word, no newline, no random
// input, no network — the same 10 bytes on every run.
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

const WORD = 'Doomscroll';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, 'utf8');
