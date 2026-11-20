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
let committeeHtml;
let communityHtml;
let agendaHtml;
let updatesHtml;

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
        const committee = await fetch(`http://localhost:${PORT}/comitato/`);
        assert.ok(committee.ok, "La pagina del Comitato non risponde.");
        committeeHtml = await committee.text();
        const community = await fetch(`http://localhost:${PORT}/regole-community/`);
        assert.ok(community.ok, "La pagina delle regole non risponde.");
        communityHtml = await community.text();
        const agenda = await fetch(`http://localhost:${PORT}/appuntamenti/`);
        assert.ok(agenda.ok, "La pagina degli appuntamenti non risponde.");
        agendaHtml = await agenda.text();
        const updates = await fetch(`http://localhost:${PORT}/aggiornamenti/`);
        assert.ok(updates.ok, "La pagina degli aggiornamenti non risponde.");
        updatesHtml = await updates.text();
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

test("i tre regolamenti sono PDF che si scaricano davvero", async () => {
  const html = renderedHtml();

  const pdfLinks = [...html.matchAll(/href="([^"]+\.pdf)"/gi)].map((m) => m[1]);
  assert.deepEqual(pdfLinks, [
    "/documenti/regolamento-comitato-genitori-rescaldina.pdf",
    "/documenti/regolamento-comitato-genitori-dante-alighieri-rescaldina.pdf",
    "/documenti/regolamento-comitato-genitori-manzoni-rescalda.pdf",
  ]);
  // Niente voci "in lavorazione": un documento che non esiste non si annuncia.
  assert.doesNotMatch(html, /In lavorazione|Prossimamente|prossimamente/);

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

test("la porta WhatsApp mostra una scelta per istituto quando è attiva", async () => {
  const { siteConfig } = await import("../config/site.ts");
  const html = renderedHtml();

  if (siteConfig.whatsapp.enabled) {
    const disclosures = html.match(/<details class="v3-whatsapp">([\s\S]*?)<\/details>/g);
    assert.equal(disclosures?.length, 1);
    const choices = disclosures[0].replaceAll("<!-- -->", "");
    assert.match(choices, /<summary[^>]*>Unisciti su WhatsApp<\/summary>/);
    for (const { name, town, href } of siteConfig.whatsapp.groups) {
      assert.ok(choices.includes(`href="${href}" rel="noreferrer">${name} · ${town}</a>`));
    }
    return;
  }

  // La griglia delle porte usa auto-fit: con la sola posta occupa tutta la
  // larghezza, senza riquadri in attesa e senza "prossimamente".
  assert.doesNotMatch(html, /href="https:\/\/(chat\.)?whatsapp\.com/i);
  assert.doesNotMatch(html, /Unisciti su WhatsApp/);
  assert.match(html, /Scrivi al Comitato/);
});

test("senza appuntamenti la pagina spiega la convocazione, non finge una cadenza", () => {
  const html = renderedHtml();

  assert.match(html, /Le convoca il Presidente quando serve/);
  // L'art. 7 non prevede periodicita: una cadenza inventata sarebbe falsa.
  assert.doesNotMatch(html, /una volta al mese|ogni mese|mensilmente/i);
  // Ma l'art. 6 fissa un minimo, e togliendo il mese era sparito anche quello:
  // e l'errore opposto, e altrettanto falso.
  assert.match(html, /almeno due volte per anno scolastico/);
  // E mai un riquadro che dichiara il vuoto.
  assert.doesNotMatch(html, /Nessun appuntamento|Nessuna data/i);
});

test("il riassunto dichiara di essere parziale e cede al testo integrale", () => {
  // Non elenca ogni divieto e non deve fingere di farlo: la nota sta alla
  // fine del riassunto, dove la legge anche chi non scorre fino in fondo.
  assert.match(communityHtml, /anche gli altri contenuti che non sono ammessi/);
  assert.match(communityHtml, /quello che vale se hai un dubbio/);
});

test("il riassunto della Community non allarga i divieti della fonte", () => {
  // La fonte vieta la propaganda politica, sindacale e confessionale. "Niente
  // politica" vieterebbe anche di parlare di una delibera comunale.
  assert.match(communityHtml, /propaganda politica, sindacale o religiosa/);
  assert.doesNotMatch(communityHtml, /Niente politica/);
  // E non ne omette: offensivi e discriminatori mancavano del tutto.
  assert.match(communityHtml, /offensivi o discriminatori/);
});

test("il riassunto non promette un servizio sui casi individuali", () => {
  // Le linee guida non prevedono che il Comitato indirizzi il singolo caso in
  // privato: prevedono che la difficolta si racconti in termini generali.
  assert.doesNotMatch(communityHtml, /scrivici in privato/i);
  assert.doesNotMatch(communityHtml, /a chi va portato/i);
  assert.match(communityHtml, /in termini generali/);
});

test("il testo integrale non pubblica i separatori del markdown", () => {
  // I ">" delle citazioni erano diventati paragrafi con dentro un solo segno.
  assert.doesNotMatch(communityHtml, /<p[^>]*>\s*&gt;\s*<\/p>/);
});

test("senza comunicazioni la home non mostra una sezione vuota", () => {
  const html = renderedHtml();

  // La sezione esiste solo se c'e qualcosa da dire. Un riquadro vuoto, o una
  // frase che dichiara l'assenza, fa sembrare il Comitato inattivo: e il
  // danno preciso che questa sezione doveva evitare.
  assert.doesNotMatch(html, /Le ultime dal Comitato/);
  assert.doesNotMatch(html, /id="aggiornamenti"/);
  assert.doesNotMatch(html, /Nessun aggiornamento|Nessuna comunicazione/i);
});

test("l'archivio vuoto dice dove sono le comunicazioni, non che non ce ne sono", () => {
  assert.match(updatesHtml, /gruppo Annunci/);
  assert.doesNotMatch(updatesHtml, /Nessun aggiornamento|Nessuna comunicazione/i);
});

test("comunicazioni e iniziative sono raggiungibili dalla navigazione principale", async () => {
  const { navigation } = await import("../config/navigation.ts");
  const html = renderedHtml();

  assert.ok(navigation.some(({ href, label }) => href === "/aggiornamenti/" && label === "Comunicazioni e iniziative"));
  assert.match(html, /<nav[^>]*>[\s\S]*?href="\/aggiornamenti\/"[\s\S]*?<\/nav>/);
  assert.match(updatesHtml, /<h1[^>]*>Comunicazioni e iniziative<\/h1>/);
});

test("nessun contenuto di prova arriva alle pagine", () => {
  // Nell'archivio Notion ci sono due record [PROVA] in stato Bozza. Devono
  // essere letti dall'API e fermati prima della trasformazione: qui si guarda
  // l'unica cosa che conta davvero, cioe l'HTML che finisce nel pacchetto.
  for (const page of [renderedHtml(), agendaHtml, committeeHtml, communityHtml, updatesHtml]) {
    assert.doesNotMatch(page, /\[PROVA\]/);
    assert.doesNotMatch(page, /\[FIXTURE\]/);
  }
});

test("l'indirizzo di posta si legge, non solo si clicca", () => {
  const html = renderedHtml();

  // Un mailto: apre il programma di posta del computer. Chi usa la webmail,
  // o chi non ne ha uno configurato, cliccando non vede succedere niente:
  // nemmeno un errore. L'indirizzo scritto per esteso si copia e funziona
  // sempre, e deve stare fuori dagli attributi, nel testo che si legge.
  const visible = html.replace(/<[^>]+>/g, " ");
  assert.match(visible, /info@comitatogenitorirescaldina\.it/);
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
  const html = committeeHtml;
  assert.match(
    html,
    /Alle riunioni del tuo istituto può venire ogni genitore/,
  );
  assert.match(html, /Sono dodici persone, e votano\s+tutte/);
  assert.doesNotMatch(
    html,
    /riunioni sono aperte a tutti i genitori dei due istituti/,
    "La partecipazione libera è tornata a essere attribuita anche al coordinamento.",
  );
});

test("non introduce una regola non approvata sui casi individuali", () => {
  const html = committeeHtml;
  // Il percorso docente -> rappresentante -> Dirigente non sta in nessun
  // regolamento ed era gia stato rimosso una volta.
  assert.doesNotMatch(html, /rappresentante di classe/i);
  assert.doesNotMatch(html, /non trattiamo i casi individuali/i);
  // Al suo posto vale la formula dei regolamenti.
  assert.match(html, /Non prendono il posto delle decisioni della scuola/i);
});


test("la pagina 404 è quella del Comitato e non chiede di essere indicizzata", () => {
  assert.match(notFoundHtml, /Pagina non trovata \| Comitato Genitori Rescaldina/);
  assert.match(notFoundHtml, /Questa pagina/);
  assert.match(notFoundHtml, /name="robots" content="[^"]*noindex/);
  // Deve offrire una via d'uscita, non solo dire che la pagina non c'è.
  assert.match(notFoundHtml, /href="\/documenti\/"/);
});

test("i residui dello starter non vengono più pubblicati", async () => {
  for (const asset of ["/file.svg", "/globe.svg", "/window.svg"]) {
    const response = await fetch(`http://localhost:${PORT}${asset}`);
    assert.equal(response.status, 404, `${asset} è tornato fra gli asset pubblici.`);
  }
});
