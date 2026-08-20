import MobileMenu from "./MobileMenu";
import ParallaxController from "../components/ParallaxController";
import ContextSwitcher from "../components/home/ContextSwitcher";
import FaqAccordion from "../components/home/FaqAccordion";

const quickActions = [
  ["Leggere le comunicazioni", "#comunicazioni"],
  ["Vedere gli appuntamenti", "#appuntamenti"],
  ["Trovare un documento", "#documenti"],
  ["Capire come funziona", "#comitati"],
];

const navLinks: [string, string][] = [
  ["Chi siamo", "#chi-siamo"],
  ["I due istituti", "#istituti"],
  ["Comunicazioni", "#comunicazioni"],
  ["Appuntamenti", "#appuntamenti"],
  ["Documenti", "#documenti"],
];

const mobileLinks: [string, string][] = [...navLinks, ["Partecipa", "#partecipa"]];

const topics = [
  "Partecipazione delle famiglie",
  "Inclusione e integrazione",
  "Comunicazione e informazione",
  "Attività educative, culturali e sportive",
  "Collaborazione con scuola e territorio",
  "Supporto alle difficoltà nel contesto scolastico",
];

const documents = [
  {
    title: "Regolamento Comitato Genitori Rescaldina",
    meta: "Coordinamento territoriale · PDF, 5 pagine",
    state: "Approvato",
    href: "/documenti/regolamento-comitato-genitori-rescaldina.pdf",
  },
  {
    title: "Regolamento del Comitato di Istituto",
    meta: "Testo comune a Dante Alighieri e Manzoni · PDF, 4 pagine",
    state: "Approvato",
    href: "/documenti/regolamento-comitato-genitori-istituto.pdf",
  },
  {
    title: "Protocollo d'intesa con il Comune",
    meta: "Coordinamento e Amministrazione comunale",
    state: "In lavorazione",
  },
];

const faq: [string, string][] = [
  [
    "Devo pagare qualcosa?",
    "No. Il Comitato non raccoglie quote e non gestisce fondi: non ha un tesoriere e non apre conti correnti. Se un'iniziativa comporta una spesa, se ne occupano la scuola o un altro soggetto formalmente costituito.",
  ],
  [
    "Devo essere rappresentante di classe per partecipare?",
    "No. Alle riunioni del Comitato di Istituto può partecipare qualsiasi genitore, intervenire e formulare proposte. Essere rappresentante eletto conta quando si arriva a una votazione formale.",
  ],
  [
    "Posso venire solo ad ascoltare?",
    "Sì. Alle riunioni del Comitato di Istituto si può partecipare senza intervenire e senza assumere alcun impegno.",
  ],
  [
    "Chi decide?",
    "Le questioni interne a una scuola vengono esaminate dal Comitato di Istituto di quella scuola, che ne trasmette le risultanze al coordinamento. Il Comitato Genitori Rescaldina assume le decisioni del Comitato, definisce la posizione comune dei genitori e cura i rapporti con le scuole, il Comune e il territorio. Le decisioni si cercano prima di tutto attraverso il confronto; quando serve si vota, a maggioranza semplice dei presenti.",
  ],
  [
    "Che differenza c'è fra il comitato della mia scuola e il Comitato Genitori Rescaldina?",
    "Il comitato della tua scuola esamina le questioni interne a quell'istituto e ne trasmette le risultanze al coordinamento. Il Comitato Genitori Rescaldina assume le decisioni del Comitato, definisce la posizione comune dei genitori e cura i rapporti con le scuole, il Comune e il territorio.",
  ],
  [
    "Il Comitato può intervenire su un problema della classe di mio figlio?",
    "Il Comitato può raccogliere difficoltà, esigenze e problematiche emerse nel contesto scolastico e favorirne la corretta rappresentazione ai soggetti competenti. Non si sostituisce però ai docenti, al Dirigente scolastico o agli organi collegiali.",
  ],
  [
    "Come propongo un'iniziativa?",
    "Portandola a una riunione, oppure segnalandola al Coordinatore del comitato del proprio istituto. Le proposte vengono trasmesse al Comitato Genitori Rescaldina.",
  ],
  [
    "Come vi contatto?",
    "Puoi scrivere a info@comitatogenitorirescaldina.it. Il messaggio verrà letto e indirizzato alla persona più adatta a rispondere.",
  ],
];

