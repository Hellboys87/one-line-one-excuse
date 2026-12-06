// One Line, One Excuse — entry program.
// Writes a single funny sentence excusing a delayed game to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "We are delaying the game again because our lead animator fell in love with the loading screen and has spent six months rebuilding it as a full farming sim instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
