/**
 * Resize + convert project screenshots to public/projects/<slug>.webp (1280×800, top-anchored).
 * Usage: node scripts/prepare-images.mjs <input-image> <slug>
 *   e.g. node scripts/prepare-images.mjs ~/Desktop/aneeras.png aneeras
 */
import sharp from 'sharp';
import { mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const [, , input, slug] = process.argv;
if (!input || !slug) {
  console.log('Usage: node scripts/prepare-images.mjs <input-image> <slug>');
  process.exit(1);
}
const jobs = { [slug]: resolve(input) };
mkdirSync('public/projects', { recursive: true });

for (const [s, file] of Object.entries(jobs)) {
  if (!existsSync(file)) {
    console.warn(`skip ${s}: ${file} not found`);
    continue;
  }
  const out = `public/projects/${s}.webp`;
  const info = await sharp(file).resize(1280, 800, { fit: 'cover', position: 'top' }).webp({ quality: 74, effort: 5 }).toFile(out);
  console.log(`${out}  ${(info.size / 1024).toFixed(0)} KB`);
}
