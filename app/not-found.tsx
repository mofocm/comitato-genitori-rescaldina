/* eslint-disable @next/next/no-html-link-for-pages -- vedi Header. */

import type { Metadata } from "next";

import { SiteFrame } from "../components/layout/SiteFrame.tsx";

export const metadata: Metadata = {
  title: "Pagina non trovata | Comitato Genitori Rescaldina",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <SiteFrame>
      <div className="v3-404 v3-pad v3-wide">
        <h1 className="v3-h1">Questa pagina non c&apos;è.</h1>
        <p className="v3-lede">
          Forse è stata spostata, o il collegamento era vecchio. Dalla home si
          arriva a tutto: appuntamenti, documenti, e i due modi per scriverci.
        </p>
        <div className="v3-404__links">
          <a href="/">Torna alla home</a>
          <a href="/appuntamenti/">Appuntamenti</a>
          <a href="/documenti/">Documenti</a>
          <a href="/unisciti/">Unisciti</a>
        </div>
      </div>
    </SiteFrame>
  );
}
