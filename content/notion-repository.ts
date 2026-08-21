// Adattatore Notion: prende le pagine da un client iniettato, le trasforma,
// le valida e poi delega a LocalContentRepository l'ordinamento e la scelta
// di cosa e pubblico.
//
// La delega non e pigrizia: la regola su quali stati compaiono - inclusi gli
// eventi annullati, che restano visibili - deve esistere in un solo posto.
// Riscriverla qui significherebbe che un giorno le due sorgenti mostrerebbero
// cose diverse a seconda di dove arriva il contenuto.
//
// Il client e un'interfaccia e non una dipendenza concreta: i test girano
// senza rete, senza token e senza toccare Notion.

import { LocalContentRepository } from "./local-repository.ts";
import type { CommunicationView } from "./local-repository.ts";
import type { ContentRepository } from "./repository.ts";
import type { MirrorInput } from "./media-mirror.ts";
import { isWorkInProgress, transformContentBundle } from "./transforms.ts";
import type { ContentIssue, NotionBlock, NotionPage } from "./transforms.ts";
import type { Communication, Event } from "./types.ts";

/** Una pagina di risultati dell'API Notion. */
export type NotionPageList<T> = {
  readonly results: readonly T[];
  readonly has_more?: boolean;
  readonly next_cursor?: string | null;
};

/**
 * Il minimo che serve dell'API Notion.
 *
 * Chi implementa questa interfaccia si occupa del token e della rete; qui
 * dentro non entra nessun segreto.
 */
export interface NotionClient {
  queryDatabase(databaseId: string, cursor?: string): Promise<NotionPageList<NotionPage>>;
  listBlockChildren(pageId: string, cursor?: string): Promise<NotionPageList<NotionBlock>>;
}

export type NotionRepositoryOptions = {
  readonly client: NotionClient;
  readonly communicationsDatabaseId: string;
  readonly eventsDatabaseId: string;
  /** Come in LocalContentRepository: i dati di prova richiedono un consenso. */
  readonly allowFixtures?: boolean;
  /**
   * Copia i file di Notion sul sito prima della trasformazione.
   *
   * Sta qui e non dentro le trasformazioni perche richiede rete e disco,
   * che le trasformazioni non hanno e non devono avere. Quando manca, i file
   * caricati su Notion restano con il loro indirizzo firmato e transforms.ts
   * li rifiuta: e il comportamento di prima, e va bene per i test.
   */
  readonly mirror?: (input: MirrorInput) => Promise<MirrorInput>;
};

// Una risposta che continua a dichiarare altre pagine senza mai finire
// bloccherebbe la build per sempre. Il limite e alto rispetto a qualunque
// archivio plausibile di un comitato, e sbagliare rumorosamente e meglio
// che restare appesi.
const MAX_PAGES = 50;

async function collect<T>(
  fetchPage: (cursor?: string) => Promise<NotionPageList<T>>,
  label: string,
): Promise<T[]> {
  const items: T[] = [];
  let cursor: string | undefined;

  for (let round = 0; round < MAX_PAGES; round += 1) {
    const response = await fetchPage(cursor);
    items.push(...response.results);
    if (!response.has_more) return items;
    if (!response.next_cursor) {
      throw new Error(`${label}: la risposta dichiara altri risultati ma non indica da dove`);
    }
    cursor = response.next_cursor;
  }

  throw new Error(`${label}: superate ${MAX_PAGES} pagine di risultati`);
}

type Loaded = {
  readonly repository: LocalContentRepository;
  readonly issues: readonly ContentIssue[];
};

export class NotionContentRepository implements ContentRepository {
  readonly #options: NotionRepositoryOptions;
  #loaded: Promise<Loaded> | undefined;

  constructor(options: NotionRepositoryOptions) {
    this.#options = options;
  }

  /**
   * Legge Notion una volta sola.
   *
   * L'esportazione statica interroga il server piu volte, una per rotta: senza
   * questa memoria ogni pagina del sito rifarebbe l'intero giro di chiamate,
   * e due rotte potrebbero perfino essere costruite da versioni diverse dello
   * stesso contenuto. La promessa viene conservata prima di essere attesa,
   * cosi anche richieste simultanee condividono la stessa lettura.
   */
  #load(): Promise<Loaded> {
    if (!this.#loaded) {
      this.#loaded = this.#read().catch((error) => {
        // Un errore non deve restare in cache: la lettura successiva deve
        // poter riprovare invece di ripetere per sempre lo stesso guasto.
        this.#loaded = undefined;
        throw error;
      });
    }
    return this.#loaded;
  }

  async #read(): Promise<Loaded> {
    const { client, communicationsDatabaseId, eventsDatabaseId, allowFixtures } = this.#options;

    const [allCommunicationPages, allEventPages] = await Promise.all([
      collect((cursor) => client.queryDatabase(communicationsDatabaseId, cursor), "Comunicazioni"),
      collect((cursor) => client.queryDatabase(eventsDatabaseId, cursor), "Appuntamenti"),
    ]);

    // Le bozze escono di scena prima di essere trasformate: sono incomplete
    // per definizione e un loro errore fermerebbe la pubblicazione di tutto il
    // resto. Vedi isWorkInProgress per il perche la lettura sia indulgente.
    const communicationPages = allCommunicationPages.filter((page) => !isWorkInProgress(page));
    const eventPages = allEventPages.filter((page) => !isWorkInProgress(page));

    // I blocchi si leggono solo per le pagine rimaste: e una richiesta per
    // comunicazione, e su un archivio pieno di bozze sarebbero quasi tutte
    // sprecate per contenuto che nessuno vedra.
    const communications = await Promise.all(
      communicationPages.map(async (page) => ({
        page,
        blocks: await collect(
          (cursor) => client.listBlockChildren(page.id, cursor),
          `Blocchi della pagina ${page.id}`,
        ),
      })),
    );

    const issues: ContentIssue[] = [];

    // La copia dei file avviene qui, fra la lettura e la trasformazione: e
    // l'ultimo momento in cui esistono ancora gli indirizzi firmati, e il
    // primo in cui si sa quali pagine verranno davvero pubblicate. Farla
    // prima significherebbe scaricare gli allegati delle bozze.
    const { communications: mirroredCommunications, events: mirroredEvents } = this.#options.mirror
      ? await this.#options.mirror({ communications, events: eventPages })
      : { communications, events: eventPages };

    const bundle = transformContentBundle(
      { communications: mirroredCommunications, events: mirroredEvents },
      (issue) => issues.push(issue),
    );

    // parseContentBundle e dentro LocalContentRepository: la validazione resta
    // una sola, quella congelata negli schemi.
    const repository = new LocalContentRepository(bundle, { allowFixtures });
    return { repository, issues };
  }

  async listCommunications(view: CommunicationView = {}): Promise<readonly Communication[]> {
    return (await this.#load()).repository.listCommunications(view);
  }

  async listEvents(): Promise<readonly Event[]> {
    return (await this.#load()).repository.listEvents();
  }

  /**
   * Cio che non e stato pubblicato, e perche.
   *
   * Va letto dopo l'esportazione e mostrato a qualcuno. Un elenco che nessuno
   * guarda equivale a non averlo raccolto: la differenza fra scartare in
   * silenzio e segnalare sta tutta in chi legge questa lista.
   */
  async issues(): Promise<readonly ContentIssue[]> {
    return (await this.#load()).issues;
  }
}
