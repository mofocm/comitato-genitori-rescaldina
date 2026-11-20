import { siteConfig } from "../../config/site.ts";

/* Le due porte hanno la stessa larghezza, lo stesso titolo e lo stesso peso.
   Molti genitori non vogliono entrare in un gruppo, e non e una colpa: se
   l'unico canale reale fosse WhatsApp, quelle famiglie resterebbero fuori.

   auto-fit e non due colonne fisse: finche la Community non e attiva resta
   la sola porta della posta, a larghezza piena, senza riquadri in attesa. */
export function Doors() {
  return (
    <div className="v3-doors">
      {siteConfig.whatsapp.enabled ? (
        <div className="v3-door">
          <h3>La Community WhatsApp</h3>
          <p>
            Scegli il gruppo del tuo istituto per fare domande, condividere
            proposte e confrontarti con le altre famiglie.
          </p>
          <details className="v3-whatsapp">
            <summary className="v3-cta">Unisciti su WhatsApp</summary>
            <p>Scegli il tuo istituto</p>
            <ul>
              {siteConfig.whatsapp.groups.map(({ name, town, href }) => (
                <li key={name}>
                  <a href={href} rel="noreferrer">{name} · {town}</a>
                </li>
              ))}
            </ul>
          </details>
          <small>
            Prima di entrare leggi le <a href="/regole-community/">regole della Community</a>.
          </small>
        </div>
      ) : null}

      <div className="v3-door">
        <h3>Una mail, quando serve</h3>
        <p>
          Per segnalazioni e comunicazioni importanti.{" "}
          <strong>Non serve entrare in nessun gruppo.</strong> Se WhatsApp non fa
          per te, una mail conta quanto un messaggio nella Community.
        </p>
        <a className="v3-cta v3-cta--outline" href={`mailto:${siteConfig.email}`}>
          Scrivi al Comitato
        </a>
        {/* L'indirizzo scritto per esteso, non solo dentro il collegamento.
            Un mailto: apre il programma di posta del computer: chi usa la
            webmail, o chi non ne ha uno configurato, cliccando non vede
            succedere niente - nemmeno un errore. L'indirizzo in chiaro si
            copia e funziona sempre, ed e anche l'unico modo di conoscerlo
            per chi sta guardando il sito dal telefono di qualcun altro. */}
        <small>
          Oppure copia l&apos;indirizzo:{" "}
          <span className="v3-door__mail">{siteConfig.email}</span>
        </small>
      </div>
    </div>
  );
}
