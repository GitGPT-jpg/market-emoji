// One Emoji for the Market Today — make.fun entry
// (u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
// One emoji only, no words. Bitcoin crashed from $52,853 to ~$43,100 in three
// days, ETH fell with it — the market today is a bloodbath. Writes the emoji
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). Cap: 1-280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = resolve(OUT_DIR, "entry.txt");

// Bloodbath: three straight down days, $52,853 to $43,100, $600M liquidated —
// the chart is bleeding and no words are needed.
const LINE = "🩸";

// One emoji, nothing else.
if ([...LINE].length !== 1) throw new Error("entry must be exactly one emoji");
if (/[A-Za-z0-9]/.test(LINE)) throw new Error("entry must contain no letters or digits");
if (LINE.length < 1) throw new Error("entry is empty");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${[...LINE].length} emoji from ${SCRIPT_DIR} to ${OUT_PATH}`);
