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
// Uso: node scripts/fetch-notion.mjs [--strict]
// Con --strict un contenuto scartato fa fallire il comando invece di
// comparire solo nel riepilogo.

import { writeFile } from "node:fs/promises";

import { NotionHttpClient } from "../content/notion-client.ts";
import { NotionContentRepository } from "../content/notion-repository.ts";

const target = new URL("../content/generated/content.ts", import.meta.url);
const strict = process.argv.includes("--strict");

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

// Il riepilogo e l'unica cosa che questo script stampa sul contenuto: quante
// voci, e cosa e stato scartato con quale motivo. Mai il corpo di una
// comunicazione, mai un identificativo di database, mai il token.
function summarize(bundle, issues) {
  console.log(
    `Notion: ${bundle.communications.length} comunicazioni, ${bundle.events.length} appuntamenti.`,
  );

  if (issues.length === 0) {
    console.log("Nessun contenuto scartato.");
    return;
  }

  console.log(`Contenuti scartati: ${issues.length}`);
  for (const issue of issues) {
    // L'id di pagina non e un segreto - sta nell'URL che l'autore ha aperto -
    // ed e l'unico modo per ritrovare la pagina da correggere.
    console.log(`  - ${issue.pageId}: ${issue.reason}`);
  }
}

if (!token || !communicationsDatabaseId || !eventsDatabaseId) {
  const missing = [
    !token && "NOTION_TOKEN",
    !communicationsDatabaseId && "NOTION_COMMUNICATIONS_DATABASE_ID",
    !eventsDatabaseId && "NOTION_EVENTS_DATABASE_ID",
  ].filter(Boolean);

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
const [communications, events, issues] = await Promise.all([
  repository.listCommunications(),
  repository.listEvents(),
  repository.issues(),
]);

const bundle = { communications: [...communications], events: [...events] };
await writeFile(target, render(bundle, "Notion"));
summarize(bundle, issues);

if (strict && issues.length > 0) {
  console.error("Interrotto: --strict non ammette contenuti scartati.");
  process.exit(1);
}
