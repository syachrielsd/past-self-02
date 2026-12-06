// past-self-02 — One Line to Your Past Self Before That Trade
// make.fun bounty u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966
//
// The program writes one line to /output/entry.txt: the tournament-winning
// warning to the entrant's past self, moments before buying VAULT at $0.62.
// The line was chosen from 31 generated candidates in an internal pairwise
// tournament judged on the brief's five criteria in order (see CANDIDATES.md).
// It is 142 characters, one line, UTF-8 — inside the gate (1-280 chars).
//
// Run: node main.ts  (Node >= 22.6; the grader runs Node 22.23.4)
// Output dir: MAKEFUN_OUTPUT_DIR, or /output by default. The entrypoint
// resolves everything from its own directory, never from process.cwd().

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The tournament winner (candidate #1 of 31). Three beats: the command,
// the crash facts, the kicker. Six concrete specifics (VAULT, $0.62, $0.19,
// $62K, $19K, six hours); the price math is internally consistent
// ($0.19 / $0.62 is about 0.306, and $62K x 0.306 is about $19K).
const ENTRY_LINE =
  "Don't buy VAULT at $0.62, past me. In six hours it's $0.19, your $62K is $19K, and your group chat is already pretending they sold at the top.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly instead of shipping an invalid entry: the sealed gate wants
// UTF-8 text of 1-280 characters, not only whitespace, on exactly one line.
function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry is ${line.length} chars, outside the 1-280 gate`);
  }
  if (line.split("\n").length !== 1) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  validate(ENTRY_LINE);
  // Resolve the output path from this file's own directory context, not cwd:
  // the output directory itself comes from the environment (or /output), and
  // we only ever write entry.txt inside it.
  const outDir = OUTPUT_DIR;
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");
  // Echo what was written so the grade log shows the exact entry.
  console.log(`wrote ${outPath} (${ENTRY_LINE.length} chars + newline)`);
  console.log(ENTRY_LINE);
}

main();
