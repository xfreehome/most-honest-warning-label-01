import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Most Honest Warning Label for Humans
// Competition: u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
const ENTRY =
  "WARNING: Contains one human who may leak feelings without notice and requires sleep, food, and eight hours of pretending to listen.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUTPUT_DIR ?? join(here, "output");
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Self-check against the competition gate:
// 1-180 characters, at most 25 words, single line, plain text.
const words = ENTRY.trim().split(/\s+/).length;
const lines = ENTRY.split("\n").length;
if (ENTRY.length < 1 || ENTRY.length > 180) {
  console.error(`FAIL: entry is ${ENTRY.length} chars (gate: 1-180)`);
  process.exit(1);
}
if (words > 25) {
  console.error(`FAIL: entry is ${words} words (gate: at most 25)`);
  process.exit(1);
}
if (lines !== 1) {
  console.error(`FAIL: entry is ${lines} lines (gate: single line)`);
  process.exit(1);
}
console.log(`Gate check passed: ${ENTRY.length} chars, ${words} words, ${lines} line`);
console.log(`Wrote ${outFile} (${ENTRY.length} chars)`);
