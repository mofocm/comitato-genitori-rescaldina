import { siteConfig } from "../../config/site";

export function Footer() {
  return (
    <footer className="v2-footer">
      <div className="v2-footer__brand">
        {/* eslint-disable-next-line @next/next/no-img-element -- Marchio SVG locale. */}
        <img alt="" height="48" src="/marchio.svg" width="48" /><strong>{siteConfig.name}</strong>
      </div>
      <p>{siteConfig.description}</p>
      <nav aria-label="Collegamenti nel piè di pagina"><a href={`mailto:${siteConfig.email}`}>Contatti</a><a href="/privacy/">Privacy</a><a href="#inizio">Torna su <span aria-hidden="true">↑</span></a></nav>
    </footer>
  );
}
