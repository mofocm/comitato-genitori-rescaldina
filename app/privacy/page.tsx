import type { Metadata } from "next";

/* eslint-disable @next/next/no-html-link-for-pages -- l'export statico deve usare
   navigazioni complete: sul web hosting non esiste un server RSC. */

export const metadata: Metadata = {
  title: "Privacy | Comitato Genitori Rescaldina",
  description: "Informativa sul trattamento dei dati personali del sito del Comitato Genitori Rescaldina.",
  // Con trailing slash: /privacy fa 301 verso /privacy/, e il canonical
  // deve indicare l'URL finale, non quello che reindirizza.
  alternates: { canonical: "/privacy/" },
};

const EMAIL = "info@comitatogenitorirescaldina.it";

export default function Privacy() {
  return (
    <>
      <header className="site-header privacy-header">
        <a className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element -- marchio SVG vettoriale. */}
          <img className="brand-mark" src="/marchio.svg" alt="" width={38} height={38} />
          <span className="brand-copy"><span>Comitato Genitori</span><strong>Rescaldina</strong></span>
        </a>
        <a className="header-cta" href="/">Torna al sito</a>
      </header>

      <main className="legal-page" id="contenuto">
        <div className="legal-heading">
          <p className="eyebrow">Trasparenza</p>
          <h1>Informativa privacy</h1>
          <p>Informazioni sul trattamento dei dati personali ai sensi degli articoli 12 e 13 del Regolamento (UE) 2016/679.</p>
          <small>Aggiornata il 20 agosto 2026</small>
        </div>

        <div className="legal-content">
          <h2>Titolare del trattamento</h2>
          <p>Il titolare del trattamento è il <strong>Presidente pro tempore del Comitato Genitori Rescaldina</strong>, contattabile all&apos;indirizzo <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>

          <h2>Quali dati trattiamo</h2>
          <p>La semplice consultazione del sito può comportare il trattamento di dati tecnici necessari alla comunicazione via internet e alla sicurezza del servizio, come indirizzo IP, data e ora della richiesta, pagina richiesta, tipo di browser e informazioni tecniche sul dispositivo.</p>
          <p>Se scrivi all&apos;indirizzo del Comitato, vengono trattati il tuo indirizzo email, il contenuto del messaggio e gli eventuali dati che scegli di comunicarci.</p>

          <h2>Finalità e base giuridica</h2>
          <p>I dati tecnici sono trattati per rendere disponibile e proteggere il sito, sulla base del legittimo interesse del titolare al corretto funzionamento e alla sicurezza del servizio. I dati ricevuti via email sono trattati per rispondere alla richiesta e gestire le comunicazioni con le famiglie.</p>

          <h2>Fornitori e destinatari</h2>
          <p>I dati tecnici possono essere trattati dal fornitore del servizio di hosting e dagli altri fornitori tecnici strettamente necessari al funzionamento del sito e della posta elettronica, nei limiti dei servizi prestati. I dati non vengono venduti né diffusi.</p>

          <h2>Conservazione</h2>
          <p>I dati tecnici sono conservati per il tempo previsto dalle impostazioni e dalle esigenze di sicurezza del servizio di hosting. Le email e gli eventuali dati contenuti nei messaggi sono conservati per il tempo necessario a rispondere e a gestire la relativa attività del Comitato, salvo ulteriori obblighi di legge.</p>

          <h2>Cookie e strumenti di tracciamento</h2>
          <p>Il sito non utilizza cookie di profilazione, strumenti pubblicitari o servizi di analisi del comportamento degli utenti. Non è quindi richiesto un banner di consenso. Qualora in futuro venissero introdotti servizi ulteriori, questa informativa e le modalità di scelta saranno aggiornate prima della loro attivazione.</p>

          <h2>Diritti</h2>
          <p>Puoi chiedere l&apos;accesso ai dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità ove applicabile e opporti al trattamento nei casi previsti dagli articoli 15-22 del Regolamento. Puoi esercitare i tuoi diritti scrivendo a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          <p>Hai inoltre il diritto di proporre reclamo al <a href="https://www.garanteprivacy.it/" rel="noreferrer">Garante per la protezione dei dati personali</a>.</p>

          <p className="legal-note">Questa informativa riguarda il sito pubblico e i messaggi inviati al recapito del Comitato. Non riguarda i trattamenti svolti autonomamente dagli istituti scolastici o dall&apos;Amministrazione comunale.</p>
        </div>
      </main>

      <footer className="site-footer legal-footer"><p>Comitato Genitori Rescaldina</p><div className="footer-links"><a href={`mailto:${EMAIL}`}>Contatti</a><a href="/">Home</a></div></footer>
    </>
  );
}
