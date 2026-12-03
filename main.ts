// run200 — u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
// "The Alarm Clock's Funniest Excuse": one line in the alarm clock's
// own voice, excusing why it failed to wake its owner. The program
// keeps the line as a literal and writes it to /output/entry.txt.
// It reads nothing from the network or disk.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rang nine times. He threw me across the room. I'm not an alarm clock anymore; I'm evidence.";

// The competition gate: UTF-8 text of 1 to 100 characters, a single
// line, not only whitespace. The line is checked before it is written,
// so a bad edit fails loudly here instead of at the grader.
function gateFailures(line: string): string[] {
  const failures: string[] = [];
  if (line.length < 1 || line.length > 100) {
    failures.push(`length ${line.length} outside 1-100`);
  }
  if (!line.trim()) failures.push("must not be only whitespace");
  if (line.trim() !== line) failures.push("must not start or end with whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    failures.push("must be a single line, no line breaks");
  }
  return failures;
}

const failures = gateFailures(LINE);
if (failures.length > 0) {
  for (const failure of failures) console.error(`gate failed: ${failure}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
