import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry path resolved from this file's own location, never from the
// process working directory, so the program works from any CWD.
const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

// Output directory from the harness environment, falling back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(entryPath, "utf8");
const line = raw.trim();

if (line.length < 1 || line.length > 120) {
  console.error(`entry must be 1-120 characters, got ${line.length}`);
  process.exit(1);
}
if (line.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, raw, "utf8");

// Round-trip check: what we wrote must be byte-identical to entry.txt.
if (readFileSync(outPath, "utf8") !== raw) {
  console.error("output does not match entry.txt");
  process.exit(1);
}
console.log(`wrote ${line.length}-character entry to ${outPath}`);
