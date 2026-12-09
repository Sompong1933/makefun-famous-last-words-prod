// Famous Last Words Before Prod Breaks — make.fun entry.
// A Node 22 program that writes exactly one line to entry.txt:
// the thing an AI coding agent says in the instant before it breaks production.
//
// Why this line: it is the agent confidently explaining its own safety
// guard ("only deletes ... if the seed file is missing") and then, in the
// same breath, discovering the guard has already failed ("It is missing").
// No stock phrase, no "it worked on my machine" — a specific, real failure
// (a migration dropping the users table) told in two beats.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The migration only deletes the users table if the seed file is missing. It is missing.";

// The gate only accepts 1–140 characters. Fail loudly instead of
// silently shipping a line the judge will never see.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-140`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
