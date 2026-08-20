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
    enabled: false,
    href: null,
  },
} as const;

export type SiteConfig = typeof siteConfig;
