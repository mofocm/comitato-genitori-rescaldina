// La sitemap e l'elenco delle pagine esportate devono dire la stessa cosa.
//
// Prima non era cosi: public/sitemap.xml era scritto a mano e dichiarava due
// pagine su otto. Un elenco separato resta allineato per qualche settimana,
// poi una pagina nuova entra in uno e non nell'altro, e nessuno se ne accorge
// perche il sito funziona lo stesso: e solo invisibile.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { allPages, buildSitemap, staticPages } from "../scripts/pages.mjs";
import { siteConfig } from "../config/site.ts";

function locations(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

test("la sitemap contiene esattamente le pagine esportate, meno 404 e costruzione", async () => {
  const pages = await allPages();
  const found = locations(buildSitemap(pages));

  const expected = pages
    .filter((page) => page.indexable !== false)
    .map((page) => `${siteConfig.url}${page.path}`);

  assert.deepEqual(found, expected);
  assert.equal(found.length, pages.length - 2, "Solo la 404 e la pagina in costruzione devono restare fuori");
});

test("la 404 non viene dichiarata ai motori", async () => {
  const found = locations(buildSitemap(await allPages()));
  assert.ok(!found.some((loc) => loc.includes("404")));
});

test("le pagine di dettaglio entrano nella sitemap insieme alle altre", () => {
  // Con l'archivio vuoto non ce ne sono: il caso si prova costruendo le rotte
  // come le costruisce allPages, senza dipendere da cosa c'e in Notion oggi.
  const pages = [
    ...staticPages,
    { path: "/aggiornamenti/assemblea-di-novembre/", file: "aggiornamenti/assemblea-di-novembre/index.html" },
  ];
  const found = locations(buildSitemap(pages));

  assert.ok(found.includes(`${siteConfig.url}/aggiornamenti/assemblea-di-novembre/`));
});

test("ogni voce di navigazione e dichiarata nella sitemap", async () => {
  const { navigation } = await import("../config/navigation.ts");
  const found = locations(buildSitemap(await allPages()));

  for (const link of navigation) {
    if (!link.href.startsWith("/")) continue;
    assert.ok(
      found.includes(`${siteConfig.url}${link.href}`),
      `La voce "${link.label}" punta a ${link.href}, che non e nella sitemap.`,
    );
  }
});

test("gli URL sono assoluti e sul dominio del sito", async () => {
  for (const loc of locations(buildSitemap(await allPages()))) {
    assert.match(loc, /^https:\/\/comitatogenitorirescaldina\.it\//);
  }
});

test("non esiste piu una sitemap scritta a mano", async () => {
  // Una seconda fonte di URL e la ragione per cui la prima era falsa.
  const stale = await readFile(new URL("../public/sitemap.xml", import.meta.url)).then(
    () => true,
    () => false,
  );
  assert.equal(stale, false, "public/sitemap.xml e tornato: sarebbe la seconda fonte.");
});

test("robots continua a indicare la sitemap", async () => {
  const robots = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
  assert.match(robots, new RegExp(`Sitemap: ${siteConfig.url}/sitemap\\.xml`));
});
