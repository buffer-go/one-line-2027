import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027.
// The entry is a single sentence, at most 200 characters, predicting
// something about Bitcoin, gold or AI in 2027: a call with a spine.
// The program writes exactly that sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt and nothing else.
//
// Blind-ranked 7 candidates against the published judge brief
// (specific prediction > boldness > wit > punchiness > memorability).
// Winner: a specific, checkable claim (largest holder = a pension
// fund) whose irony is the joke — the institution holding the most
// Bitcoin still forbids its own staff from owning any. Avoids the
// crowded angles already in the field (BTC $250k, gold $5k/$6k, AI
// agents out-buying ETFs, agents outnumbering humans).
// Runner-up: "In 2027, the first AI-run hedge fund will beat every
// human fund by buying gold and doing absolutely nothing else."
const LINE =
  "By Christmas 2027, the largest Bitcoin holder will be a pension fund that still bans its staff from owning any.";

// The sealed gate accepts 1-200 characters only; fail loudly here
// instead of ever shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

// One line only: no newline may sneak into the entry.
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
