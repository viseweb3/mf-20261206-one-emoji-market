// One Emoji for the Market Today
// Entry program: writes a single emoji to /output/entry.txt
// (gate: UTF-8 text, 1-280 chars, not only whitespace; brief: one emoji only).
// Market today, Sun 6 Dec 2026: BTC +10.8% to $46,260, ETH +10.8% to $1,420 —
// a face-ripping Sunday melt-up after a brutal drawdown. Everyone staring at
// the screen in disbelief. One emoji says it all.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EMOJI = "\u{1F92F}";

// Exactly one emoji, a single line, no words.
const chars = [...EMOJI];
if (chars.length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${chars.length}`);
}
if (EMOJI.length < 1 || EMOJI.length > 280) {
  throw new Error("entry length out of gate range");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, EMOJI + "\n", "utf8");
console.log(`wrote 1 emoji to ${outPath}`);
