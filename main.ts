import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Museum wall card from the year 3026: a single deadpan sentence
// explaining one ordinary 2026 household object to future archaeologists.
// The output directory follows the make.fun program/v1 convention:
// MAKEFUN_OUTPUT_DIR, defaulting to /output in the grader sandbox.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "Television remote control, moulded plastic, 2026: forty-seven buttons, three of them ever pressed, two AA batteries, and a habit of vanishing between sofa cushions until its owner stood up and changed the channel by hand.";

// Defensive validation before writing: the entry must be exactly one
// single-line sentence within the 1-280 character wall-card limit.
// A bad entry is a bug in this program, so fail loudly instead of
// writing a malformed card.
function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} is outside the 1-280 range`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line without newlines");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence ending in a terminator");
  }
}

validateEntry(entry);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
