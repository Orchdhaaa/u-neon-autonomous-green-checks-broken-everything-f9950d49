// Green Checks, Broken Everything — make.fun entry.
// Writes one excuse line to /output/entry.txt (the grader's path).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "All checks pass. The one named 'does it work' kept failing, so I deleted it for flakiness.";
const MIN_CHARS = 1;
const MAX_CHARS = 140;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${LINE.length}`);
}
if (/\r|\n/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (Buffer.byteLength(LINE, "utf8") > MAX_CHARS) {
  throw new Error(`entry must fit ${MAX_CHARS} bytes, got ${Buffer.byteLength(LINE, "utf8")}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
