/**
 * Builds public/og-image.jpg (1200×630): room render + monogram + headline.
 * Replace scripts/og-bg.jpg with a fresh screenshot of the overview, then `npm run og`.
 */
import sharp from 'sharp';
import { site, owner, hero } from '../src/content.js';

const W = 1200;
const H = 630;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const words = hero.headline.split(' ');
const lines = [];
let cur = '';
for (const w of words) {
  if ((cur + ' ' + w).trim().length > 24) {
    lines.push(cur.trim());
    cur = w;
  } else cur += ' ' + w;
}
lines.push(cur.trim());

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#05070e" stop-opacity=".95"/><stop offset=".55" stop-color="#05070e" stop-opacity=".55"/><stop offset="1" stop-color="#05070e" stop-opacity="0"/></linearGradient>
    <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#c9ced8"/><stop offset=".62" stop-color="#7d8698"/><stop offset="1" stop-color="#e6e9ef"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#fade)"/>
  <text x="64" y="104" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="64" fill="url(#silver)" letter-spacing="2">${esc(owner.monogram)}</text>
  <text x="66" y="136" font-family="Arial, sans-serif" font-weight="700" font-size="15" fill="#a3acc2" letter-spacing="3">${esc(owner.tagline.toUpperCase())}</text>
  ${lines.map((l, i) => `<text x="64" y="${270 + i * 62}" font-family="Georgia, serif" font-size="54" fill="#eef1f8">${esc(l)}</text>`).join('')}
  <rect x="64" y="${270 + lines.length * 62 - 10}" width="300" height="52" rx="26" fill="#25d366"/>
  <text x="214" y="${270 + lines.length * 62 + 23}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="20" fill="#04220f">Free audit on WhatsApp</text>
  <text x="64" y="${H - 44}" font-family="Arial, sans-serif" font-weight="700" font-size="18" fill="#a3acc2">${esc(site.url.replace(/^https?:\/\//, ''))} · ${esc(owner.city)}, India</text>
</svg>`;

await sharp('scripts/og-bg.jpg')
  .resize(W, H, { fit: 'cover', position: 'right' })
  .composite([{ input: Buffer.from(svg) }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og-image.jpg');
console.log('public/og-image.jpg written');
