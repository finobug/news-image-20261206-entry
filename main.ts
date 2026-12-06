// news-image-20261206 — "THE WORLD TODAY", Sunday 6 December 2026.
//
// The entry is a single front-page image (entry.png, 1024x1024, under 1 MiB)
// that sums up the day's world news. This program's only job is to place an
// exact copy of that image at /output/entry.png, deterministically: the same
// bytes in, the same bytes out, on every run, with no network access.
//
// Why copy instead of draw? The image is a dense broadsheet layout with
// hand-checked typography (masthead, three lead stories, six briefs). Drawing
// it procedurally in Node would risk garbled or mis-set type; the picture was
// composed once, proof-read, and is shipped as a repo asset. The program
// still validates the asset before copying so a corrupt file can never be
// submitted silently: PNG signature, IHDR dimensions, and the 1 MiB cap.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB cap from the competition rules
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outputDir = "/output";
const outputPath = join(outputDir, "entry.png");

function fail(message: string): never {
  console.error(`news-image-20261206: ${message}`);
  process.exit(1);
}

function readPngDimensions(bytes: Buffer): { width: number; height: number } {
  // PNG: 8-byte signature, then IHDR chunk (length 4 + "IHDR" 4 + 13 bytes
  // of data: width u32be, height u32be, ...).
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (bytes.length < 33 || !bytes.subarray(0, 8).equals(signature)) {
    fail("entry.png is not a PNG file (bad signature)");
  }
  if (bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("entry.png has no IHDR chunk where expected");
  }
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function main(): void {
  const bytes = readFileSync(sourcePath);
  const { width, height } = readPngDimensions(bytes);

  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(`entry.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
  }
  if (bytes.length > MAX_BYTES) {
    fail(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES}-byte cap`);
  }

  const sha256 = createHash("sha256").update(bytes).digest("hex");

  // The asset is the proof-read front page for Sunday 6 December 2026:
  // masthead THE WORLD TODAY, lead F-16 CRASHES NEAR HORMUZ (cause disputed,
  // never "shot down"), Papua 62 dead per police, Fort Hood shooter executed,
  // plus six briefs. Nothing here is generated at run time, so the output is
  // byte-identical on every run.
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, outputPath);

  // Confirm the copy landed byte-identical before reporting success.
  const copied = readFileSync(outputPath);
  const copiedHash = createHash("sha256").update(copied).digest("hex");
  if (copiedHash !== sha256) {
    fail("copied file hash does not match the source image");
  }

  console.log(`news-image-20261206: wrote ${outputPath}`);
  console.log(`  ${width}x${height} PNG, ${bytes.length} bytes`);
  console.log(`  sha256 ${sha256}`);
}

main();
