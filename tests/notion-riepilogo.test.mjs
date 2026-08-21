// Il riepilogo di una lettura, e il comportamento dello script quando la
// configurazione manca.
//
// Nessuna rete: lo script viene eseguito senza le variabili d'ambiente, che e
// esattamente il caso da sorvegliare.

import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

import { summarizeRead } from "../content/notion-summary.ts";

const run = promisify(execFile);
const script = fileURLToPath(new URL("../scripts/fetch-notion.mjs", import.meta.url));
const generated = fileURLToPath(new URL("../content/generated/content.ts", import.meta.url));

const emptyBundle = { communications: [], events: [] };

// Le variabili vanno tolte, non svuotate: su un runner con la configurazione
// presente un test che si limitasse a ignorarle passerebbe per il motivo
// sbagliato.
function envWithoutNotion(extra = {}) {
  const env = { ...process.env, ...extra };
  delete env.NOTION_TOKEN;
  delete env.NOTION_COMMUNICATIONS_DATABASE_ID;
  delete env.NOTION_EVENTS_DATABASE_ID;
  return env;
}

test("il riepilogo stampa il motivo dello scarto, non undefined", () => {
  const lines = summarizeRead({
    bundle: emptyBundle,
    origin: "Notion",
    issues: [
      { pageId: "pagina-1", message: 'manca la proprieta obbligatoria "Quando"' },
      { pageId: "pagina-2", message: '"Percorso" vale "Assemblea 2026" ma deve essere in minuscolo' },
    ],
  });

  const testo = lines.join("\n");
  assert.match(testo, /Contenuti scartati: 2/);
  assert.match(testo, /pagina-1: manca la proprieta obbligatoria "Quando"/);
  assert.match(testo, /pagina-2: "Percorso" vale/);
  // Il campo si chiama message. Leggerne uno inesistente stampava "undefined"
  // e rendeva inutile proprio il meccanismo di diagnosi.
  assert.doesNotMatch(testo, /undefined/);
});

test("senza scarti il riepilogo lo dice, invece di tacere", () => {
  const lines = summarizeRead({ bundle: emptyBundle, issues: [], origin: "Notion" });
  assert.match(lines.join("\n"), /Nessun contenuto scartato/);
});

test("il riepilogo conta quello che ha letto", () => {
  const lines = summarizeRead({
    bundle: {
      communications: [],
      events: [
        {
          id: "e1",
          title: "Assemblea",
          audience: "all",
          status: "published",
          startsAt: "2030-11-12T20:30:00+01:00",
          timezone: "Europe/Rome",
          attendanceMode: "in-person",
          publishedAt: "2026-08-01T09:00:00+02:00",
        },
      ],
    },
    issues: [],
    origin: "Notion",
  });

  assert.match(lines.join("\n"), /0 comunicazioni, 1 appuntamenti/);
});

test("senza configurazione lo script scrive un archivio vuoto e lo dichiara", async () => {
  const before = await readFile(generated, "utf8");
  try {
    const { stdout } = await run(process.execPath, [script], { env: envWithoutNotion() });

    assert.match(stdout, /Notion non interrogato/);
    assert.match(stdout, /NOTION_TOKEN/);

    const written = await readFile(generated, "utf8");
    // La provenienza deve restare distinguibile: un archivio vuoto perche non
    // c'e niente non e un archivio vuoto perche non sappiamo dove guardare.
    assert.match(written, /^\/\/ Fonte: nessuna \(variabili assenti\)$/m);
  } finally {
    await writeFile(generated, before);
  }
});

test("con --require-source la configurazione assente ferma tutto", async () => {
  const before = await readFile(generated, "utf8");
  try {
    const failure = await run(process.execPath, [script, "--require-source"], {
      env: envWithoutNotion(),
    }).then(
      () => null,
      (error) => error,
    );

    assert.ok(failure, "Il comando doveva fallire");
    assert.equal(failure.code, 1);
    assert.match(failure.stderr, /Configurazione Notion assente/);
    assert.match(failure.stderr, /NOTION_COMMUNICATIONS_DATABASE_ID/);

    // E soprattutto non deve aver toccato il file: un deploy interrotto non
    // deve lasciare dietro di se un archivio svuotato.
    assert.equal(await readFile(generated, "utf8"), before);
  } finally {
    await writeFile(generated, before);
  }
});

test("la pubblicazione chiede la sorgente, la CI no", async () => {
  const deploy = await readFile(new URL("../.github/workflows/deploy.yml", import.meta.url), "utf8");
  const ci = await readFile(new URL("../.github/workflows/ci.yml", import.meta.url), "utf8");

  assert.match(deploy, /content:notion -- --require-source/);
  // La CI non deve avere segreti ne rete: se un giorno leggesse Notion,
  // smetterebbe di essere deterministica.
  assert.doesNotMatch(ci, /content:notion/);
  assert.doesNotMatch(ci, /NOTION_/);
});
