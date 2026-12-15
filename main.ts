import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text an alarm clock sends its owner at 5 A.M., ending with a
// period, capped at 140 characters. Instead of snooze-button material,
// the clock plays the reluctant witness: it was set by an optimistic
// person and now has to watch the negotiation with the pillow.
const LINE =
  "You set me for 5 A.M. like a person with plans, so I am legally required to watch you negotiate with a pillow.";

const MAX_CHARS = 140;

function validate(line: string): string {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must be a single line without control characters");
  }
  if (!line.includes("5 A.M.")) {
    throw new Error("entry must be the 5 A.M. text, not a generic wake-up");
  }
  return line;
}

const entry = validate(LINE);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
