import { chromium } from 'playwright';
import { readFileSync } from 'fs';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 660, height: 660 } });
for (let i = 0; i < 3; i++) {
  const svg = readFileSync(`fav/shape${i}.svg`, 'utf8');
  await p.setContent(`<body style="margin:0">${svg}</body>`);
  await p.locator('svg').screenshot({ path: `fav/shape${i}.png` });
}
await b.close();
console.log('ok');
