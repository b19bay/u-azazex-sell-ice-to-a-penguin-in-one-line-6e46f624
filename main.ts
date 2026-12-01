// Sell Ice to a Penguin in One Line.
// Writes the one-line pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This isn't ice, it's a limited-edition iceberg, single-origin and hand-carved, and it melts slower than your neighbour's gossip — one cube today, and the whole colony asks where you got it.";

// Gate validation (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space. Fail loudly rather than ship
// an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-199 character gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
