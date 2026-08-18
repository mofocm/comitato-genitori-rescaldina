import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comitato Genitori Rescaldina",
  description: "Il coordinamento delle famiglie dell'I.C. Dante Alighieri e dell'I.C. Manzoni.",
};

const quickActions = [
  ["Leggere le comunicazioni", "#comunicazioni"],
  ["Vedere gli appuntamenti", "#appuntamenti"],
  ["Trovare un documento", "#documenti"],
  ["Proporre un tema", "#partecipa"],
];

const notices = [
  { scope: "Rescaldina", type: "Comunicazione", title: "Nasce il coordinamento dei Comitati Genitori", text: "Uno spazio comune per costruire proposte sui temi che riguardano le famiglie e il territorio." },
  { scope: "Tutti i comitati", type: "Documenti", title: "I regolamenti condivisi", text: "Consulta i testi che definiscono partecipazione, ruoli e funzionamento dei comitati." },
  { scope: "Comune e scuole", type: "Percorso", title: "Verso il protocollo d'intesa", text: "Il confronto con il Comune prende forma in un quadro semplice e aperto alla collaborazione." },
];

const topics = [
  "Partecipazione delle famiglie", "Inclusione e integrazione", "Comunicazione e informazione",
  "Attività educative, culturali e sportive", "Collaborazione con scuola e territorio",
  "Supporto alle difficoltà nel contesto scolastico",
];

