export const siteConfig = {
  name: "Comitato Genitori Rescaldina",
  shortName: "Comitato Genitori",
  description:
    "Il coordinamento delle famiglie dell'I.C. Dante Alighieri e dell'I.C. Manzoni.",
  url: "https://comitatogenitorirescaldina.it",
  email: "info@comitatogenitorirescaldina.it",
  locale: "it-IT",
  timezone: "Europe/Rome",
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
