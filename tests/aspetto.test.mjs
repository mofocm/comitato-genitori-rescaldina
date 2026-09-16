// Guardie sulle scelte della direzione visiva.
// Non verificano l'estetica: verificano che non si perdano per strada.

import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

async function builtCss() {
  const dir = join(root, "dist/client/_next/static/css");
  const files = await readdir(dir);
  const css = files.find((name) => name.endsWith(".css"));
  assert.ok(css, "Nessun CSS prodotto dalla build.");
  return readFile(join(dir, css), "utf8");
}

test("i due caratteri sono ospitati in proprio, nessuna richiesta a terzi", async () => {
  const css = await builtCss();

  assert.match(css, /\/fonts\/dm-sans-latin\.woff2/);
  assert.match(css, /\/fonts\/bricolage-latin\.woff2/);
  // Un @import a Google Fonts reintrodurrebbe una terza parte e con essa una
  // questione privacy che oggi il sito non ha.
  assert.doesNotMatch(css, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
});

test("il carattere dei titoli resta senza l'asse opsz", async () => {
  const file = join(root, "public/fonts/bricolage-latin.woff2");
  const { size } = await stat(file);

  // Con opsz pesava 76.868 B: 35,6 KB in piu per una regolazione ottica che a
  // queste misure non si vede. Se questo numero risale, e tornato dentro.
  assert.ok(size < 50_000, `Il carattere dei titoli pesa ${size} B, troppo per il solo asse dei pesi.`);
});

test("il tema scuro e definito per entrambi i modi", async () => {
  const css = await builtCss();

  // Chi non ha espresso una scelta vede il tema di sistema...
  assert.match(css, /prefers-color-scheme:\s*dark/);
  // ...e chi lo imposta a mano deve poter vincere sul sistema.
  // Il minificatore toglie le virgolette dagli attributi.
  assert.match(css, /\[data-theme=["']?dark["']?\]/);
  // Il testo sui pulsanti arancio non segue il tema: in scuro l'arancio resta
  // chiaro, e il testo chiaro del tema ci scenderebbe sotto soglia.
  assert.match(css, /--color-on-accent/);
});

test("ogni voce di menu è fra le rotte esportate", async () => {
  const { navigation } = await import("../config/navigation.ts");
  // Si legge l'elenco vero dello script: l'esportazione non scopre le rotte da
  // sola, e una voce di menu senza rotta produce un collegamento a un 404.
  const { staticPages } = await import("../scripts/pages.mjs");
  const exported = staticPages.map(({ path }) => path);

  for (const link of navigation) {
    if (!link.href.startsWith("/")) continue;
    assert.ok(
      exported.includes(link.href),
      `La voce "${link.label}" punta a ${link.href}, che non è in staticPages di scripts/pages.mjs.`,
    );
  }
});

test("la home apre con l'illustrazione a livelli, a misure dichiarate", async () => {
  const { readFile } = await import("node:fs/promises");
  const art = await readFile(new URL("../components/site/HeroArt.tsx", import.meta.url), "utf8");

  // Le due scene sono i livelli che scorrono: senza misure la pagina salta
  // quando arrivano.
  assert.match(art, /scena-scuola\.webp/);
  assert.match(art, /scena-genitori\.webp/);
  assert.equal((art.match(/width=\{\d+\}/g) ?? []).length, 2);
  // Un edificio che si inclina sembra storto.
  assert.match(art, /data-sway="0"/);
});

test("il logo resta leggibile anche sul fondo scuro", async () => {
  const { readFile } = await import("node:fs/promises");
  const css = await readFile(new URL("../styles/site.css", import.meta.url), "utf8");

  // Il contorno verde scuro sparisce sul fondo scuro: in testata passa alla
  // variante con il contorno color carta, nel piede (che in scuro e chiaro)
  // al contrario.
  assert.match(css, /data-theme="dark"\]\s*\.v3-head__mark\s*\{\s*content:\s*url\("\/logo-scuro\.svg"\)/);
  assert.match(css, /data-theme="dark"\]\s*\.v3-foot__mark\s*\{\s*content:\s*url\("\/logo\.svg"\)/);
  assert.match(css, /prefers-color-scheme:\s*dark\)\s*\{\s*:root:not\(\[data-theme="light"\]\)\s*\.v3-head__mark/);
});

test("il movimento si spegne da solo con la preferenza di sistema", async () => {
  const { readFile } = await import("node:fs/promises");
  const css = await readFile(new URL("../styles/site.css", import.meta.url), "utf8");

  // Chi ha chiesto meno movimento non deve trovare fasce appuntate ne livelli
  // che scorrono, anche prima che il JavaScript arrivi.
  assert.match(css, /prefers-reduced-motion:\s*reduce\)\s*\{\s*\[data-depth\]\s*\{\s*transform:\s*none !important;\s*\}\s*\.v3-main--stack > section\s*\{\s*position:\s*relative !important/);
});

test("il tema si puo scegliere, non solo subire", async () => {
  const { readFile } = await import("node:fs/promises");
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
  const toggle = await readFile(new URL("../app/ThemeToggle.tsx", import.meta.url), "utf8");

  // Lo script sta nella testata e non in un effetto: applicare il tema dopo
  // il primo disegno vuol dire un lampo bianco in faccia, di sera.
  assert.match(layout, /localStorage\.getItem\('tema'\)/);
  assert.match(layout, /setAttribute\('data-theme'/);

  // Tre stati: automatico e il valore di partenza, e deve restare possibile.
  assert.match(toggle, /"auto", "light", "dark"/);
});
