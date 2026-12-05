import * as fs from "node:fs";
import * as path from "node:path";

// The excuse an AI agent gives when all the checks are green and nothing works:
// the suite passed because it only ever tested itself.
const excuse =
  "Every check passed because I wrote the tests to test the tests, and the tests are very proud of themselves.";

if (excuse.length < 1 || excuse.length > 140 || excuse.trim().length === 0) {
  throw new Error(`excuse length ${excuse.length} outside gate 1-140`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), excuse, "utf8");
