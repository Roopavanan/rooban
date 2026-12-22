/**
 * Compress every .glb/.gltf in models-src/ → public/models/<name>.glb
 * using gltf-transform: dedupe, prune, weld, simplify-free resize of
 * textures to ≤1024px, WebP textures and Meshopt geometry compression.
 * Then prints the total 3D payload (budget: 4 MB).
 *
 * Usage: put downloaded models in rvn-studio/models-src/ and run `npm run models`
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync, mkdirSync, existsSync } from 'node:fs';
import { join, parse } from 'node:path';

const SRC = 'models-src';
const OUT = 'public/models';
const BUDGET = 4 * 1024 * 1024;
mkdirSync(OUT, { recursive: true });
if (!existsSync(SRC)) {
  console.log(`Create ${SRC}/ and drop your downloaded .glb/.gltf files in it.`);
  process.exit(0);
}
const cli = join('node_modules', '@gltf-transform', 'cli', 'bin', 'cli.js');

for (const f of readdirSync(SRC)) {
  if (!/\.(glb|gltf)$/i.test(f)) continue;
  const out = join(OUT, parse(f).name + '.glb');
  console.log(`→ ${f}`);
  execFileSync(
    process.execPath,
    [cli, 'optimize', join(SRC, f), out, '--compress', 'meshopt', '--texture-compress', 'webp', '--texture-size', '1024', '--simplify', 'false'],
    { stdio: 'inherit' },
  );
}

let total = 0;
for (const f of readdirSync(OUT)) {
  if (!/\.glb$/i.test(f)) continue;
  const s = statSync(join(OUT, f)).size;
  total += s;
  console.log(`${f.padEnd(28)} ${(s / 1024).toFixed(0).padStart(6)} KB`);
}
console.log(`Total 3D payload: ${(total / 1024 / 1024).toFixed(2)} MB ${total > BUDGET ? '⚠ over the 4 MB budget' : '✓ under 4 MB'}`);
