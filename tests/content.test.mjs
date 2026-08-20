import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("il repository espone solo contenuti pubblicati e li ordina", async () => {
  const { sampleContent } = await import("../content/fixtures/sample.ts");
  const { LocalContentRepository } = await import("../content/local-repository.ts");
  const repository = new LocalContentRepository(sampleContent, { allowFixtures: true });

  const communications = await repository.listCommunications();
  const events = await repository.listEvents();

  assert.deepEqual(communications.map(({ id }) => id), ["fixture-communication-published"]);
  assert.deepEqual(events.map(({ id }) => id), ["fixture-event-published"]);
});

test("un contenuto pubblicato incompleto blocca la validazione", async () => {
  const { sampleContent } = await import("../content/fixtures/sample.ts");
  const { parseContentBundle } = await import("../content/schemas.ts");
  const invalid = structuredClone(sampleContent);
  delete invalid.communications[0].summary;

  assert.throws(() => parseContentBundle(invalid), /summary|sommario/i);
});

test("collegamenti editoriali con protocolli non ammessi vengono rifiutati", async () => {
  const { sampleContent } = await import("../content/fixtures/sample.ts");
  const { parseContentBundle } = await import("../content/schemas.ts");
  const invalid = structuredClone(sampleContent);
  invalid.communications[0].sourceUrl = "javascript:alert(1)";

  assert.throws(() => parseContentBundle(invalid), /URL|protocollo/i);

  invalid.communications[0].sourceUrl = "https://example.invalid/source";
  invalid.communications[0].attachments = [
    { id: "external", label: "Allegato", href: "//evil.example/allegato.pdf" },
  ];
  assert.throws(() => parseContentBundle(invalid), /URL|asset/i);
});

test("identificatori e route delle comunicazioni sono univoci", async () => {
  const { sampleContent } = await import("../content/fixtures/sample.ts");
  const { parseContentBundle } = await import("../content/schemas.ts");
  const duplicateRoute = structuredClone(sampleContent);
  const secondCommunication = structuredClone(duplicateRoute.communications[0]);
  secondCommunication.id = "fixture-communication-second";
  duplicateRoute.communications.push(secondCommunication);

  assert.throws(() => parseContentBundle(duplicateRoute), /routeId|univoc/i);

  const duplicateId = structuredClone(sampleContent);
  duplicateId.events[0].id = duplicateId.communications[0].id;
  assert.throws(() => parseContentBundle(duplicateId), /identificatore|univoc/i);
});

test("un evento non può terminare prima dell'inizio", async () => {
  const { sampleContent } = await import("../content/fixtures/sample.ts");
  const { parseContentBundle } = await import("../content/schemas.ts");
  const invalid = structuredClone(sampleContent);
  invalid.events[0].endsAt = "2026-09-15T17:00:00+02:00";

  assert.throws(() => parseContentBundle(invalid), /fine|inizio/i);
});

test("gli eventi annullati restano visibili nell'agenda", async () => {
  const { sampleContent } = await import("../content/fixtures/sample.ts");
  const { LocalContentRepository } = await import("../content/local-repository.ts");
  const content = structuredClone(sampleContent);
  const cancelled = structuredClone(content.events[0]);
  cancelled.id = "fixture-event-cancelled";
  cancelled.status = "cancelled";
  cancelled.startsAt = "2026-09-16T18:00:00+02:00";
  cancelled.endsAt = "2026-09-16T20:00:00+02:00";
  content.events.push(cancelled);

  const repository = new LocalContentRepository(content, { allowFixtures: true });
  const events = await repository.listEvents();

  assert.deepEqual(events.map(({ id }) => id), [
    "fixture-event-published",
    "fixture-event-cancelled",
  ]);
});

test("le fixture richiedono un consenso esplicito e non entrano nell'app", async () => {
  const { sampleContent } = await import("../content/fixtures/sample.ts");
  const { LocalContentRepository } = await import("../content/local-repository.ts");

  assert.throws(() => new LocalContentRepository(sampleContent), /fixture/i);

  const appSource = await Promise.all(
    ["../app/page.tsx", "../app/layout.tsx"].map((path) =>
      readFile(new URL(path, import.meta.url), "utf8"),
    ),
  );
  assert.doesNotMatch(appSource.join("\n"), /content\/fixtures/);
});
