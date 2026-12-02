// Drama Queen Houseplant — make.fun entry.
// A neglected houseplant speaks: one dramatic, funny line about never
// being watered. The program writes that single line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and prints
// it to stdout. No network, no dependencies, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Between your third coffee and your fourth meeting, I became furniture.";

// The bounty's gate: one line of UTF-8 text, 1-140 characters.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error("line must be 1-140 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
// Read back what was written: the file must hold exactly the one line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
console.log(LINE);
