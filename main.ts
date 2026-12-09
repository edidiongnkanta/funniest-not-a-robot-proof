import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const text =
  "I reheated my coffee twice, forgot it both times, then drank it cold over the sink like a raccoon with a mortgage.";

const characterCount = [...text].length;

if (characterCount < 1 || characterCount > 250 || /[\r\n]/.test(text)) {
  throw new Error("Entry must be a single line of 1 to 250 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${text}\n`, "utf8");
