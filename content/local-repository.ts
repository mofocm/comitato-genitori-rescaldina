import type { ContentRepository } from "./repository.ts";
import { parseContentBundle } from "./schemas.ts";
import type { Communication, ContentBundle, Event } from "./types.ts";

type LocalRepositoryOptions = {
  allowFixtures?: boolean;
};

/**
 * Archiviato non vuol dire cancellato.
 *
 * Una comunicazione archiviata sparisce dalla home ma resta nell'archivio:
 * chi cerca cosa fu deciso l'anno scorso deve poterlo ritrovare. Chi chiede
 * l'elenco senza opzioni riceve solo il pubblicato, che e il caso normale e
 * quello in cui sbagliare costa di piu.
 */
export type CommunicationView = {
  includeArchived?: boolean;
};

function containsFixtures(bundle: ContentBundle) {
  return [...bundle.communications, ...bundle.events].some(({ id }) => id.startsWith("fixture-"));
}

export class LocalContentRepository implements ContentRepository {
  readonly #content: ContentBundle;

  constructor(input: unknown, options: LocalRepositoryOptions = {}) {
    this.#content = parseContentBundle(input);
    if (containsFixtures(this.#content) && !options.allowFixtures) {
      throw new Error("Le fixture richiedono allowFixtures: true");
    }
  }

  async listCommunications({ includeArchived = false }: CommunicationView = {}): Promise<
    readonly Communication[]
  > {
    return this.#content.communications
      .filter(({ status }) => status === "published" || (includeArchived && status === "archived"))
      .toSorted((left, right) =>
        Number(right.featured) - Number(left.featured) ||
        Date.parse(right.publishedAt) - Date.parse(left.publishedAt),
      );
  }

  async listEvents(): Promise<readonly Event[]> {
    return this.#content.events
      .filter(({ status }) => status === "published" || status === "cancelled")
      .toSorted((left, right) => Date.parse(left.startsAt) - Date.parse(right.startsAt));
  }
}
