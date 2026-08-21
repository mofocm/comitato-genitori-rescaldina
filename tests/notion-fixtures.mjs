// Dati fittizi che imitano le risposte dell'API Notion.
//
// Non sono contenuti reali del Comitato e non devono mai diventarlo: gli
// identificatori iniziano tutti con "fixture-", il prefisso che
// LocalContentRepository rifiuta senza un consenso esplicito. Se uno di questi
// finisse per sbaglio in una build, la build fallirebbe invece di pubblicarlo.

export function richText(text) {
  return [{ plain_text: text }];
}

export function title(text) {
  return { type: "title", title: richText(text) };
}

export function text(value) {
  return { type: "rich_text", rich_text: richText(value) };
}

export function select(name) {
  return { type: "select", select: name === null ? null : { name } };
}

export function date(start, end) {
  return { type: "date", date: start === null ? null : { start, ...(end ? { end } : {}) } };
}

export function checkbox(value) {
  return { type: "checkbox", checkbox: value };
}

export function url(value) {
  return { type: "url", url: value };
}

export function files(entries) {
  return { type: "files", files: entries };
}

export function block(type, payloadText, extra = {}) {
  return {
    id: `fixture-block-${type}-${payloadText.slice(0, 12)}`,
    type,
    [type]: { rich_text: richText(payloadText), ...extra },
  };
}

export function communicationPage(overrides = {}) {
  return {
    id: "fixture-comunicazione-1",
    created_time: "2026-09-01T07:00:00.000Z",
    last_edited_time: "2026-09-02T07:00:00.000Z",
    properties: {
      Titolo: title("[FIXTURE] Assemblea di novembre"),
      Percorso: text("fixture-assemblea-di-novembre"),
      Sommario: text("Sommario fittizio usato solo dai test."),
      Destinatari: select("Tutti"),
      Categoria: select("Avviso"),
      Stato: select("Pubblicato"),
      "Pubblicato il": date("2026-09-01T09:00:00.000+02:00"),
      "Aggiornato il": date("2026-09-02T09:00:00.000+02:00"),
      "In evidenza": checkbox(true),
      Allegati: files([]),
      ...overrides.properties,
    },
    ...overrides.page,
  };
}

export function eventPage(overrides = {}) {
  return {
    id: "fixture-appuntamento-1",
    created_time: "2026-09-01T07:00:00.000Z",
    properties: {
      Titolo: title("[FIXTURE] Consiglio di istituto"),
      Destinatari: select("Tutti"),
      Stato: select("Pubblicato"),
      Quando: date("2026-11-12T18:00:00.000+01:00", "2026-11-12T20:00:00.000+01:00"),
      Luogo: text("Luogo fittizio"),
      Modalita: select("In presenza"),
      "Pubblicato il": date("2026-09-01T09:00:00.000+02:00"),
      ...overrides.properties,
    },
    ...overrides.page,
  };
}

/** Client Notion finto: nessuna rete, e conta le chiamate ricevute. */
export function fakeClient({ communications = [], events = [], blocks = {}, pageSize = 100 } = {}) {
  const calls = { queryDatabase: 0, listBlockChildren: 0 };

  const paginate = (items, cursor) => {
    const start = cursor ? Number(cursor) : 0;
    const slice = items.slice(start, start + pageSize);
    const next = start + pageSize;
    return {
      results: slice,
      has_more: next < items.length,
      next_cursor: next < items.length ? String(next) : null,
    };
  };

  return {
    calls,
    async queryDatabase(databaseId, cursor) {
      calls.queryDatabase += 1;
      const items = databaseId === "fixture-db-comunicazioni" ? communications : events;
      return paginate(items, cursor);
    },
    async listBlockChildren(pageId, cursor) {
      calls.listBlockChildren += 1;
      return paginate(blocks[pageId] ?? [], cursor);
    },
  };
}

export const databaseIds = {
  communicationsDatabaseId: "fixture-db-comunicazioni",
  eventsDatabaseId: "fixture-db-appuntamenti",
};
