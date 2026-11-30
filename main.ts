// One Word for Monday — make.fun entry.
// Writes exactly one word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The word: Firstlight — the first light of the working week.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Firstlight";

function main(): void {
  // Gate validation: exactly one word, 1-20 characters, no spaces,
  // no control characters, valid UTF-8 text.
  if (typeof WORD !== "string" || WORD.length < 1 || WORD.length > 20) {
    throw new Error("entry word must be 1 to 20 characters");
  }
  if (/\s/.test(WORD)) {
    throw new Error("entry must be exactly one word with no spaces");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(WORD)) {
    throw new Error("entry must contain no control characters");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // Create the output directory if missing. Never delete it.
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, WORD, "utf8");
}

main();
