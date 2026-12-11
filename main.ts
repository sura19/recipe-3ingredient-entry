// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry.
// A Node 22 program (stdlib only, no network) that writes one recipe line
// to /output/entry.txt. The line is the entry: a 3-ingredient home recipe
// that tastes expensive. It ignores stdin and the environment.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = OUT_DIR + "/entry.txt";

// The one line, exactly 153 characters, no trailing newline.
const LINE = "Beetroot, goat's cheese, walnuts: shave the beets paper-thin, crumble the cheese, scatter the walnuts — a £10 starter, and the pink stains are the point.";

// The sealed scorer only judges /output/entry.txt when it is UTF-8 text
// of 1 to 160 characters and not only white space, so the program checks
// the same gate itself and refuses to leave an invalid entry behind
// instead of silently producing one that can never be judged.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error("entry line fails the 1-160 character gate");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

// Verify the file on disk is byte-for-byte the line we meant to write.
if (readFileSync(OUT_FILE, "utf8") !== LINE) {
  throw new Error("output entry.txt does not match the entry line");
}
