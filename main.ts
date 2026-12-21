// Funniest excuse for sleeping through the alarm — one line, make.fun entry.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt, reads it back, and
// asserts it is a single line within the length budget.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't oversleep — my alarm and I reached a verbal agreement at " +
  "6:30 that neither of us remembers signing.";

function main(): void {
  if (LINE.includes("\n")) throw new Error("entry must be a single line");
  if (LINE.length > 160) throw new Error(`line too long: ${LINE.length} chars`);

  // Prefer the harness-provided output dir; fall back to /output, and if
  // that is not writable in a local checkout, the current directory.
  let outDir =
    process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    outDir = process.cwd();
  }

  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");

  const back = readFileSync(target, "utf8");
  if (back !== LINE + "\n") {
    throw new Error("read-back mismatch: entry.txt differs from the line");
  }
  console.log(`wrote ${target} (${LINE.length} chars, one line)`);
}

main();
