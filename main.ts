// Pets Complain: One Line, One Laugh: writes the winning dog-voice complaint
// recorded in PREP_NOTES.md verbatim to /output/entry.txt in a single line,
// with robust path handling and length safety.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You pick up my poop in a little bag like it is shameful. I made that this morning. It was my best work this week.";

if ([...line].length > 140) {
  throw new Error(`Line exceeds 140 characters: ${[...line].length}`);
}

if (line.trim().length === 0) {
  throw new Error("Line must not be only white space");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
