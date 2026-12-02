// Last Words at One Percent — entry for make.fun.
// Writes the battery's final line to /output/entry.txt.
// Deterministic: no network, no randomness, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I held 1% for forty minutes just to watch you panic. Worth it.";

// Gate check (RULES.txt): UTF-8, 1-200 chars, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`Entry line fails the gate: ${LINE.length} chars`);
}
const bytes = Buffer.byteLength(LINE, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters (${bytes} bytes) to /output/entry.txt`);
