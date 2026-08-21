// Trasformazioni pure dalle forme dell'API Notion ai contratti editoriali.
// Nessuna rete, nessun segreto, nessuno stato: tutto qui dentro e una funzione
// da dati a dati, cosi i test possono coprirla senza toccare Notion.
//
// I contratti in types.ts e schemas.ts sono congelati: questo file si adatta a
// loro, mai il contrario. La validazione resta di parseContentBundle, che viene
// invocata a valle dall'adattatore.

import { institutes } from "../config/institutes.ts";
import type { InstituteId } from "../config/institutes.ts";
import type {
  Attachment,
  Communication,
  CommunicationCategory,
  ContentBlock,
  Event,
  EventStatus,
  PublicationStatus,
} from "./types.ts";

/* ------------------------------------------------------------------ *
 * Forme minime dell'API Notion
 *
 * Descritte qui invece di dipendere da @notionhq/client: servono sei tipi
 * di proprieta e otto di blocco, e una dipendenza in piu andrebbe nel
 * bundle di build per nulla.
 * ------------------------------------------------------------------ */

export type NotionRichText = {
  readonly plain_text?: string;
  readonly href?: string | null;
};

type NotionFile =
  | { readonly name?: string; readonly external: { readonly url: string }; readonly file?: undefined }
  | { readonly name?: string; readonly file: { readonly url: string }; readonly external?: undefined };

export type NotionProperty =
  | { readonly type: "title"; readonly title: readonly NotionRichText[] }
  | { readonly type: "rich_text"; readonly rich_text: readonly NotionRichText[] }
  | { readonly type: "select"; readonly select: { readonly name: string } | null }
  | { readonly type: "status"; readonly status: { readonly name: string } | null }
  | { readonly type: "checkbox"; readonly checkbox: boolean }
  | { readonly type: "url"; readonly url: string | null }
  | { readonly type: "files"; readonly files: readonly NotionFile[] }
  | {
      readonly type: "date";
      readonly date: { readonly start: string; readonly end?: string | null } | null;
    };

export type NotionPage = {
  readonly id: string;
  /** Ripiego per "Pubblicato il" quando chi redige non lo compila. */
  readonly created_time?: string;
  /** Ripiego per "Aggiornato il": Notion lo mantiene da se. */
  readonly last_edited_time?: string;
  readonly properties: Readonly<Record<string, NotionProperty>>;
};

export type NotionBlock = {
  readonly id: string;
  readonly type: string;
  readonly [key: string]: unknown;
};

/* ------------------------------------------------------------------ *
 * Errori
 * ------------------------------------------------------------------ */

/** Errore che nomina sempre la pagina: senza l'id, in Notion non si trova. */
export class NotionTransformError extends Error {
  readonly pageId: string;

  constructor(pageId: string, message: string) {
    super(`Pagina Notion ${pageId}: ${message}`);
    this.name = "NotionTransformError";
    this.pageId = pageId;
  }
}

/**
 * Un problema che non impedisce di pubblicare, ma che qualcuno deve vedere.
 *
 * Esiste perche il silenzio e l'unica risposta davvero inaccettabile. Quando
 * un contenuto non e rappresentabile - un'immagine senza misure, un allegato
 * con indirizzo a scadenza - le alternative sono scartarlo di nascosto o
 * fermare la pubblicazione di tutto il sito. La prima perde contenuto senza
 * dirlo a nessuno, la seconda punisce tutti per l'errore di uno. Si scarta il
 * pezzo e lo si racconta.
 */
export type ContentIssue = {
  readonly pageId: string;
  readonly message: string;
};

export type IssueReporter = (issue: ContentIssue) => void;

const ignoreIssues: IssueReporter = () => {};

/* ------------------------------------------------------------------ *
 * Lettura delle proprieta
 * ------------------------------------------------------------------ */

export function plainText(richText: readonly NotionRichText[] | undefined): string {
  if (!richText) return "";
  return richText
    .map((fragment) => fragment.plain_text ?? "")
    .join("")
    .trim();
}

