// Specchia gli allegati e le immagini di Notion sul sito.
//
// Notion serve i file caricati dietro un indirizzo firmato che scade dopo
// circa un'ora. Pubblicarlo significa avere allegati che funzionano al
// momento del deploy e sono rotti nel pomeriggio, senza che nulla lo segnali:
// il collegamento c'e, la pagina risponde, il file non arriva. Finora quei
// file venivano scartati; ora vengono copiati sul sito.
//
// La copia avviene PRIMA della trasformazione. Le pagine vengono riscritte
// sostituendo il file Notion con un collegamento esterno che punta al file
// locale, cosi transforms.ts continua a vedere soltanto indirizzi esterni e
// la sua regola contro gli indirizzi Notion resta come ultima rete: se un
// giorno scatta, vuol dire che qualcosa qui non ha funzionato.
//
// Qui dentro non c'e rete e non c'e disco: lo store e iniettato. I test
// girano senza scaricare niente.

import type { NotionBlock, NotionPage, NotionProperty, ContentIssue, IssueReporter } from "./transforms.ts";

/** Un file gia copiato sul sito, con quello che serve per pubblicarlo. */
export type StoredAsset = {
  /** Percorso pubblico, per esempio /media/generated/ab12….webp */
  readonly url: string;
  readonly mediaType: string;
  /** Solo per le immagini: lo schema le pretende entrambe. */
  readonly width?: number;
  readonly height?: number;
};

export type StoreRequest = {
  readonly sourceUrl: string;
  /** Le immagini vengono convertite e misurate; gli allegati no. */
  readonly kind: "attachment" | "image";
  readonly label?: string;
};

export interface MediaStore {
  store(request: StoreRequest): Promise<StoredAsset>;
}

/** Rifiuto motivato: tipo non ammesso, file troppo grande, scaricamento fallito. */
export class MediaRejected extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MediaRejected";
  }
}

/**
 * Gli indirizzi che non devono mai finire nel pacchetto pubblicato.
 *
 * Sono i domini da cui Notion serve i file caricati, con firma e scadenza.
 * Il controllo e volutamente largo: meglio bloccare un indirizzo innocuo e
 * accorgersene subito, che pubblicarne uno che smette di funzionare mentre
 * nessuno guarda.
 */
const TEMPORARY_HOSTS = [
  "prod-files-secure.s3.us-west-2.amazonaws.com",
  "s3.us-west-2.amazonaws.com",
  "amazonaws.com",
  "notion-static.com",
  "secure.notion-static.com",
  "file.notion.so",
];

export function isTemporaryNotionUrl(url: string): boolean {
  let host: string;
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    return false;
  }
  return TEMPORARY_HOSTS.some((bad) => host === bad || host.endsWith(`.${bad}`));
}

/* ------------------------------------------------------------------ *
 * Riscrittura
 * ------------------------------------------------------------------ */

function externalFile(url: string, name?: string) {
  return name === undefined ? { external: { url } } : { name, external: { url } };
}

async function mirrorFilesProperty(
  pageId: string,
  name: string,
  property: Extract<NotionProperty, { type: "files" }>,
  store: MediaStore,
  report: IssueReporter,
): Promise<NotionProperty> {
  const files: { name?: string; external: { url: string } }[] = [];

  for (const [index, file] of property.files.entries()) {
    const label = file.name?.trim() || `Allegato ${index + 1}`;

    // Gia esterno: si pubblica com'e. Chi ha messo a mano un indirizzo
    // altrui si assume che sappia dove punta.
    if (file.external) {
      files.push(externalFile(file.external.url, file.name));
      continue;
    }

    try {
      const asset = await store.store({ sourceUrl: file.file.url, kind: "attachment", label });
      files.push(externalFile(asset.url, file.name));
    } catch (error) {
      // Si perde l'allegato, non la comunicazione: il testo resta pubblicato
      // e il problema arriva a chi puo sistemarlo.
      report({
        pageId,
        message:
          `l'allegato "${label}" della proprieta "${name}" non e stato pubblicato: ` +
          (error instanceof Error ? error.message : String(error)),
      });
    }
  }

  return { type: "files", files };
}

