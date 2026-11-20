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
    enabled: true,
    groups: [
      { name: "Dante Alighieri – Famiglie", town: "Rescaldina", href: "https://chat.whatsapp.com/FktantzAhum63zH6WVv9O7?mode=gi_t" },
      { name: "Manzoni – Famiglie", town: "Rescalda", href: "https://chat.whatsapp.com/Cr1RRAT0pNG2IVFFpcpGBe?mode=gi_t" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
