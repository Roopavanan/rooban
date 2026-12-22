/**
 * Reel card covers: any image (first frame / thumbnail) → public/reels/<name>.webp
 * (480 px wide, 9:16, ~75 quality).
 * Usage: node scripts/prepare-reel-covers.mjs <image> <name> [<image> <name> ...]
 * Then set poster: '/reels/<name>.webp' on the reel in src/content.js.
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const args = process.argv.slice(2);
if (!args.length || args.length % 2) {
  console.error('Usage: node scripts/prepare-reel-covers.mjs <image> <name> [...]');
  process.exit(1);
}
mkdirSync('public/reels', { recursive: true });
for (let i = 0; i < args.length; i += 2) {
  const out = `public/reels/${args[i + 1]}.webp`;
  const info = await sharp(args[i])
    .resize({ width: 480, height: 854, fit: 'cover', position: 'centre' })
    .webp({ quality: 75 })
    .toFile(out);
  console.log(out, `${info.width}×${info.height}`, `${(info.size / 1024).toFixed(0)} KB`);
}
