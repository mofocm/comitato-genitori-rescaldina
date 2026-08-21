// Decide che cosa togliere dal server, e niente altro.
//
// La decisione sta qui e non dentro il workflow perche una cancellazione
// scritta in bash e una cancellazione che nessuno puo provare. Qui e una
// funzione pura: si danno gli elenchi remoti e il pacchetto, si ottiene la
// lista. Il workflow esegue e basta.
//
// Due sole cartelle, ed e il punto che rende sicura l'operazione:
// /aggiornamenti/ e /media/generated/ le costruisce interamente
// l'esportazione. Quello che ci sta dentro e nostro e di nessun altro,
// quindi "non e nel pacchetto" vuol dire davvero "non esiste piu". Fuori di
// li non si tocca niente: regolamenti, PDF, caratteri e pagine fisse restano
// dove sono anche se un giorno l'esportazione smettesse di produrli.

import { existsSync } from "node:fs";
import { join } from "node:path";

/** Oltre questo numero ci si ferma: un export andato male non deve svuotare l'archivio. */
export const MAX_REMOVALS = 40;

export class TooManyRemovals extends Error {
  constructor(count) {
    super(`Cancellazioni richieste: ${count}. Troppe: mi fermo.`);
    this.name = "TooManyRemovals";
  }
}

function clean(entries) {
  return entries
    .map((entry) => entry.trim())
    .filter((entry) => entry && entry !== "." && entry !== "..");
}

/**
 * I file da togliere, dati gli elenchi remoti e cosa contiene il pacchetto.
 *
 * `has` risponde se un percorso relativo esiste nel pacchetto: iniettabile,
 * cosi il test non deve costruire cartelle vere.
 */
export function planRemovals({ updates = [], media = [] }, has) {
  const removals = [];

  for (const entry of clean(updates)) {
    // L'archivio non e una comunicazione: e la pagina elenco, e sta nel
    // pacchetto sempre.
    if (entry === "index.html") continue;
    const file = `aggiornamenti/${entry}/index.html`;
    if (!has(file)) removals.push(file);
  }

  for (const entry of clean(media)) {
    const file = `media/generated/${entry}`;
    if (!has(file)) removals.push(file);
  }

  if (removals.length > MAX_REMOVALS) throw new TooManyRemovals(removals.length);
  return removals;
}

/** Le cartelle rimaste vuote dopo aver tolto la loro unica pagina. */
export function emptyDirectories(removals) {
  return removals
    .filter((file) => file.startsWith("aggiornamenti/") && file.endsWith("/index.html"))
    .map((file) => file.slice(0, -"/index.html".length));
}

// Uso dal workflow:
//   node scripts/prune-plan.mjs <cartella-pacchetto> <elenco-aggiornamenti> <elenco-media>
// Gli elenchi arrivano come stringhe con un nome per riga.
if (process.argv[1] && process.argv[1].endsWith("prune-plan.mjs")) {
  const [root, updates, media] = process.argv.slice(2);
  const removals = planRemovals(
    { updates: (updates ?? "").split("\n"), media: (media ?? "").split("\n") },
    (file) => existsSync(join(root, file)),
  );
  for (const file of removals) console.log(file);
}
