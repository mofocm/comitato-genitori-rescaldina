// 1/3 — estrae i tre tracciati del marchio e li rasterizza separatamente.
// Separati e non uniti: erodere l'unione non allargherebbe le distanze fra le forme.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'fs';

const SRC = new URL('../loghi/ridisegnato/marchio.svg', import.meta.url);
const src = readFileSync(SRC, 'utf8');
const paths = [...src.matchAll(/<path[^>]*fill="(#[0-9A-Fa-f]{6})"[^>]*\sd="([^"]+)"/g)];
if (paths.length !== 3) throw new Error(`attesi 3 tracciati, trovati ${paths.length}`);

mkdirSync('fav', { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 660, height: 660 } });
for (const [i, [, , d]] of paths.entries()) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="640" height="640">`
    + `<rect width="1000" height="1000" fill="#000"/>`
    + `<path fill="#fff" fill-rule="evenodd" d="${d}"/></svg>`;
  writeFileSync(`fav/shape${i}.svg`, svg);
  await p.setContent(`<body style="margin:0">${svg}</body>`);
  await p.locator('svg').screenshot({ path: `fav/shape${i}.png` });
}
await b.close();
console.log(`fav/shape0..2.png scritti (${paths.map(m => m[1]).join(' ')})`);
