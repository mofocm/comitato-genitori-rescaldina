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
  // Il testo sulla fascia corallo non segue il tema: in scuro farebbe 4,28:1.
  assert.match(css, /--color-on-coral/);
});

test("ogni voce di menu è fra le rotte esportate", async () => {
  const { navigation } = await import("../config/navigation.ts");
  // Si legge l'elenco vero dello script: l'esportazione non scopre le rotte da
  // sola, e una voce di menu senza rotta produce un collegamento a un 404.
  const script = await readFile(join(root, "scripts/export-static.mjs"), "utf8");
  const exported = [...script.matchAll(/\{\s*path:\s*"([^"]+)"/g)].map((m) => m[1]);

  for (const link of navigation) {
    if (!link.href.startsWith("/")) continue;
    assert.ok(
      exported.includes(link.href),
      `La voce "${link.label}" punta a ${link.href}, che non è nell'array pages di scripts/export-static.mjs.`,
    );
  }
});
