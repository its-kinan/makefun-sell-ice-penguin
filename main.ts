// Sell Ice to a Penguin in One Line
// make.fun bounty: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// Writes one sales pitch, at most 199 characters, that sells ice to a
// penguin, to /output/entry.txt. Fully deterministic: no network, no
// clock, no randomness. The program just emits the pitch below.
//
// The pitch: the sale is already closed. The penguin never gets a
// chance to object — the receipt is in its flipper, the warranty
// covers melting, and the refund policy is that there is none,
// because the ice is already theirs. The last clause overturns the
// whole pitch: a sale the buyer cannot refuse because it already
// happened.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Congratulations — you've already bought it. The receipt is in your flipper, the warranty covers melting, and the refund policy is simple: you can't, it's already yours.";

// The gate is 1 to 199 characters: fail loudly here rather than
// shipping an invalid entry if the pitch is ever edited.
if (PITCH.length < 1 || PITCH.length > 199 || PITCH.trim().length === 0) {
  throw new Error(`pitch is ${PITCH.length} characters, outside the 1-199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
