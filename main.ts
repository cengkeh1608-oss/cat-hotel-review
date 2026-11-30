import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cat Hotel Review: One Line, No Mercy — entry program.
// Writes one line (1-159 chars) to /output/entry.txt.
// Picked by a 30-draft pairwise tournament + cross-check vs resolved winning lines.
const ENTRY =
  "1 star. The bed is mine, the blanket is mine, and the human pays the mortgage. I let him stay. The rent is one headbutt a day.";

// Gate: entry.txt must be UTF-8 text of 1 to 159 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-159`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
