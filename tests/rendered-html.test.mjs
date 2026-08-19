// Test sull'HTML realmente prodotto dalla build.
// Non verificano l'estetica: verificano che il sito non dica cose false
// e che non prometta destinazioni che non esistono.
//
// Eseguire con: npm test  (richiede Node 22.13+, vedi .nvmrc)

import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.TEST_PORT ?? 3123);

let server;
let html;
let privacyHtml;
let notFoundHtml;

before(async () => {
  // vinext produce un worker SSR, non HTML statico: la pagina va chiesta al server.
  server = spawn("npx", ["vinext", "start", "--port", String(PORT)], {
    cwd: root,
    stdio: "ignore",
    env: { ...process.env, WRANGLER_LOG_PATH: ".wrangler/wrangler.log" },
  });

  const deadline = Date.now() + 60_000;
  for (;;) {
    try {
      const res = await fetch(`http://localhost:${PORT}/`);
      if (res.ok) {
        html = await res.text();
        const privacy = await fetch(`http://localhost:${PORT}/privacy/`);
        assert.ok(privacy.ok, "La pagina privacy non risponde.");
        privacyHtml = await privacy.text();
        const notFound = await fetch(`http://localhost:${PORT}/rotta-inesistente`);
        assert.equal(notFound.status, 404, "Una rotta inesistente non risponde 404.");
        notFoundHtml = await notFound.text();
        return;
      }
    } catch {
      // il server non è ancora pronto
    }
    if (Date.now() > deadline) {
      throw new Error(
        `Il server non ha risposto sulla porta ${PORT} entro 60 secondi. Eseguire prima "npm run build".`,
      );
    }
    await new Promise((r) => setTimeout(r, 500));
  }
});

after(() => {
  server?.kill();
});

function renderedHtml() {
  return html;
}

test("la pagina si presenta come il Comitato, non come lo starter", () => {
  const html = renderedHtml();
  assert.match(html, /<title>[^<]*Comitato Genitori Rescaldina[^<]*<\/title>/);
  assert.doesNotMatch(html, /Starter Project|site is taking shape/i);
});

test("la lingua dichiarata è l'italiano", () => {
  const html = renderedHtml();
  assert.match(html, /<html[^>]+lang="it"/);
});

test("nessuna ancora interna punta a una destinazione inesistente", () => {
  const html = renderedHtml();

  const ids = new Set(
    [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]),
  );
  const anchors = new Set(
    [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]),
  );

  const dead = [...anchors].filter((a) => !ids.has(a));
  assert.deepEqual(
    dead,
    [],
    `Ancore senza destinazione: ${dead.map((d) => "#" + d).join(", ")}`,
  );
});

test("l'anteprima social è completa e usa URL assoluti", () => {
  const html = renderedHtml();

  for (const prop of ["og:title", "og:description", "og:image", "og:url"]) {
    assert.match(
      html,
      new RegExp(`property="${prop}"`),
      `Manca il tag ${prop}: il link condiviso su WhatsApp arriverebbe senza anteprima.`,
    );
  }

  const image = html.match(/property="og:image"\s+content="([^"]+)"/);
  assert.ok(image, "og:image presente ma senza contenuto");
  assert.match(
    image[1],
    /^https?:\/\//,
    "og:image deve essere un URL assoluto, altrimenti l'anteprima resta vuota",
  );
  assert.doesNotMatch(
    image[1],
    /\.svg$/i,
    "og:image non può essere un SVG: WhatsApp non lo renderizza",
  );
});

test("i due regolamenti approvati sono PDF scaricabili, il protocollo resta in lavorazione", async () => {
  const html = renderedHtml();

  const pdfLinks = [...html.matchAll(/href="([^"]+\.pdf)"/gi)].map((m) => m[1]);
  assert.deepEqual(pdfLinks, [
    "/documenti/regolamento-comitato-genitori-rescaldina.pdf",
    "/documenti/regolamento-comitato-genitori-istituto.pdf",
  ]);
  assert.equal((html.match(/>Approvato</g) ?? []).length, 2);
  assert.match(html, /Protocollo d.intesa con il Comune/);
  assert.equal((html.match(/>In lavorazione</g) ?? []).length, 1);

  for (const href of pdfLinks) {
    const response = await fetch(`http://localhost:${PORT}${href}`);
    assert.ok(response.ok, `${href} non è scaricabile.`);
    const signature = new TextDecoder().decode((await response.arrayBuffer()).slice(0, 5));
    assert.equal(signature, "%PDF-", `${href} non contiene un PDF valido.`);
  }
});