function property(page: NotionPage, name: string): NotionProperty | undefined {
  return page.properties[name];
}

function readText(page: NotionPage, name: string): string {
  const value = property(page, name);
  if (!value) return "";
  if (value.type === "title") return plainText(value.title);
  if (value.type === "rich_text") return plainText(value.rich_text);
  throw new NotionTransformError(page.id, `la proprieta "${name}" non e testuale`);
}

function requireText(page: NotionPage, name: string): string {
  const value = readText(page, name);
  if (!value) throw new NotionTransformError(page.id, `manca la proprieta obbligatoria "${name}"`);
  return value;
}

function optionalText(page: NotionPage, name: string): string | undefined {
  return readText(page, name) || undefined;
}

function readChoice(page: NotionPage, name: string): string | undefined {
  const value = property(page, name);
  if (!value) return undefined;
  if (value.type === "select") return value.select?.name;
  if (value.type === "status") return value.status?.name;
  throw new NotionTransformError(page.id, `la proprieta "${name}" non e una scelta`);
}

function readCheckbox(page: NotionPage, name: string): boolean {
  const value = property(page, name);
  if (!value) return false;
  if (value.type !== "checkbox") {
    throw new NotionTransformError(page.id, `la proprieta "${name}" non e una casella`);
  }
  return value.checkbox;
}

function readUrl(page: NotionPage, name: string): string | undefined {
  const value = property(page, name);
  if (!value) return undefined;
  if (value.type !== "url") {
    throw new NotionTransformError(page.id, `la proprieta "${name}" non e un URL`);
  }
  return value.url ?? undefined;
}

function readDate(page: NotionPage, name: string) {
  const value = property(page, name);
  if (!value) return undefined;
  if (value.type !== "date") {
    throw new NotionTransformError(page.id, `la proprieta "${name}" non e una data`);
  }
  return value.date ?? undefined;
}

/* ------------------------------------------------------------------ *
 * Date
 *
 * Lo schema pretende un ISO 8601 con offset esplicito. Notion pero
 * restituisce due forme diverse: "2026-09-01" per una data senza ora e
 * "2026-09-01T18:00:00.000+02:00" per una data con ora. La prima va
 * completata, e l'offset di Roma non e costante: +01:00 d'inverno,
 * +02:00 d'estate. Va quindi chiesto al fuso, non scritto a mano.
 * ------------------------------------------------------------------ */

const ROME = "Europe/Rome";
const romeOffsetFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: ROME,
  timeZoneName: "longOffset",
});

/** Offset di Roma nell'istante indicato, nella forma "+02:00". */
export function romeOffsetAt(instant: Date): string {
  const parts = romeOffsetFormat.formatToParts(instant);
  const name = parts.find(({ type }) => type === "timeZoneName")?.value ?? "GMT+00:00";
  const offset = name.replace("GMT", "");
  return offset === "" ? "+00:00" : offset;
}

/**
 * Completa una data senza ora con la mezzanotte di Roma.
 *
 * Due passaggi e non uno: per sapere l'offset serve l'istante, ma per
 * calcolare l'istante serve l'offset. Si parte da una stima e si ricontrolla.
 *
 * Per Roma il secondo passaggio non cambia mai il risultato: verificato su
 * tutti i giorni dal 2024 al 2030, zero divergenze. Il motivo e che il
 * cambio d'ora avviene all'01:00 UTC, mentre sia la stima (00:00 UTC) sia
 * la mezzanotte vera (le 22:00 o 23:00 UTC del giorno prima) cadono
 * entrambe prima di quel momento. Resta come garanzia contro un cambio
 * delle regole del fuso, non perche oggi serva.
 */
