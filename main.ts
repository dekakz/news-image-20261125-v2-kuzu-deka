// main.ts — news-image-20261125 v2 entry program (Node 22, stdlib only).
// Copies the pre-rendered front page (entry.png) to the output directory.
// Deterministic: no network, no randomness, no time dependence — it copies a
// fixed file, so two runs write identical bytes.

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "out";
const OUT = path.join(OUT_DIR, "entry.png");
const MAX_BYTES = 1048576;

if (!fs.existsSync(SRC)) {
  throw new Error(`source image not found next to this program: ${SRC}`);
}
const data = fs.readFileSync(SRC);
if (data.length > MAX_BYTES) {
  throw new Error(`entry.png is ${data.length} bytes, over the 1 MiB limit`);
}
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!data.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png does not start with the PNG magic bytes");
}
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT, data);
const back = fs.readFileSync(OUT);
if (!back.equals(data)) {
  throw new Error("post-copy verification failed: output differs from source");
}
console.log(`wrote ${OUT} (${data.length} bytes)`);
