// Il riepilogo di una lettura di Notion, come righe di testo.
//
// Sta in content/ e non in scripts/ per un motivo preciso. La prima versione
// viveva dentro lo script, che e un .mjs: l'unico file non tipizzato di tutta
// la catena, e proprio quello che legge il dato tipizzato. Stampava
// issue.reason - un campo che non esiste, il campo si chiama message - e
// nessuno poteva accorgersene, perche l'unico controllo possibile era leggere
// il log al momento giusto, cioe quando qualcosa era gia andato storto.
//
// Qui dentro il compilatore vede i tipi e il test puo leggere il risultato
// invece di guardare la console.

import type { ContentIssue } from "./transforms.ts";
import type { ContentBundle } from "./types.ts";

export type SummaryInput = {
  readonly bundle: ContentBundle;
  readonly issues: readonly ContentIssue[];
  readonly origin: string;
};

/**
 * Cosa e stato letto e cosa e stato scartato, con il perche.
 *
 * Solo conteggi, identificativi di pagina e motivi: mai il corpo di una
 * comunicazione, mai un identificativo di database, mai il token. L'id di
 * pagina non e un segreto - sta nell'URL che l'autore ha aperto - ed e
 * l'unico modo per ritrovare la pagina da correggere.
 */
export function summarizeRead({ bundle, issues, origin }: SummaryInput): string[] {
  const lines = [
    `Fonte: ${origin}`,
    `Letti: ${bundle.communications.length} comunicazioni, ${bundle.events.length} appuntamenti.`,
  ];

  if (issues.length === 0) {
    lines.push("Nessun contenuto scartato.");
    return lines;
  }

  lines.push(`Contenuti scartati: ${issues.length}`);
  for (const issue of issues) {
    lines.push(`  - ${issue.pageId}: ${issue.message}`);
  }
  return lines;
}
