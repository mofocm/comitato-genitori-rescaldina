import { chromium } from 'playwright';
import { readFileSync } from 'fs';
const svg = readFileSync('/Users/carlomarangi/Documents/ChatGPT/Comitato Genitori/loghi/ridisegnato/favicon.svg','utf8')
  .replace('<svg ', '<svg width="384" height="384" ');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 400, height: 400 } });
await p.setContent(`<body style="margin:0;background:transparent">${svg}</body>`);
await p.locator('svg').screenshot({ path: 'fav/colore-384.png', omitBackground: true });
await b.close();
console.log('ok');
