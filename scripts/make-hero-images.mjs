// Usage: node scripts/make-hero-images.mjs <desktop-original> <mobile-original>
// Writes AVIF + WebP in the widths below to public/hero/ (hero-d-<w>.* and hero-m-<w>.*) and prints the sizes for lib/hero.ts.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const [desk, mob] = process.argv.slice(2);
if (!desk || !mob) { console.error("Give a landscape and a portrait original."); process.exit(1); }
const OUT = new URL("../public/hero/", import.meta.url).pathname;
await mkdir(OUT, { recursive: true });
const SETS = [["d", desk, [1280, 1920, 2560]], ["m", mob, [640, 960, 1280]]];
for (const [tag, file, widths] of SETS) {
  const meta = await sharp(file).metadata();
  for (const w of widths) {
    if (w > (meta.width ?? 0)) { console.warn(`skip ${tag}-${w}: original is only ${meta.width}px wide`); continue; }
    const img = () => sharp(file).rotate().resize({ width: w, withoutEnlargement: true });
    await img().avif({ quality: 55, effort: 6 }).toFile(`${OUT}hero-${tag}-${w}.avif`);
    await img().webp({ quality: 78, effort: 6 }).toFile(`${OUT}hero-${tag}-${w}.webp`);
    console.log(`hero-${tag}-${w}`, "ok");
  }
  console.log(tag, "original", meta.width, "x", meta.height);
}
