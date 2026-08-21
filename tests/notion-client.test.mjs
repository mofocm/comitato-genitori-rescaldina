// Il client concreto, senza rete.
//
// fetch e iniettato: questi test non chiamano Notion, non hanno bisogno di un
// token e non cambiano risultato a seconda di com'e configurato l'archivio.

import { test } from "node:test";
import assert from "node:assert/strict";

import { NotionHttpClient } from "../content/notion-client.ts";

function jsonResponse(body, { status = 200, headers = {} } = {}) {
  return new Response(JSON.stringify(body), { status, headers });
}

function recordingFetch(responses) {
  const calls = [];
  const queue = [...responses];
  const fetchImpl = async (url, init) => {
    calls.push({ url: String(url), init });
    const next = queue.shift();
    if (!next) throw new Error("Chiamata non prevista dal test");
    return typeof next === "function" ? next() : next;
  };
  return { fetchImpl, calls };
}

const noSleep = async () => {};

test("interroga il database con il token e la versione dell'API", async () => {
  const { fetchImpl, calls } = recordingFetch([jsonResponse({ results: [], has_more: false })]);
  const client = new NotionHttpClient({ token: "segreto-di-prova", fetchImpl, sleep: noSleep });

  const page = await client.queryDatabase("db-1");

  assert.deepEqual(page, { results: [], has_more: false });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.notion.com/v1/databases/db-1/query");
  assert.equal(calls[0].init.method, "POST");
  assert.equal(calls[0].init.headers.Authorization, "Bearer segreto-di-prova");
  // La versione fissata: senza, Notion serve la piu recente e le proprieta
  // possono cambiare forma da un giorno all'altro senza che nulla lo dica.
  assert.equal(calls[0].init.headers["Notion-Version"], "2022-06-28");
});

test("il cursore viaggia nel corpo per i database e nella query per i blocchi", async () => {
  const { fetchImpl, calls } = recordingFetch([
    jsonResponse({ results: [], has_more: false }),
    jsonResponse({ results: [], has_more: false }),
  ]);
  const client = new NotionHttpClient({ token: "t", fetchImpl, sleep: noSleep });

  await client.queryDatabase("db-1", "cursore-1");
  await client.listBlockChildren("pagina-1", "cursore-2");

  assert.deepEqual(JSON.parse(calls[0].init.body), { start_cursor: "cursore-1", page_size: 100 });
  assert.match(calls[1].url, /\/blocks\/pagina-1\/children\?/);
  assert.match(calls[1].url, /start_cursor=cursore-2/);
  assert.equal(calls[1].init.method, "GET");
  assert.equal(calls[1].init.body, undefined);
});

test("riprova quando Notion limita, e rispetta retry-after", async () => {
  const { fetchImpl, calls } = recordingFetch([
    jsonResponse({ code: "rate_limited" }, { status: 429, headers: { "retry-after": "2" } }),
    jsonResponse({ results: [{ id: "p1" }], has_more: false }),
  ]);
  const attese = [];
  const client = new NotionHttpClient({
    token: "t",
    fetchImpl,
    sleep: async (ms) => void attese.push(ms),
  });

  const page = await client.queryDatabase("db-1");

  assert.deepEqual(page.results, [{ id: "p1" }]);
  assert.equal(calls.length, 2);
  assert.deepEqual(attese, [2000]);
});

test("non riprova su un token sbagliato", async () => {
  // Insistere su una credenziale rifiutata non la fa funzionare, e ripetere
  // le chiamate e il modo piu veloce per farsi sospendere l'integrazione.
  const { fetchImpl, calls } = recordingFetch([
    jsonResponse({ code: "unauthorized", message: "API token is invalid." }, { status: 401 }),
  ]);
  const client = new NotionHttpClient({ token: "sbagliato", fetchImpl, sleep: noSleep });

  await assert.rejects(() => client.queryDatabase("db-1"), /401/);
  assert.equal(calls.length, 1);
});

test("il messaggio d'errore non contiene mai il token", async () => {
  // Notion rimanda indietro in chiaro la credenziale in alcune risposte di
  // autenticazione. I log di GitHub Actions restano leggibili a lungo.
  const token = "secret_TOKEN_DA_NON_STAMPARE";
  const { fetchImpl } = recordingFetch([
    jsonResponse(
      { code: "unauthorized", message: `API token is invalid: ${token}` },
      { status: 401 },
    ),
  ]);
  const client = new NotionHttpClient({ token, fetchImpl, sleep: noSleep });

  const error = await client.queryDatabase("db").then(
    () => null,
    (caught) => caught,
  );

  assert.ok(error, "La chiamata doveva fallire");
  assert.ok(
    !error.message.includes(token),
    `Il token e finito nel messaggio d'errore: ${error.message}`,
  );
});

test("un corpo enorme viene troncato invece di finire nei log", async () => {
  const { fetchImpl } = recordingFetch([new Response("x".repeat(50_000), { status: 400 })]);
  const client = new NotionHttpClient({ token: "t", fetchImpl, sleep: noSleep });

  const error = await client.queryDatabase("db").then(
    () => null,
    (caught) => caught,
  );

  assert.ok(error.message.length < 400, `Messaggio lungo ${error.message.length} caratteri`);
});

test("si arrende dopo il numero di tentativi previsto", async () => {
  const { fetchImpl, calls } = recordingFetch(
    Array.from({ length: 3 }, () => () => jsonResponse({ code: "internal" }, { status: 500 })),
  );
  const client = new NotionHttpClient({ token: "t", fetchImpl, sleep: noSleep, attempts: 3 });

  await assert.rejects(() => client.queryDatabase("db-1"), /500/);
  assert.equal(calls.length, 3);
});

test("senza token non si costruisce nemmeno", () => {
  assert.throws(() => new NotionHttpClient({ token: "" }), /token/i);
});
