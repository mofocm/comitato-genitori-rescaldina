import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("la home V2 compone sette sezioni autonome senza contenuti inventati", async () => {
  const page = await read("../app/page.tsx");
  const expected = [
    "Hero",
    "ContextSwitcher",
    "FeaturedCommunications",
    "UpcomingEvents",
    "HowItWorks",
    "Resources",
    "Participation",
  ];

  for (const component of expected) assert.match(page, new RegExp(`<${component}`));
  assert.doesNotMatch(page, /const (faq|topics|documents|navLinks)/);
  assert.doesNotMatch(page, /content\/fixtures|\[FIXTURE\]/);
});

test("layout e navigazione usano la configurazione canonica", async () => {
  const [header, footer, menu] = await Promise.all([
    read("../components/layout/Header.tsx"),
    read("../components/layout/Footer.tsx"),
    read("../components/layout/MobileMenu.tsx"),
  ]);

  assert.match(header, /config\/navigation/);
  assert.match(header, /primaryNavigation/);
  assert.match(footer, /siteConfig/);
  assert.match(menu, /"use client"/);
  assert.match(menu, /Escape/);
});

test("gli stili V2 proteggono movimento e responsive design", async () => {
  const [globals, home, layout] = await Promise.all([
    read("../app/globals.css"),
    read("../styles/home.css"),
    read("../styles/layout.css"),
  ]);

  assert.match(globals, /styles\/home\.css/);
  assert.match(globals, /styles\/layout\.css/);
  assert.match(home, /prefers-reduced-motion:\s*reduce/);
  assert.match(home, /animation-timeline:\s*view\(\)/);
  assert.doesNotMatch([home, layout].join("\n"), /h-screen|text-9xl|font-size:\s*\d+vw/);
});

test("gli eventi annullati hanno una resa testuale esplicita", async () => {
  const eventRow = await read("../components/content/EventRow.tsx");
  assert.match(eventRow, /event\.status === "cancelled"/);
  assert.match(eventRow, /Annullato/);
});

test("le destinazioni della navigazione hanno pagine statiche reali", async () => {
  const exportScript = await read("../scripts/export-static.mjs");
  for (const route of ["comunicazioni", "appuntamenti", "comitato", "risorse"]) {
    assert.match(exportScript, new RegExp(`/${route}/`));
    const page = await read(`../app/${route}/page.tsx`);
    assert.match(page, /export default function/);
    assert.match(page, new RegExp(`canonical: "https://comitatogenitorirescaldina.it/${route}/"`));
  }
});
