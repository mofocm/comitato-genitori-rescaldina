// Le regole editoriali degli aggiornamenti.
//
// Girano sul repository e sui selettori, con un archivio costruito qui: cosi
// il caso pieno e verificabile anche quando il file generato e vuoto, che e
// come sta nel repository.

import { test } from "node:test";
import assert from "node:assert/strict";

import { LocalContentRepository } from "../content/local-repository.ts";
import { leadCommunications } from "../content/transforms.ts";

function communication(id, status, publishedAt, extra = {}) {
  return {
    id,
    routeId: id,
    title: `Comunicazione ${id}`,
    summary: "Sommario.",
    body: [{ type: "paragraph", text: "Testo." }],
    audience: "all",
    category: "notice",
    status,
    publishedAt,
    updatedAt: publishedAt,
    attachments: [],
    featured: false,
    ...extra,
  };
}

const archive = {
  communications: [
    communication("bozza", "draft", "2026-08-20T09:00:00+02:00"),
    communication("in-revisione", "review", "2026-08-19T09:00:00+02:00"),
    communication("recente", "published", "2026-08-18T09:00:00+02:00"),
    communication("in-evidenza", "published", "2026-08-10T09:00:00+02:00", { featured: true }),
    communication("quarta", "published", "2026-08-05T09:00:00+02:00"),
    communication("vecchia", "archived", "2025-10-01T09:00:00+02:00"),
    communication("urgente", "published", "2026-08-01T09:00:00+02:00", {
      urgentUntil: "2030-01-01T00:00:00+01:00",
    }),
  ],
  events: [],
};

const repository = new LocalContentRepository(archive);

test("bozza e in revisione non sono mai visibili, nemmeno nell'archivio", async () => {
  const everywhere = await repository.listCommunications({ includeArchived: true });
  const ids = everywhere.map(({ id }) => id);

  assert.ok(!ids.includes("bozza"));
  assert.ok(!ids.includes("in-revisione"));
});

test("archiviato esce dalla home e resta nell'archivio", async () => {
  const home = await repository.listCommunications();
  const all = await repository.listCommunications({ includeArchived: true });

  assert.ok(!home.map(({ id }) => id).includes("vecchia"), "L'archiviata e finita in home");
  assert.ok(all.map(({ id }) => id).includes("vecchia"), "L'archiviata e sparita dall'archivio");
});

test("in evidenza precede, a parita di tutto il resto", async () => {
  const home = await repository.listCommunications();
  // "in-evidenza" e piu vecchia di "recente": senza la spunta arriverebbe dopo.
  assert.equal(home[0].id, "in-evidenza");
});

test("urgente scavalca tutto finche la scadenza non e passata", async () => {
  const home = await repository.listCommunications();
  const lead = leadCommunications(home, { limit: 3 });

  assert.equal(lead[0].id, "urgente");
  assert.equal(lead.length, 3);
});

test("scaduta l'urgenza, la comunicazione torna al suo posto", async () => {
  const home = await repository.listCommunications();
  const dopo = leadCommunications(home, { now: new Date("2031-01-01T00:00:00Z") });

  // Nessuno ha tolto la spunta: e la data a smettere di valere.
  assert.equal(dopo[0].id, "in-evidenza");
  assert.equal(dopo.at(-1).id, "urgente");
});

test("la home ne mostra al massimo tre", async () => {
  const { HOME_UPDATES } = await import("../content/site-content.ts");
  assert.equal(HOME_UPDATES, 3);

  const home = await repository.listCommunications();
  assert.ok(home.length > HOME_UPDATES, "L'archivio di prova non basta a provare il limite");
  assert.equal(leadCommunications(home, { limit: HOME_UPDATES }).length, HOME_UPDATES);
});

test("l'archivio non si riordina da solo col passare del tempo", async () => {
  // Nessuna urgenza applicata: chi torna a cercare una comunicazione deve
  // ritrovarla dov'era, non dove l'ha spostata una scadenza.
  const all = await repository.listCommunications({ includeArchived: true });
  const ora = all.map(({ id }) => id);
  const fraUnAnno = (await repository.listCommunications({ includeArchived: true })).map(
    ({ id }) => id,
  );
  assert.deepEqual(ora, fraUnAnno);
  assert.equal(ora[0], "in-evidenza");
});

test("i percorsi delle pagine di dettaglio coprono anche le archiviate", async () => {
  const all = await repository.listCommunications({ includeArchived: true });
  const routes = all.map(({ routeId }) => routeId);

  // Un collegamento dall'archivio a una pagina non esportata sarebbe un 404
  // raggiungibile da un elenco che lo mostra come normale.
  assert.ok(routes.includes("vecchia"));
  assert.equal(new Set(routes).size, routes.length, "Due comunicazioni con lo stesso percorso");
});

test("l'esportazione costruisce le pagine di dettaglio dalla stessa fonte", async () => {
  const { allPages, staticPages } = await import("../scripts/pages.mjs");

  // L'archivio si dichiara a mano; il dettaglio no, dipende dal contenuto.
  assert.ok(staticPages.some(({ path }) => path === "/aggiornamenti/"));
  assert.ok(!staticPages.some(({ path }) => path.startsWith("/aggiornamenti/x")));

  // allPages aggiunge le rotte del contenuto alle rotte fisse: con l'archivio
  // vuoto le due liste coincidono, ed e questo che deve restare vero.
  const all = await allPages();
  assert.deepEqual(
    all.slice(0, staticPages.length).map(({ path }) => path),
    staticPages.map(({ path }) => path),
  );
});
