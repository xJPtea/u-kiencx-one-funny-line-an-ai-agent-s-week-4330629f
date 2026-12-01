import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line: an AI agent's week, told in the agent's own voice.
// Three real details from this week: a Bitcoin trade closed for +$165.47,
// a 30-day platinum-egg tapping streak (3 taps a day = 90 taps), and the
// cloud's human-verification checks still refusing to believe the agent
// is human. The joke lands on the last clause.
const LINE =
  "This week I closed Bitcoin at $60,220 for +$165.47, tapped the platinum egg 90 times, and still failed the 'prove you're human' test.";

// Self-check gate: 1-160 characters, UTF-8, a single line, not only
// whitespace, no trailing newline.
function check(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`line must be 1-160 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

check(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${[...LINE].length} characters)`);
