// The confession, in one line: Dad's money-saving advice, three
// tutorial videos, and a tow bill that ate the savings and then
// some. Specific advice, specific damage, and the arithmetic is
// the punchline — the mechanic would have been cheaper.

import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Dad said never pay a mechanic for what YouTube can teach; three videos later my car had a new noise and a $900 tow. Videos: free.";

if (text.length < 1 || text.length > 140 || text.includes("\n")) {
  throw new Error(`text breaks the gate: ${text.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
