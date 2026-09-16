/* eslint-disable @next/next/no-html-link-for-pages -- l'export statico deve usare
   navigazioni complete: sul web hosting non esiste un server RSC. */

import MobileMenu from "../../app/MobileMenu.tsx";
import Movimento from "../../app/Movimento.tsx";
import ThemeToggle from "../../app/ThemeToggle.tsx";
import { navigation } from "../../config/navigation.ts";
import { siteConfig } from "../../config/site.ts";

// Compatta e non appiccicata in alto: su un telefono una barra fissa si mangia
// spazio verticale per tutta la lettura.
//
// Il contenuto sta in un div interno e non sull'elemento header: header e un
// figlio flex di .v3-shell, e un figlio flex con margin auto si restringe al
// contenuto invece di allargarsi — la testata finiva centrata e stretta invece
// che allineata al titolo.
export function Header({ current, motion = false }: { current?: string; motion?: boolean }) {
  return (
    <header id="inizio">
      <div className="v3-head v3-pad v3-wide">
        <a className="v3-head__brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG vettoriale. */}
          <img className="v3-head__mark" src="/logo.svg" alt="" width={48} height={48} />
          <span className="v3-head__name">
            {siteConfig.shortName}
            <span>Rescaldina</span>
          </span>
        </a>

        <nav className="v3-nav" aria-label="Navigazione principale">
          {navigation.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={link.id === current ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <ThemeToggle />

        {/* Il pulsante del movimento esiste solo dove c'e qualcosa da fermare. */}
        {motion ? <Movimento /> : null}

        <MobileMenu links={navigation.map((link) => [link.label, link.href])} />
      </div>
    </header>
  );
}
