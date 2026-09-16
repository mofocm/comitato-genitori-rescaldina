import { siteConfig } from "../../config/site.ts";

export function Footer() {
  return (
    <footer className="v3-foot">
      <div className="v3-pad v3-wide v3-foot__sign">
        {/* Il logo cambia file via CSS secondo il tema: vedi .v3-foot__mark. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG vettoriale. */}
        <img className="v3-foot__mark" src="/logo-scuro.svg" alt="" width={56} height={56} />
        {/* Un link e non un pulsante fisso: sul telefono un pulsante che
            galleggia copre il testo e le fasce della home. Serve soprattutto
            in fondo alle regole della Community, che sono lunghe. */}
        <a className="v3-foot__top" href="#inizio">
          Torna su{"\u00a0"}<span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="v3-pad v3-wide v3-foot__rows">
        <p>
          Comitato Genitori Rescaldina, il coordinamento fra i Comitati Genitori
          dell&apos;I.C. Dante Alighieri e dell&apos;I.C. Manzoni.
        </p>
        <div>
          {/* L'indirizzo e l'informazione: "Scrivi al Comitato" nascondeva
              l'unica cosa utile a chi il mailto non lo puo usare. */}
          <a className="v3-foot__mail" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          {" · "}
          <a href="/unisciti/">Unisciti</a>
          <br />
          <a href="/documenti/">Documenti</a>
          {" · "}
          <a href="/privacy/">Privacy</a>
          {" · "}
          <a href="/regole-community/">Regole della Community</a>
        </div>
      </div>
    </footer>
  );
}
