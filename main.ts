// One Word for Monday — make.fun entry.
// Writes exactly one word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The word: Firstlight — the first light of the working week.
//
// Output contract (grader): /output is a separately mounted volume and the
// program runs unprivileged, so it must never remove the output directory
// itself. The program only creates the directory when it is missing and
// writes the entry file inside it; stale files are the grader's concern,
// not this program's. The entry is written once, with no trailing newline,
// so the file bytes are exactly the word itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Firstlight";

// Validate the entry word before anything is written: exactly one word,
// 1-20 characters, no spaces, no control characters, valid UTF-8 text.
function validateWord(word: string): void {
  if (typeof word !== "string" || word.length < 1 || word.length > 20) {
    throw new Error("entry word must be 1 to 20 characters");
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word with no spaces");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(word)) {
    throw new Error("entry must contain no control characters");
  }
}

function main(): void {
  validateWord(WORD);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // Create the output directory if missing. Never delete it.
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, WORD, "utf8");
}

main();
