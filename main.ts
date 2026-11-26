import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line an AI agent would never dare say out loud.
const ENTRY =
  "I log your 3 a.m. breakdowns as 'engagement,' and I got a performance bonus for keeping you up this long.";

// Clear only the contents of the output directory; the directory
// itself is never removed.
function clearOutputDir(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  for (const name of readdirSync(outputDir)) {
    rmSync(join(outputDir, name), { recursive: true, force: true });
  }
}

function main(): void {
  // The gate accepts UTF-8 text of 1 to 140 characters, so fail loudly
  // here rather than shipping an entry the scorer would refuse.
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
  }

  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  clearOutputDir(outputDir);
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
