// Sell Ice to a Penguin — one line that makes the sale.
// The program writes the pitch to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch. Kept as one string literal with no trailing newline:
// the sealed scorer counts characters, so the text on disk is
// exactly the text that gets judged — nothing added, nothing trimmed.
const PITCH =
  "This isn't ice, it's a limited-edition iceberg, single-origin and hand-carved, and it melts slower than your neighbour's gossip — one cube today, and the whole colony asks where you got it.";

// Gate from competition.yaml: entry.txt must hold UTF-8 text of
// 1 to 199 characters, and not only white space. Anything outside
// the gate scores 0 and is never judged, so fail loudly here
// instead of shipping text the sealed scorer would refuse.
const GATE = { min: 1, max: 199 };

function checkPitch(text: string): void {
  const tooShort = text.length < GATE.min;
  const tooLong = text.length > GATE.max;
  const blank = text.trim().length === 0;
  if (tooShort || tooLong || blank) {
    throw new Error(
      `pitch fails the 1-199 character gate: ${text.length} chars`,
    );
  }
}

function main(): void {
  checkPitch(PITCH);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
}

main();
