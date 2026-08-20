import assert from "node:assert/strict";
import test from "node:test";

import {
  communicationPage,
  databaseIds,
  eventPage,
  fakeClient,
  block,
  select,
  text,
  title,
} from "./notion-fixtures.mjs";

const { NotionContentRepository } = await import("../content/notion-repository.ts");

const allowFixtures = true;

function repository(client) {
  return new NotionContentRepository({ client, ...databaseIds, allowFixtures });
}

test("l'adattatore trasforma, valida e restituisce solo il pubblicabile", async () => {
  const client = fakeClient({
    communications: [
      communicationPage(),
      communicationPage({
        page: { id: "fixture-comunicazione-2" },
        properties: { Percorso: text("fixture-bozza"), Stato: select("Bozza") },
      }),
    ],
    events: [eventPage()],
    blocks: { "fixture-comunicazione-1": [block("paragraph", "Corpo fittizio.")] },
  });

  const repo = repository(client);

  assert.deepEqual(
    (await repo.listCommunications()).map(({ id }) => id),
    ["fixture-comunicazione-1"],
  );
  assert.deepEqual((await repo.listEvents()).map(({ id }) => id), ["fixture-appuntamento-1"]);
});

test("gli appuntamenti annullati arrivano fino ai componenti", async () => {
  const client = fakeClient({
    events: [
      eventPage(),
      eventPage({
        page: { id: "fixture-appuntamento-annullato" },
        properties: { Stato: select("Annullato") },
      }),
    ],
  });

  const events = await repository(client).listEvents();

  assert.deepEqual(events.map(({ id, status }) => [id, status]), [
    ["fixture-appuntamento-1", "published"],
    ["fixture-appuntamento-annullato", "cancelled"],
  ]);
});

test("l'ordinamento resta quello del repository locale, non uno parallelo", async () => {
  const { LocalContentRepository } = await import("../content/local-repository.ts");
  const { transformContentBundle } = await import("../content/transforms.ts");

  const pages = [
    communicationPage({
      page: { id: "fixture-vecchia" },
      properties: {
        Percorso: text("fixture-vecchia"),
        "In evidenza": { type: "checkbox", checkbox: false },
        "Pubblicato il": { type: "date", date: { start: "2026-08-01T09:00:00.000+02:00" } },
      },
    }),
    communicationPage(),
  ];

  const viaNotion = await repository(fakeClient({ communications: pages })).listCommunications();
  const viaLocal = await new LocalContentRepository(
    transformContentBundle({
      communications: pages.map((page) => ({ page, blocks: [] })),
      events: [],
    }),
    { allowFixtures },
  ).listCommunications();

  assert.deepEqual(viaNotion, viaLocal);
});

test("la paginazione viene percorsa fino in fondo", async () => {
  const communications = Array.from({ length: 7 }, (unused, index) =>
    communicationPage({
      page: { id: `fixture-comunicazione-${index}` },
      properties: { Percorso: text(`fixture-comunicazione-${index}`) },
    }),
  );
  const client = fakeClient({ communications, pageSize: 2 });

  const results = await repository(client).listCommunications();

  assert.equal(results.length, 7);
  // Quattro richieste per le sette comunicazioni (2+2+2+1) piu una per
  // l'archivio degli appuntamenti, vuoto ma comunque interrogato.
  assert.equal(client.calls.queryDatabase, 5);
});

test("Notion viene letto una volta sola anche con piu richieste", async () => {
  const client = fakeClient({ communications: [communicationPage()], events: [eventPage()] });
  const repo = repository(client);

  await Promise.all([repo.listCommunications(), repo.listEvents(), repo.listCommunications()]);
  await repo.listEvents();

  // Una chiamata per archivio, non una per richiesta: l'esportazione statica
  // interroga il server una volta per rotta.
  assert.equal(client.calls.queryDatabase, 2);
});

test("una lettura fallita non resta in cache", async () => {
  let attempts = 0;
  const client = {
    async queryDatabase(databaseId) {
      attempts += 1;
      if (attempts <= 2) throw new Error("rete assente");
      return { results: databaseId === databaseIds.communicationsDatabaseId ? [] : [], has_more: false };
    },
    async listBlockChildren() {
      return { results: [], has_more: false };
    },
  };
  const repo = repository(client);

  await assert.rejects(() => repo.listCommunications(), /rete assente/);
  assert.deepEqual(await repo.listCommunications(), []);
});

