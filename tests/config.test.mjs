import assert from "node:assert/strict";
import test from "node:test";

test("la configurazione del sito non attiva WhatsApp prima del link approvato", async () => {
  const { siteConfig } = await import("../config/site.ts");

  assert.equal(siteConfig.url, "https://comitatogenitorirescaldina.it");
  assert.equal(siteConfig.email, "info@comitatogenitorirescaldina.it");
  assert.deepEqual(siteConfig.whatsapp, { enabled: false, href: null });
});

test("desktop e mobile derivano dalla stessa navigazione", async () => {
  const { findParticipationLink, navigation, primaryNavigation, participationLink } = await import(
    "../config/navigation.ts"
  );

  assert.deepEqual(
    navigation.map(({ label, href }) => [label, href]),
    [
      ["Home", "/"],
      ["Comunicazioni", "/comunicazioni/"],
      ["Agenda", "/appuntamenti/"],
      ["Il Comitato", "/comitato/"],
      ["Risorse", "/risorse/"],
      ["Partecipa", "/#partecipa"],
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
