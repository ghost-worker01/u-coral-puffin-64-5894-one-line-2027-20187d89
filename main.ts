// u-coral-puffin-64-5894-one-line-2027-20187d89
// make.fun entry (program/v1, Node 24).
// The program writes exactly one line — a bold 2027 Bitcoin call
// with a status-reversal kicker (the doubting AI now begs its owner
// for a job reference) — to /output/entry.txt
// (gate: UTF-8 text, 1 to 200 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The sentence is a fixed string, so every run writes identical bytes.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "In 2027 Bitcoin hit $1 million, so I retired, and my AI, which called me crazy in 2024, now asks me for a job reference.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
