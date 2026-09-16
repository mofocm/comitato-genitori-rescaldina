/* L'illustrazione della home, in tre livelli: il sole dietro, la scuola in
   mezzo, i genitori davanti. data-depth dice quanto ogni livello scorre (vedi
   app/Movimento.tsx); data-sway blocca la rotazione, perche un edificio che si
   inclina sembra storto.

   Il sole e SVG in linea e prende il colore dal tema. Le due scene sono WebP
   con misure dichiarate, cosi il riquadro e riservato prima che arrivino.

   aria-hidden: e decorazione. Chi siamo lo dicono gia il titolo e il testo
   accanto. */
export function HeroArt() {
  return (
    <figure className="hero-art" aria-hidden="true">
      <div className="hero-art__sun" data-depth="60">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="22" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <path d="M50 4v12M50 84v12M4 50h12M84 50h12M17 17l9 9M74 74l9 9M17 83l9-9M74 26l9-9" />
          </g>
        </svg>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- export statico, nessun ottimizzatore di immagini. */}
      <img
        className="hero-art__school"
        data-depth="45"
        data-sway="0"
        src="/illustrazioni/scena-scuola.webp"
        alt=""
        width={1535}
        height={1024}
        fetchPriority="high"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- export statico, nessun ottimizzatore di immagini. */}
      <img
        className="hero-art__people"
        data-depth="-12"
        data-sway="0"
        src="/illustrazioni/scena-genitori.webp"
        alt=""
        width={1536}
        height={1024}
        fetchPriority="high"
      />
    </figure>
  );
}
