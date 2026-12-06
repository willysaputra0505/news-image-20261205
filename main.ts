// news-image-20261205 — entry program (v6).
//
// Writes the front-page image of Saturday 5 December 2026 to the output
// path (first argument, default /output/entry.png). The image is drawn by
// generate6.py and stored in this repo as entry.png; this program copies it
// byte for byte after checking it is a real PNG under the 1 MiB limit, so
// two runs always write the same bytes. v6: 45 -> 30 stories, consensus
// leads (Ukraine strikes / Fort Hood executed / Reko Diq siege ends),
// Fujian tunnel fire date-audited out (it started Friday 4 Dec), F-16
// claim, Bitcoin and MI6 out, three new scenes (pitch, f1, heat); the
// file-size check now also has a floor, so a blank or degenerate image
// cannot pass as a front page.
//
// Usage: node main.ts [output-path]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;
// A real 1024x1024 front page carries far more than a few kilobytes of
// image data: a file under this floor is a blank or degenerate image, not
// a front page, even if its header is well formed.
const MIN_BYTES = 50000;

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const out = process.argv[2] ?? "/output/entry.png";

const bytes = readFileSync(src);
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
if (bytes.length < MIN_BYTES) {
  throw new Error(
    `entry.png is only ${bytes.length} bytes, too small for a 1024x1024 front page`,
  );
}
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png does not start with the PNG magic bytes");
}
// The first chunk must be IHDR: a 4-byte length of 13 followed by the
// type "IHDR". Without this check, bytes 16-23 below would not be a
// size at all — a file with the magic but a different first chunk
// could smuggle in any dimensions.
const ihdrLength = bytes.readUInt32BE(8);
const ihdrType = bytes.subarray(12, 16).toString("ascii");
if (ihdrLength !== 13 || ihdrType !== "IHDR") {
  throw new Error(
    `entry.png first chunk is ${ihdrType} length ${ihdrLength}, not IHDR 13`,
  );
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
// CRC-32 (IEEE) over a byte range, the checksum PNG chunks carry: the
// IHDR chunk's stored CRC (bytes 29-32) must equal the CRC of its type
// ("IHDR") plus its 13 data bytes, or the header itself is corrupt.
const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf: Buffer, start: number, end: number): number {
  let c = 0xffffffff;
  for (let i = start; i < end; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
const ihdrCrcStored = bytes.readUInt32BE(29);
const ihdrCrcComputed = crc32(bytes, 12, 29);
if (ihdrCrcStored !== ihdrCrcComputed) {
  throw new Error(
    `entry.png IHDR CRC mismatch: stored ${ihdrCrcStored.toString(16)}, computed ${ihdrCrcComputed.toString(16)}`,
  );
}
// Walk the chunk chain from the end of IHDR (offset 33) and require at
// least one IDAT chunk before IEND: a PNG with no image data is a blank
// page, not a front page. Chunk layout: 4-byte length, 4-byte type,
// length bytes of data, 4-byte CRC.
let offset = 33;
let idatBytes = 0;
let sawIend = false;
while (offset + 8 <= bytes.length) {
  const len = bytes.readUInt32BE(offset);
  const type = bytes.subarray(offset + 4, offset + 8).toString("ascii");
  if (type === "IDAT") idatBytes += len;
  if (type === "IEND") {
    sawIend = true;
    break;
  }
  offset += 12 + len;
}
if (!sawIend || idatBytes === 0) {
  throw new Error("entry.png has no IDAT image data before IEND");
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