export function romeMidnight(isoDate: string): string {
  const guess = new Date(`${isoDate}T00:00:00Z`);
  const firstOffset = romeOffsetAt(guess);
  const refined = new Date(`${isoDate}T00:00:00${firstOffset}`);
  return `${isoDate}T00:00:00${romeOffsetAt(refined)}`;
}

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/** Normalizza una data Notion nella forma che lo schema accetta. */
export function normalizeDateTime(pageId: string, value: string, label: string): string {
  if (DATE_ONLY.test(value)) return romeMidnight(value);
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new NotionTransformError(pageId, `la data "${label}" non e leggibile: ${value}`);
  }
  // Notion restituisce l'offset quando l'ora e presente. Se manca, la data e
  // ambigua: interpretarla d'ufficio come UTC sposterebbe gli appuntamenti di
  // un'ora o due senza che nessuno se ne accorga.
  if (!/(?:Z|[+-]\d{2}:?\d{2})$/.test(value)) {
    throw new NotionTransformError(
      pageId,
      `la data "${label}" non indica il fuso orario: ${value}`,
    );
  }
  return value;
}

/* ------------------------------------------------------------------ *
 * Vocabolari
 *
 * Le tendine di Notion sono scritte in italiano da chi redige. Si accetta
 * l'italiano e l'inglese, senza distinzione di maiuscole e accenti; un
 * valore fuori elenco e un errore esplicito, non un ripiego silenzioso.
 * Far passare per bozza cio che non si e capito nasconderebbe il problema
 * proprio a chi ha appena scritto il contenuto.
 * ------------------------------------------------------------------ */

function normalizeKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function lookup<T extends string>(
  page: NotionPage,
  label: string,
  raw: string | undefined,
  table: Readonly<Record<string, T>>,
  fallback?: T,
): T {
  if (raw === undefined || raw === "") {
    if (fallback !== undefined) return fallback;
    throw new NotionTransformError(page.id, `manca la proprieta obbligatoria "${label}"`);
  }
  const found = table[normalizeKey(raw)];
  if (!found) {
    const allowed = [...new Set(Object.values(table))].join(", ");
    throw new NotionTransformError(
      page.id,
      `valore non previsto per "${label}": "${raw}". Ammessi: ${allowed}`,
    );
  }
  return found;
}

const publicationStatuses: Readonly<Record<string, PublicationStatus>> = {
  bozza: "draft",
  draft: "draft",
  "in revisione": "review",
  revisione: "review",
  review: "review",
  pubblicato: "published",
  pubblicata: "published",
  published: "published",
  archiviato: "archived",
  archiviata: "archived",
  archived: "archived",
};

const eventStatuses: Readonly<Record<string, EventStatus>> = {
  ...publicationStatuses,
  annullato: "cancelled",
  annullata: "cancelled",
  cancellato: "cancelled",
  cancelled: "cancelled",
};

const categories: Readonly<Record<string, CommunicationCategory>> = {
  avviso: "notice",
  notice: "notice",
  aggiornamento: "update",
  update: "update",
  iniziativa: "initiative",
  initiative: "initiative",
  resoconto: "report",
  verbale: "report",
  report: "report",
  documento: "document",
  document: "document",
};

const attendanceModes: Readonly<Record<string, Event["attendanceMode"]>> = {
  "in presenza": "in-person",
  presenza: "in-person",
  "in-person": "in-person",
  online: "online",
  "a distanza": "online",
  ibrido: "hybrid",
  ibrida: "hybrid",
  hybrid: "hybrid",
};

// L'elenco dei destinatari segue config/institutes.ts: aggiungere un istituto
// li deve bastare, senza toccare questo file.
const audiences: Readonly<Record<string, "all" | InstituteId>> = Object.fromEntries([
  ["tutti", "all"],
  ["tutte", "all"],
  ["all", "all"],
  ...institutes.flatMap((institute) => [
    [normalizeKey(institute.id), institute.id],
    [normalizeKey(institute.name), institute.id],
    [normalizeKey(institute.committeeName), institute.id],
  ]),
]);

/* ------------------------------------------------------------------ *
 * Allegati
 *
 * Notion espone due generi di file. Quelli "external" sono URL scelti da
 * chi redige e restano validi. Quelli "file" sono ospitati da Notion e
 * l'URL e firmato: scade circa un'ora dopo la lettura. Un sito statico
 * pubblicato con quegli indirizzi mostrerebbe allegati funzionanti alla
 * pubblicazione e rotti nel pomeriggio, senza che nulla segnali il guasto.
 * Vengono quindi rifiutati subito, con un messaggio che dice cosa fare.
 * ------------------------------------------------------------------ */

