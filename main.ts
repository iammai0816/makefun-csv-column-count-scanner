// CSV column count, by the brief's scanner taken to the letter.
//
// The input is the only file in /input, named <id>.in; the answer goes to
// /output/<id>.out: one decimal field count per input line, each followed
// by an LF, in input order.
//
// Scanner rules (byte level; only LF, comma and double-quote mean anything):
//   - A line ends at an LF (10) and nowhere else. Every line ends with one,
//     the last included, and no further line follows it, so an empty last
//     line shows up as a second LF and still gets its count of 1.
//   - A double-quote (34) toggles the in-quotes flag wherever it stands,
//     EXCEPT a double-quote immediately followed by another double-quote
//     while inside quotes: both are consumed as one literal quote and the
//     flag stays on.
//   - A comma (44) while the flag is off ends a field. The field count of
//     a line is one more than its outside-quote commas, so an empty line
//     has one field.
//   - The flag starts off again on every new line, even after a quote
//     that was never closed.
//
// Working on raw bytes is exact here: the three meaningful characters are
// ASCII, and no byte of a multi-byte UTF-8 sequence can equal any of them,
// so characters of other scripts, emoji, a BOM and NUL bytes are simply
// passed over. One linear pass, no recursion, no per-line allocation
// beyond the counts array, so the largest files (12 MB, 500,000 lines,
// lines of 70,000 fields or 69,999 quotes) stay well inside the caps.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

// The only three bytes that mean anything to the scanner.
const LF = 10;
const QUOTE = 34;
const COMMA = 44;

function countFields(data: Buffer): number[] {
  const counts: number[] = [];
  let fields = 1;
  let inQuotes = false;
  const n = data.length;
  for (let i = 0; i < n; i++) {
    const b = data[i];
    if (b === QUOTE) {
      // Double-quote: doubled inside quotes is one literal quote.
      if (inQuotes && i + 1 < n && data[i + 1] === QUOTE) {
        i++; // consume the second quote of the pair as well
      } else {
        inQuotes = !inQuotes;
      }
    } else if (b === COMMA) {
      // Comma: a field boundary only outside quotes.
      if (!inQuotes) fields++;
    } else if (b === LF) {
      // LF: the line is done; the next starts with the flag off.
      counts.push(fields);
      fields = 1;
      inQuotes = false;
    }
    // Every other byte is part of a field and changes nothing.
  }
  // The brief guarantees a trailing LF; if a file ever lacked one, its
  // last partial line still gets counted rather than dropped.
  if (n > 0 && data[n - 1] !== LF) counts.push(fields);
  return counts;
}

function main(): void {
  const names = readdirSync("/input")
    .filter((name) => name.endsWith(".in"))
    .sort();
  if (names.length === 0) return;
  const inputName = names[0];
  const id = inputName.slice(0, -".in".length);
  const data = readFileSync("/input/" + inputName);
  const counts = countFields(data);
  mkdirSync("/output", { recursive: true });
  writeFileSync(
    "/output/" + id + ".out",
    counts.length === 0 ? "" : counts.join("\n") + "\n",
  );
}

main();
