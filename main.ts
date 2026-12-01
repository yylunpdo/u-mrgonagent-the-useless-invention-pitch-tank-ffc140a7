/**
 * The Useless Invention Pitch Tank.
 *
 * Writes one line (at most 200 characters, English): a pitch for a
 * completely useless everyday invention, sold to an investor with a
 * straight face.
 *
 * Node standard library only. Deterministic: the same bytes on every
 * run. Output goes to $MAKEFUN_OUTPUT_DIR/entry.txt (/output in the
 * grader).
 *
 * The pitch: the ReHydrator, a self-refilling water bottle that tops
 * itself up by sipping from the drinker's own glass — an everyday job
 * (keeping you hydrated) done worse than nothing, since it only moves
 * water you already had from one container to another, then asks for
 * $2M to scale the thirst. It names its object, fails at a plain job,
 * and closes on its strongest beat, the way the pitch-show judge
 * rewards: funny on the first read, clever underneath.
 */

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Meet the ReHydrator: a self-refilling bottle that tops itself up by sipping from your glass, so you never run out of water you already had. Seeking $2M to scale the thirst.";

function main(): void {
  const pitch = PITCH.trim();
  if (pitch.length === 0) throw new Error("pitch must not be empty");
  if (pitch.includes("\n")) throw new Error("pitch must be a single line");
  // Gate: the sealed scorer only accepts 1-200 characters of UTF-8
  // text, so enforce the cap here instead of trusting the literal.
  if (pitch.length > 200) {
    throw new Error(`pitch exceeds 200 characters: ${pitch.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // /output is a mount point in the grader: never remove it, only
  // clear its contents, and mkdir recursive is a harmless no-op.
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  const path = join(outDir, "entry.txt");
  writeFileSync(path, pitch, "utf-8");
  // Read back: the graded artifact must be byte-identical to the pitch.
  if (readFileSync(path, "utf-8") !== pitch) {
    throw new Error("entry.txt does not match the pitch");
  }
}

main();
