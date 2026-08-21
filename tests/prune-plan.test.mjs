// Che cosa la pubblicazione toglie dal server, e soprattutto che cosa non
// tocca.
//
// I casi sono quelli veri trovati sul server con la ricognizione, non
// inventati: due pagine orfane e tre file copiati da Notion.

import { test } from "node:test";
import assert from "node:assert/strict";

import {
  emptyDirectories,
  MAX_REMOVALS,
  planRemovals,
  TooManyRemovals,
} from "../scripts/prune-plan.mjs";

/** Il pacchetto: l'elenco di cio che l'esportazione ha prodotto. */
function packageWith(...files) {
  const set = new Set(files);
  return (file) => set.has(file);
}

test("toglie le pagine di comunicazioni che non esistono piu", () => {
  // Sul server: pedibus, rimasta da quando la comunicazione e tornata in
  // bozza; apertura-iscrizioni-pedibus, rimasta da quando le e stato
  // cambiato il "Percorso". Nessuna delle due e piu raggiungibile dal sito.
  const removals = planRemovals(
    {
      updates: [".", "..", "index.html", "pedibus", "apertura-iscrizioni-pedibus"],
      media: [],
    },
    packageWith("aggiornamenti/index.html"),
  );

  assert.deepEqual(removals, [
    "aggiornamenti/pedibus/index.html",
    "aggiornamenti/apertura-iscrizioni-pedibus/index.html",
  ]);
});

test("non tocca l'archivio, che non e una comunicazione", () => {
  const removals = planRemovals(
    { updates: ["index.html"], media: [] },
    // Anche se per assurdo il pacchetto non lo contenesse.
    packageWith(),
  );
  assert.deepEqual(removals, []);
});

test("lascia stare le comunicazioni ancora pubblicate", () => {
  const removals = planRemovals(
    { updates: ["index.html", "pedibus", "assemblea-di-novembre"], media: [] },
    packageWith(
      "aggiornamenti/index.html",
      "aggiornamenti/pedibus/index.html",
      "aggiornamenti/assemblea-di-novembre/index.html",
    ),
  );
  assert.deepEqual(removals, []);
});

test("toglie i file copiati da Notion che nessuna pagina usa piu", () => {
  const removals = planRemovals(
    {
      updates: ["index.html"],
      media: [".htaccess", "81d025146588142f.webp", "72d3ba99366bd804.png"],
    },
    packageWith("aggiornamenti/index.html"),
  );

  assert.deepEqual(removals, [
    "media/generated/.htaccess",
    "media/generated/81d025146588142f.webp",
    "media/generated/72d3ba99366bd804.png",
  ]);
});

test("un file ancora in uso resta, anche se ha un nome strano", () => {
  const removals = planRemovals(
    { updates: [], media: [".htaccess", "81d025146588142f.webp"] },
    packageWith("media/generated/.htaccess", "media/generated/81d025146588142f.webp"),
  );
  assert.deepEqual(removals, []);
});

test("gli elenchi remoti portano . e .. e non sono cancellabili", () => {
  // Cancellare ".." vorrebbe dire uscire dalle due cartelle previste: e il
  // solo modo in cui questa operazione potrebbe fare danni veri.
  const removals = planRemovals(
    { updates: [".", "..", ""], media: [".", "..", "  "] },
    packageWith(),
  );
  assert.deepEqual(removals, []);
});

test("si ferma se le cancellazioni sono troppe", () => {
  // Un'esportazione andata male produce un pacchetto quasi vuoto: senza
  // questo tetto svuoterebbe l'archivio in silenzio.
  const molte = Array.from({ length: MAX_REMOVALS + 1 }, (_, i) => `comunicazione-${i}`);

  assert.throws(
    () => planRemovals({ updates: molte, media: [] }, packageWith()),
    (error) => error instanceof TooManyRemovals && /Troppe/.test(error.message),
  );
});

test("esattamente al limite non si ferma", () => {
  const alLimite = Array.from({ length: MAX_REMOVALS }, (_, i) => `comunicazione-${i}`);
  assert.equal(planRemovals({ updates: alLimite, media: [] }, packageWith()).length, MAX_REMOVALS);
});

test("le cartelle svuotate vengono rimosse, le altre no", () => {
  const dirs = emptyDirectories([
    "aggiornamenti/pedibus/index.html",
    "media/generated/72d3ba99366bd804.png",
  ]);

  // Senza questo, l'indirizzo continuerebbe a rispondere con un elenco di
  // cartella invece che con un 404.
  assert.deepEqual(dirs, ["aggiornamenti/pedibus"]);
});

test("il piano di oggi e esattamente quello che la ricognizione ha trovato", () => {
  // Il caso reale, con l'archivio Notion vuoto: restano solo la pagina
  // elenco e nient'altro nel pacchetto.
  const removals = planRemovals(
    {
      updates: [".", "..", "pedibus", "index.html", "apertura-iscrizioni-pedibus"],
      media: [".", "..", ".htaccess", "81d025146588142f.webp", "72d3ba99366bd804.png"],
    },
    packageWith("aggiornamenti/index.html"),
  );

  assert.deepEqual(removals, [
    "aggiornamenti/pedibus/index.html",
    "aggiornamenti/apertura-iscrizioni-pedibus/index.html",
    "media/generated/.htaccess",
    "media/generated/81d025146588142f.webp",
    "media/generated/72d3ba99366bd804.png",
  ]);
  assert.deepEqual(emptyDirectories(removals), [
    "aggiornamenti/pedibus",
    "aggiornamenti/apertura-iscrizioni-pedibus",
  ]);
});