function BrandMark() {
  // eslint-disable-next-line @next/next/no-img-element -- SVG vettoriale ufficiale
  return <img className="brand-mark" src="/marchio.svg" alt="" width={38} height={38} />;
}

function Arrow() {
  return <span aria-hidden="true" className="inline-arrow">↗</span>;
}

export default function Home() {
  return (
    <>
      <ParallaxController />

      <header className="site-header">
        <a className="brand" href="#home">
          <BrandMark />
          <span className="brand-copy">
            <span>Comitato Genitori</span>
            <strong>Rescaldina</strong>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navigazione principale">
          {navLinks.map(([label, href]) => (
            <a href={href} key={href} className="nav-item">
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#partecipa">
          Partecipa <Arrow />
        </a>
        <MobileMenu links={mobileLinks} />
      </header>

      <main id="home">
        {/* HERO SECTION CON PARALLAX E COMPOSIZIONE DINAMICA */}
        <section className="hero">
          <div className="hero-backdrop" aria-hidden="true">
            <div className="hero-glow hero-glow--sage" data-parallax="0.08" />
            <div className="hero-glow hero-glow--ochre" data-parallax="-0.06" />
          </div>

          <div className="hero-copy">
            <div className="hero-badge">
              <span className="hero-badge__dot" aria-hidden="true" />
              <p className="eyebrow">Dante Alighieri · Manzoni · Rescaldina</p>
            </div>
            <h1>Comitato Genitori Rescaldina</h1>
            <p className="hero-intro">
              Due scuole, una voce comune. Famiglie che partecipano, si coordinano e
              costruiscono proposte per la scuola e il territorio.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#chi-siamo">
                Scopri come funziona <Arrow />
              </a>
              <a className="button button-secondary" href="#partecipa">
                Partecipa
              </a>
            </div>
          </div>

          <div
            className="hero-visual"
            role="img"
            aria-label="Il Comitato Genitori Rescaldina coordina i comitati dell'I.C. Dante Alighieri e dell'I.C. Manzoni"
          >
            <div className="hero-card-canvas">
              <div className="visual-intro" data-parallax="0.04">
                <span>Una rete locale</span>
              </div>
              <div className="visual-school visual-dante" data-parallax="0.07">
                <span>I.C.</span>
                <strong>
                  Dante
                  <br />
                  Alighieri
                </strong>
              </div>
              <div className="visual-school visual-manzoni" data-parallax="-0.05">
                <span>I.C.</span>
                <strong>Manzoni</strong>
              </div>
              <div className="visual-center" data-parallax="0.02">
                <strong>Rescaldina</strong>
              </div>
            </div>
          </div>
        </section>

        {/* ACCESSO RAPIDO & CONTEXT SWITCHER */}
        <section className="quick-access-section">
          <div className="quick-access">
            <div className="quick-access-heading">
              <p className="eyebrow">Navigazione rapida</p>
              <h2>Cosa ti serve oggi?</h2>
            </div>
            <div className="quick-links">
              {quickActions.map(([label, href]) => (
                <a href={href} key={href} className="quick-card">
                  <span className="quick-card__label">{label}</span>
                  <span className="quick-card__arrow"><Arrow /></span>
                </a>
              ))}
            </div>
          </div>
          <ContextSwitcher />
        </section>

        {/* COMUNICAZIONI IN EVIDENZA */}
        <section className="section editorial-section" id="comunicazioni">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Comunicazioni</p>
              <h2>In evidenza</h2>
            </div>
            <a className="text-link" href="#documenti">
              Vedi i documenti <Arrow />
            </a>
          </div>
          <div className="editorial-empty-card">
            <div className="editorial-empty-badge">
              <span className="pulse-dot" aria-hidden="true" />
              <span>Stato delle pubblicazioni</span>
            </div>
            <p className="empty-lead">
              Nessuna comunicazione pubblicata al momento. Consulta i regolamenti o scrivi al
              Comitato per proporre un tema.
            </p>
            <p className="empty-sub">
              Le novità e le comunicazioni ufficiali appariranno in questo spazio non appena
              disponibili.
            </p>
          </div>
        </section>

        {/* CHI SIAMO / STRUTTURA DEL COMITATO */}
        <section className="section about-band" id="chi-siamo">
          <div className="about-intro">
            <p className="eyebrow eyebrow-light">Chi siamo</p>
            <h2>
              La voce comune
              <br />
              delle famiglie
              <br />
              di Rescaldina.
            </h2>
            <p className="lead-light">
              Il Comitato Genitori Rescaldina è la struttura di coordinamento tra il Comitato
              Genitori dell&apos;I.C. Dante Alighieri e il Comitato Genitori dell&apos;I.C. Manzoni.
            </p>
            <div className="structure-chips">
              <div className="structure-chip">
                <strong>12 Componenti</strong>
                <span>Coordinamento stabile</span>
              </div>
              <div className="structure-chip">
                <strong>2 Istituti</strong>
                <span>Dante & Manzoni</span>
              </div>
              <div className="structure-chip">
                <strong>Partecipazione libera</strong>
                <span>Aperta a tutti i genitori</span>
              </div>
            </div>
          </div>

          <div className="prose prose-light">
            <p className="prose-lead">
              Non è un&apos;associazione, non ha personalità giuridica autonoma e non ha scopo di
              lucro. Non si sostituisce alla scuola né all&apos;Amministrazione comunale, ma crea
              una rete stabile per dialogare, collaborare e costruire proposte.
            </p>

            <h3>Chi partecipa</h3>
            <p>
              Alle riunioni del Comitato Genitori Rescaldina partecipano i suoi dodici componenti.
              Dirigenti scolastici, docenti, rappresentanti del Comune e altri soggetti utili
              possono essere invitati, senza diritto di voto.
            </p>
            <p>
              Le decisioni si cercano prima di tutto attraverso il confronto. Quando serve una
              votazione formale:
            </p>
            <ul>
              <li>
                nei <strong>Comitati di Istituto</strong> votano i rappresentanti dei genitori
                eletti nei Consigli di classe, di interclasse e di Istituto, come previsto dalla
                normativa scolastica. Il risultato costituisce la posizione dell&apos;istituto, che
                viene trasmessa al coordinamento;
              </li>
              <li>
                nel <strong>Comitato Genitori Rescaldina</strong> votano i suoi dodici componenti. Si
                decide a maggioranza semplice dei presenti e, in caso di parità, prevale il voto del
                Presidente.
              </li>
            </ul>

            <h3>Come si entra</h3>
            <p>Il percorso è questo:</p>
            <ol className="flow-steps">
              <li>
                si viene eletti rappresentanti dei genitori in un Consiglio di classe o di
                interclasse, oppure nel Consiglio di Istituto;
              </li>
              <li>i rappresentanti eletti formano il Comitato Genitori del proprio istituto;</li>
              <li>
                nella prima assemblea utile dopo le elezioni, il Comitato di Istituto elegge fra i
                propri componenti il Coordinatore e i cinque collaboratori;
              </li>
              <li>
                Coordinatore e collaboratori entrano a far parte del Comitato Genitori Rescaldina.
              </li>
            </ol>
            <p>
              Per partecipare alle riunioni del proprio Comitato di Istituto e portare proposte,
              però, non occorre avere un incarico.
            </p>
            <a className="text-link prose-link text-link-light" href="#faq">
              Leggi le domande frequenti <Arrow />
            </a>
          </div>
        </section>

        {/* I DUE ISTITUTI */}
        <section className="section prose-section" id="istituti">
          <div className="prose-heading">
            <p className="eyebrow">I due istituti</p>
            <h2>
              I Comitati Genitori
              <br />
              di Istituto.
            </h2>
            <p className="prose-lead">
              Ogni istituto ha il proprio Comitato Genitori: è la sede in cui i genitori di quella
              scuola si confrontano sulle questioni che la riguardano.
            </p>
            <p className="prose-sub">I due regolamenti sono identici, salvo il nome dell&apos;istituto.</p>
          </div>

          <div className="institutes-grid">
            <div className="institute-card" id="dante">
              <div className="institute-card__header institute-card__header--dante">
                <span className="institute-badge">Scuola</span>
                <h3 className="institute-title">Comitato Genitori dell&apos;I.C. Dante Alighieri</h3>
              </div>
              <div className="institute-card__body">
                <p>
                  Si riunisce sulle questioni che riguardano l&apos;I.C. Dante Alighieri e ne
                  trasmette le risultanze al Comitato Genitori Rescaldina.
                </p>
              </div>
            </div>

            <div className="institute-card" id="manzoni">
              <div className="institute-card__header institute-card__header--manzoni">
                <span className="institute-badge">Scuola</span>
                <h3 className="institute-title">Comitato Genitori dell&apos;I.C. Manzoni</h3>
              </div>
              <div className="institute-card__body">
                <p>
                  Si riunisce sulle questioni che riguardano l&apos;I.C. Manzoni e ne trasmette le
                  risultanze al Comitato Genitori Rescaldina.
                </p>
              </div>
            </div>
          </div>

          <div className="prose institutes-details">
            <h3>Chi ne fa parte</h3>
            <p>
              I rappresentanti dei genitori eletti nei Consigli di classe e di interclasse e quelli
              eletti nel Consiglio di Istituto. Alle riunioni dei Comitati di Istituto può
              partecipare qualsiasi genitore dell&apos;istituto, intervenire e formulare proposte.
            </p>

            <h3>Come sono organizzati</h3>
            <p>
              Ogni Comitato elegge fra i propri componenti un Coordinatore di Istituto e cinque
              collaboratori, che restano in carica tre anni. Le elezioni si tengono di norma nella
              prima assemblea utile dopo l&apos;elezione dei rappresentanti dei genitori, nell&apos;anno
              in cui le cariche scadono.
            </p>
            <p>
              Il Coordinatore e i cinque collaboratori fanno parte del Comitato Genitori Rescaldina.
            </p>

            <h3>Di cosa si occupano</h3>
            <p>
              Esaminano le questioni interne al proprio istituto, informando e coinvolgendo sempre il
              Comitato Genitori Rescaldina. Esigenze, osservazioni, proposte e risultanze emerse nelle
              riunioni vengono trasmesse al coordinamento, che assume le decisioni del Comitato,
              definisce la posizione comune dei genitori e cura i rapporti con le scuole, il Comune e
              il territorio.
            </p>

            <h3>Riunioni</h3>
            <p>
              Le convoca il Coordinatore quando serve, oppure quando lo chiede almeno un terzo dei
              rappresentanti. Possono svolgersi in presenza o online. Di ogni riunione si scrive un
              verbale sintetico.
            </p>
          </div>
        </section>

        {/* LE PRIORITÀ */}
        <section className="section topics-section">
          <div className="topics-intro">
            <p className="eyebrow">Le priorità</p>
            <h2>Su cosa lavoriamo</h2>
            <p>
              Le esperienze quotidiane delle famiglie diventano confronto, collaborazione e
              proposta.
            </p>
          </div>
          <div className="topics-list">
            {topics.map((topic, index) => (
              <div className="topic-item" key={topic}>
                <span className="topic-index">0{index + 1}</span>
                <strong>{topic}</strong>
              </div>
            ))}
          </div>
        </section>

        {/* AGENDA DEL COMITATO */}
        <section className="appointment-band" id="appuntamenti">
          <div className="appointment-intro">
            <p className="eyebrow">Prossimi appuntamenti</p>
            <h2>
              Il calendario
              <br />
              del Comitato
            </h2>
            <p className="lead-muted">
              Incontri e scadenze per rimanere sempre aggiornati sulla vita scolastica e del
              coordinamento.
            </p>
          </div>
          <div className="appointment-card" data-parallax="0.04">
            <div className="appointment-status">
              <span className="status-indicator" />
              Calendario in aggiornamento
            </div>
            <h3>Incontri, tavoli di confronto e iniziative per le famiglie</h3>
            <p>
              Le nuove date verranno pubblicate qui e condivise attraverso i canali del Comitato.
            </p>
            <div className="appointment-actions">
              <a className="button button-secondary" href="#partecipa">
                Ricevi gli aggiornamenti <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* DOMANDE FREQUENTI */}
        <section className="section faq-section" id="faq">
          <div className="prose-heading">
            <p className="eyebrow">Domande frequenti</p>
            <h2>
              Le domande
              <br />
              che ci fanno.
            </h2>
            <p className="prose-lead">
              Tutto quello che c&apos;è da sapere sulla partecipazione, le decisioni e le attività.
            </p>
          </div>
          <div className="faq-list">
            <FaqAccordion items={faq} />
          </div>
        </section>

        {/* DOCUMENTI */}
        <section className="section documents-section" id="documenti">
          <div className="documents-heading">
            <p className="eyebrow">Documenti</p>
            <h2>
              Testi utili,
              <br />
              facili da trovare.
            </h2>
            <p>Regolamenti e accordi del Comitato, con lo stato in cui si trovano.</p>
          </div>
          <div className="document-list">
            {documents.map((document) => {
              const isApproved = document.state === "Approvato";
              const content = (
                <>
                  <div className="document-icon" aria-hidden="true">
                    <span>PDF</span>
                  </div>
                  <div className="document-copy">
                    <strong>{document.title}</strong>
                    <small>{document.meta}</small>
                  </div>
                  <span
                    className={`document-state state-${isApproved ? "approved" : "wip"}`}
                  >
                    {document.state}
                  </span>
                  {document.href && <Arrow />}
                </>
              );
              return document.href ? (
                <a
                  className="document document-download"
                  href={document.href}
                  key={document.title}
                >
                  {content}
                </a>
              ) : (
                <div className="document" key={document.title}>
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        {/* PARTECIPA SECTION */}
        <section className="participate-section" id="partecipa">
          <div className="participate-copy">
            <p className="eyebrow eyebrow-light">Partecipa</p>
            <h2>Il Comitato inizia dall&apos;ascolto.</h2>
            <p>
              Alle riunioni dei Comitati di Istituto può partecipare qualsiasi genitore:
              intervenire, portare un problema, proporre un&apos;iniziativa.
            </p>
            <p>
              Quando serve una votazione formale votano i rappresentanti eletti, come previsto dai
              regolamenti.
            </p>
          </div>
          <div className="participate-links">
            <a href="mailto:info@comitatogenitorirescaldina.it" className="participate-card">
              <span className="participate-tag">Scrivici</span>
              <strong>info@comitatogenitorirescaldina.it</strong>
              <Arrow />
            </a>
            <div className="whatsapp-link">
              <span className="participate-tag">Canale principale</span>
              <strong>Community WhatsApp — prossimamente</strong>
            </div>
            <a href="#appuntamenti" className="participate-card">
              <span className="participate-tag">Incontri</span>
              <strong>Partecipa al prossimo appuntamento</strong>
              <Arrow />
            </a>
            <a href="#chi-siamo" className="participate-card">
              <span className="participate-tag">Come funziona</span>
              <strong>Scopri come si entra nel Comitato</strong>
              <Arrow />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <BrandMark />
          <div>
            <strong>Comitato Genitori</strong>
            <span>Rescaldina</span>
          </div>
        </div>
        <p>Il coordinamento delle famiglie dell&apos;I.C. Dante Alighieri e dell&apos;I.C. Manzoni.</p>
        <div className="footer-links">
          <a href="mailto:info@comitatogenitorirescaldina.it">Contatti</a>
          <a href="/privacy/">Privacy</a>
          <a href="#home">Torna su ↑</a>
        </div>
      </footer>
    </>
  );
}
