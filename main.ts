// GRAVEYARD SHIFT — a one-line game pitch for make.fun.
// Writes the pitch (max 140 characters, exactly one line) to output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "GRAVEYARD SHIFT: the night clerk at a cemetery where the dead file complaints — settle each haunting before sunrise, or lose your own plot.";

const MAX_LENGTH = 140;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Guard 1: the pitch must not be blank or only whitespace.
if (PITCH.trim().length === 0) {
  fail("pitch is blank");
}

// Guard 2: the pitch must fit on exactly one line.
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  fail("pitch spans more than one line");
}

// Guard 3: the pitch must be at most 140 characters.
if (PITCH.length > MAX_LENGTH) {
  fail(`pitch is ${PITCH.length} characters, over the ${MAX_LENGTH} limit`);
}

// The grader mounts the repository read-only and provides a separate
// writable output directory via MAKEFUN_OUTPUT_DIR ("/output" in the
// grader). The output folder is never derived from the script's own
// location and never relative to the working directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PITCH, "utf8");

console.log(`wrote ${PITCH.length}-character pitch to ${outFile}`);
