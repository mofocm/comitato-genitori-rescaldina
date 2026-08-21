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
import { leadCommunications, pastEvents, upcomingEvents } from "./transforms.ts";
import type { Communication, Event } from "./types.ts";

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

/** Quante comunicazioni compaiono in home. Oltre, la home diventa un giornale. */
export const HOME_UPDATES = 3;

/**
 * Gli aggiornamenti da mostrare in home.
 *
 * Solo pubblicato: l'archiviato resta nell'archivio. L'ordine arriva dal
 * repository - in evidenza, poi per data - e leadCommunications sposta in
 * cima solo cio che e urgente adesso, cioe finche "Urgente fino a" non e
 * passata. Dopo, il contenuto torna al suo posto senza che nessuno debba
 * togliere una spunta.
 *
 * L'elenco puo essere vuoto, ed e un caso previsto: la home non mostra la
 * sezione invece di mostrare un riquadro vuoto. Un sito che dichiara di non
 * avere niente da dire fa piu danno di un sito che non lo dice.
 */
export async function listHomeUpdates(): Promise<readonly Communication[]> {
  const published = await repository.listCommunications();
  return leadCommunications(published, { limit: HOME_UPDATES });
}

/**
 * L'archivio completo: pubblicato e archiviato insieme.
 *
 * Qui l'urgenza non si applica. Un archivio ordinato per urgenza cambierebbe
 * ordine da solo col passare dei giorni, e chi torna a cercare qualcosa lo
 * troverebbe ogni volta in un posto diverso.
 */
export async function listAllUpdates(): Promise<readonly Communication[]> {
  return repository.listCommunications({ includeArchived: true });
}

/** Una comunicazione dal suo percorso pubblico, archiviate comprese. */
export async function findUpdate(routeId: string): Promise<Communication | undefined> {
  const all = await listAllUpdates();
  return all.find((communication) => communication.routeId === routeId);
}

/**
 * I percorsi da esportare come pagine.
 *
 * L'esportazione statica non scopre le rotte: le pagine di dettaglio esistono
 * solo se qualcuno le elenca, e questo e l'unico elenco.
 */
export async function updateRoutes(): Promise<readonly string[]> {
  return (await listAllUpdates()).map(({ routeId }) => routeId);
}
