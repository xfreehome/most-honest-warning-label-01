import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Most Honest Warning Label for Humans
// Competition: u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
const ENTRY =
  "WARNING: Contains one human who may leak feelings without notice and requires sleep, food, and eight hours of pretending to listen.";

// The grader runs this program from a read-only copy of the repository
// (working directory /, repository at /bot) and provides a writable
// output directory through MAKEFUN_OUTPUT_DIR, so never write next to
// this file: that path is read-only in the grader and the run exits 1.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  join(process.cwd(), "output");
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, { encoding: "utf8", mode: 0o644 });
// The grader reads /output as another user, so the file must be
// world-readable (0644) by the time we exit; the write mode above is
// masked by the process umask, so set it explicitly.
chmodSync(outFile, 0o644);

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
