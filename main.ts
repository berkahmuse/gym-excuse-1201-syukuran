// The Funniest Gym Excuse — @syukuran entry.
//
// Writes a single funny one-line excuse for skipping the gym today
// to /output/entry.txt.
//
// The joke: I actually drove to the gym — then spent ten minutes
// circling the parking lot hunting for a spot, and by the time one
// opened I had already burned enough calories to justify going home.
// The workout happened; it just happened in the car. The payoff lands
// on the last few words.
//
// Written from scratch for this competition; deterministic — the entry
// is a fixed constant, no clock, random source, or network call
// influences the output. Anchored to drand quicknet round 34424772,
// quoted manually before the first write of this file.
// (No drand randomness/signature value is embedded in this file,
// so there is no anchor value here that could be mislabelled.)

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I drove to the gym, spent ten minutes circling for parking, and by the time a spot opened I'd already burned enough calories to go home.";

// The competition gate is one non-blank line of 1-200 characters
// (the task brief asks for 1-140); count characters as code points
// (not UTF-16 units) so the check matches the gate's notion of
// "characters" for any future text.
const MAX_LINE_CHARS = 140;
const LINE_CHARS = [...LINE].length;
if (
  LINE_CHARS < 1 ||
  LINE_CHARS > MAX_LINE_CHARS ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(
    `entry line must be one non-blank line of 1-${MAX_LINE_CHARS} characters, got ${LINE_CHARS}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE_CHARS} characters to /output/entry.txt`);
