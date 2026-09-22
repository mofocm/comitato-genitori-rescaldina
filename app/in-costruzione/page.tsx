import type { Metadata } from "next";

import { siteConfig } from "../../config/site.ts";
import { VisuallyHidden } from "../../components/ui/VisuallyHidden.tsx";

export const metadata: Metadata = {
  title: "Sito in costruzione | Comitato Genitori Rescaldina",
  description: siteConfig.description,
  robots: { index: false },
};

/* La pagina che l'hosting mostra, con stato 503, finche siteConfig.inCostruzione
   e vero. Niente testata ne navigazione: non deve lasciar intravedere le
   pagine del sito prima della presentazione.

   Resta utile anche da sola: chi arriva qui cercando il Comitato trova la
   mail e i due regolamenti, che circolano gia nei gruppi.

   L'illustrazione e un file a nome fisso, /illustrazioni/cantiere.webp,
   1536x1024 con fondo trasparente: si sostituisce il file, non il codice. */
export default function InCostruzione() {
  return (
    <div className="v3-cantiere">
      <header className="v3-pad v3-wide v3-cantiere__head">
        {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG vettoriale. */}
        <img className="v3-head__mark" src="/logo.svg" alt="" width={48} height={48} />
        <span className="v3-head__name">
          {siteConfig.shortName}
          <span>Rescaldina</span>
        </span>
      </header>

      <main className="v3-pad v3-wide v3-cantiere__main">
        <div className="v3-cantiere__text">
          <p className="v3-eyebrow">Sito in costruzione</p>
          <h1 className="v3-h1">
            Stiamo <span className="highlight">preparando</span> il sito.
          </h1>
          <p className="v3-lede">
            Il nuovo sito del Comitato Genitori Rescaldina arriva il 22 settembre.
            Se intanto ti serve qualcosa, scrivici.
          </p>
          <p className="v3-cantiere__cta">
            <a className="v3-cta" href={`mailto:${siteConfig.email}`}>
              Scrivi al Comitato
            </a>
          </p>
          <p className="v3-cantiere__mail">
            Oppure copia l&apos;indirizzo: <span className="v3-door__mail">{siteConfig.email}</span>
          </p>

          <p className="v3-cantiere__docs">
            I regolamenti si leggono già:{" "}
            <a href="/documenti/regolamento-comitato-genitori-rescaldina.pdf" target="_blank" rel="noreferrer">
              Comitato Genitori Rescaldina
              <VisuallyHidden>(PDF, si apre in una nuova scheda)</VisuallyHidden>
            </a>,{" "}
            <a href="/documenti/regolamento-comitato-genitori-dante-alighieri-rescaldina.pdf" target="_blank" rel="noreferrer">
              Comitato Genitori I.C. Dante Alighieri Rescaldina
              <VisuallyHidden>(PDF, si apre in una nuova scheda)</VisuallyHidden>
            </a>
            {" "}e{" "}
            <a href="/documenti/regolamento-comitato-genitori-manzoni-rescalda.pdf" target="_blank" rel="noreferrer">
              Comitato Genitori I.C. Manzoni Rescalda
              <VisuallyHidden>(PDF, si apre in una nuova scheda)</VisuallyHidden>
            </a>
            .
          </p>
        </div>

        <figure className="v3-cantiere__art" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- export statico, nessun ottimizzatore di immagini. */}
          <img src="/illustrazioni/cantiere.webp" alt="" width={1536} height={1024} fetchPriority="high" />
        </figure>
      </main>

      <footer className="v3-pad v3-wide v3-cantiere__foot">
        <p>
          Il coordinamento fra i Comitati Genitori dell&apos;I.C. Dante Alighieri e
          dell&apos;I.C. Manzoni.
        </p>
      </footer>
    </div>
  );
}
