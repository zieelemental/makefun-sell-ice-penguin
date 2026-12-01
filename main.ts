// Sell Ice to a Penguin in One Line
// Writes a single pitch line (<=199 chars) to <MAKEFUN_OUTPUT_DIR>/entry.txt
// Deterministic: no randomness, no network, no dependencies. Node 22.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You\u2019ve spent your whole life standing on the stuff, so one crunch will tell you why my hand-chipped, 10,000-year-old glacier ice is the only ice worth paying for \u2014 no seal has ever stood on it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
