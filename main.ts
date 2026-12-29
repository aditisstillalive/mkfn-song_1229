// The Song on Repeat in Your Headphones the Longest — make.fun bounty entry
// Entry point: writes the one-line entry text to /output/entry.txt.
// Entry: The Smiths — "There Is a Light That Never Goes Out"; the replay detail is
// walking home in the winter rain with headphones on, every night, for a month.

import { writeFileSync, mkdirSync, existsSync } from 'node:fs';

// The entry text: one line, song title plus the concrete replay detail that makes it mine.
const entry =
  'The Smiths – "There Is a Light That Never Goes Out" — I played it walking home in the winter rain, headphones on, every night for a month.';

const outDir = '/output';
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
writeFileSync('/output/entry.txt', entry, { encoding: 'utf-8' });
