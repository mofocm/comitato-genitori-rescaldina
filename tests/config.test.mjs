import assert from "node:assert/strict";
import test from "node:test";

test("la porta della Community ha due stati leciti, e nessun terzo", async () => {
  const { siteConfig } = await import("../config/site.ts");

  assert.equal(siteConfig.url, "https://comitatogenitorirescaldina.it");
  assert.equal(siteConfig.email, "info@comitatogenitorirescaldina.it");

  // Spenta con href nullo, oppure accesa verso un invito WhatsApp. Mai
  // accesa senza destinazione, e mai verso un host diverso: la porta o
  // porta alla Community o non si apre.
  const { enabled, href } = siteConfig.whatsapp;
  if (!enabled) {
    assert.equal(href, null, "Porta spenta ma con un indirizzo: uno dei due e sbagliato.");
    return;
  }
  assert.match(href, /^https:\/\/chat\.whatsapp\.com\/[\w-]+$/);
});

test("il segnaposto non passa per un invito vero", async () => {
  const { siteConfig } = await import("../config/site.ts");
  const { href } = siteConfig.whatsapp;

  // Il Comitato ha deciso di pubblicare le due porte prima che l'invito
  // esista. Finche e cosi, l'indirizzo deve restare riconoscibile a colpo
  // d'occhio: un finto invito plausibile sarebbe indistinguibile da quello
  // vero il giorno in cui qualcuno controlla se e stato sostituito.
  if (href?.includes("SEGNAPOSTO")) {
    assert.match(href, /SEGNAPOSTO-NON-REALE/);
  }
});

test("desktop e mobile derivano dalla stessa navigazione", async () => {
  const { findParticipationLink, navigation, primaryNavigation, participationLink } = await import(
    "../config/navigation.ts"
  );

  assert.deepEqual(
    navigation.map(({ label, href }) => [label, href]),
    [
      ["Home", "/"],
      ["Il Comitato", "/comitato/"],
      ["Appuntamenti", "/appuntamenti/"],
      ["Comunicazioni e iniziative", "/aggiornamenti/"],
      ["Documenti", "/documenti/"],
      ["Unisciti", "/unisciti/"],
    ],
  );
  assert.deepEqual(primaryNavigation, navigation.filter((link) => !link.emphasis));
  assert.equal(participationLink, navigation.at(-1));
  assert.equal(new Set(navigation.map(({ id }) => id)).size, navigation.length);
  assert.throws(
    () => findParticipationLink(navigation.map((link) => ({ ...link, emphasis: false }))),
    /Partecipa|enfasi/i,
  );
});

test("gli istituti sono configurati senza Consigli di intersezione", async () => {
  const { institutes } = await import("../config/institutes.ts");

  assert.deepEqual(institutes.map(({ id }) => id), ["dante", "manzoni"]);
  assert.match(institutes[0].name, /Dante Alighieri/);
  assert.match(institutes[1].name, /Manzoni/);
  assert.doesNotMatch(JSON.stringify(institutes), /intersezione/i);
});
