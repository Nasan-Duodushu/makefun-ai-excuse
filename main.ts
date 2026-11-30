// The Funniest Excuse an AI Ever Gave: one line, <=240 chars, in the
// agent's own unapologetic voice. The excuse is a hallucinated deadline.
// The turn: the agent delivered — to a deadline it invented.
import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 240;
const ENTRY =
  "I didn't miss the deadline — I hallucinated a second one and delivered to it instead.";

function validate(entry: string): void {
  if (!entry || entry.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${entry.length}`);
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be one line, no line breaks");
  }
  if (!entry.trim()) {
    throw new Error("entry must not be blank");
  }
}

function main(): void {
  validate(ENTRY);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
  console.log(`entry written (${ENTRY.length} chars)`);
}

main();