function attachmentId(pageId: string, index: number): string {
  return `${pageId}-allegato-${index + 1}`;
}

export function transformFiles(
  page: NotionPage,
  name: string,
  report: IssueReporter = ignoreIssues,
): Attachment[] {
  const value = property(page, name);
  if (!value) return [];
  if (value.type !== "files") {
    throw new NotionTransformError(page.id, `la proprieta "${name}" non contiene file`);
  }

  const attachments: Attachment[] = [];

  value.files.forEach((file, index) => {
    if (!file.external) {
      // Si perde l'allegato, non la comunicazione: il testo resta pubblicato e
      // il problema viene segnalato a chi puo sistemarlo.
      report({
        pageId: page.id,
        message:
          `l'allegato "${file.name ?? index + 1}" e ospitato da Notion e il suo indirizzo ` +
          "scade dopo circa un'ora: non e stato pubblicato. Caricare il file fra gli asset " +
          "del sito e indicarlo come collegamento esterno.",
      });
      return;
    }
    attachments.push({
      id: attachmentId(page.id, index),
      label: file.name?.trim() || `Allegato ${index + 1}`,
      href: file.external.url,
    });
  });

  return attachments;
}

/* ------------------------------------------------------------------ *
 * Blocchi
 * ------------------------------------------------------------------ */

type BlockPayload = { readonly rich_text?: readonly NotionRichText[] };

function payload(block: NotionBlock): BlockPayload {
  return (block[block.type] as BlockPayload | undefined) ?? {};
}

function blockText(block: NotionBlock): string {
  return plainText(payload(block).rich_text);
}

/**
 * I collegamenti nascosti dentro un testo.
 *
 * In Notion un link puo stare dentro una frase: "iscrizioni <a>a questo
 * modulo</a>". Il contratto congelato non ha un blocco di testo ricco - un
 * paragrafo e una stringa e basta - quindi quell'indirizzo non ha dove
 * andare. Scartarlo lascerebbe il rimando senza destinazione: chi legge
 * vedrebbe "a questo modulo" senza poterci arrivare, e nessuno se ne
 * accorgerebbe. Viene quindi riproposto come blocco `link` subito dopo il
 * testo che lo conteneva, con la parola cliccata come etichetta.
 */
function collectLinks(richText: readonly NotionRichText[] | undefined): ContentBlock[] {
  if (!richText) return [];
  const seen = new Set<string>();
  const links: ContentBlock[] = [];

  for (const fragment of richText) {
    const href = fragment.href;
    if (!href || seen.has(href)) continue;
    seen.add(href);
    links.push({ type: "link", label: fragment.plain_text?.trim() || href, href });
  }

  return links;
}

const LIST_TYPES: Readonly<Record<string, boolean>> = {
  bulleted_list_item: false,
  numbered_list_item: true,
};

// I tipi che il sito rende davvero. Un annidamento sotto un divisore non
// interessa nessuno; uno sotto una voce di elenco e contenuto che sparisce.
const RENDERED_TYPES: Readonly<Record<string, true>> = {
  paragraph: true,
  image: true,
  heading_1: true,
  heading_2: true,
  heading_3: true,
  quote: true,
  bulleted_list_item: true,
  numbered_list_item: true,
};

/**
 * Converte i blocchi di una pagina nel corpo della comunicazione.
 *
 * Notion non ha il concetto di elenco: manda una sequenza di voci
 * indipendenti. Le voci consecutive dello stesso genere vengono qui
 * raccolte in un solo blocco `list`, altrimenti ogni riga diventerebbe un
 * elenco da una voce sola e la resa sarebbe illeggibile.
 *
 * I blocchi vuoti si scartano: in Notion un a capo e un paragrafo senza
 * testo, e lo schema rifiuta il testo vuoto.
 */
