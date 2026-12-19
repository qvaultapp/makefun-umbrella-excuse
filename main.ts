// Umbrella excuse, one line only.
// The harness reads /output/entry.txt; OUTPUT_DIR lets me test elsewhere.
const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const excuse =
  "I didn't vanish, I resigned: you left me dripping in a taxi, lent me to strangers, then expected me to fight sideways rain on two broken ribs.";

function check(text) {
  if (!text.trim()) throw new Error("empty excuse");
  if (text !== text.trim()) throw new Error("excuse has stray padding");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must stay one line");
  }
  if (text.length > 280) throw new Error("excuse over 280 characters");
  if (!text.endsWith(".")) throw new Error("excuse needs its full stop");
  if ((text.match(/\./g) || []).length !== 1) {
    throw new Error("excuse must be a single sentence");
  }
  return text;
}

function emit(text) {
  const target = process.env.OUTPUT_DIR || "/output";
  try {
    mkdirSync(target, { recursive: true });
    writeFileSync(join(target, "entry.txt"), text, "utf8");
    return join(target, "entry.txt");
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    writeFileSync(join(local, "entry.txt"), text, "utf8");
    return join(local, "entry.txt");
  }
}

const ready = check(excuse);
console.log("entry written:", emit(ready), ready.length, "chars");
