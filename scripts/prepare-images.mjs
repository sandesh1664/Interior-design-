// Copies the master photography into public/images and derives the detail crops.
// Replace a file in assets-src/ (same name) and run `npm run images`.
import { copyFile, mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "assets-src";
const OUT = "public/images";

// name: [source, left, top, width, height] as fractions of the source frame
const crops = {
  "craft-board": ["lounge-warm", 0.55, 0.35, 0.45, 0.6],
  "detail-suite-wall": ["suite", 0.2, 0.05, 0.56, 0.62],
  "detail-suite-bed": ["suite", 0.14, 0.45, 0.56, 0.52],
  "detail-pendant-dome": ["family-dining", 0.28, 0, 0.44, 0.58],
  "detail-oval-table": ["family-dining", 0.2, 0.42, 0.6, 0.55],
  "detail-shelves": ["director", 0.4, 0.1, 0.44, 0.66],
  "detail-desk": ["director", 0.36, 0.45, 0.58, 0.55],
  "detail-screen": ["abudhabi", 0, 0, 0.24, 0.6],
  "detail-walnut": ["hero", 0.02, 0, 0.25, 0.68],
  "detail-travertine": ["hero", 0.28, 0, 0.3, 0.72],
  "detail-pool": ["hero", 0.64, 0.14, 0.3, 0.62],
  "detail-marble": ["kitchen", 0.18, 0.55, 0.42, 0.45],
  "detail-coffee": ["majlis", 0.34, 0.54, 0.32, 0.4],
  "detail-ceiling": ["majlis", 0.2, 0, 0.6, 0.46],
  "detail-fire": ["penthouse", 0, 0.38, 0.38, 0.62],
  "detail-leather": ["penthouse", 0.24, 0.55, 0.45, 0.44],
  "detail-door": ["exterior", 0.66, 0.1, 0.34, 0.82],
  "detail-ghaf": ["exterior", 0, 0.16, 0.38, 0.84],
  "detail-reception": ["office", 0.58, 0.44, 0.42, 0.56],
  "detail-ribbed": ["office", 0, 0.04, 0.34, 0.8],
  "detail-table": ["restaurant", 0, 0.6, 0.48, 0.4],
  "detail-vault": ["restaurant", 0.22, 0.02, 0.56, 0.62],
  "detail-pendant": ["dining", 0.08, 0.14, 0.86, 0.42],
  "detail-chairs": ["dining", 0, 0.54, 0.82, 0.46],
  "detail-lamp": ["bedroom", 0.42, 0.22, 0.58, 0.68],
  "detail-linen": ["bedroom", 0, 0.45, 0.66, 0.55],
};

await mkdir(OUT, { recursive: true });
for (const file of await readdir(SRC)) if (file !== "chair.jpg") await copyFile(`${SRC}/${file}`, `${OUT}/${file}`);

for (const [name, [src, x, y, w, h]] of Object.entries(crops)) {
  const input = `${SRC}/${src}.jpg`;
  const { width, height } = await sharp(input).metadata();
  await sharp(input)
    .modulate({ brightness: name === "detail-walnut" ? 1.7 : 1 })
    .extract({
      left: Math.round(x * width),
      top: Math.round(y * height),
      width: Math.floor(w * width),
      height: Math.floor(h * height),
    })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(`${OUT}/${name}.jpg`);
}
console.log("Images ready in", OUT);
