// The Only Part of Me Still Sitting Upright
//
// One out-of-office auto-reply line for make.fun's "The Funniest One-Line
// Out-of-Office Auto-Reply". The joke is built in three beats: a star
// rating that contradicts itself (one star for availability, five for
// boundaries), a physical picture (face-down in a hammock), and a final
// turn that points back at the message itself -- the auto-reply is the
// only part of its author still sitting upright at a desk.
//
// The program validates the line against the gate before writing it:
// UTF-8 text, 1 to 200 characters, a single line, not only whitespace.
// It reads nothing, fetches nothing, and writes only entry.txt into the
// output folder, so two runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARACTERS = 200; // gate limit from RULES.txt

const line =
  "Out of office until Monday — availability ★☆☆☆☆, boundaries ★★★★★. " +
  "I'm face-down in a hammock; this auto-reply is the only part of me " +
  "still sitting upright.";

function fail(reason: string): never {
  console.error(`entry check failed: ${reason}`);
  process.exit(1);
}

// Count characters the way a reader does, not UTF-16 code units: the
// stars are single code points, and spreading iterates code points.
const characters = [...line];
if (characters.length < 1 || characters.length > MAX_CHARACTERS) {
  fail(`line is ${characters.length} characters, gate allows 1-${MAX_CHARACTERS}`);
}
if (line.trim().length === 0) {
  fail("line is only whitespace");
}
if (/[\r\n]/.test(line)) {
  fail("line must be a single line");
}
// The rating hook is the setup; refuse to ship if an edit ever drops it.
if (!line.includes("★☆☆☆☆") || !line.includes("★★★★★")) {
  fail("star-rating hook missing");
}
if (!line.startsWith("Out of office")) {
  fail("line must read as an out-of-office auto-reply from word one");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${characters.length}-character auto-reply to ${outputDir}/entry.txt`);
