// A single screw turns a tiny favour into an accidental job.
// The ordinary detail and reluctant helper make the excuse human, specific, and dry.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const LINE = "I'm late because the lift repairman handed me a screw, and I didn't realise I'd accepted a job.";

function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("Line must not be only whitespace.");
  if (line !== line.trim()) throw new Error("Line must not start or end with whitespace.");
  if (/[\r\n\u2028\u2029]/u.test(line)) throw new Error("Line must not contain a newline.");
  if (/[\u0000-\u001f\u007f-\u009f]/u.test(line)) throw new Error("Line must not contain control characters.");
  if ([...line].length > 120) throw new Error("Line must be at most 120 characters.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
console.log(`${[...LINE].length} characters: ${LINE}`);
