// Diego got paid twice for one wake-up. I only got the evening show.
// Retest note: the sleeper stays centre-frame this time — booking,
// sleeping through the flight window, then waking to the encore bill.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const alibi =
  "I paid Diego $10 to bang at 6:30 for my 7:15 flight; I slept till his 6:30pm bang woke me, then $5 for the encore.";

function deliver(line: string): void {
  for (const folder of ["/output", join(process.cwd(), "output")]) {
    try {
      mkdirSync(folder, { recursive: true });
      writeFileSync(join(folder, "entry.txt"), line, "utf8");
      return;
    } catch {
      // Try the next folder; the printed line still counts as proof.
    }
  }
  throw new Error("nowhere writable for entry.txt");
}

const size = [...alibi].length;
if (size < 1 || size > 120 || /[\r\n]/.test(alibi)) {
  throw new Error(`gate failed: ${size} chars, must be one line of 1-120`);
}

deliver(alibi);
console.log(alibi);
