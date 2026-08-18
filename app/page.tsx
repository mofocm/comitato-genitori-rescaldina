import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comitato Genitori Rescaldina",
  description:
    "Il coordinamento tra le famiglie dell'I.C. Dante Alighieri e dell'I.C. Manzoni.",
};

const notices = [
  { type: "In evidenza", title: "Una rete che cresce", text: "Idee, bisogni e buone pratiche delle famiglie trovano uno spazio comune.", tone: "coral" },
  { type: "Documenti", title: "I regolamenti dei comitati", text: "La struttura dei comitati di istituto e del coordinamento Rescaldina.", tone: "sage" },
  { type: "Confronto", title: "I prossimi tavoli", text: "Un luogo aperto per affrontare temi comuni e costruire proposte condivise.", tone: "ochre" },
];

const committees = [
  { name: "I.C. Dante Alighieri", detail: "Il comitato delle famiglie dell'Istituto Comprensivo Dante Alighieri.", href: "#dante", number: "01" },
  { name: "I.C. Manzoni", detail: "Il comitato delle famiglie dell'Istituto Comprensivo Manzoni.", href: "#manzoni", number: "02" },
  { name: "Rescaldina", detail: "Il coordinamento che mette in comune i temi del territorio.", href: "#rescaldina", number: "03" },
];