test("una risposta che promette altri risultati senza indicarli si ferma", async () => {
  const client = {
    async queryDatabase() {
      return { results: [], has_more: true, next_cursor: null };
    },
    async listBlockChildren() {
      return { results: [], has_more: false };
    },
  };

  await assert.rejects(
    () => repository(client).listCommunications(),
    /non indica da dove/,
  );
});

test("una paginazione che non finisce mai viene interrotta", async () => {
  const client = {
    async queryDatabase() {
      return { results: [], has_more: true, next_cursor: "sempre" };
    },
    async listBlockChildren() {
      return { results: [], has_more: false };
    },
  };

  await assert.rejects(() => repository(client).listCommunications(), /superate 50 pagine/);
});

test("i dati fittizi non passano senza un consenso esplicito", async () => {
  const client = fakeClient({ communications: [communicationPage()] });
  const repo = new NotionContentRepository({ client, ...databaseIds });

  await assert.rejects(() => repo.listCommunications(), /fixture/i);
});

test("una pagina malformata viene lasciata indietro, non trascina il sito", async () => {
  const client = fakeClient({
    communications: [
      communicationPage({
        page: { id: "fixture-malformata" },
        properties: { Percorso: text("Non Valido") },
      }),
      communicationPage(),
    ],
  });
  const repo = repository(client);

  assert.deepEqual(
    (await repo.listCommunications()).map(({ id }) => id),
    ["fixture-comunicazione-1"],
  );

  const issues = await repo.issues();
  assert.equal(issues.length, 1);
  assert.equal(issues[0].pageId, "fixture-malformata");
  assert.match(issues[0].message, /Percorso/);
});

test("senza problemi l'elenco delle segnalazioni resta vuoto", async () => {
  const client = fakeClient({ communications: [communicationPage()] });

  assert.deepEqual(await repository(client).issues(), []);
});

test("due comunicazioni con lo stesso percorso vengono fermate dagli schemi", async () => {
  const client = fakeClient({
    communications: [
      communicationPage(),
      communicationPage({ page: { id: "fixture-comunicazione-2" } }),
    ],
  });

  await assert.rejects(() => repository(client).listCommunications(), /routeId/i);
});

test("una bozza incompleta non manda offline le comunicazioni pubblicate", async () => {
  // La pagina appena aperta in Notion: nessun sommario, percorso non deciso,
  // date mancanti. Trasformarla fallirebbe, e con lei tutta la build.
  const bozza = {
    id: "fixture-bozza-appena-aperta",
    properties: { Titolo: title("[FIXTURE] Senza titolo"), Stato: select("Bozza") },
  };
  const client = fakeClient({ communications: [bozza, communicationPage()] });

  const communications = await repository(client).listCommunications();

  assert.deepEqual(communications.map(({ id }) => id), ["fixture-comunicazione-1"]);
});

test("i blocchi non si leggono per le pagine in lavorazione", async () => {
  const client = fakeClient({
    communications: [
      communicationPage(),
      communicationPage({
        page: { id: "fixture-comunicazione-bozza" },
        properties: { Percorso: text("fixture-bozza"), Stato: select("In revisione") },
      }),
    ],
  });

  await repository(client).listCommunications();

  // Una sola richiesta di blocchi: quella per la comunicazione pubblicata.
  assert.equal(client.calls.listBlockChildren, 1);
});

test("uno stato irriconoscibile non viene scambiato per una bozza", async () => {
  const client = fakeClient({
    communications: [communicationPage({ properties: { Stato: select("Bozza?") } })],
  });
  const repo = repository(client);

  // Non passa per bozza: la pagina non viene pubblicata e il motivo si legge.
  assert.deepEqual(await repo.listCommunications(), []);
  assert.match((await repo.issues())[0].message, /valore non previsto per "Stato"/);
});

test("archiviati e annullati restano di competenza del repository locale", async () => {
  const client = fakeClient({
    communications: [
      communicationPage(),
      communicationPage({
        page: { id: "fixture-archiviata" },
        properties: { Percorso: text("fixture-archiviata"), Stato: select("Archiviato") },
      }),
    ],
    events: [eventPage({ properties: { Stato: select("Annullato") } })],
  });
  const repo = repository(client);

  // L'archiviata attraversa la trasformazione e viene scartata dopo, non prima.
  assert.deepEqual(
    (await repo.listCommunications()).map(({ id }) => id),
    ["fixture-comunicazione-1"],
  );
  assert.deepEqual((await repo.listEvents()).map(({ status }) => status), ["cancelled"]);
});
