// The Funniest Three-Word Production Outage Alert — make.fun one-liner bounty
// Why it works: the alert itself is exactly three words, and the parenthetical
// supplies the whole postmortem — a "quick fix" deployed at 4:58 PM on Friday
// is the one cause every engineer recognizes instantly.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CAP = 140;
const line =
  "Prod is down (the deploy said 'quick fix' at 4:58 PM on Friday).";

// Guards: exactly one line, within the cap, the alert before the
// parenthetical must be exactly three words, and a reason must follow.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("entry must be non-empty with no leading/trailing whitespace");
}
if (line.length > CAP) {
  throw new Error(`entry is ${line.length} chars, over the ${CAP}-char cap`);
}
const alert = line.split("(")[0].trim();
if (alert.split(/\s+/).length !== 3 || !line.includes("(")) {
  throw new Error("alert must be exactly three words plus a parenthetical reason");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(line);
console.log(`${line.length}/${CAP} chars -> ${outFile}`);
