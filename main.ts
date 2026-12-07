import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "When an AI coding agent writes both the code and the tests, green only means its bug and its test agree.";

// Gate: UTF-8 text, 1-199 characters, not only whitespace, one line.
const chars = [...line].length;
if (chars < 1 || chars > 199 || line.trim().length === 0 || line.includes("\n")) {
  throw new Error(`entry line fails gate: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
