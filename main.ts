// Funniest Forecast for a City That Isn't.
// Reads the forecast line from forecast.txt (next to this script), validates
// it against the competition gate, and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The gate: entry.txt must be UTF-8 text of 1-120 characters, not only
// whitespace. Validate before writing so a bad line fails loudly here
// instead of silently failing the sealed scorer.
function validateEntry(text: string): string {
  const line = text.trim();
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${line.length}`);
  }
  return line;
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const line = validateEntry(
  readFileSync(join(scriptDir, "forecast.txt"), "utf8"),
);
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
