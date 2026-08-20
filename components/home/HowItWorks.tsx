const facts = [["12", "componenti nel coordinamento"], ["3 anni", "durata degli incarichi"], ["2+", "riunioni ogni anno scolastico"]] as const;

export function HowItWorks() {
  return (
    <section className="v2-how" id="come-funziona" aria-labelledby="come-funziona-title">
      <div className="v2-how__intro"><p className="v2-kicker">Come funziona</p><h2 id="come-funziona-title">Tre identità.<br />Responsabilità chiare.</h2><p>I Comitati di Istituto esaminano le questioni interne. Il Comitato Genitori Rescaldina coordina le decisioni comuni e cura i rapporti con scuole, Comune e territorio.</p></div>
      <div className="v2-how__diagram"><div><small>Coordinamento</small><strong>Comitato Genitori<br />Rescaldina</strong><span>La sede delle decisioni comuni</span></div><div className="v2-how__schools"><div><small>Comitato di istituto</small><strong>Dante Alighieri</strong></div><div><small>Comitato di istituto</small><strong>Manzoni</strong></div></div></div>
      <div className="v2-how__facts">{facts.map(([value, label]) => <div key={value}><strong>{value}</strong><span>{label}</span></div>)}</div>
      <div className="v2-how__principles">
        <p>Alle riunioni dei Comitati di Istituto può partecipare qualsiasi genitore.</p>
        <p>Alle riunioni del Comitato Genitori Rescaldina partecipano i suoi dodici componenti; gli altri soggetti possono essere invitati senza diritto di voto.</p>
        <p>Il Comitato può raccogliere difficoltà, esigenze e problematiche emerse nel contesto scolastico e favorirne la corretta rappresentazione, senza sostituirsi alla scuola.</p>
      </div>
    </section>
  );
}
