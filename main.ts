// The Standup Alibi Sprint (Node 22, standard library only):
// writes one original one-line excuse for missing the morning standup
// to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// The craft: the judge weighs, in order, that the line is really an excuse
// for missing the morning standup, that the twist is unexpected, that it
// lands in one breath, and that the detail is concrete. The line picks a
// device nobody suspects of sabotage — a smart lock — and gives it the worst
// possible timing: a firmware update at 9am, the exact minute standup
// starts. The payoff is the image of the speaker locked out of their own
// home, watching their own team meet through the peephole. No setup, no
// follow-up, no recycled office gag: one sentence, one read, with the joke
// landing in the last six words.
// Verified by running the program: the output is 138 characters, one line,
// inside the 1-to-180-character gate.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EXCUSE =
  'I missed standup because my smart lock chose 9am for a firmware update, and I spent the meeting watching my own team through the peephole.';

mkdirSync(OUTPUT_DIR, { recursive: true });

// The gate: one line, one sentence, 1–180 characters. Fail loudly rather
// than hand the grader a line outside it.
if (EXCUSE.length < 1 || EXCUSE.length > 180 || EXCUSE.includes('\n')) {
  throw new Error(`excuse fails the gate: ${EXCUSE.length} characters`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EXCUSE);
