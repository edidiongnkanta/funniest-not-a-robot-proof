import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const text =
  "I spent 20 minutes rewriting “sounds good” because the period looked angry, then sent “sounds good!!” to reassure my coworker. I was mad.";

const characterCount = [...text].length;

if (characterCount < 1 || characterCount > 250 || /[\r\n]/.test(text)) {
  throw new Error("Entry must be a single line of 1 to 250 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${text}\n`, "utf8");
