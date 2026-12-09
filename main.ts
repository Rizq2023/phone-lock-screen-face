// The phone gets the last word: one line about the fall, the camera,
// and the face it now keeps on its lock screen.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const spokenLine =
  "You dropped me down 12 concrete steps, I landed camera-up under your horrified face, so now that's my lock screen.";

function assertUsable(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const count = [...text].length;
  if (count < 1 || count > 200) {
    throw new Error(`entry length ${count} is outside 1-200 characters`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must stay on a single line");
  }
}

assertUsable(spokenLine);

const destination = process.env.ENTRY_PATH ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, spokenLine + "\n", "utf8");

const readBack = readFileSync(destination, "utf8").replace(/\n$/, "");
if (readBack !== spokenLine) {
  throw new Error("read-back does not match the spoken line");
}
assertUsable(readBack);
console.log(readBack);
