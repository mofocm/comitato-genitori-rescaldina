import assert from "node:assert/strict";
import test from "node:test";

test("WhatsApp ha un invito distinto per ciascun istituto", async () => {
  const { siteConfig } = await import("../config/site.ts");

  assert.equal(siteConfig.url, "https://comitatogenitorirescaldina.it");
  assert.equal(siteConfig.email, "info@comitatogenitorirescaldina.it");

  const { groups } = siteConfig.whatsapp;
  assert.deepEqual(groups.map(({ town }) => town), ["Rescaldina", "Rescalda"]);
  const invitePaths = new Set();
  for (const { href } of groups) {
    const url = new URL(href);
    assert.equal(url.origin, "https://chat.whatsapp.com");
    assert.match(url.pathname, /^\/[A-Za-z0-9]+$/);
    invitePaths.add(url.pathname);
  }
  assert.equal(invitePaths.size, groups.length);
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