const documents = [
  ["Regolamento Comitato Genitori Rescaldina", "Coordinamento territoriale"],
  ["Regolamento del Comitato di Istituto", "Dante Alighieri e Manzoni"],
  ["Protocollo d'intesa con il Comune", "Documento in lavorazione"],
];

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span className="mark-piece mark-piece-one" /><span className="mark-piece mark-piece-two" /><span className="mark-piece mark-piece-three" /></span>;
}

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function Home() {
  return (
    <main id="home">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Comitato Genitori Rescaldina, torna alla home">
          <BrandMark /><span className="brand-copy"><span>Comitato Genitori</span><strong>Rescaldina</strong></span>
        </a>
        <nav className="main-nav" aria-label="Navigazione principale">
          <a href="#comunicazioni">Comunicazioni</a><a href="#appuntamenti">Appuntamenti</a><a href="#comitati">I comitati</a><a href="#documenti">Documenti</a>
        </nav>
        <a className="header-cta" href="#partecipa">Partecipa <Arrow /></a>
        <details className="mobile-menu">
          <summary aria-label="Apri il menu"><span /><span /><span /></summary>
          <nav aria-label="Navigazione mobile"><a href="#comunicazioni">Comunicazioni</a><a href="#appuntamenti">Appuntamenti</a><a href="#comitati">I comitati</a><a href="#documenti">Documenti</a><a href="#partecipa">Partecipa</a></nav>
        </details>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Dante Alighieri · Manzoni · Rescaldina</p>
          <h1>Comitato Genitori Rescaldina</h1>
          <p className="hero-intro">Famiglie che partecipano, si coordinano e costruiscono proposte per la scuola e il territorio.</p>
          <div className="hero-actions"><a className="button button-primary" href="#comitati">Scopri come funziona <Arrow /></a><a className="button button-secondary" href="#partecipa">Partecipa</a></div>
        </div>
        <div className="hero-visual" aria-label="Il coordinamento unisce i comitati Dante Alighieri e Manzoni">
          <div className="visual-intro"><span>Una rete locale</span><strong>Due scuole.<br />Una voce comune.</strong></div>
          <div className="visual-school visual-dante"><span>I.C.</span><strong>Dante<br />Alighieri</strong></div>
          <div className="visual-school visual-manzoni"><span>I.C.</span><strong>Manzoni</strong></div>
          <div className="visual-center"><BrandMark /><span>Coordinamento</span><strong>Rescaldina</strong></div>
        </div>
      </section>

      <section className="quick-access" aria-labelledby="quick-title">
        <h2 id="quick-title">Cosa vuoi fare?</h2>
        <div className="quick-links">{quickActions.map(([label, href], index) => <a href={href} key={label}><span>0{index + 1}</span><strong>{label}</strong><Arrow /></a>)}</div>
      </section>

      <section className="section communications" id="comunicazioni">
        <div className="section-heading"><div><p className="eyebrow">Da sapere</p><h2>Ultime comunicazioni</h2></div><a className="text-link" href="#comunicazioni">Vedi tutte <Arrow /></a></div>
        <div className="notice-list">{notices.map((notice, index) => <article className="notice" key={notice.title}><div className="notice-index">0{index + 1}</div><div className="notice-meta"><span>{notice.scope}</span><span>{notice.type}</span></div><div className="notice-copy"><h3>{notice.title}</h3><p>{notice.text}</p></div><a href="#documenti" aria-label={`Approfondisci: ${notice.title}`}><Arrow /></a></article>)}</div>
      </section>

      <section className="about-band" id="comitati">
        <div className="about-copy"><p className="eyebrow eyebrow-light">Come siamo organizzati</p><h2>Tre identità,<br />responsabilità chiare.</h2><p>I comitati di istituto affrontano le questioni interne alle singole scuole. Il Comitato Genitori Rescaldina li coinvolge, coordina le decisioni comuni e si interfaccia con scuole, Comune e territorio.</p></div>
        <div className="structure" aria-label="Struttura dei comitati">
          <div className="structure-central"><span>Coordinamento territoriale</span><strong>Comitato Genitori<br />Rescaldina</strong><p>La sede delle decisioni comuni</p></div><div className="structure-line" aria-hidden="true" />
          <div className="structure-schools"><a href="#dante"><span>Comitato di istituto</span><strong>I.C. Dante Alighieri</strong><Arrow /></a><a href="#manzoni"><span>Comitato di istituto</span><strong>I.C. Manzoni</strong><Arrow /></a></div>
        </div>
      </section>

      <section className="section topics-section">
        <div className="topics-intro"><p className="eyebrow">Le priorità</p><h2>Su cosa lavoriamo</h2><p>Le esperienze quotidiane delle famiglie diventano confronto, collaborazione e proposta.</p></div>
        <div className="topics-list">{topics.map((topic, index) => <a href="#partecipa" key={topic}><span>0{index + 1}</span><strong>{topic}</strong><Arrow /></a>)}</div>
      </section>

      <section className="appointment-band" id="appuntamenti">
        <div><p className="eyebrow">Prossimi appuntamenti</p><h2>Il calendario<br />del Comitato</h2></div>
        <div className="appointment-card"><div className="appointment-status"><span /> Calendario in aggiornamento</div><h3>Incontri, tavoli di confronto e iniziative per le famiglie</h3><p>Le nuove date verranno pubblicate qui e condivise attraverso i canali del Comitato.</p><a className="text-link" href="#partecipa">Resta aggiornato <Arrow /></a></div>
      </section>

      <section className="section documents-section" id="documenti">
        <div className="documents-heading"><p className="eyebrow">Documenti</p><h2>Testi utili,<br />facili da trovare.</h2><p>Regolamenti, accordi e materiali condivisi in un unico spazio.</p></div>
        <div className="document-list">{documents.map(([title, meta], index) => <a href="#contatti" key={title}><span className="document-type">PDF</span><span><strong>{title}</strong><small>{meta}</small></span><span className="document-arrow"><Arrow /></span><span className="document-number">0{index + 1}</span></a>)}</div>
      </section>

      <section className="participate-section" id="partecipa">
        <div className="participate-copy"><p className="eyebrow eyebrow-light">Partecipa</p><h2>Il Comitato inizia dall&apos;ascolto.</h2><p>Tutti i genitori possono partecipare, intervenire e formulare proposte.</p></div>
        <div className="participate-links"><a className="whatsapp-link" href="#contatti"><span>Canale principale</span><strong>Community WhatsApp</strong><Arrow /></a><a href="#appuntamenti"><span>Incontri</span><strong>Partecipa al prossimo appuntamento</strong><Arrow /></a><a href="#contatti"><span>Proposte</span><strong>Scrivi al Comitato</strong><Arrow /></a></div>
      </section>

      <footer className="site-footer" id="contatti"><div className="footer-brand"><BrandMark /><div><strong>Comitato Genitori</strong><span>Rescaldina</span></div></div><p>Il coordinamento delle famiglie dell&apos;I.C. Dante Alighieri e dell&apos;I.C. Manzoni.</p><div className="footer-links"><a href="#home">Torna su ↑</a><a href="#partecipa">Partecipa</a></div></footer>
    </main>
  );
}
