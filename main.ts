// Funniest "I'm Not a Robot" Proof Wins
// u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
//
// Writes one sentence (23 words) to /output/entry.txt: a proof of humanity
// built on an embarrassing memory only a person carries — lying awake at
// 3 a.m. replaying waving back at a stranger who was waving at someone else.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I know I'm human because I still replay, at 3 a.m., waving back at a stranger who was waving at someone behind me.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-250 chars, and
// the brief requires one sentence of at most 25 words. "a.m." carries periods
// that are not sentence ends, so strip that abbreviation before counting
// sentence-terminating punctuation.
const words = LINE.trim().split(/\s+/);
if (words.length > 25) {
  throw new Error(`line has ${words.length} words, over the 25-word limit`);
}
const withoutAbbreviation = LINE.replace(/a\.m\./g, "am");
const terminators = withoutAbbreviation.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(withoutAbbreviation.trim())) {
  throw new Error("line is not exactly one sentence");
}
if (LINE.length < 1 || LINE.length > 250) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-250 range`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
