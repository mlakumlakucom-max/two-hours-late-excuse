import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for punch: "cat law" lands the joke faster than "legally",
// and the colon gives the text-message its panicked, fired-off rhythm.
const line =
  "Sorry boss, my cat sat on my face at 6am: cat law says I couldn't move until she released me two hours later.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must be non-empty");
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  // Catch explicit URLs, www. hosts, and bare domains alike.
  if (/https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|co|dev|app)\b/i.test(text)) {
    throw new Error("entry must not contain links");
  }
  if (text.length + 1 > 180) {
    throw new Error("entry plus trailing newline must be <= 180 characters");
  }
  const words = text.trim().split(/\s+/).length;
  if (words >= 25) throw new Error("entry must be under 25 words");
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
