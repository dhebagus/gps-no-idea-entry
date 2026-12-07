import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "You have been driving through this lake for 47 minutes. In 200 metres, continue straight into the deeper water.";

// Gate guard: the sealed scorer only accepts 1-200 chars on one line.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`line must be 1-200 chars on a single line, got ${LINE.length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE + "\n");
console.log(`${out}/entry.txt`);
