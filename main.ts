// One ultra-polite rule, suitable for taping above a shared microwave.
// The joke treats splatter as a breach of etiquette: without a cover,
// one person's lunch quietly flavours the next person's, uninvited.
// "Formal invitation" keeps the tone ceremonious while the curry and
// oatmeal make the shared-microwave truth instantly recognisable.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Kindly cover your dish — yesterday's curry must not be permitted to season today's oatmeal without a formal invitation.";

// The harness may point us at a scratch folder; otherwise use /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });

// Exactly one line on disk, with no trailing newline tacked on.
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(line);
