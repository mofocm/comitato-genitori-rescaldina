import assert from "node:assert/strict";
import test from "node:test";

import {
  block,
  communicationPage,
  date,
  eventPage,
  files,
  select,
  text,
  url,
} from "./notion-fixtures.mjs";

const transforms = await import("../content/transforms.ts");
const {
  NotionTransformError,
  romeMidnight,
  transformBlocks,
  transformCommunication,
  transformEvent,
} = transforms;

test("una comunicazione completa diventa un contenuto valido", async () => {
  const { parseContentBundle } = await import("../content/schemas.ts");
  const communication = transformCommunication(communicationPage(), [
    block("paragraph", "Primo paragrafo."),
    block("heading_2", "Ordine del giorno"),
  ]);

  assert.equal(communication.id, "fixture-comunicazione-1");
  assert.equal(communication.routeId, "fixture-assemblea-di-novembre");
  assert.equal(communication.audience, "all");
  assert.equal(communication.category, "notice");
  assert.equal(communication.status, "published");
  assert.equal(communication.featured, true);
  assert.deepEqual(communication.body, [
    { type: "paragraph", text: "Primo paragrafo." },
    { type: "heading", level: 2, text: "Ordine del giorno" },
  ]);

  // La prova che conta: il risultato supera gli schemi congelati.
  parseContentBundle({ communications: [communication], events: [] });
});

test("i campi facoltativi assenti non compaiono come chiavi", () => {
  const communication = transformCommunication(communicationPage());

  // Lo schema usa .strict(): una chiave presente con valore undefined non e
  // la stessa cosa di una chiave assente.
  assert.equal("sourceUrl" in communication, false);
  assert.equal("urgentUntil" in communication, false);
  assert.equal("image" in communication, false);
});

test("un percorso non conforme viene rifiutato e la pagina viene nominata", () => {
  const page = communicationPage({ properties: { Percorso: text("Assemblea Novembre") } });

  assert.throws(() => transformCommunication(page), (error) => {
    assert.ok(error instanceof NotionTransformError);
    assert.equal(error.pageId, "fixture-comunicazione-1");
    assert.match(error.message, /Percorso/);
    assert.match(error.message, /minuscolo/);
    return true;
  });
});

test("uno stato fuori elenco non diventa una bozza in silenzio", () => {
  const page = communicationPage({ properties: { Stato: select("Da rivedere?") } });

  assert.throws(
    () => transformCommunication(page),
    /valore non previsto per "Stato".*Ammessi/s,
  );
});

test("le tendine italiane sono accettate senza badare ad accenti e maiuscole", () => {
  const page = communicationPage({
    properties: { Stato: select("PUBBLICATO"), Categoria: select("Resoconto") },
  });
  const communication = transformCommunication(page);

  assert.equal(communication.status, "published");
  assert.equal(communication.category, "report");
});

test("i destinatari seguono config/institutes.ts", async () => {
  const { institutes } = await import("../config/institutes.ts");

  for (const institute of institutes) {
    const perId = transformCommunication(
      communicationPage({ properties: { Destinatari: select(institute.id) } }),
    );
    const perName = transformCommunication(
      communicationPage({ properties: { Destinatari: select(institute.name) } }),
    );
    assert.equal(perId.audience, institute.id);
    assert.equal(perName.audience, institute.id);
  }
});

test("un allegato ospitato da Notion viene scartato ma segnalato", () => {
  const page = communicationPage({
    properties: {
      Allegati: files([
        { name: "verbale.pdf", file: { url: "https://s3.amazonaws.com/x?X-Amz-Expires=3600" } },
        { name: "Locandina", external: { url: "https://comitatogenitorirescaldina.it/l.pdf" } },
      ]),
    },
  });
  const issues = [];

  const communication = transformCommunication(page, [], (issue) => issues.push(issue));

  // La comunicazione resta pubblicata, con l'allegato buono.
  assert.deepEqual(communication.attachments.map(({ label }) => label), ["Locandina"]);
  assert.equal(issues.length, 1);
  assert.equal(issues[0].pageId, "fixture-comunicazione-1");
  assert.match(issues[0].message, /scade|asset del sito/);
});

