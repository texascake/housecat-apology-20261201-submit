import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The shipped line (candidate A' — revised A from candidates.md):
// a housecat apologising for knocking a full cup of coffee onto a
// keyboard, with no genuine regret — the 3am zoomies needed a finish
// line, and the spill is a christening of the keys with the human's
// best brew. One sentence, 127 characters. The apology clause now
// states the coffee on the keyboard explicitly (mock judges A+B both
// flagged the original A's spill as only implied — criterion 1).
// Shipped exactly as written; not a word edited.
const LINE =
  "Sorry about the coffee on your keyboard, but my 3am zoomies needed a finish line, so I christened the keys with your best brew.";

// Gate: the entry must be UTF-8 text of 1 to 200 characters, not only
// whitespace (competition gate: $MAKEFUN_OUTPUT_DIR/entry.txt).
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Exactly one sentence: one terminal period, no other periods anywhere
// (no abbreviations, no extra sentences).
const periods = (LINE.match(/\./g) ?? []).length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error(
    `entry must be exactly one sentence, found ${periods} period(s)`,
  );
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: what landed on disk must be byte-identical
// to the line we ship, or the run fails loudly instead of silently.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from LINE");
}
const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(
  `verified entry.txt: ${[...written].length} chars, ${Buffer.byteLength(written)} bytes, sha256 ${sha256}`,
);
console.log(LINE);
