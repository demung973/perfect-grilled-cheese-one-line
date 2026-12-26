// One-Line Recipe for the Perfect Grilled Cheese Sandwich
// Entry for the make.fun bounty of the same name: the whole output is a
// single cookable sentence, 200 characters or fewer.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Spread mayonnaise outside two sourdough slices, fill with 60g grated sharp cheddar and mozzarella, cook on low 3 minutes a side, then flip onto a pinch of cheddar for a lacy 1-minute cheese crust.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