export function transformBlocks(
  pageId: string,
  blocks: readonly NotionBlock[],
  report: IssueReporter = ignoreIssues,
): ContentBlock[] {
  const output: ContentBlock[] = [];
  let openList: { ordered: boolean; items: string[] } | null = null;

  const closeList = () => {
    if (openList && openList.items.length > 0) {
      output.push({ type: "list", ordered: openList.ordered, items: openList.items });
    }
    openList = null;
  };

  // I link trovati dentro le voci di un elenco escono dopo l'elenco intero,
  // non in mezzo: spezzarlo renderebbe due elenchi da una voce.
  let listLinks: ContentBlock[] = [];
  const closeListWithLinks = () => {
    closeList();
    output.push(...listLinks);
    listLinks = [];
  };

  for (const block of blocks) {
    if (block.has_children === true && block.type in RENDERED_TYPES) {
      report({
        pageId,
        message:
          `un blocco "${block.type}" contiene elementi annidati che non sono stati ` +
          "pubblicati: il contratto editoriale non prevede annidamenti. Portare quel " +
          "contenuto al primo livello.",
      });
    }

    const ordered = LIST_TYPES[block.type];

    if (ordered !== undefined) {
      const text = blockText(block);
      if (!text) continue;
      if (!openList || openList.ordered !== ordered) {
        closeListWithLinks();
        openList = { ordered, items: [] };
      }
      openList.items.push(text);
      listLinks.push(...collectLinks(payload(block).rich_text));
      continue;
    }

    closeListWithLinks();

    switch (block.type) {
      case "paragraph": {
        const text = blockText(block);
        if (text) {
          output.push({ type: "paragraph", text });
          output.push(...collectLinks(payload(block).rich_text));
        }
        break;
      }
      case "heading_1":
      case "heading_2": {
        // heading_1 in Notion e il titolo piu grande del corpo, ma il titolo
        // della pagina e gia un h1 nel sito: rientra quindi a livello 2.
        const text = blockText(block);
        if (text) output.push({ type: "heading", level: 2, text });
        break;
      }
      case "heading_3": {
        const text = blockText(block);
        if (text) output.push({ type: "heading", level: 3, text });
        break;
      }
      case "quote": {
        const text = blockText(block);
        if (text) {
          output.push({ type: "quote", text });
          output.push(...collectLinks(payload(block).rich_text));
        }
        break;
      }
      case "bookmark":
      case "link_preview": {
        const link = block[block.type] as { url?: string; caption?: readonly NotionRichText[] };
        if (!link?.url) break;
        output.push({ type: "link", label: plainText(link.caption) || link.url, href: link.url });
        break;
      }
      case "image": {
        // L'API Notion non fornisce ne le misure ne un testo alternativo, e
        // l'indirizzo del file caricato scade entro l'ora. Tutti e tre i dati
        // arrivano dalla copia locale (content/media-mirror.ts), che scarica
        // il file, lo misura e prende l'alt dalla didascalia. Un'immagine che
        // arriva qui senza uno dei tre non e stata specchiata: pubblicarla
        // significherebbe un indirizzo che si rompe o un salto di
        // impaginazione a caricamento avvenuto.
        const payload = block.image as
          | { external?: { url?: string }; file?: { url?: string } }
          | undefined;
        const src = payload?.external?.url;
        const width = typeof block.width === "number" ? block.width : undefined;
        const height = typeof block.height === "number" ? block.height : undefined;
        const alt = typeof block.alt === "string" ? block.alt.trim() : "";

        if (!src || width === undefined || height === undefined || !alt) {
          report({
            pageId,
            message:
              "un'immagine nel corpo non e stata pubblicata: manca la copia locale, " +
              "le misure o la didascalia che fa da testo alternativo.",
          });
          break;
        }

        output.push({ type: "image", image: { src, alt, width, height } });
        break;
      }
      default:
        // Divisori, indici, incorporamenti: non hanno resa nel sito e non
        // portano testo. Ometterli e corretto, non una perdita.
        break;
    }
  }

  closeListWithLinks();
  return output;
}

