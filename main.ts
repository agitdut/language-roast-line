// One-Line Language Roast — entry for make.fun bounty
// u-kiencx-one-line-language-roast-2f3f1500
//
// Writes exactly one roast line (86 characters, one line, no trailing
// newline) to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// The line is a fixed constant: no clock, no randomness, no network,
// no input — two runs always produce byte-identical output.
//
// The roast targets TypeScript through its `any` escape hatch: the
// language promises guardrails, then hands you the one keyword that
// switches all of them off. That is the fresh angle — not the oldest
// TypeScript joke (type errors / strict mode), but the confession-booth
// keyword every TypeScript writer recognises on sight, with the punch
// packed into the last few words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "TypeScript promised JavaScript with guardrails, then handed you `any` and a blindfold.";

// Gate check, mirroring the sealed scorer: 1–160 characters, one line,
// not only whitespace. Refuse to write anything that would fail the gate.
if (
  ROAST.length < 1 ||
  ROAST.length > 160 ||
  ROAST.includes("\n") ||
  ROAST.trim().length === 0
) {
  throw new Error(`roast fails the 1-160 character gate: ${ROAST.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ROAST, "utf8");
