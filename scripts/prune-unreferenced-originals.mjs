// Astro emits the original .jpg source of each optimized image into dist/_astro
// even when only the .webp variants are referenced. Delete any emitted .jpg that
// no built file references, so deploys carry only what the page serves.
import { readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;
const astroDir = join(dist, '_astro');

const referenced = new Set();
for (const entry of readdirSync(dist, { recursive: true })) {
  const path = join(dist, entry);
  if (statSync(path).isFile() && /\.(html|css|js|xml|txt)$/.test(entry)) {
    const body = readFileSync(path, 'utf8');
    for (const match of body.matchAll(/\/_astro\/([^"'()\s]+\.jpg)/g)) referenced.add(match[1]);
  }
}

let pruned = 0;
for (const file of readdirSync(astroDir)) {
  if (file.endsWith('.jpg') && !referenced.has(file)) {
    rmSync(join(astroDir, file));
    pruned++;
  }
}
console.log(`pruned ${pruned} unreferenced original(s)`);
