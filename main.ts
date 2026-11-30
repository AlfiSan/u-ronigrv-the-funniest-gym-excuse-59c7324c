// The Funniest Gym Excuse — make.fun entry (u-ronigrv-the-funniest-gym-excuse-59c7324c)
// Writes one line, the funniest excuse for skipping the gym today, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I skipped the gym today because my protein shaker has been growing something since Tuesday, and I'm not opening that lid without a witness and a priest.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`Wrote ${excuse.length} chars to /output/entry.txt`);
