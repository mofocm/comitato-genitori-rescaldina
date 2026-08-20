import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="v2-hero" aria-labelledby="hero-title">
      <div className="v2-hero__copy">
        <p className="v2-kicker">Dante Alighieri · Manzoni · Rescaldina</p>
        <h1 id="hero-title">Comitato<br />Genitori<br /><em>Rescaldina</em></h1>
        <p className="v2-hero__intro">Famiglie che si incontrano, condividono ciò che conta e costruiscono una voce comune per la scuola e il territorio.</p>
        <div className="v2-actions"><Button href="#partecipa">Partecipa <span aria-hidden="true">↗</span></Button><Button href="#come-funziona" variant="secondary">Come funziona</Button></div>
      </div>
      <div className="v2-hero__visual" aria-label="I comitati Dante Alighieri e Manzoni si incontrano nel coordinamento Rescaldina" role="img">
        {/* eslint-disable-next-line @next/next/no-img-element -- Marchio SVG locale. */}
        <img alt="" className="v2-hero__mark" height="420" src="/marchio.svg" width="420" />
        <div className="v2-hero__school v2-hero__school--dante"><small>Comitato di istituto</small><strong>Dante<br />Alighieri</strong></div>
        <div className="v2-hero__school v2-hero__school--manzoni"><small>Comitato di istituto</small><strong>Manzoni</strong></div>
        <p>Due istituti.<br /><strong>Un coordinamento.</strong></p>
      </div>
    </section>
  );
}
