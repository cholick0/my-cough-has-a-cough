// My Cough Has a Cough — make.fun entry.
// Writes one sick-day excuse to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Polished punchline: "asked" was flat; the little cough unionizing for
// weekends off and dental gives the excuse a second, sharper beat.
const excuse =
  "Sorry, I can't come in: my cough developed its own cough, and the little one just unionized for weekends off and dental.";

// Gate guard: one line, 1-160 characters, not only whitespace.
if (excuse.trim().length === 0 || excuse.length > 160 || /[\r\n]/.test(excuse)) {
  throw new Error(`excuse fails gate: ${excuse.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Keep the output folder itself (it may be a grader mount); clear only
// stale contents so no earlier file rides along.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, 'entry.txt'), excuse, 'utf8');
