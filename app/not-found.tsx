/* eslint-disable @next/next/no-html-link-for-pages -- vedi Header. */

import type { Metadata } from "next";

import { SiteFrame } from "../components/layout/SiteFrame.tsx";

export const metadata: Metadata = {
  title: "Pagina non trovata | Comitato Genitori Rescaldina",
  robots: { index: false },
};

/* L'illustrazione e un file a nome fisso, /illustrazioni/pagina-404.webp,
   1536x1024 con fondo trasparente: si sostituisce il file, non il codice. */
export default function NotFound() {
  return (
    <SiteFrame>
      <div className="v3-404 v3-pad v3-wide">
        <div className="v3-404__text">
          <p className="v3-eyebrow">Errore 404</p>
          <h1 className="v3-h1">
            Questa pagina <span className="highlight">non c&apos;è</span>.
          </h1>
          <p className="v3-lede">
            Forse è stata spostata, o il collegamento era vecchio. Da qui arrivi
            comunque dove ti serve.
          </p>
          <div className="v3-404__links">
            <a className="v3-cta" href="/">
              Torna alla home
            </a>
            <a href="/appuntamenti/">Appuntamenti</a>
            <a href="/documenti/">Documenti</a>
            <a href="/unisciti/">Unisciti</a>
          </div>
        </div>

        <figure className="v3-404__art" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- export statico, nessun ottimizzatore di immagini. */}
          <img src="/illustrazioni/pagina-404.webp" alt="" width={1536} height={1024} />
        </figure>
      </div>
    </SiteFrame>
  );
}
