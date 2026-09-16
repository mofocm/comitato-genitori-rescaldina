// L'elenco delle rotte pubblicate, in un posto solo.
//
// Stava dentro export-static.mjs. Ne e uscito quando la sitemap ha smesso di
// essere un file scritto a mano: due elenchi separati sarebbero rimasti
// allineati per qualche settimana, poi una pagina nuova sarebbe entrata in uno
// e non nell'altro. Non e un'ipotesi - era gia successo: la sitemap dichiarava
// due pagine su otto.
//
// Ora l'esportazione e la sitemap leggono di qui, e un test le confronta.

import { siteConfig } from "../config/site.ts";

// Ogni voce diventa un file nel pacchetto pubblicato. Una pagina nuova va
// aggiunta qui: l'esportazione non scopre le rotte da sola.
export const staticPages = [
  { path: "/", file: "index.html" },
  { path: "/comitato/", file: "comitato/index.html" },
  { path: "/appuntamenti/", file: "appuntamenti/index.html" },
  { path: "/documenti/", file: "documenti/index.html" },
  { path: "/unisciti/", file: "unisciti/index.html" },
  { path: "/aggiornamenti/", file: "aggiornamenti/index.html" },
  { path: "/regole-community/", file: "regole-community/index.html" },
  { path: "/privacy/", file: "privacy/index.html" },
  // Non e una pagina raggiungibile: e il documento che l'hosting serve quando
  // una rotta non esiste. Fuori dalla sitemap, per questo porta indexable.
  { path: "/404-esportazione", file: "404.html", expectStatus: 404, indexable: false },
  // Come la 404: la serve l'hosting, con stato 503, finche il sito e in
  // costruzione (siteConfig.inCostruzione). Non va nella sitemap.
  { path: "/in-costruzione/", file: "costruzione.html", indexable: false },
];

/**
 * Le rotte da esportare, comprese quelle che dipendono dal contenuto.
 *
 * Le pagine di dettaglio degli aggiornamenti non si possono scrivere a mano:
 * esistono solo se qualcosa e stato pubblicato. Vengono dalla stessa fonte
 * che le pagine leggono, cosi un collegamento dell'archivio non puo puntare a
 * una pagina che nessuno ha esportato.
 */
export async function allPages() {
  const { updateRoutes } = await import("../content/site-content.ts");
  const updates = (await updateRoutes()).map((routeId) => ({
    path: `/aggiornamenti/${routeId}/`,
    file: `aggiornamenti/${routeId}/index.html`,
  }));
  return [...staticPages, ...updates];
}

/**
 * La sitemap, dalle stesse rotte che vengono esportate.
 *
 * Nessuna seconda fonte di URL: quello che non e nell'elenco non e nel
 * pacchetto, e quindi non deve essere dichiarato ai motori.
 */
export function buildSitemap(pages, origin = siteConfig.url) {
  const locations = pages
    .filter((page) => page.indexable !== false)
    .map((page) => `  <url>\n    <loc>${origin}${page.path}</loc>\n  </url>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locations}
</urlset>
`;
}
