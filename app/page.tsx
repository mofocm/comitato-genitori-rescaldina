import MobileMenu from "./MobileMenu";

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
  "Partecipazione delle famiglie", "Inclusione e integrazione", "Comunicazione e informazione",
  "Attività educative, culturali e sportive", "Collaborazione con scuola e territorio",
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

const faq = [
  ["Devo pagare qualcosa?",
    "No. Il Comitato non raccoglie quote e non gestisce fondi: non ha un tesoriere e non apre conti correnti. Se un'iniziativa comporta una spesa, se ne occupano la scuola o un altro soggetto formalmente costituito."],
  ["Devo essere rappresentante di classe per partecipare?",
    "No. Alle riunioni del Comitato di Istituto può partecipare qualsiasi genitore, intervenire e formulare proposte. Essere rappresentante eletto conta quando si arriva a una votazione formale."],
  ["Posso venire solo ad ascoltare?",
    "Sì. Alle riunioni del Comitato di Istituto si può partecipare senza intervenire e senza assumere alcun impegno."],
  ["Chi decide?",
    "Le questioni interne a una scuola vengono esaminate dal Comitato di Istituto di quella scuola, che ne trasmette le risultanze al coordinamento. Il Comitato Genitori Rescaldina assume le decisioni del Comitato, definisce la posizione comune dei genitori e cura i rapporti con le scuole, il Comune e il territorio. Le decisioni si cercano prima di tutto attraverso il confronto; quando serve si vota, a maggioranza semplice dei presenti."],
  ["Che differenza c'è fra il comitato della mia scuola e il Comitato Genitori Rescaldina?",
    "Il comitato della tua scuola esamina le questioni interne a quell'istituto e ne trasmette le risultanze al coordinamento. Il Comitato Genitori Rescaldina assume le decisioni del Comitato, definisce la posizione comune dei genitori e cura i rapporti con le scuole, il Comune e il territorio."],
  ["Il Comitato può intervenire su un problema della classe di mio figlio?",
    "Il Comitato può raccogliere difficoltà, esigenze e problematiche emerse nel contesto scolastico e favorirne la corretta rappresentazione ai soggetti competenti. Non si sostituisce però ai docenti, al Dirigente scolastico o agli organi collegiali."],
  ["Come propongo un'iniziativa?",
    "Portandola a una riunione, oppure segnalandola al Coordinatore del comitato del proprio istituto. Le proposte vengono trasmesse al Comitato Genitori Rescaldina."],
  ["Come vi contatto?",
    "Puoi scrivere a info@comitatogenitorirescaldina.it. Il messaggio verrà letto e indirizzato alla persona più adatta a rispondere."],
];

