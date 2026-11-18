export const siteConfig = {
  name: "Comitato Genitori Rescaldina",
  shortName: "Comitato Genitori",
  description:
    "Il coordinamento delle famiglie dell'I.C. Dante Alighieri e dell'I.C. Manzoni.",
  url: "https://comitatogenitorirescaldina.it",
  email: "info@comitatogenitorirescaldina.it",
  locale: "it-IT",
  timezone: "Europe/Rome",
  // Aperto il 22 settembre 2026, rimesso in attesa il 13 ottobre 2026: data di presentazione da decidere.
  // Con true il server risponde 503 a ogni pagina e mostra costruzione.html:
  // per Google e una chiusura temporanea, e le pagine restano nell'indice.
  // Restano raggiungibili i PDF dei regolamenti, immagini e file di sistema.
  // Si rimette a true solo per una chiusura temporanea vera.
  inCostruzione: false,
  whatsapp: {
    // SEGNAPOSTO. Le due porte vanno online tutte e due per scelta del
    // Comitato, prima che l'invito vero esista: il sito non e pubblicizzato
    // e l'indirizzo qui sotto non porta a nessuna Community.
    // Va sostituito con l'invito reale, e allora questa riga sparisce.
    enabled: true,
    href: "https://chat.whatsapp.com/SEGNAPOSTO-NON-REALE",
  },
} as const;

export type SiteConfig = typeof siteConfig;
