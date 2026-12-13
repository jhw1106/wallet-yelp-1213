// Wallet Yelp entry: the leather witness testifies about its owner.
// Revised after a first run: money is evicted, not merely spent.
// Emits exactly one review (199 chars max) for the sealed gate to read.
import { mkdirSync as ensureDir, writeFileSync as emit } from "node:fs";

const MAX_CHARS = 199;
const reviewText =
  "★☆☆☆☆ Opened 300 times a month, mostly to check if I'm still empty; when money finally visits, he evicts it before it can learn my name. I am not a wallet, I'm a revolving door.";

function assertGateable(text: string): void {
  const tooShort = text.trim().length === 0;
  const tooLong = text.length > MAX_CHARS;
  if (tooShort || tooLong) {
    throw new Error(`review length ${text.length} outside 1-${MAX_CHARS}`);
  }
}

assertGateable(reviewText);
ensureDir("/output", { recursive: true });
emit("/output/entry.txt", reviewText + "\n", "utf8");
console.log(`wrote ${reviewText.length} chars: ${reviewText}`);
