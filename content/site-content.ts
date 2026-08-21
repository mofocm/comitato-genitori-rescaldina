// Il contenuto che le pagine leggono.
//
// Le pagine non parlano con Notion. Notion viene letto una volta sola, da
// scripts/fetch-notion.mjs, che scrive content/generated/content.ts; qui il
// contenuto e gia un dato locale, gia validato dagli schemi congelati.
//
// Il motivo non e l'eleganza. L'esportazione statica interroga il server una
// volta per rotta: leggendo Notion dalle pagine, ogni rotta rifarebbe il giro
// completo delle chiamate, e due pagine potrebbero essere costruite da due
// versioni diverse dello stesso archivio. Inoltre la CI resta deterministica:
// senza rete, senza segreti, sempre lo stesso risultato.

import { generatedContent } from "./generated/content.ts";
import { LocalContentRepository } from "./local-repository.ts";
import { pastEvents, upcomingEvents } from "./transforms.ts";
import type { Event } from "./types.ts";

// Passa dagli schemi: se il file generato fosse malformato, la build si ferma
// qui invece di pubblicare una pagina rotta.
const repository = new LocalContentRepository(generatedContent);

// "Prossimo" e "passato" si decidono al momento della generazione del sito,
// non al momento della visita: le pagine sono file statici. Un appuntamento
// scaduto resta quindi in elenco finche non si ripubblica. E il prezzo del
// sito statico, ed e il motivo per cui ripubblicare deve restare facile.
export async function listUpcomingEvents(): Promise<readonly Event[]> {
  return upcomingEvents(await repository.listEvents());
}

export async function listPastEvents(): Promise<readonly Event[]> {
  return pastEvents(await repository.listEvents());
}
