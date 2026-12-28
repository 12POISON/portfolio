// Late Edition photo pipeline: raw/stride/* photos -> Bayer 8x8 ordered 1-bit
// PNGs in public/d + manifest entries (merged into src/data/asset-manifest.json).
// Exception: portrait-id (hackathon floor) stays a real continuous-tone B/W
// photo — grayscale PNG + AVIF, no Bayer dither, no pixelated rendering.
// Run: node scripts/dither-stride.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import sharp from "sharp";

const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

// Crop boxes are in source pixels, applied before resize.
const JOBS = [
  { in: "raw/stride/portrait.png", name: "stride-portrait", w: 840, crop: { left: 0, top: 418, width: 941, height: 1254 }, gain: 1.05, bias: -6 },
  { in: "raw/stride/award.jpg", name: "stride-award", w: 1600, gain: 1.5, bias: -62 },
  // the WHO portrait slot keeps its legacy manifest key "portrait-id" (field kept);
  // real: true = continuous-tone grayscale, not dithered (owner's call)
  { in: "raw/stride/hackathon.jpg", name: "portrait-id", w: 1600, real: true },
  { in: "raw/stride/classroom.jpeg", name: "stride-classroom", w: 1280, gain: 1.2, bias: -24 },
];

mkdirSync("public/d", { recursive: true });
const manifestPath = "src/data/asset-manifest.json";
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};

for (const job of JOBS) {
  if (!existsSync(job.in)) {
    console.warn(`!! missing ${job.in} - skipped`);
    continue;
  }
  let img = sharp(job.in).rotate();
  if (job.crop) img = img.extract(job.crop);
  let pipe = img
    .resize({ width: job.w, withoutEnlargement: true })
    .greyscale()
    .normalise();

  if (job.real) {
    const tone = pipe.toColourspace("b-w");
    const png = await tone.clone().png({ compressionLevel: 9, effort: 10 }).toFile(`public/d/${job.name}.png`);
    const avif = await tone.clone().avif({ quality: 60, effort: 6 }).toFile(`public/d/${job.name}.avif`);
    manifest[job.name] = { width: png.width, height: png.height, png: png.size, avif: avif.size };
    console.log(
      `${job.name} (real B/W) ${png.width}x${png.height} - ${(png.size / 1024).toFixed(0)} KB png, ${(avif.size / 1024).toFixed(0)} KB avif`
    );
    continue;
  }

  if (job.gain || job.bias) pipe = pipe.linear(job.gain ?? 1, job.bias ?? 0);
  const { data, info } = await pipe
    .toColourspace("b-w")
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const bit = Buffer.alloc(width * height, 0, 1);
  for (let y = 0; y < height; y++) {
    const row = y % 8;
    for (let x = 0; x < width; x++) {
      const v = data[y * width * channels + x * channels];
      const t = (BAYER[row][x % 8] + 0.5) / 64;
      bit[y * width + x] = v / 255 > t ? 255 : 0;
    }
  }
  const png = await sharp(bit, { raw: { width, height, channels: 1 } })
    .png({ palette: true, colours: 2, compressionLevel: 9, effort: 10 })
    .toFile(`public/d/${job.name}.png`);
  const prev = manifest[job.name] ?? {};
  const next = { width, height, png: png.size };
  if (prev.avif && !(job.drop ?? []).includes("avif")) next.avif = prev.avif;
  manifest[job.name] = next;
  console.log(`${job.name}.png ${width}x${height} - ${(png.size / 1024).toFixed(0)} KB`);
}

writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log("manifest -> src/data/asset-manifest.json");