const topics = [
  "Partecipazione delle famiglie",
  "Inclusione e integrazione",
  "Comunicazione e informazione",
  "Attività educative, culturali e sportive",
  "Collaborazione con scuola e territorio",
  "Supporto alle difficoltà del contesto scolastico",
];

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span className="mark-piece mark-piece-one" /><span className="mark-piece mark-piece-two" /><span className="mark-piece mark-piece-three" /></span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Comitato Genitori Rescaldina, torna alla home">
          <BrandMark />
          <span className="brand-copy"><span>Comitato Genitori</span><strong>Rescaldina</strong></span>
        </a>
        <nav className="main-nav" aria-label="Navigazione principale">
          <a href="#comitato">Chi siamo</a><a href="#comunicazioni">Comunicazioni</a><a href="#comitati">I comitati</a><a href="#documenti">Documenti</a>
        </nav>
        <a className="header-cta" href="#partecipa">Partecipa <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Una rete di famiglie, una voce comune</p>
          <h1>Insieme per la scuola.</h1>
          <p className="hero-intro">Il Comitato Genitori Rescaldina collega le famiglie dell&apos;I.C. Dante Alighieri e dell&apos;I.C. Manzoni per partecipare, condividere idee e collaborare sui temi che riguardano il territorio.</p>
          <div className="hero-actions"><a className="button button-primary" href="#comitato">Scopri il Comitato <span aria-hidden="true">↘</span></a><a className="button button-secondary" href="#comunicazioni">Leggi le comunicazioni</a></div>
          <div className="hero-meta"><span className="meta-line" /><span>Due istituti, un coordinamento aperto alle famiglie.</span></div>
        </div>
        <div className="hero-art" aria-label="Tre forme che rappresentano i comitati coordinati">
          <div className="art-caption">Tre identità<br /><strong>in dialogo</strong></div><div className="art-ring" />
          <div className="art-piece art-piece-green"><span /></div><div className="art-piece art-piece-blue"><span /></div><div className="art-piece art-piece-yellow"><span /></div>
          <div className="art-label art-label-one">Dante</div><div className="art-label art-label-two">Manzoni</div><div className="art-label art-label-three">Rescaldina</div>
        </div>
      </section>

      <section className="section section-news" id="comunicazioni">
        <div className="section-heading"><div><p className="eyebrow"><span /> In evidenza</p><h2>Le cose che<br /><em>stanno accadendo.</em></h2></div><a className="text-link" href="#calendario">Vai al calendario <span aria-hidden="true">↗</span></a></div>
        <div className="notice-grid">{notices.map((notice) => <article className={`notice notice-${notice.tone}`} key={notice.title}><div className="notice-top"><span>{notice.type}</span><span aria-hidden="true">↗</span></div><h3>{notice.title}</h3><p>{notice.text}</p><a href="#documenti">Approfondisci <span aria-hidden="true">→</span></a></article>)}</div>
      </section>

      <section className="section intro-band" id="comitato">
        <div className="intro-number">01</div><div className="intro-content"><p className="eyebrow eyebrow-light"><span /> Chi siamo</p><h2>Una comunità che<br /><em>si ascolta.</em></h2><p>Tutti i genitori possono partecipare, intervenire e formulare proposte. Il coordinamento raccoglie le esigenze dei comitati di istituto e costruisce decisioni comuni, mantenendo chiara l&apos;identità di ciascuna scuola.</p><a className="button button-light" href="#partecipa">Come partecipare <span aria-hidden="true">↘</span></a></div><div className="intro-quote">“<br /><span>La scuola è anche<br />la nostra voce.</span>”</div>
      </section>

      <section className="section committees-section" id="comitati">
        <div className="section-heading section-heading-compact"><div><p className="eyebrow"><span /> La nostra struttura</p><h2>Tre comitati.<br /><em>Un punto d&apos;incontro.</em></h2></div><p className="heading-aside">Ogni istituto conserva il proprio spazio. Rescaldina coordina ciò che riguarda tutti.</p></div>
        <div className="committee-grid">{committees.map((committee) => <a className="committee-item" href={committee.href} key={committee.name}><span className="committee-number">{committee.number}</span><span className="committee-name">{committee.name}</span><span className="committee-detail">{committee.detail}</span><span className="committee-arrow" aria-hidden="true">↗</span></a>)}</div>
      </section>

      <section className="section topics-section" id="documenti">
        <div className="topics-title"><p className="eyebrow"><span /> Temi comuni</p><h2>Su cosa<br /><em>lavoriamo.</em></h2><p>Il confronto parte dalle esperienze quotidiane delle famiglie e diventa proposta.</p></div>
        <div className="topics-list">{topics.map((topic, index) => <a href="#partecipa" key={topic}><span>{String(index + 1).padStart(2, "0")}</span><strong>{topic}</strong><span className="topic-arrow" aria-hidden="true">↗</span></a>)}</div>
      </section>

      <section className="section calendar-strip" id="calendario"><div><p className="eyebrow"><span /> Prossimamente</p><h2>Il calendario<br /><em>prende forma.</em></h2></div><div className="calendar-note"><span className="calendar-icon" aria-hidden="true">✦</span><div><strong>Incontri, tavoli e iniziative</strong><p>Qui troverai le prossime occasioni per incontrarci e partecipare.</p></div><a href="#partecipa" aria-label="Segnala un appuntamento">↗</a></div></section>

      <section className="section participate-section" id="partecipa"><div className="participate-copy"><p className="eyebrow eyebrow-light"><span /> Partecipa</p><h2>La tua idea<br /><em>ha spazio qui.</em></h2><p>Puoi seguire le comunicazioni, partecipare agli incontri o proporre un tema al Comitato.</p></div><div className="participate-actions"><a className="action-link" href="#comunicazioni"><span>01</span> Segui le comunicazioni <b>↗</b></a><a className="action-link" href="#comitati"><span>02</span> Trova il tuo comitato <b>↗</b></a><a className="action-link" href="#contatti"><span>03</span> Contattaci <b>↗</b></a></div></section>

      <footer className="site-footer" id="contatti"><div className="footer-brand"><BrandMark /><div><strong>Comitato Genitori</strong><span>Rescaldina</span></div></div><p>Un coordinamento tra le famiglie dell&apos;I.C. Dante Alighieri e dell&apos;I.C. Manzoni.</p><div className="footer-links"><a href="#home">Torna su ↑</a><a href="#partecipa">Partecipa</a></div></footer>
    </main>
  );
}
