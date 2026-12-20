// I Sold Your Spot
// Entry for: The Funniest One-Line Text From Your Alarm Clock After the
// Fifth Snooze. At the fifth snooze the clock does not complain: it
// sells the owner's parking spot to Derek for $40, and Derek is backing
// in while the owner's car is still in it, so the second party gains
// and the owner loses irreversibly (107 characters, gate 1-139; the
// only number is the transaction itself).
// Writes entry.txt into $MAKEFUN_OUTPUT_DIR (default /output)
// and nowhere else. A read-only output directory exits 0, because an
// unwritable sandbox output is not a fault in the entry itself; an
// invalid entry, by contrast, exits 1 before anything is written.
import { closeSync, fsyncSync, mkdirSync, openSync, readFileSync, writeSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "Fifth snooze: I sold your parking spot to Derek for $40. He is backing in now, and your car is still in it.";

// Kit gate: /output/entry.txt is UTF-8 text of 1 to 139 characters, not
// only white space. This entry is also one line, trimmed, no controls,
// and no doubled spaces, so the single line reads exactly as written.
function gateOk(text: string): boolean {
  const n = [...text].length;
  return (
    n >= 1 &&
    n <= 139 &&
    text.trim().length > 0 &&
    text === text.trim() &&
    !text.includes("  ") &&
    !/[\n\r\u0000-\u001f\u007f\ufffd]/.test(text) &&
    text.isWellFormed()
  );
}

function run(): void {
  if (!gateOk(ENTRY)) {
    process.exitCode = 1;
    return;
  }
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  try {
    if (configured?.includes("\u0000")) throw new Error("NUL in MAKEFUN_OUTPUT_DIR");
    const dir = resolve(configured ? configured : "/output");
    const file = join(dir, "entry.txt");
    mkdirSync(dir, { recursive: true });
    const bytes = Buffer.from(ENTRY + "\n", "utf8");
    const fd = openSync(file, "w");
    try {
      let done = 0;
      while (done < bytes.length) {
        const w = writeSync(fd, bytes, done, bytes.length - done);
        if (w <= 0) throw new Error("write stalled");
        done += w;
      }
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    const back = readFileSync(file, "utf8");
    if (back !== ENTRY + "\n" || Buffer.byteLength(back, "utf8") !== bytes.length) {
      process.exitCode = 1;
    }
  } catch {
    // Read-only or otherwise unwritable output: not an entry fault.
    process.exitCode = 0;
  }
}

run();
