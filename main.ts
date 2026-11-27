import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "In the pocket of the coat you left here there is an apple, polished on a sleeve, and a note in a hand you know: eat this on the way. The apple is cold and hard and sweet. The walk is long. You will be hungry halfway. Someone thought of that before you did. Someone always does.";

// The bounty rule: /output/entry.txt must be UTF-8 text of 1 to 1,000
// characters (Unicode code points), not only white space. Fail loudly
// instead of writing an entry the sealed scorer would mark invalid.
const length = [...text].length;
if (length < 1 || length > 1000 || text.trim().length === 0) {
  throw new Error(`entry text is ${length} characters, outside 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
