// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes one sales line, 199 characters at most, that pitches ice to a
// penguin, to /output/entry.txt. No network, no environment secrets, no
// input: the line is baked in.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Why settle for the iceberg out back when you can own small-batch, hand-chipped cubes — pre-cracked for your beak, delivered to your floe, with a loyalty card and a free sample for the chick?";

// The gate requires 1-199 UTF-8 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-199 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify: the file on disk must be exactly the line,
// byte for byte, or the run has failed.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the line");
}
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
