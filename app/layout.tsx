import type { Metadata } from "next";
import "./globals.css";

// Unico punto di verità per l'URL pubblico del sito.
const SITE_URL = "https://comitatogenitorirescaldina.it";

const TITLE = "Comitato Genitori Rescaldina";
const DESCRIPTION =
  "Il coordinamento delle famiglie dell'I.C. Dante Alighieri e dell'I.C. Manzoni.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: {
    // Solo l'ICO. Dichiarare anche l'SVG lo renderebbe candidato a ogni misura:
    // l'ordine dei <link> non vincola la scelta, che considera formato e sizes.
    // Un browser che preferisse l'SVG a 16 px scarterebbe la micro-variante
    // bianco su blu, che è l'unico disegno leggibile a quella misura.
    // L'ICO le contiene tutte: 16 px monocromatico, 32 e 48 px a colori.
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: TITLE,
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/anteprima-social.png`,
        width: 1200,
        height: 630,
        alt: "Comitato Genitori Rescaldina, il coordinamento fra i comitati dell'I.C. Dante Alighieri e dell'I.C. Manzoni",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/anteprima-social.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        {/* Prima che la pagina venga disegnata, non dopo. Applicare la
            preferenza da React significherebbe mostrare per un istante il
            tema sbagliato a ogni caricamento: su una pagina chiara chi ha
            scelto lo scuro riceverebbe un lampo bianco in faccia, di sera.
            Sono quattro righe e devono restare qui. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('tema');" +
              "if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}",
          }}
        />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f7f4ee" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0d1620" />
        {/* Entrambi i caratteri sono nel percorso critico: il display disegna
            i titoli, che sono la prima cosa che si vede. */}
        <link
          rel="preload"
          href="/fonts/dm-sans-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/bricolage-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