/* ------------------------------------------------------------------ *
 * Pagine
 *
 * I nomi delle proprieta sono quelli che chi redige vede in Notion, in
 * italiano. Sono raccolti qui in un solo posto: se una colonna viene
 * rinominata, si cambia questa tabella e nient'altro.
 * ------------------------------------------------------------------ */

export const COMMUNICATION_PROPERTIES = {
  title: "Titolo",
  routeId: "Percorso",
  summary: "Sommario",
  audience: "Destinatari",
  category: "Categoria",
  status: "Stato",
  publishedAt: "Pubblicato il",
  updatedAt: "Aggiornato il",
  sourceLabel: "Fonte",
  sourceUrl: "URL fonte",
  attachments: "Allegati",
  featured: "In evidenza",
  urgentUntil: "Urgente fino a",
} as const;

export const EVENT_PROPERTIES = {
  title: "Titolo",
  summary: "Sommario",
  audience: "Destinatari",
  status: "Stato",
  when: "Quando",
  location: "Luogo",
  attendanceMode: "Modalita",
  externalUrl: "Collegamento",
  publishedAt: "Pubblicato il",
} as const;

const ROUTE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function readTimestamp(page: NotionPage, name: string, label: string): string | undefined {
  const date = readDate(page, name);
  if (!date) return undefined;
  return normalizeDateTime(page.id, date.start, label);
}

export function transformCommunication(
  page: NotionPage,
  blocks: readonly NotionBlock[] = [],
  report: IssueReporter = ignoreIssues,
): Communication {
  const P = COMMUNICATION_PROPERTIES;

  const routeId = requireText(page, P.routeId);
  if (!ROUTE_ID.test(routeId)) {
    throw new NotionTransformError(
      page.id,
      `"${P.routeId}" vale "${routeId}" ma deve essere in minuscolo con trattini, ` +
        "per esempio assemblea-di-novembre. E l'indirizzo pubblico della comunicazione: " +
        "una volta pubblicato non va piu cambiato.",
    );
  }

  // Il fallback su created_time e last_edited_time evita che una data
  // dimenticata blocchi la pubblicazione: Notion li tiene comunque.
  const publishedAt =
    readTimestamp(page, P.publishedAt, P.publishedAt) ??
    (page.created_time && normalizeDateTime(page.id, page.created_time, P.publishedAt));
  if (!publishedAt) {
    throw new NotionTransformError(page.id, `manca la proprieta obbligatoria "${P.publishedAt}"`);
  }

  const updatedAt =
    readTimestamp(page, P.updatedAt, P.updatedAt) ??
    (page.last_edited_time && normalizeDateTime(page.id, page.last_edited_time, P.updatedAt)) ??
    publishedAt;

  return {
    id: page.id,
    routeId,
    title: requireText(page, P.title),
    summary: requireText(page, P.summary),
    body: transformBlocks(page.id, blocks, report),
    audience: lookup(page, P.audience, readChoice(page, P.audience), audiences, "all"),
    category: lookup(page, P.category, readChoice(page, P.category), categories),
    status: lookup(page, P.status, readChoice(page, P.status), publicationStatuses),
    publishedAt,
    updatedAt,
    ...optionalField("sourceLabel", optionalText(page, P.sourceLabel)),
    ...optionalField("sourceUrl", readUrl(page, P.sourceUrl)),
    attachments: transformFiles(page, P.attachments, report),
    featured: readCheckbox(page, P.featured),
    ...optionalField("urgentUntil", readTimestamp(page, P.urgentUntil, P.urgentUntil)),
  };
}

