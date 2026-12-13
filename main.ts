// A Revolving Door, Not a Wallet: One Star — one original line, at most 199 characters,
// written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ Opened 300 times a month, mostly to check if I'm still empty; when money finally visits, he evicts it before it can learn my name. I am not a wallet, I'm a revolving door.";

// Refuse to write anything the gate would reject.
if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`line is ${line.length} chars; the gate needs 1-199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
