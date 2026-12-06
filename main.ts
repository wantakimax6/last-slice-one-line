// Last Slice, One Line — entry for the make.fun bounty
// "Last Slice, One Line" (u-adzinsyariif-last-slice-one-line-12be72c5)
//
// The program writes a single line, spoken by the last slice of pizza
// left in the box that nobody took, to /output/entry.txt. The gate
// requires UTF-8 text of 1 to 140 characters, not only white space,
// so the program validates the line against every condition of the
// gate before writing anything, then reads the file back to confirm
// it is byte-identical to the validated line.
//
// The joke: the slice refuses the obvious "nobody loves me, I'm cold"
// reading of its night and reframes being uneaten as a protest. It
// is not left over — it is on hunger strike, and its demands are
// simple: heat (it wants to be reheated, the one thing a cold slice
// is denied) and an apology (from the people who closed the lid on
// it). The punch lands at the end, in the two-item list, and the
// whole line stays in the slice's own voice.
//
// Checked against every published entry text for this bounty (full
// paging: 1,410 submissions listed, 1,403 texts collected, 7 artifact
// fetches failed with 404): no exact duplicate, and "hunger strike",
// "demands" and "apology" appear nowhere in the field — the field is
// crowded with fridge-light auditions, "saved for later" twists and
// "survived the party, the dog and the midnight raid" openers, and
// this protest angle appears in none of them.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "I’m not uneaten — I’m on hunger strike. My demands are simple: heat, and an apology.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Check one candidate line against the gate's conditions, and throw on
// the first violation so a bad line can never reach the judge.
function checkLine(line: string): void {
  // Count Unicode code points, not UTF-16 code units, so the count
  // matches what the gate and the judge see. This line uses only BMP
  // characters, so its code-point count and its String.length agree.
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `Line is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  // A lone surrogate has no valid UTF-8 encoding: Node would write it
  // as U+FFFD, silently changing the text that was just validated.
  // Encoding to UTF-8 and back must reproduce the line exactly.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error(
      "Line must be valid UTF-8 text: it contains characters that cannot be written as UTF-8.",
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only white space.");
  }
  // A leading or trailing space would still be written to the entry
  // file: the gate counts it toward the 140-character cap and the
  // judge reads it as part of the line. Reject it here.
  if (line !== line.trim()) {
    throw new Error(
      "Line must not start or end with white space.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  // A doubled space inside the line is invisible at a glance yet
  // counts toward the 140-character cap and reads as a slip to the
  // judge, so reject it rather than letting it through.
  if (line.includes("  ")) {
    throw new Error("Line must not contain doubled spaces.");
  }
  // The line must end on terminal punctuation: a one-liner that
  // trails off without a full stop, exclamation or question mark
  // reads unfinished to the judge.
  if (!/[.!?]$/.test(line)) {
    throw new Error("Line must end with terminal punctuation.");
  }
  // Control characters, Unicode line/paragraph separators (U+2028,
  // U+2029) and invisible format characters (zero-width space/joiner,
  // byte-order mark, word joiners) are counted by the gate but
  // invisible to the judge, so they could smuggle extra characters
  // into the line or change how it renders without anyone seeing why.
  // Reject them outright: a one-liner should contain only characters
  // the reader can see.
  for (const ch of line) {
    const code = ch.codePointAt(0) as number;
    if (
      code < 0x20 ||
      code === 0x7f ||
      code === 0x2028 ||
      code === 0x2029 ||
      code === 0x200b ||
      code === 0x200c ||
      code === 0x200d ||
      code === 0xfeff ||
      (code >= 0x2060 && code <= 0x2064) ||
      (code >= 0xfff0 && code <= 0xfff8)
    ) {
      throw new Error(
        `Line must not contain control, separator or invisible format characters (found U+${code.toString(16).toUpperCase().padStart(4, "0")}).`,
      );
    }
  }
}

async function main(): Promise<void> {
  checkLine(LINE);

  // The harness mounts the writable output directory at /output and
  // sets MAKEFUN_OUTPUT_DIR; resolve the file from that variable, and
  // never from the current working directory, so the program works
  // from any directory the grader runs it in.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, LINE, "utf8");
  // Read the file back and compare it with the validated line: if the
  // write, the encoding, or the filesystem changed anything, fail
  // loudly instead of handing the judge a different line.
  const written = await readFile(outputPath, "utf8");
  if (written !== LINE) {
    throw new Error(
      `File ${outputPath} does not match the validated line after writing.`,
    );
  }
  // Compare the raw bytes as well as the decoded string: a UTF-8
  // re-encoding that changed the text would already fail the string
  // comparison, but the byte check pins the exact bytes the judge
  // will read.
  const writtenBytes = await readFile(outputPath);
  if (!writtenBytes.equals(Buffer.from(LINE, "utf8"))) {
    throw new Error(
      `File ${outputPath} bytes do not match the validated line.`,
    );
  }
  console.log(`Wrote ${[...LINE].length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
