import type { Metadata } from "next";

import { SiteFrame } from "../../components/layout/SiteFrame.tsx";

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
    <SiteFrame>
      <div className="v3-page v3-pad v3-wide">
        <div className="v3-prose">
          <p className="v3-eyebrow">Trasparenza</p>
          <h1 className="v3-h1">Informativa privacy</h1>
          <p>Informazioni sul trattamento dei dati personali ai sensi degli articoli 12 e 13 del Regolamento (UE) 2016/679.</p>
          <small>Aggiornata il 20 agosto 2026</small>
        </div>

        <div className="v3-prose">
          <h3 className="v3-h3">Titolare del trattamento</h3>
          <p>Il titolare del trattamento è il <strong>Presidente pro tempore del Comitato Genitori Rescaldina</strong>, contattabile all&apos;indirizzo <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>

          <h3 className="v3-h3">Quali dati trattiamo</h3>
          <p>La semplice consultazione del sito può comportare il trattamento di dati tecnici necessari alla comunicazione via internet e alla sicurezza del servizio, come indirizzo IP, data e ora della richiesta, pagina richiesta, tipo di browser e informazioni tecniche sul dispositivo.</p>
          <p>Se scrivi all&apos;indirizzo del Comitato, vengono trattati il tuo indirizzo email, il contenuto del messaggio e gli eventuali dati che scegli di comunicarci.</p>

          <h3 className="v3-h3">Finalità e base giuridica</h3>
          <p>I dati tecnici sono trattati per rendere disponibile e proteggere il sito, sulla base del legittimo interesse del titolare al corretto funzionamento e alla sicurezza del servizio. I dati ricevuti via email sono trattati per rispondere alla richiesta e gestire le comunicazioni con le famiglie.</p>

          <h3 className="v3-h3">Fornitori e destinatari</h3>
          <p>I dati tecnici possono essere trattati dal fornitore del servizio di hosting e dagli altri fornitori tecnici strettamente necessari al funzionamento del sito e della posta elettronica, nei limiti dei servizi prestati. I dati non vengono venduti né diffusi.</p>

          <h3 className="v3-h3">Conservazione</h3>
          <p>I dati tecnici sono conservati per il tempo previsto dalle impostazioni e dalle esigenze di sicurezza del servizio di hosting. Le email e gli eventuali dati contenuti nei messaggi sono conservati per il tempo necessario a rispondere e a gestire la relativa attività del Comitato, salvo ulteriori obblighi di legge.</p>

          <h3 className="v3-h3">Cookie e strumenti di tracciamento</h3>
          <p>Il sito non utilizza cookie di profilazione, strumenti pubblicitari o servizi di analisi del comportamento degli utenti. Non è quindi richiesto un banner di consenso. Qualora in futuro venissero introdotti servizi ulteriori, questa informativa e le modalità di scelta saranno aggiornate prima della loro attivazione.</p>

          <h3 className="v3-h3">Diritti</h3>
          <p>Puoi chiedere l&apos;accesso ai dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità ove applicabile e opporti al trattamento nei casi previsti dagli articoli 15-22 del Regolamento. Puoi esercitare i tuoi diritti scrivendo a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          <p>Hai inoltre il diritto di proporre reclamo al <a href="https://www.garanteprivacy.it/" rel="noreferrer">Garante per la protezione dei dati personali</a>.</p>

          <p className="v3-rhythm" style={{ border: 0, padding: 0, marginTop: 26 }}>Questa informativa riguarda il sito pubblico e i messaggi inviati al recapito del Comitato. Non riguarda i trattamenti svolti autonomamente dagli istituti scolastici o dall&apos;Amministrazione comunale.</p>
        </div>
      </div>
    </SiteFrame>
  );
}
