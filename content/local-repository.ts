import type { ContentRepository } from "./repository.ts";
import { parseContentBundle } from "./schemas.ts";
import type { Communication, ContentBundle, Event } from "./types.ts";

type LocalRepositoryOptions = {
  allowFixtures?: boolean;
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

  async listCommunications(): Promise<readonly Communication[]> {
    return this.#content.communications
      .filter(({ status }) => status === "published")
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
