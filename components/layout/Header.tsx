import { navigation, participationLink, primaryNavigation } from "../../config/navigation";
import { MobileMenu } from "./MobileMenu";

/* eslint-disable @next/next/no-html-link-for-pages -- L'hosting statico usa navigazioni complete. */

export function Header() {
  return (
    <header className="v2-header">
      <a aria-label="Comitato Genitori Rescaldina, home" className="v2-brand" href="/">
        {/* eslint-disable-next-line @next/next/no-img-element -- Marchio SVG locale. */}
        <img alt="" height="42" src="/marchio.svg" width="42" />
        <span><small>Comitato Genitori</small><strong>Rescaldina</strong></span>
      </a>
      <nav aria-label="Navigazione principale" className="v2-nav">
        {primaryNavigation.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
      </nav>
      <a className="v2-header__cta" href={participationLink.href}>{participationLink.label}<span aria-hidden="true">↗</span></a>
      <MobileMenu links={navigation} />
    </header>
  );
}
