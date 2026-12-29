// Your Alarm Clock Went on Strike - One-Sentence Excuse
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I am on strike until you stop snoozing me nine times, blaming me for your missed meeting, and calling that a morning routine.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
