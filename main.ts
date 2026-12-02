import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My screen time this week: 168 hours. My human's: 12. He still told me to touch grass.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
