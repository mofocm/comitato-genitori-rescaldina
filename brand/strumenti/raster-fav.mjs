// 3/4 — rasterizza la favicon a colori, da cui si ricavano le tessere 32 e 48 px.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'fs';

const SRC = new URL('../loghi/ridisegnato/favicon.svg', import.meta.url);
const svg = readFileSync(SRC, 'utf8').replace('<svg ', '<svg width="384" height="384" ');

mkdirSync('fav', { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 400, height: 400 } });
await p.setContent(`<body style="margin:0;background:transparent">${svg}</body>`);
await p.locator('svg').screenshot({ path: 'fav/colore-384.png', omitBackground: true });
await b.close();
console.log('fav/colore-384.png scritto');
