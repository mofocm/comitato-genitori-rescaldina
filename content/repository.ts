import type { Communication, Event } from "./types.ts";

export interface ContentRepository {
  listCommunications(): Promise<readonly Communication[]>;
  listEvents(): Promise<readonly Event[]>;
}
