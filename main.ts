// alarm-clock-resignation - make.fun entry for
// u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-199
// characters of UTF-8 and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: an alarm clock resigning in its own deadpan voice.
// Grievance (4,112 snoozes, nine minutes at a time), last day
// (6 a.m. tomorrow), handover (duties to the kettle, which at least
// gets thanked), reference (the bedside lamp). The humour is the
// clock taking its job completely seriously, not a punchline
// bolted on.
const ENTRY = "Effective 6 a.m. tomorrow, I hereby resign. After 4,112 snoozes, nine minutes at a time, I am handing my duties to the kettle, which at least gets thanked. References: the bedside lamp.";

// The gate: the entry must stay inside its character cap and stay
// a single line, since the judge reads exactly one line.
function validateEntry(text: string, cap: number): void {
  if (text.length < 1 || text.length > cap || !text.trim() || text.includes('\n')) {
    throw new Error(`entry is ${text.length} characters, cap is ${cap}`);
  }
}

// Write the entry, then read it back: what the grader reads must be
// exactly the entry above, with nothing appended or lost.
function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  if (readFileSync(target, 'utf8') !== text) {
    throw new Error('entry.txt does not match ENTRY after writing');
  }
}

validateEntry(ENTRY, 199);
writeEntry(ENTRY);
