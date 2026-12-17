// One Line: The Worst Advice You Ever Actually Followed — entry for make.fun
// Writes one line to entry.txt. Gate: 1-140 characters.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Advice quoted first, cost second: 40% of a boat never seen.
// 90 of 140 chars (64%).
const ENTRY =
  "'Never read the contract, it slows the signing' — I now own 40% of a boat I've never seen.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  for (const slot of ["Never read the contract", "40%", "boat"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");