test("un allegato esterno conserva etichetta e indirizzo", () => {
  const page = communicationPage({
    properties: {
      Allegati: files([
        { name: "Verbale", external: { url: "https://comitatogenitorirescaldina.it/x.pdf" } },
      ]),
    },
  });
  const [attachment] = transformCommunication(page).attachments;

  assert.equal(attachment.label, "Verbale");
  assert.equal(attachment.href, "https://comitatogenitorirescaldina.it/x.pdf");
  assert.equal(attachment.id, "fixture-comunicazione-1-allegato-1");
});

test("le voci consecutive diventano un solo elenco e i generi non si mescolano", () => {
  const body = transformBlocks("fixture-comunicazione-1", [
    block("bulleted_list_item", "Primo punto"),
    block("bulleted_list_item", "Secondo punto"),
    block("numbered_list_item", "Primo passo"),
    block("paragraph", "Chiusura."),
  ]);

  assert.deepEqual(body, [
    { type: "list", ordered: false, items: ["Primo punto", "Secondo punto"] },
    { type: "list", ordered: true, items: ["Primo passo"] },
    { type: "paragraph", text: "Chiusura." },
  ]);
});

test("i paragrafi vuoti spariscono invece di far fallire la validazione", async () => {
  const { parseContentBundle } = await import("../content/schemas.ts");
  const body = transformBlocks("fixture-comunicazione-1", [
    block("paragraph", ""),
    block("paragraph", "Testo vero."),
    block("divider", ""),
  ]);

  assert.deepEqual(body, [{ type: "paragraph", text: "Testo vero." }]);
  const communication = { ...transformCommunication(communicationPage()), body };
  parseContentBundle({ communications: [communication], events: [] });
});

test("un'immagine non specchiata sparisce ma lascia traccia", () => {
  // Il messaggio non parla piu dell'API Notion: larghezza, altezza e testo
  // alternativo adesso ci sono, li fornisce la copia locale dei file. Se
  // mancano, e la copia a non essere avvenuta.
  const issues = [];
  const body = transformBlocks(
    "fixture-comunicazione-1",
    [block("paragraph", "Testo."), { id: "b", type: "image", image: {} }],
    (issue) => issues.push(issue),
  );

  assert.deepEqual(body, [{ type: "paragraph", text: "Testo." }]);
  assert.match(issues[0].message, /copia locale/);
});

test("un'immagine specchiata arriva nel corpo", () => {
  const issues = [];
  const body = transformBlocks(
    "fixture-comunicazione-1",
    [
      {
        id: "b",
        type: "image",
        image: { external: { url: "/media/generated/ab12cd34ef567890.webp" } },
        width: 1200,
        height: 800,
        alt: "La targa del Pedibus davanti alla scuola",
      },
    ],
    (issue) => issues.push(issue),
  );

  assert.deepEqual(issues, []);
  assert.deepEqual(body, [
    {
      type: "image",
      image: {
        src: "/media/generated/ab12cd34ef567890.webp",
        alt: "La targa del Pedibus davanti alla scuola",
        width: 1200,
        height: 800,
      },
    },
  ]);
});

test("un collegamento dentro una frase non si perde", () => {
  const body = transformBlocks("fixture-comunicazione-1", [
    {
      id: "b",
      type: "paragraph",
      paragraph: {
        rich_text: [
          { plain_text: "Le iscrizioni si aprono " },
          { plain_text: "a questo modulo", href: "https://example.invalid/modulo" },
          { plain_text: "." },
        ],
      },
    },
  ]);

  // Il contratto non ha testo ricco: l'indirizzo tornerebbe irraggiungibile,
  // lasciando "a questo modulo" senza destinazione.
  assert.deepEqual(body, [
    { type: "paragraph", text: "Le iscrizioni si aprono a questo modulo." },
    { type: "link", label: "a questo modulo", href: "https://example.invalid/modulo" },
  ]);
});