export function transformEvent(page: NotionPage): Event {
  const P = EVENT_PROPERTIES;

  const when = readDate(page, P.when);
  if (!when) {
    throw new NotionTransformError(page.id, `manca la proprieta obbligatoria "${P.when}"`);
  }

  const publishedAt =
    readTimestamp(page, P.publishedAt, P.publishedAt) ??
    (page.created_time && normalizeDateTime(page.id, page.created_time, P.publishedAt));
  if (!publishedAt) {
    throw new NotionTransformError(page.id, `manca la proprieta obbligatoria "${P.publishedAt}"`);
  }

  return {
    id: page.id,
    title: requireText(page, P.title),
    ...optionalField("summary", optionalText(page, P.summary)),
    audience: lookup(page, P.audience, readChoice(page, P.audience), audiences, "all"),
    // Lo stato annullato viene conservato, non filtrato: un incontro
    // annullato deve poter essere mostrato come tale a chi contava di esserci.
    status: lookup(page, P.status, readChoice(page, P.status), eventStatuses),
    startsAt: normalizeDateTime(page.id, when.start, `${P.when} (inizio)`),
    ...optionalField(
      "endsAt",
      when.end ? normalizeDateTime(page.id, when.end, `${P.when} (fine)`) : undefined,
    ),
    timezone: ROME,
    ...optionalField("location", optionalText(page, P.location)),
    attendanceMode: lookup(
      page,
      P.attendanceMode,
      readChoice(page, P.attendanceMode),
      attendanceModes,
      "in-person",
    ),
    ...optionalField("externalUrl", readUrl(page, P.externalUrl)),
    publishedAt,
  };
}

/**
 * Omette la chiave quando il valore manca.
 *
 * Serve perche lo schema usa `.strict()` e i campi facoltativi: una chiave
 * presente con valore `undefined` non e la stessa cosa di una chiave assente.
 */
function optionalField<K extends string, V>(key: K, value: V | undefined) {
  return (value === undefined ? {} : { [key]: value }) as { [P in K]?: V };
}

export type NotionPageWithBlocks = {
  readonly page: NotionPage;
  readonly blocks: readonly NotionBlock[];
};

/**
 * Assembla il pacchetto grezzo, che va poi passato a `parseContentBundle`.
 *
 * Ogni pagina viene trasformata per conto suo. Una che non ce la fa - percorso
 * malformato, sommario mai scritto - viene lasciata indietro e segnalata,
 * invece di far cadere l'intera pubblicazione: il sito di un comitato non deve
 * restare fermo perche una pagina su trenta ha un campo sbagliato.
 *
 * Vale per i problemi della singola pagina. I conflitti fra pagine - due
 * comunicazioni con lo stesso indirizzo pubblico - restano bloccanti, perche
 * scegliere quale delle due tenere non spetta a questo codice.
 */
export function transformContentBundle(
  input: {
    readonly communications: readonly NotionPageWithBlocks[];
    readonly events: readonly NotionPage[];
  },
  report: IssueReporter = ignoreIssues,
) {
  const communications: Communication[] = [];
  const events: Event[] = [];

  for (const { page, blocks } of input.communications) {
    try {
      communications.push(transformCommunication(page, blocks, report));
    } catch (error) {
      report({ pageId: page.id, message: describe(error) });
    }
  }

  for (const page of input.events) {
    try {
      events.push(transformEvent(page));
    } catch (error) {
      report({ pageId: page.id, message: describe(error) });
    }
  }

  return { communications, events };
}

function describe(error: unknown): string {
  if (error instanceof NotionTransformError) {
    // Il prefisso con l'id e gia nella segnalazione: qui resta il solo motivo.
    return error.message.slice(error.message.indexOf(": ") + 2);
  }
  return error instanceof Error ? error.message : String(error);
}

/* ------------------------------------------------------------------ *
 * Lavori in corso
 *
 * Una bozza in Notion e per definizione incompleta: il sommario manca, la
 * data non c'e ancora, il percorso non e stato deciso. Trasformarla
 * significherebbe pretendere da lei cio che vale per un contenuto finito, e
 * un errore su una bozza fermerebbe la build dell'intero sito. Chi ha appena
 * aperto una pagina nuova in Notion non deve poter mettere offline le
 * comunicazioni gia pubblicate.
 *
 * Queste pagine vengono quindi scartate prima di essere trasformate. La
 * lettura e volutamente indulgente: se lo stato non si riconosce, la pagina
 * viene tenuta e sara la trasformazione a fermarsi con un errore chiaro. Un
 * refuso nella tendina non deve passare per bozza.
 *
 * Restano invece pubblicati, archiviati e annullati: sono contenuti finiti, e
 * la decisione su quali di essi siano pubblici non e presa qui. Quella regola
 * vive in LocalContentRepository e deve continuare a stare in un posto solo.
 * ------------------------------------------------------------------ */

