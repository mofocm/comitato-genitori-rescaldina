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
import { findTemporaryUrls, mirrorContent } from "../content/media-mirror.ts";
import { summarizeRead } from "../content/notion-summary.ts";
import { createMediaStore } from "./media-store.mjs";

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

// Gli allegati e le immagini caricati su Notion vivono dietro indirizzi
// firmati che scadono entro l'ora. Vengono copiati sul sito prima della
// trasformazione, e quello che non si puo copiare viene segnalato invece di
// sparire in silenzio.
const mediaStore = createMediaStore();
const mediaIssues = [];

const repository = new NotionContentRepository({
  client: new NotionHttpClient({ token }),
  communicationsDatabaseId,
  eventsDatabaseId,
  mirror: (input) => mirrorContent(input, mediaStore, (issue) => mediaIssues.push(issue)),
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

// Ultimo controllo prima di scrivere. Se qui salta fuori un indirizzo
// firmato, vuol dire che la copia non ha coperto un caso: il file
// funzionerebbe alla pubblicazione e sarebbe rotto nel pomeriggio, senza che
// niente lo segnali. Meglio non pubblicare affatto.
const leftovers = findTemporaryUrls(bundle);
if (leftovers.length > 0) {
  console.error("Indirizzi temporanei di Notion rimasti nel contenuto:");
  for (const leftover of leftovers) console.error(`  - ${leftover.pageId}: ${leftover.message}`);
  console.error("Non scrivo niente: quei collegamenti si romperebbero entro un'ora.");
  process.exit(1);
}

await writeFile(target, render(bundle, "Notion"));
for (const line of summarizeRead({ bundle, issues: [...mediaIssues, ...issues], origin: "Notion" })) {
  console.log(line);
}

const assets = mediaStore.assets();
if (assets.length > 0) {
  const total = assets.reduce((sum, asset) => sum + asset.bytes, 0);
  console.log(`File copiati sul sito: ${assets.length} (${Math.round(total / 1024)} KB)`);
  for (const asset of assets) {
    const saved = asset.originalBytes - asset.bytes;
    const note = saved > 0 ? `, ${Math.round((saved / asset.originalBytes) * 100)}% in meno` : "";
    console.log(`  - ${asset.name} ${Math.round(asset.bytes / 1024)} KB${note}`);
  }
}

if (strict && issues.length + mediaIssues.length > 0) {
  console.error("Interrotto: --strict non ammette contenuti scartati.");
  process.exit(1);
}
