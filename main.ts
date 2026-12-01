// Placard from 3026: a single museum wall card, one sentence, written to /output/entry.txt.
// The text is fixed and deterministic: the same sentence on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const PLACARD =
  "Electric toothbrush, 2026: a vibrating stick that ran for exactly two minutes, " +
  "pausing every thirty seconds to direct its owner to a new quadrant of the mouth, " +
  "as though the mouth were a territory under patrol.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PLACARD, "utf8");
