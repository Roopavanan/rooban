/**
 * Wall posters: public/wallposter/* (any size/format) → public/posters/<name>.webp
 * (max 1024 px, ~80 quality). Run: node scripts/prepare-posters.mjs
 */
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
import { parse } from 'node:path';

const SRC = 'public/wallposter';
const OUT = 'public/posters';
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(SRC)) {
  const out = `${OUT}/${parse(f).name}.webp`;
  const info = await sharp(`${SRC}/${f}`)
    .resize({ width: 1024, height: 1024, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  console.log(out, `${info.width}×${info.height}`, `${(info.size / 1024).toFixed(0)} KB`);
}
