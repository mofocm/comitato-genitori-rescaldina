// Il client concreto: l'unico punto del progetto che parla con Notion.
//
// Sta dietro l'interfaccia NotionClient di notion-repository.ts, che non sa
// nulla di token e di rete. Qui dentro c'e la rete e c'e il token, e non c'e
// nient'altro: nessuna trasformazione, nessuna regola editoriale. La divisione
// serve ai test, che restano senza rete, ma soprattutto serve a poter guardare
// un file solo quando ci si chiede dove finisce il segreto.
//
// Il token non viene mai scritto in un messaggio di errore. Notion lo rimanda
// indietro in chiaro in alcune risposte di autenticazione: per questo il corpo
// di una risposta fallita viene troncato e ripulito prima di comparire.

import type { NotionClient, NotionPageList } from "./notion-repository.ts";
import type { NotionBlock, NotionPage } from "./transforms.ts";

// Versione dell'API fissata. Notion cambia forma alle risposte fra una
// versione e l'altra e la data e l'unico modo per non svegliarsi con le
// proprieta rinominate.
const NOTION_VERSION = "2022-06-28";
const NOTION_API = "https://api.notion.com/v1";

export type NotionHttpClientOptions = {
  readonly token: string;
  /** Iniettabile per i test: nessuna chiamata vera durante la suite. */
  readonly fetchImpl?: typeof fetch;
  readonly apiBase?: string;
  /** Tentativi totali per richiesta, il primo compreso. */
  readonly attempts?: number;
  readonly sleep?: (ms: number) => Promise<void>;
};

const DEFAULT_ATTEMPTS = 4;

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

/**
 * Toglie la credenziale da un testo destinato a essere letto da qualcuno.
 *
 * Notion, davanti a un token invalido, lo ripete dentro il proprio messaggio
 * d'errore. Quel messaggio finirebbe nei log di GitHub Actions, che restano
 * leggibili a lungo e da piu persone di quante abbiano accesso al segreto.
 * Il secondo passaggio prende anche i token che non sono il nostro: un
 * copia-incolla sbagliato in Notion e comunque una credenziale da non
 * stampare.
 */
function redact(text: string, token: string): string {
  const withoutOurs = token ? text.split(token).join("[token rimosso]") : text;
  return withoutOurs.replace(/\b(?:secret_|ntn_)[A-Za-z0-9]{8,}/g, "[token rimosso]");
}

/**
 * Quello che si puo dire ad alta voce di una risposta andata male.
 *
 * Nessun header e nessun token: solo stato, codice applicativo e un pezzo di
 * messaggio. Basta a capire cosa correggere in Notion senza che il segreto
 * finisca nei log di GitHub Actions, che restano leggibili a lungo.
 */
function describeFailure(status: number, body: string, token: string): string {
  let detail = redact(body, token).slice(0, 300);
  try {
    const parsed: unknown = JSON.parse(body);
    if (parsed && typeof parsed === "object") {
      const { code, message } = parsed as { code?: unknown; message?: unknown };
      const parts = [typeof code === "string" ? code : undefined, typeof message === "string" ? message : undefined];
      const joined = parts.filter(Boolean).join(": ");
      if (joined) detail = redact(joined, token).slice(0, 300);
    }
  } catch {
    // Non era JSON: resta il troncamento.
  }
  return `Notion ha risposto ${status}${detail ? ` (${detail})` : ""}`;
}

// 429 e i 5xx passano; il resto no. Un 401 non migliora riprovando, e
// insistere su una credenziale sbagliata e il modo piu veloce per farsi
// sospendere l'integrazione.
function isWorthRetrying(status: number) {
  return status === 429 || (status >= 500 && status < 600);
}

export class NotionHttpClient implements NotionClient {
  readonly #token: string;
  readonly #fetch: typeof fetch;
  readonly #apiBase: string;
  readonly #attempts: number;
  readonly #sleep: (ms: number) => Promise<void>;

  constructor(options: NotionHttpClientOptions) {
    if (!options.token) throw new Error("NotionHttpClient richiede un token");
    this.#token = options.token;
    this.#fetch = options.fetchImpl ?? fetch;
    this.#apiBase = options.apiBase ?? NOTION_API;
    this.#attempts = options.attempts ?? DEFAULT_ATTEMPTS;
    this.#sleep = options.sleep ?? wait;
  }

  async #request<T>(path: string, init: { method: string; body?: unknown }): Promise<T> {
    let lastFailure = "";

    for (let attempt = 1; attempt <= this.#attempts; attempt += 1) {
      const response = await this.#fetch(`${this.#apiBase}${path}`, {
        method: init.method,
        headers: {
          Authorization: `Bearer ${this.#token}`,
          "Notion-Version": NOTION_VERSION,
          "Content-Type": "application/json",
        },
        body: init.body === undefined ? undefined : JSON.stringify(init.body),
      });

      if (response.ok) return (await response.json()) as T;

      lastFailure = describeFailure(
        response.status,
        await response.text().catch(() => ""),
        this.#token,
      );
      if (!isWorthRetrying(response.status) || attempt === this.#attempts) {
        throw new Error(lastFailure);
      }

      // Notion indica quanto aspettare quando limita; altrimenti si raddoppia.
      const retryAfter = Number(response.headers.get("retry-after"));
      const delay = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 2 ** attempt * 250;
      await this.#sleep(delay);
    }

    throw new Error(lastFailure);
  }

  async queryDatabase(databaseId: string, cursor?: string): Promise<NotionPageList<NotionPage>> {
    return this.#request(`/databases/${databaseId}/query`, {
      method: "POST",
      body: cursor ? { start_cursor: cursor, page_size: 100 } : { page_size: 100 },
    });
  }

  async listBlockChildren(pageId: string, cursor?: string): Promise<NotionPageList<NotionBlock>> {
    const query = new URLSearchParams({ page_size: "100" });
    if (cursor) query.set("start_cursor", cursor);
    return this.#request(`/blocks/${pageId}/children?${query}`, { method: "GET" });
  }
}