test("dominio, recapito e informativa privacy sono pubblicati", () => {
  const html = renderedHtml();
  assert.match(html, /https:\/\/comitatogenitorirescaldina\.it\/anteprima-social\.png/);
  assert.match(html, /mailto:info@comitatogenitorirescaldina\.it/);
  assert.match(html, /href="\/privacy\/"/);
  assert.match(privacyHtml, /rel="canonical" href="[^"]*\/privacy\/"/);
  assert.match(privacyHtml, /Presidente pro tempore del Comitato Genitori Rescaldina/);
  assert.match(privacyHtml, /non utilizza cookie di profilazione/);
});

test("la Community WhatsApp non viene presentata come già disponibile", () => {
  const html = renderedHtml();
  assert.match(html, /Community WhatsApp — prossimamente/);
  assert.doesNotMatch(html, /href="https:\/\/(chat\.)?whatsapp\.com/i);
});

test("non vengono annunciate comunicazioni o date non confermate", () => {
  const html = renderedHtml();
  assert.match(
    html,
    /Nessuna comunicazione pubblicata al momento/,
    "Lo stato vuoto delle comunicazioni è stato rimosso senza che ci siano comunicazioni reali.",
  );
});

test("header e footer restano fuori da main", () => {
  const html = renderedHtml();
  const header = html.indexOf("</header>");
  const main = html.indexOf("<main");
  const mainEnd = html.indexOf("</main>");
  const footer = html.indexOf("<footer");

  assert.ok(header !== -1 && main !== -1 && footer !== -1, "Manca uno fra header, main e footer.");
  assert.ok(
    header < main,
    "L'header è finito dentro main: perde il ruolo landmark banner.",
  );
  assert.ok(
    mainEnd < footer,
    "Il footer è finito dentro main: perde il ruolo landmark contentinfo.",
  );
  assert.equal(
    html.match(/<main[\s>]/g)?.length,
    1,
    "C'è più di un elemento main.",
  );
});

test("la partecipazione libera è attribuita ai Comitati di Istituto", () => {
  const html = renderedHtml();
  assert.match(html, /Alle riunioni dei Comitati di Istituto può partecipare qualsiasi genitore/);
  assert.match(html, /Alle riunioni del Comitato Genitori Rescaldina partecipano i suoi dodici componenti/);
  assert.doesNotMatch(
    html,
    /Alle riunioni può partecipare qualsiasi genitore/,
    "La partecipazione libera è tornata a essere attribuita indistintamente anche al coordinamento.",
  );
});

test("non introduce una regola non approvata sui casi individuali", () => {
  const html = renderedHtml();
  assert.doesNotMatch(html, /non interviene nella gestione dei singoli casi/i);
  assert.match(html, /può raccogliere difficoltà, esigenze e problematiche emerse nel contesto scolastico/i);
});

test("le priorità non fingono di essere proposte inviabili", () => {
  const html = renderedHtml();
  const topics = html.match(/<div class="topics-list">([\s\S]*?)<\/section>/)?.[1];

  assert.ok(topics, "La sezione delle priorità non è stata trovata.");
  assert.doesNotMatch(html, /aria-label="Proponi un tema su:/);
  assert.doesNotMatch(topics, /<a\s/);
});

test("la pagina 404 è quella del Comitato e non chiede di essere indicizzata", () => {
  assert.match(notFoundHtml, /Pagina non trovata \| Comitato Genitori Rescaldina/);
  assert.match(notFoundHtml, /Questa pagina/);
  assert.match(notFoundHtml, /name="robots" content="[^"]*noindex/);
  // Deve offrire una via d'uscita, non solo dire che la pagina non c'è.
  assert.match(notFoundHtml, /href="\/#documenti"/);
});

test("i residui dello starter non vengono più pubblicati", async () => {
  for (const asset of ["/file.svg", "/globe.svg", "/window.svg"]) {
    const response = await fetch(`http://localhost:${PORT}${asset}`);
    assert.equal(response.status, 404, `${asset} è tornato fra gli asset pubblici.`);
  }
});
