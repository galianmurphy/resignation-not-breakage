// Entry: the umbrella's own one-sentence excuse for breaking in
// the one real storm, at most 200 characters. Shameless and
// specific: it did not break, it resigned, after the third
// inside-out gust, on the way to a meeting, because nobody pays
// an umbrella enough to double as a parachute.
// Writes /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const denial = 'I did not break in the storm; I resigned';
const moment = 'after the third inside-out gust on the way to your meeting';
const punchline = 'because nobody pays an umbrella enough to moonlight as a parachute';

const line = `${denial} ${moment}, ${punchline}.`;

if (line.includes('\n')) throw new Error('must be one line');
if ([...line].length > 200) throw new Error('over the 200 character gate');
if ((line.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error('exactly one sentence');
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
