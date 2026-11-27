// One-Line Office Jokes — make.fun entry (program/v1).
// Writes a single-line office joke to /output/entry.txt.
// Deterministic: every run writes the exact same bytes, no network, no input files.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The Monday meeting comes with an agenda, a slide deck, and one strict rule: nobody mentions the agenda or the slide deck.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Never remove the output directory itself (the grader may run with a
// root-owned output dir inside a sticky parent); clear only its contents.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { force: true, recursive: true });
}
writeFileSync(OUT_FILE, JOKE, "utf8");