function BrandMark() {
  // eslint-disable-next-line @next/next/no-img-element -- SVG vettoriale: l'ottimizzatore raster non ha nulla da ottimizzare.
  return <img className="brand-mark" src="/marchio.svg" alt="" width={38} height={38} />;
}

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home">
          <BrandMark /><span className="brand-copy"><span>Comitato Genitori</span><strong>Rescaldina</strong></span>
        </a>
        <nav className="main-nav" aria-label="Navigazione principale">
          {navLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#partecipa">Partecipa <Arrow /></a>
        <MobileMenu links={mobileLinks} />
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Dante Alighieri · Manzoni · Rescaldina</p>
            <h1>Comitato Genitori Rescaldina</h1>
            <p className="hero-intro">Due scuole, una voce comune. Famiglie che partecipano, si coordinano e costruiscono proposte per la scuola e il territorio.</p>
            <div className="hero-actions"><a className="button button-primary" href="#chi-siamo">Scopri come funziona <Arrow /></a><a className="button button-secondary" href="#partecipa">Partecipa</a></div>
          </div>
          <div className="hero-visual" role="img" aria-label="Il Comitato Genitori Rescaldina coordina i comitati dell'I.C. Dante Alighieri e dell'I.C. Manzoni">
            <div className="visual-intro"><span>Una rete locale</span></div>
            <div className="visual-school visual-dante"><span>I.C.</span><strong>Dante<br />Alighieri</strong></div>
            <div className="visual-school visual-manzoni"><span>I.C.</span><strong>Manzoni</strong></div>
            <div className="visual-center"><strong>Rescaldina</strong></div>
          </div>
        </section>

        <section className="quick-access" aria-labelledby="quick-title">
          <h2 id="quick-title">Cosa vuoi fare?</h2>
          <div className="quick-links">{quickActions.map(([label, href], index) => <a href={href} key={label}><span>0{index + 1}</span><strong>{label}</strong><Arrow /></a>)}</div>
        </section>

        <section className="section communications" id="comunicazioni">
          <div className="section-heading"><div><p className="eyebrow">Da sapere</p><h2>Comunicazioni</h2></div></div>
          <div className="empty-state">
            <p className="empty-lead">Nessuna comunicazione pubblicata al momento.</p>
            <p>Questa sezione raccoglie le comunicazioni del Comitato e le mantiene consultabili nel tempo.</p>
          </div>
        </section>

        <section className="about-band" id="comitati">
          <div className="about-copy"><p className="eyebrow eyebrow-light">Come siamo organizzati</p><h2>Tre identità,<br />responsabilità chiare.</h2><p>I Comitati di Istituto esaminano le questioni interne alle singole scuole e ne trasmettono le risultanze al coordinamento. Il Comitato Genitori Rescaldina assume le decisioni del Comitato, definisce la posizione comune dei genitori e cura i rapporti con le scuole, il Comune e il territorio.</p></div>
          <div className="structure" aria-label="Struttura dei comitati">
            <div className="structure-central"><span>Coordinamento territoriale</span><strong>Comitato Genitori<br />Rescaldina</strong><p>La sede del coordinamento e delle decisioni</p></div><div className="structure-line" aria-hidden="true" />
            <div className="structure-schools"><a href="#dante"><span>Comitato di istituto</span><strong>I.C. Dante Alighieri</strong><Arrow /></a><a href="#manzoni"><span>Comitato di istituto</span><strong>I.C. Manzoni</strong><Arrow /></a></div>
          </div>
        </section>

        <section className="section prose-section" id="chi-siamo">
          <div className="prose-heading"><p className="eyebrow">Chi siamo</p><h2>Come funziona<br />il Comitato.</h2></div>
          <div className="prose">
            <p className="prose-lead">Il Comitato Genitori è lo spazio in cui i genitori di una scuola si confrontano, raccolgono problemi e proposte e li portano dove possono essere affrontati.</p>
            <p>La normativa scolastica riconosce ai rappresentanti dei genitori la possibilità di costituire un Comitato.</p>

            <h3>Come siamo organizzati</h3>
            <p>A Rescaldina i genitori sono organizzati su due livelli.</p>
            <h4>I due Comitati di Istituto</h4>
            <p>Uno per l&apos;I.C. Dante Alighieri e uno per l&apos;I.C. Manzoni. Esaminano le questioni interne della propria scuola e hanno un regolamento identico, salvo il nome.</p>
            <h4>Il Comitato Genitori Rescaldina</h4>
            <p>È il coordinamento fra i due. Assume le decisioni del Comitato, definisce la posizione comune dei genitori e cura i rapporti con le scuole, il Comune e il territorio.</p>
            <p>I due Comitati di Istituto informano e coinvolgono sempre il coordinamento, e gli trasmettono esigenze, osservazioni, proposte e risultanze. Il Comitato Genitori Rescaldina ne tiene conto, definisce la posizione comune dei genitori e cura i rapporti esterni.</p>

            <h3>Chi compone il Comitato Genitori Rescaldina</h3>
            <p>Dodici persone: il Coordinatore di ciascun istituto e cinque collaboratori per ciascun istituto.</p>
            <p>Fra loro viene eletto un Presidente, che non può essere uno dei due Coordinatori.</p>
            <p>Dirigenti scolastici, docenti, rappresentanti del Comune e altre persone utili possono essere invitati alle riunioni, ma non votano.</p>

            <h3>Quanto durano gli incarichi</h3>
            <p>Tre anni. Le cariche si rinnovano insieme al Consiglio di Istituto, così le due scadenze restano allineate. Chi termina l&apos;incarico resta in carica finché non viene individuato chi gli succede.</p>

            <h3>Quando ci si riunisce</h3>
            <p>Il coordinamento si riunisce almeno due volte per anno scolastico, e ogni volta che serve. Le riunioni possono essere in presenza oppure online.</p>
            <p>Di ogni riunione si scrive un verbale sintetico, che viene trasmesso ai componenti e ai due Coordinatori.</p>

            <h3>Cosa il Comitato non fa</h3>
            <ul>
              <li><strong>Non gestisce soldi.</strong> Non ha un tesoriere, non apre conti correnti, non raccoglie né amministra fondi. Se un&apos;iniziativa comporta una spesa o una raccolta, se ne occupano la scuola o un altro soggetto formalmente costituito.</li>
              <li><strong>Non è un&apos;associazione</strong> e non ha personalità giuridica autonoma.</li>
              <li><strong>Non fa politica</strong> e non svolge attività sindacale o confessionale.</li>
              <li><strong>Non decide al posto della scuola.</strong> Le decisioni restano ai Dirigenti scolastici, agli organi collegiali e alle istituzioni competenti: il Comitato porta il punto di vista dei genitori, non lo sostituisce al loro.</li>
            </ul>

            <h3>Come si partecipa</h3>
            <p>Alle riunioni dei Comitati di Istituto può partecipare qualsiasi genitore: intervenire, portare un problema, proporre un&apos;iniziativa. Non serve avere un incarico.</p>
            <p>Alle riunioni del Comitato Genitori Rescaldina partecipano i suoi dodici componenti. Dirigenti scolastici, docenti, rappresentanti del Comune e altri soggetti utili possono essere invitati, senza diritto di voto.</p>
            <p>Le decisioni si cercano prima di tutto attraverso il confronto. Quando serve una votazione formale:</p>
            <ul>
              <li>nei <strong>Comitati di Istituto</strong> votano i rappresentanti dei genitori eletti nei Consigli di classe, di interclasse e di Istituto, come previsto dalla normativa scolastica. Il risultato costituisce la posizione dell&apos;istituto, che viene trasmessa al coordinamento;</li>
              <li>nel <strong>Comitato Genitori Rescaldina</strong> votano i suoi dodici componenti. Si decide a maggioranza semplice dei presenti e, in caso di parità, prevale il voto del Presidente.</li>
            </ul>

            <h3>Come si entra</h3>
            <p>Il percorso è questo:</p>
            <ul>
              <li>si viene eletti rappresentanti dei genitori in un Consiglio di classe o di interclasse, oppure nel Consiglio di Istituto;</li>
              <li>i rappresentanti eletti formano il Comitato Genitori del proprio istituto;</li>
              <li>nella prima assemblea utile dopo le elezioni, il Comitato di Istituto elegge fra i propri componenti il Coordinatore e i cinque collaboratori;</li>
              <li>Coordinatore e collaboratori entrano a far parte del Comitato Genitori Rescaldina.</li>
            </ul>
            <p>Per partecipare alle riunioni del proprio Comitato di Istituto e portare proposte, però, non occorre avere un incarico.</p>
            <a className="text-link prose-link" href="#faq">Leggi le domande frequenti <Arrow /></a>
          </div>
        </section>

        <section className="section prose-section" id="istituti">
          <div className="prose-heading"><p className="eyebrow">I due istituti</p><h2>I Comitati Genitori<br />di Istituto.</h2></div>
          <div className="prose">
            <p className="prose-lead">Ogni istituto ha il proprio Comitato Genitori: è la sede in cui i genitori di quella scuola si confrontano sulle questioni che la riguardano.</p>
            <p>I due regolamenti sono identici, salvo il nome dell&apos;istituto.</p>

            <h3>Chi ne fa parte</h3>
            <p>I rappresentanti dei genitori eletti nei Consigli di classe e di interclasse e quelli eletti nel Consiglio di Istituto. Alle riunioni può però partecipare qualsiasi genitore dell&apos;istituto, intervenire e formulare proposte.</p>

            <h3>Come sono organizzati</h3>
            <p>Ogni Comitato elegge fra i propri componenti un Coordinatore di Istituto e cinque collaboratori, che restano in carica tre anni. Le elezioni si tengono di norma nella prima assemblea utile dopo l&apos;elezione dei rappresentanti dei genitori, nell&apos;anno in cui le cariche scadono.</p>
            <p>Il Coordinatore e i cinque collaboratori fanno parte del Comitato Genitori Rescaldina.</p>

            <h3>Di cosa si occupano</h3>
            <p>Esaminano le questioni interne al proprio istituto, informando e coinvolgendo sempre il Comitato Genitori Rescaldina. Esigenze, osservazioni, proposte e risultanze emerse nelle riunioni vengono trasmesse al coordinamento, che assume le decisioni del Comitato, definisce la posizione comune dei genitori e cura i rapporti con le scuole, il Comune e il territorio.</p>

            <h3>Riunioni</h3>
            <p>Le convoca il Coordinatore quando serve, oppure quando lo chiede almeno un terzo dei rappresentanti. Possono svolgersi in presenza o online. Di ogni riunione si scrive un verbale sintetico.</p>

            <h3 id="dante" className="institute-title">Comitato Genitori dell&apos;I.C. Dante Alighieri</h3>
            <p>Si riunisce sulle questioni che riguardano l&apos;I.C. Dante Alighieri e ne trasmette le risultanze al Comitato Genitori Rescaldina.</p>

            <h3 id="manzoni" className="institute-title">Comitato Genitori dell&apos;I.C. Manzoni</h3>
            <p>Si riunisce sulle questioni che riguardano l&apos;I.C. Manzoni e ne trasmette le risultanze al Comitato Genitori Rescaldina.</p>
          </div>
        </section>

        <section className="section topics-section">
          <div className="topics-intro"><p className="eyebrow">Le priorità</p><h2>Su cosa lavoriamo</h2><p>Le esperienze quotidiane delle famiglie diventano confronto, collaborazione e proposta.</p></div>
          <div className="topics-list">{topics.map((topic, index) => <div className="topic-item" key={topic}><span>0{index + 1}</span><strong>{topic}</strong></div>)}</div>
        </section>

        <section className="appointment-band" id="appuntamenti">
          <div><p className="eyebrow">Prossimi appuntamenti</p><h2>Il calendario<br />del Comitato</h2></div>
          <div className="appointment-card"><div className="appointment-status"><span /> Calendario in aggiornamento</div><h3>Incontri, tavoli di confronto e iniziative per le famiglie</h3><p>Le nuove date verranno pubblicate qui e condivise attraverso i canali del Comitato.</p></div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="prose-heading"><p className="eyebrow">Domande frequenti</p><h2>Le domande<br />che ci fanno.</h2></div>
          <div className="faq-list">
            {faq.map(([question, answer]) => (
              <div className="faq-item" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section documents-section" id="documenti">
          <div className="documents-heading"><p className="eyebrow">Documenti</p><h2>Testi utili,<br />facili da trovare.</h2><p>Regolamenti e accordi del Comitato, con lo stato in cui si trovano.</p></div>
          <div className="document-list">{documents.map((document) => {
            const content = <><span className={`document-state state-${document.state === "Approvato" ? "approved" : "wip"}`}>{document.state}</span><span className="document-copy"><strong>{document.title}</strong><small>{document.meta}</small></span>{document.href && <Arrow />}</>;
            return document.href
              ? <a className="document document-download" href={document.href} key={document.title}>{content}</a>
              : <div className="document" key={document.title}>{content}</div>;
          })}</div>
        </section>

        <section className="participate-section" id="partecipa">
          <div className="participate-copy"><p className="eyebrow eyebrow-light">Partecipa</p><h2>Il Comitato inizia dall&apos;ascolto.</h2><p>Alle riunioni dei Comitati di Istituto può partecipare qualsiasi genitore: intervenire, portare un problema, proporre un&apos;iniziativa.</p><p>Quando serve una votazione formale votano i rappresentanti eletti, come previsto dai regolamenti.</p></div>
          <div className="participate-links">
            <a href="mailto:info@comitatogenitorirescaldina.it"><span>Scrivici</span><strong>info@comitatogenitorirescaldina.it</strong><Arrow /></a>
            <div className="whatsapp-link"><span>Canale principale</span><strong>Community WhatsApp — prossimamente</strong></div>
            <a href="#appuntamenti"><span>Incontri</span><strong>Partecipa al prossimo appuntamento</strong><Arrow /></a>
            <a href="#chi-siamo"><span>Come funziona</span><strong>Scopri come si entra nel Comitato</strong><Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><BrandMark /><div><strong>Comitato Genitori</strong><span>Rescaldina</span></div></div><p>Il coordinamento delle famiglie dell&apos;I.C. Dante Alighieri e dell&apos;I.C. Manzoni.</p><div className="footer-links"><a href="mailto:info@comitatogenitorirescaldina.it">Contatti</a><a href="/privacy/">Privacy</a><a href="#home">Torna su ↑</a></div></footer>
    </>
  );
}
