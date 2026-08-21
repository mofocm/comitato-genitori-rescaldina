// Il file generato da Notion e l'unico contenuto che le pagine leggono.
// Questi test sorvegliano cosa puo entrarci.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const generatedPath = fileURLToPath(new URL("../content/generated/content.ts", import.meta.url));

test("il contenuto generato passa dagli schemi congelati", async () => {
  const { generatedContent } = await import("../content/generated/content.ts");
  const { parseContentBundle } = await import("../content/schemas.ts");

  // Se il file generato fosse malformato la build deve fermarsi qui, non
  // pubblicare una pagina rotta.
  assert.doesNotThrow(() => parseContentBundle(generatedContent));
});

test("le bozze non arrivano fino al file generato", async () => {
  const { generatedContent } = await import("../content/generated/content.ts");

  // L'adattatore filtra le bozze prima di trasformarle. Questo test guarda il
  // risultato: nell'archivio ci sono due record [PROVA] in stato Bozza, e la
  // catena deve fermarli anche se qualcuno cambia il filtro a monte.
  const states = [
    ...generatedContent.communications.map(({ status }) => status),
    ...generatedContent.events.map(({ status }) => status),
  ];
  const wip = states.filter((status) => status === "draft" || status === "review");
  assert.deepEqual(wip, [], `Stati non pubblicabili nel file generato: ${wip.join(", ")}`);
});

test("nessun contenuto di prova nel file generato", async () => {
  const source = await readFile(generatedPath, "utf8");

  for (const marker of ["[PROVA]", "[FIXTURE]", "fixture-"]) {
    assert.ok(
      !source.includes(marker),
      `Il file generato contiene "${marker}": e contenuto di prova e non va pubblicato.`,
    );
  }
});

test("il file generato dichiara da dove viene e quando", async () => {
  const source = await readFile(generatedPath, "utf8");

  // Serve a chi apre una segnalazione fra sei mesi: senza queste due righe non
  // si distingue un archivio vuoto perche non c'e niente da un archivio vuoto
  // perche la generazione non e mai stata eseguita.
  assert.match(source, /^\/\/ GENERATO/m);
  assert.match(source, /^\/\/ Fonte: /m);
  assert.match(source, /^\/\/ Generato il: /m);
});

test("le pagine non possono leggere contenuto di prova", async () => {
  const { LocalContentRepository } = await import("../content/local-repository.ts");
  const { sampleContent } = await import("../content/fixtures/sample.ts");

  // site-content.ts costruisce il repository senza allowFixtures: se un giorno
  // il file generato venisse riempito con le fixture, la build fallirebbe
  // invece di pubblicarle.
  assert.throws(() => new LocalContentRepository(sampleContent), /allowFixtures/);
});

test("site-content espone i prossimi e i passati separati", async () => {
  const { listPastEvents, listUpcomingEvents } = await import("../content/site-content.ts");

  const upcoming = await listUpcomingEvents();
  const past = await listPastEvents();

  assert.ok(Array.isArray(upcoming));
  assert.ok(Array.isArray(past));
  // Nessun appuntamento puo stare in entrambi gli elenchi.
  const shared = upcoming.filter((event) => past.some(({ id }) => id === event.id));
  assert.deepEqual(shared, []);
});
