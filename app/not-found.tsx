import type { Metadata } from "next";

/* eslint-disable @next/next/no-html-link-for-pages -- l'export statico deve usare
   navigazioni complete: sul web hosting non esiste un server RSC. */

export const metadata: Metadata = {
  title: "Pagina non trovata | Comitato Genitori Rescaldina",
  // Una 404 non deve finire negli indici né suggerire un canonical.
  robots: { index: false, follow: true },
};

const EMAIL = "info@comitatogenitorirescaldina.it";

export default function NotFound() {
  return (
    <>
      <header className="site-header privacy-header">
        <a className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element -- marchio SVG vettoriale. */}
          <img className="brand-mark" src="/marchio.svg" alt="" width={38} height={38} />
          <span className="brand-copy"><span>Comitato Genitori</span><strong>Rescaldina</strong></span>
        </a>
        <a className="header-cta" href="/">Torna al sito</a>
      </header>

      <main className="legal-page error-page" id="contenuto">
        <div className="legal-heading">
          <p className="eyebrow">Errore 404</p>
          <h1>Questa pagina<br />non esiste.</h1>
          <p>L&apos;indirizzo potrebbe essere stato scritto male, oppure la pagina è stata spostata.</p>
        </div>

        <div className="legal-content">
          <h2>Dove vuoi andare?</h2>
          <ul className="error-links">
            <li><a href="/">Home del Comitato</a></li>
            <li><a href="/#comunicazioni">Comunicazioni</a></li>
            <li><a href="/#appuntamenti">Appuntamenti</a></li>
            <li><a href="/#documenti">Documenti e regolamenti</a></li>
            <li><a href="/#faq">Domande frequenti</a></li>
          </ul>
          <p className="legal-note">Se sei arrivato qui da un collegamento che ti è stato inviato, scrivi a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>: così possiamo correggerlo.</p>
        </div>
      </main>

      <footer className="site-footer legal-footer"><p>Comitato Genitori Rescaldina</p><div className="footer-links"><a href={`mailto:${EMAIL}`}>Contatti</a><a href="/privacy/">Privacy</a><a href="/">Home</a></div></footer>
    </>
  );
}
