// news-image-20261205 — entry program (v3).
//
// Writes the front-page image of Saturday 5 December 2026 to the output
// path (first argument, default /output/entry.png). The image is drawn by
// generate3.py and stored in this repo as entry.png; this program copies it
// byte for byte after checking it is a real PNG under the 1 MiB limit, so
// two runs always write the same bytes. v3: F-16 leads, Saudi missile +
// Reko Diq hostages featured, US jobs dropped, Bitcoin "holds below".
//
// Usage: node main.ts [output-path]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const out = process.argv[2] ?? "/output/entry.png";

const bytes = readFileSync(src);
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png does not start with the PNG magic bytes");
}
// Read the IHDR chunk (bytes 16-23) to confirm the declared size: this
// entry is drawn at exactly 1024x1024.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, not 1024x1024`);
}
// IHDR byte 24 is the bit depth and byte 25 the colour type: this entry
// is drawn as 8-bit RGB (colour type 2), never palette or greyscale, so
// the colours the judge sees are exactly the ones drawn.
const bitDepth = bytes[24];
const colourType = bytes[25];
if (bitDepth !== 8 || colourType !== 2) {
  throw new Error(
    `entry.png is bit depth ${bitDepth} colour type ${colourType}, not 8-bit RGB`,
  );
}
// The file must end with a whole IEND chunk (12 bytes: zero length,
// "IEND", the standard CRC): a truncated PNG is not a whole image.
if (bytes.length < 12) {
  throw new Error("entry.png is too short to hold an IEND chunk");
}
const iendLength = bytes.readUInt32BE(bytes.length - 12);
const iendType = bytes.subarray(bytes.length - 8, bytes.length - 4).toString("ascii");
const iendCrc = bytes.readUInt32BE(bytes.length - 4);
if (iendLength !== 0 || iendType !== "IEND" || iendCrc !== 0xae426082) {
  throw new Error("entry.png does not end with a valid IEND chunk");
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, bytes);
// Read the output back and confirm it is byte-identical to the source.
const written = readFileSync(out);
if (!written.equals(bytes)) {
  throw new Error("output does not match entry.png after writing");
}
console.log(
  `OK ${out} (${bytes.length} bytes, ${width}x${height}, copied from entry.png)`,
);