test("i collegamenti di un elenco escono dopo l'elenco, non dentro", () => {
  const item = (text, href) => ({
    id: `b-${text}`,
    type: "bulleted_list_item",
    bulleted_list_item: { rich_text: [{ plain_text: text, href }] },
  });
  const body = transformBlocks("fixture-comunicazione-1", [
    item("Primo", "https://example.invalid/uno"),
    item("Secondo", "https://example.invalid/due"),
  ]);

  assert.deepEqual(body, [
    { type: "list", ordered: false, items: ["Primo", "Secondo"] },
    { type: "link", label: "Primo", href: "https://example.invalid/uno" },
    { type: "link", label: "Secondo", href: "https://example.invalid/due" },
  ]);
});

test("il contenuto annidato non sparisce in silenzio", () => {
  const issues = [];
  transformBlocks(
    "fixture-comunicazione-1",
    [{ id: "b", type: "bulleted_list_item", has_children: true, bulleted_list_item: { rich_text: [{ plain_text: "Voce" }] } }],
    (issue) => issues.push(issue),
  );

  assert.match(issues[0].message, /annidati/);
});

test("una data senza ora prende la mezzanotte di Roma, ora legale compresa", () => {
  assert.equal(romeMidnight("2026-01-15"), "2026-01-15T00:00:00+01:00");
  assert.equal(romeMidnight("2026-07-15"), "2026-07-15T00:00:00+02:00");
  // 29 marzo 2026: l'ora cambia alle 02:00, quindi a mezzanotte vale ancora +01:00.
  assert.equal(romeMidnight("2026-03-29"), "2026-03-29T00:00:00+01:00");
  assert.equal(romeMidnight("2026-10-25"), "2026-10-25T00:00:00+02:00");
});

test("una data con ora ma senza fuso viene rifiutata", () => {
  const page = eventPage({ properties: { Quando: date("2026-11-12T18:00:00") } });

  assert.throws(() => transformEvent(page), /non indica il fuso orario/);
});

test("un appuntamento annullato conserva lo stato", async () => {
  const { parseContentBundle } = await import("../content/schemas.ts");
  const event = transformEvent(eventPage({ properties: { Stato: select("Annullato") } }));

  assert.equal(event.status, "cancelled");
  assert.equal(event.timezone, "Europe/Rome");
  parseContentBundle({ communications: [], events: [event] });
});

test("le date mancanti ricadono sui tempi che Notion tiene da se", () => {
  const page = communicationPage({
    properties: { "Pubblicato il": date(null), "Aggiornato il": date(null) },
  });
  const communication = transformCommunication(page);

  assert.equal(communication.publishedAt, "2026-09-01T07:00:00.000Z");
  assert.equal(communication.updatedAt, "2026-09-02T07:00:00.000Z");
});

test("una proprieta del tipo sbagliato viene segnalata invece di essere ignorata", () => {
  const page = communicationPage({ properties: { "In evidenza": text("si") } });

  assert.throws(() => transformCommunication(page), /non e una casella/);
});

test("un collegamento diventa un blocco link con la sua etichetta", () => {
  const body = transformBlocks("fixture-comunicazione-1", [
    {
      id: "b",
      type: "bookmark",
      bookmark: { url: "https://example.invalid/atto", caption: [{ plain_text: "L'atto" }] },
    },
  ]);

  assert.deepEqual(body, [
    { type: "link", label: "L'atto", href: "https://example.invalid/atto" },
  ]);
});

test("un evento accetta il collegamento esterno e la modalita online", () => {
  const event = transformEvent(
    eventPage({
      properties: {
        Modalita: select("Online"),
        Collegamento: url("https://example.invalid/riunione"),
      },
    }),
  );

  assert.equal(event.attendanceMode, "online");
  assert.equal(event.externalUrl, "https://example.invalid/riunione");
});

test("le caselle assenti valgono falso e non fanno fallire la trasformazione", () => {
  const page = communicationPage();
  delete page.properties["In evidenza"];

  assert.equal(transformCommunication(page).featured, false);
});

test("una comunicazione senza sommario si ferma nominando la proprieta", () => {
  const page = communicationPage({ properties: { Sommario: text("") } });

  assert.throws(() => transformCommunication(page), /Sommario/);
});
