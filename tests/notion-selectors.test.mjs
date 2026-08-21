import assert from "node:assert/strict";
import test from "node:test";

const { leadCommunications, pastEvents, upcomingEvents } = await import(
  "../content/transforms.ts"
);

const now = new Date("2026-11-12T19:00:00+01:00");

function event(id, startsAt, endsAt) {
  return { id, title: `[FIXTURE] ${id}`, audience: "all", status: "published", startsAt, endsAt, timezone: "Europe/Rome", attendanceMode: "in-person", publishedAt: "2026-09-01T09:00:00+02:00" };
}

function communication(id, publishedAt, extra = {}) {
  return { id, routeId: id, title: `[FIXTURE] ${id}`, summary: "Sommario fittizio.", body: [], audience: "all", category: "notice", status: "published", publishedAt, updatedAt: publishedAt, attachments: [], featured: false, ...extra };
}

test("un appuntamento in corso resta fra i prossimi finche non e finito", () => {
  const events = [
    event("concluso", "2026-11-01T18:00:00+01:00", "2026-11-01T20:00:00+01:00"),
    event("in-corso", "2026-11-12T18:00:00+01:00", "2026-11-12T20:00:00+01:00"),
    event("futuro", "2026-12-03T18:00:00+01:00"),
  ];

  // Se il confronto usasse l'inizio invece della fine, "in-corso" sparirebbe
  // dalla pagina mentre le persone sono in riunione.
  assert.deepEqual(upcomingEvents(events, now).map(({ id }) => id), ["in-corso", "futuro"]);
});

test("un appuntamento senza fine dichiarata dura fino a sera", () => {
  const events = [
    event("in-corso-senza-fine", "2026-11-12T18:30:00+01:00"),
    event("finito-alle-18-45", "2026-11-12T18:30:00+01:00", "2026-11-12T18:45:00+01:00"),
    event("ieri-senza-fine", "2026-11-11T18:30:00+01:00"),
  ];

  // Sono le 19:00. Il primo e cominciato mezz'ora fa e non dichiara una fine:
  // resta in agenda fino a mezzanotte, invece di sparire mentre e in corso.
  assert.deepEqual(upcomingEvents(events, now).map(({ id }) => id), ["in-corso-senza-fine"]);
});

test("gli appuntamenti conclusi tornano dal piu recente", () => {
  const events = [
    event("vecchio", "2026-09-01T18:00:00+02:00", "2026-09-01T20:00:00+02:00"),
    event("recente", "2026-11-01T18:00:00+01:00", "2026-11-01T20:00:00+01:00"),
    event("futuro", "2026-12-03T18:00:00+01:00"),
  ];

  assert.deepEqual(pastEvents(events, now).map(({ id }) => id), ["recente", "vecchio"]);
});

test("le due selezioni si dividono l'archivio senza perdere nulla", () => {
  const events = [
    event("a", "2026-09-01T18:00:00+02:00", "2026-09-01T20:00:00+02:00"),
    event("b", "2026-11-12T18:00:00+01:00", "2026-11-12T20:00:00+01:00"),
    event("c", "2026-12-03T18:00:00+01:00"),
  ];

  const totale = upcomingEvents(events, now).length + pastEvents(events, now).length;
  assert.equal(totale, events.length);
});

test("una comunicazione urgente passa davanti finche la scadenza regge", () => {
  const list = [
    communication("in-evidenza", "2026-11-10T09:00:00+01:00", { featured: true }),
    communication("urgente", "2026-11-02T09:00:00+01:00", {
      urgentUntil: "2026-11-20T00:00:00+01:00",
    }),
  ];

  assert.deepEqual(leadCommunications(list, { now }).map(({ id }) => id), [
    "urgente",
    "in-evidenza",
  ]);
});

test("l'urgenza scaduta si spegne da sola, senza togliere spunte", () => {
  const list = [
    communication("in-evidenza", "2026-11-10T09:00:00+01:00", { featured: true }),
    communication("gia-urgente", "2026-11-02T09:00:00+01:00", {
      urgentUntil: "2026-11-05T00:00:00+01:00",
    }),
  ];

  assert.deepEqual(leadCommunications(list, { now }).map(({ id }) => id), [
    "in-evidenza",
    "gia-urgente",
  ]);
});

test("l'ordine che arriva dal repository non viene rifatto", () => {
  const list = [
    communication("prima", "2026-11-10T09:00:00+01:00"),
    communication("seconda", "2026-11-09T09:00:00+01:00"),
    communication("terza", "2026-11-08T09:00:00+01:00"),
  ];

  assert.deepEqual(
    leadCommunications(list, { now }).map(({ id }) => id),
    ["prima", "seconda", "terza"],
  );
});

test("il limite taglia dopo aver spostato le urgenti, non prima", () => {
  const list = [
    communication("a", "2026-11-10T09:00:00+01:00"),
    communication("b", "2026-11-09T09:00:00+01:00"),
    communication("urgente", "2026-11-01T09:00:00+01:00", {
      urgentUntil: "2026-11-20T00:00:00+01:00",
    }),
  ];

  // Tagliando prima, "urgente" sarebbe l'ultima e verrebbe scartata proprio
  // mentre e la piu importante.
  assert.deepEqual(leadCommunications(list, { now, limit: 2 }).map(({ id }) => id), [
    "urgente",
    "a",
  ]);
});

test("i selettori non modificano l'archivio ricevuto", () => {
  const events = [event("b", "2026-12-03T18:00:00+01:00"), event("a", "2026-09-01T18:00:00+02:00", "2026-09-01T20:00:00+02:00")];
  const copia = structuredClone(events);

  upcomingEvents(events, now);
  pastEvents(events, now);

  assert.deepEqual(events, copia);
});
