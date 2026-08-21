// Legge Notion e scrive content/generated/content.ts.
//
// Gira in Node, prima della build: e l'unico momento in cui il progetto ha
// rete e token. Da qui in poi il sito e un dato locale.
//
// Senza le variabili d'ambiente non fallisce: scrive un archivio vuoto e lo
// dice. Serve alla CI, che deve restare deterministica e non deve avere
// segreti, e serve a chiunque cloni il repository e voglia vedere il sito
// senza avere accesso a Notion.
//
//   NOTION_TOKEN                        segreto
//   NOTION_COMMUNICATIONS_DATABASE_ID   variabile
//   NOTION_EVENTS_DATABASE_ID           variabile
//
// Uso: node scripts/fetch-notion.mjs [--require-source] [--strict]
//
//   --require-source  senza configurazione il comando fallisce invece di
//                     scrivere un archivio vuoto. Lo usa la pubblicazione:
//                     un archivio davvero vuoto e legittimo, una variabile
//                     cancellata o rinominata no, e senza questo interruttore
//                     i due casi producono lo stesso sito.
//   --strict          un contenuto scartato fa fallire il comando invece di
//                     comparire solo nel riepilogo.

import { writeFile } from "node:fs/promises";

import { NotionHttpClient } from "../content/notion-client.ts";
import { NotionContentRepository } from "../content/notion-repository.ts";
import { summarizeRead } from "../content/notion-summary.ts";

const target = new URL("../content/generated/content.ts", import.meta.url);
const strict = process.argv.includes("--strict");
const requireSource = process.argv.includes("--require-source");

const token = process.env.NOTION_TOKEN;
const communicationsDatabaseId = process.env.NOTION_COMMUNICATIONS_DATABASE_ID;
const eventsDatabaseId = process.env.NOTION_EVENTS_DATABASE_ID;

const HEADER = `// GENERATO. Non modificare a mano: lo riscrive scripts/fetch-notion.mjs.`;

function render(bundle, origin) {
  return `${HEADER}
//
// Fonte: ${origin}
// Generato il: ${new Date().toISOString()}

import type { ContentBundle } from "../types.ts";

export const generatedContent: ContentBundle = ${JSON.stringify(bundle, null, 2)};
`;
}

if (!token || !communicationsDatabaseId || !eventsDatabaseId) {
  const missing = [
    !token && "NOTION_TOKEN",
    !communicationsDatabaseId && "NOTION_COMMUNICATIONS_DATABASE_ID",
    !eventsDatabaseId && "NOTION_EVENTS_DATABASE_ID",
  ].filter(Boolean);

  // In pubblicazione la configurazione assente non e uno scenario di ripiego:
  // e la differenza fra "questa settimana non ci sono appuntamenti" e "il
  // sito non sa piu dove guardare", e da fuori i due risultati sono identici.
  if (requireSource) {
    console.error(`Configurazione Notion assente: mancano ${missing.join(", ")}.`);
    console.error("Con --require-source non si pubblica un archivio vuoto per errore.");
    process.exit(1);
  }

  await writeFile(target, render({ communications: [], events: [] }, "nessuna (variabili assenti)"));
  console.log(`Notion non interrogato: mancano ${missing.join(", ")}.`);
  console.log("Scritto un archivio vuoto: il sito mostrera la riga sulla convocazione.");
  process.exit(0);
}

const repository = new NotionContentRepository({
  client: new NotionHttpClient({ token }),
  communicationsDatabaseId,
  eventsDatabaseId,
});

// listCommunications e listEvents condividono una sola lettura: il repository
// tiene in memoria il risultato.
// includeArchived: il file generato e l'archivio di rifermento, non la home.
// Cosa si vede e dove lo decidono le pagine; qui si conserva tutto quello che
// e stato pubblicato almeno una volta.
const [communications, events, issues] = await Promise.all([
  repository.listCommunications({ includeArchived: true }),
  repository.listEvents(),
  repository.issues(),
]);

const bundle = { communications: [...communications], events: [...events] };
await writeFile(target, render(bundle, "Notion"));
for (const line of summarizeRead({ bundle, issues, origin: "Notion" })) {
  console.log(line);
}

if (strict && issues.length > 0) {
  console.error("Interrotto: --strict non ammette contenuti scartati.");
  process.exit(1);
}
