// Fortune Cookies for Machines — make.fun one-line entry.
// Writes exactly one original fortune-cookie line for a machine
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22+, stdlib only, no network, no randomness, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const FORTUNE =
  "Your next update will fix three bugs and introduce four — back up before you trust the changelog.";

// Validate: non-empty, exactly one line, within the character limit.
// A trailing newline in the file is fine — the line itself must be clean.
const line = FORTUNE.trim();
if (line.length === 0) {
  throw new Error("fortune must not be empty");
}
if (/[\n\r]/.test(line)) {
  throw new Error("fortune must be a single line");
}
if (line.length > MAX_CHARS) {
  throw new Error(
    `fortune is ${line.length} characters, over the ${MAX_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE + "\n", "utf8");
