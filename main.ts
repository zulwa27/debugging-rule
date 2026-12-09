// The One-Sentence Debugging Rule — a make.fun one-liner entry.
// This program takes a single debugging rule and drops it into entry.txt,
// where the bounty judge reads it from. Nothing else is printed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "When a bug will not reproduce, freeze the state: dump the exact inputs, seed, and versions, because a flaky failure you cannot replay is a guess, not a diagnosis.";

// Check the rule before writing it out: it must be one sentence — a single
// line, non-empty, ending in a full stop — and no longer than 200 characters.
// If that is not true, the entry is wrong, so say so and quit.
if (
  RULE.length === 0 ||
  RULE.length > 200 ||
  RULE.includes("\n") ||
  !RULE.trimEnd().endsWith(".")
) {
  console.error("entry is invalid: expected one non-empty sentence of at most 200 characters");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RULE + "\n", "utf8");