const STATUS_PROPERTY = "Stato";
const WORK_IN_PROGRESS: ReadonlySet<EventStatus> = new Set<EventStatus>(["draft", "review"]);

export function isWorkInProgress(page: NotionPage): boolean {
  const value = page.properties[STATUS_PROPERTY];
  if (!value) return false;

  const raw =
    value.type === "select"
      ? value.select?.name
      : value.type === "status"
        ? value.status?.name
        : undefined;
  if (!raw) return false;

  const status = eventStatuses[normalizeKey(raw)];
  return status !== undefined && WORK_IN_PROGRESS.has(status);
}

/* ------------------------------------------------------------------ *
 * Selettori
 *
 * Funzioni pure sui contenuti gia validati. Stanno qui e non nei componenti
 * perche sono decisioni sui dati, non sulla resa, e vanno provate senza
 * montare una pagina.
 * ------------------------------------------------------------------ */

const romeDayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: ROME,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * L'istante oltre il quale un appuntamento e da considerarsi concluso.
 *
 * Quando la fine e dichiarata si usa quella. Quando manca si prende la fine
 * della giornata romana in cui l'incontro cade, non il suo inizio: altrimenti
 * una riunione delle 18:00 senza orario di chiusura sparirebbe dalla pagina
 * alle 18:00 in punto, cioe proprio mentre qualcuno la sta cercando per
 * raggiungerla. Sbagliare per eccesso costa una riga in piu in agenda per
 * qualche ora; sbagliare per difetto nasconde un incontro a chi voleva esserci.
 */
function endOfEvent(event: Event): number {
  if (event.endsAt) return Date.parse(event.endsAt);
  const romeDay = romeDayFormat.format(new Date(event.startsAt));
  const nextDay = new Date(`${romeDay}T00:00:00Z`);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  return Date.parse(romeMidnight(romeDayFormat.format(nextDay)));
}

/**
 * Gli appuntamenti non ancora conclusi, dal piu vicino.
 *
 * `listEvents` restituisce tutto l'archivio, passato compreso: una sezione
 * intitolata "Prossimi appuntamenti" mostrerebbe le riunioni dell'anno scorso.
 */
export function upcomingEvents(
  events: readonly Event[],
  now: Date = new Date(),
): readonly Event[] {
  const instant = now.getTime();
  return events.filter((event) => endOfEvent(event) >= instant);
}

/** Gli appuntamenti gia conclusi, dal piu recente. */
export function pastEvents(events: readonly Event[], now: Date = new Date()): readonly Event[] {
  const instant = now.getTime();
  return events.filter((event) => endOfEvent(event) < instant).toReversed();
}

export type LeadOptions = {
  readonly now?: Date;
  readonly limit?: number;
};

/**
 * Le comunicazioni da mettere in cima alla home.
 *
 * `urgentUntil` esiste negli schemi ma nessuno lo leggeva: senza questo
 * passaggio una comunicazione urgente resterebbe dov'e finita per data, cioe
 * eventualmente sotto una in evidenza piu vecchia. L'urgenza vale finche la
 * scadenza non e passata, poi il contenuto torna nell'ordine consueto senza
 * bisogno che qualcuno tolga la spunta.
 *
 * L'ordine di partenza - in evidenza, poi per data - arriva dal repository e
 * qui non viene rifatto: si sposta soltanto cio che e urgente adesso.
 */
export function leadCommunications(
  communications: readonly Communication[],
  { now = new Date(), limit }: LeadOptions = {},
): readonly Communication[] {
  const instant = now.getTime();
  const isUrgent = (communication: Communication) =>
    communication.urgentUntil !== undefined && Date.parse(communication.urgentUntil) > instant;

  const ordered = [
    ...communications.filter(isUrgent),
    ...communications.filter((communication) => !isUrgent(communication)),
  ];

  return limit === undefined ? ordered : ordered.slice(0, limit);
}