/** Copia i file di una pagina e restituisce la pagina riscritta. */
export async function mirrorPage(
  page: NotionPage,
  store: MediaStore,
  report: IssueReporter = () => {},
): Promise<NotionPage> {
  const properties: Record<string, NotionProperty> = { ...page.properties };
  let changed = false;

  for (const [name, property] of Object.entries(page.properties)) {
    if (property.type !== "files") continue;
    if (!property.files.some((file) => file.file)) continue;
    properties[name] = await mirrorFilesProperty(page.id, name, property, store, report);
    changed = true;
  }

  return changed ? { ...page, properties } : page;
}

type NotionImagePayload = {
  readonly caption?: readonly { readonly plain_text?: string }[];
  readonly external?: { readonly url: string };
  readonly file?: { readonly url: string };
};

/**
 * Copia le immagini di una pagina, misurandole.
 *
 * Il testo alternativo e obbligatorio e arriva dalla didascalia. Senza,
 * l'immagine non viene pubblicata: un'immagine senza alternativa testuale e
 * invisibile a chi usa uno screen reader e a chi ha la connessione lenta, e
 * un alt inventato dal programma sarebbe peggio di nessun alt - descriverebbe
 * con sicurezza qualcosa che non ha visto.
 */
export async function mirrorBlocks(
  pageId: string,
  blocks: readonly NotionBlock[],
  store: MediaStore,
  report: IssueReporter = () => {},
): Promise<NotionBlock[]> {
  const output: NotionBlock[] = [];

  for (const block of blocks) {
    if (block.type !== "image") {
      output.push(block);
      continue;
    }

    const payload = block.image as NotionImagePayload | undefined;
    const sourceUrl = payload?.file?.url ?? payload?.external?.url;
    const alt = (payload?.caption ?? [])
      .map((fragment) => fragment.plain_text ?? "")
      .join("")
      .trim();

    if (!sourceUrl) {
      report({ pageId, message: "un blocco immagine non ha un indirizzo: non e stato pubblicato." });
      continue;
    }

    if (!alt) {
      report({
        pageId,
        message:
          "un'immagine non ha didascalia e non e stata pubblicata. La didascalia diventa il " +
          "testo alternativo: serve a chi non vede l'immagine, e nessuno puo scriverlo al " +
          "posto di chi l'ha scelta.",
      });
      continue;
    }

    try {
      const asset = await store.store({ sourceUrl, kind: "image", label: alt });
      if (asset.width === undefined || asset.height === undefined) {
        throw new MediaRejected("non e stato possibile misurarla");
      }
      output.push({
        ...block,
        image: { external: { url: asset.url }, caption: payload?.caption ?? [] },
        // Misure prese dal file vero: lo schema le pretende, e indovinarle
        // produrrebbe salti di impaginazione a caricamento avvenuto.
        width: asset.width,
        height: asset.height,
        alt,
      });
    } catch (error) {
      report({
        pageId,
        message:
          "un'immagine del corpo non e stata pubblicata: " +
          (error instanceof Error ? error.message : String(error)),
      });
    }
  }

  return output;
}

export type MirrorInput = {
  readonly communications: readonly { readonly page: NotionPage; readonly blocks: readonly NotionBlock[] }[];
  readonly events: readonly NotionPage[];
};

/** Specchia tutto quello che una lettura di Notion ha portato a casa. */
export async function mirrorContent(
  input: MirrorInput,
  store: MediaStore,
  report: IssueReporter = () => {},
): Promise<MirrorInput> {
  const communications = [];
  for (const entry of input.communications) {
    communications.push({
      page: await mirrorPage(entry.page, store, report),
      blocks: await mirrorBlocks(entry.page.id, entry.blocks, store, report),
    });
  }

  const events = [];
  for (const page of input.events) {
    events.push(await mirrorPage(page, store, report));
  }

  return { communications, events };
}

/**
 * Cerca indirizzi temporanei in un contenuto gia trasformato.
 *
 * E l'ultimo controllo prima della pubblicazione: se qui salta fuori un
 * indirizzo firmato, vuol dire che la copia non ha coperto un caso, e il
 * pacchetto conterrebbe collegamenti destinati a rompersi entro l'ora.
 */
export function findTemporaryUrls(value: unknown, path = "$"): ContentIssue[] {
  if (typeof value === "string") {
    return isTemporaryNotionUrl(value) ? [{ pageId: path, message: `indirizzo temporaneo: ${value}` }] : [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => findTemporaryUrls(item, `${path}[${index}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => findTemporaryUrls(item, `${path}.${key}`));
  }
  return [];
}
