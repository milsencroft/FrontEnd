// Usage: node scripts/make-place-images.mjs <name> <landscape-original> <portrait-original>
// Writes public/places/<name>-d-<w>.{avif,webp} and <name>-m-<w>.{avif,webp}.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
const [name, desk, mob] = process.argv.slice(2);
if (!name || !desk || !mob) { console.error("Give a name, a landscape and a portrait original."); process.exit(1); }
const OUT = new URL("../public/places/", import.meta.url).pathname;
await mkdir(OUT, { recursive: true });
for (const [tag, file, widths] of [["d", desk, [1280, 1920, 2560]], ["m", mob, [640, 960, 1280]]]) {
  const meta = await sharp(file).metadata();
  for (const w of widths) {
    if (w > (meta.width ?? 0)) { console.warn(`skip ${tag}-${w}`); continue; }
    const img = () => sharp(file).rotate().resize({ width: w, withoutEnlargement: true });
    await img().avif({ quality: 55, effort: 6 }).toFile(`${OUT}${name}-${tag}-${w}.avif`);
    await img().webp({ quality: 78, effort: 6 }).toFile(`${OUT}${name}-${tag}-${w}.webp`);
  }
  console.log(tag, meta.width, "x", meta.height);
}
