/**
 * Resize + convert project screenshots to public/projects/<slug>.webp (1280×800, top-anchored).
 * Usage: npm run images            (uses the map below)
 *        node scripts/prepare-images.mjs <input> <slug>
 */
import sharp from 'sharp';
import { mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const SITE = resolve('..', 'public'); // the rooban.info Next.js public folder
const map = {
  'sri-ayurvedic-vaidya-mitra': `${SITE}/projects/sriayurvedic/homepage.webp`,
  'yuvabe-studios': `${SITE}/projects/yuvabe-studios/home.webp`,
  aneeras: `${SITE}/projectimg/aneeras.png`,
  tripknot: `${SITE}/projects/tripknot/website.webp`,
  propcodehub: `${SITE}/projects/propcodehub/hero.webp`,
  yuvanext: `${SITE}/projectimg/yuvanext.png`,
};

const [, , input, slug] = process.argv;
const jobs = input && slug ? { [slug]: resolve(input) } : map;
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
