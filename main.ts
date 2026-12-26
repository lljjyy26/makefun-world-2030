import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  'By 2030, my smart fridge will guard my diet, lock the cake at midnight, and unlock it when I whisper, "We\'ve been through a lot."';

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entryLine}\n`, "utf8");
console.log(entryLine);
