/* eslint-disable @next/next/no-html-link-for-pages -- l'export statico deve usare
   navigazioni complete: sul web hosting non esiste un server RSC. */

import { Doors } from "../components/site/Doors.tsx";
import { EventList } from "../components/site/EventList.tsx";
import { HeroArt } from "../components/site/HeroArt.tsx";
import { SiteFrame } from "../components/layout/SiteFrame.tsx";
import { VisuallyHidden } from "../components/ui/VisuallyHidden.tsx";

import { UpdateList } from "../components/site/UpdateList.tsx";
import { listHomeUpdates, listUpcomingEvents } from "../content/site-content.ts";

// La home mostra solo i prossimi. L'archivio sta in /appuntamenti/: qui
// servirebbe a niente e allontanerebbe le due porte.
export default async function Home() {
  const [upcoming, updates] = await Promise.all([listUpcomingEvents(), listHomeUpdates()]);

  return (
    <SiteFrame current="home" stacked>
      <section className="v3-open v3-pad v3-wide">
        <div>
          <h1 className="v3-h1">
            Siamo i genitori di <span className="highlight">Rescaldina</span> e <span className="highlight">Rescalda</span>.
          </h1>
          <p className="v3-lede">
            A Rescaldina e Rescalda ci sono due istituti comprensivi, il Dante
            Alighieri e il Manzoni, e ognuno ha il suo Comitato Genitori.
          </p>
          <p className="v3-lede">
            Il <strong>Comitato Genitori Rescaldina</strong> li coordina e porta le
            esigenze delle famiglie a chi decide.
          </p>
        </div>
        <HeroArt />
      </section>

      <section className="v3-band v3-band--quiet" id="appuntamenti">
        <div className="v3-pad v3-wide v3-agenda">
          <p className="v3-eyebrow">Appuntamenti</p>
          <div className="agenda-title">
            <h2 className="v3-h2">Cosa succede nelle prossime settimane</h2>
            <figure className="agenda-art" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG vettoriale. */}
              <img data-depth="26" src="/illustrazioni/agenda.svg" alt="" width={340} height={235} />
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG vettoriale. */}
              <img className="agenda-art__pencil" data-depth="-20" src="/illustrazioni/matita.svg" alt="" width={170} height={45} />
            </figure>
          </div>
          <EventList events={upcoming} />
        </div>
      </section>

      {/* Nessun riquadro in attesa: senza comunicazioni pubblicate la sezione
          non c'e. Una home che dichiara di non avere niente da dire fa piu
          danno di una home che non lo dice. */}
      {updates.length > 0 ? (
        <section className="v3-band" id="aggiornamenti">
          <div className="v3-pad v3-wide">
            <p className="v3-eyebrow">Comunicazioni e iniziative</p>
            <h2 className="v3-h2">Le ultime dal Comitato</h2>
            <UpdateList communications={updates} />
            <p className="v3-rhythm" style={{ marginTop: 26 }}>
              <a href="/aggiornamenti/">Vai alle comunicazioni e iniziative →</a>
            </p>
          </div>
        </section>
      ) : null}

      <section className="v3-band v3-band--brand" id="unisciti">
        <div className="v3-pad v3-wide">
          <p className="v3-eyebrow">Unisciti</p>
          <h2 className="v3-h2">Due modi per partecipare. Scegli quello più comodo per te.</h2>
          <Doors />
        </div>
      </section>

      <section className="v3-band v3-band--coral" id="comitato">
        <div className="v3-pad v3-wide">
          <p className="v3-eyebrow">Il Comitato</p>
          <h2 className="v3-h2">Chi siamo, e cosa possiamo fare</h2>
          <p>
            Ogni genitore può venire alle riunioni del Comitato del proprio
            istituto. Poi c&apos;è un tavolo comune di dodici persone che tiene
            insieme i due istituti. Nella pagina del Comitato trovi come funziona.
          </p>
          <a className="v3-link" href="/comitato/">
            Leggi la pagina →
          </a>
        </div>
      </section>

      <section className="v3-band" id="documenti">
        <div className="v3-pad v3-wide">
          <p className="v3-eyebrow">Documenti</p>
          <div className="documents-heading">
            <h2 className="v3-h2">Quello che è meglio non perdere in chat</h2>
            <figure className="documents-art" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG vettoriale. */}
              <img className="documents-art__sheet" data-depth="-28" src="/illustrazioni/fogli.svg" alt="" width={250} height={220} />
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG vettoriale. */}
              <img className="documents-art__folder" data-depth="18" src="/illustrazioni/cartellina.svg" alt="" width={250} height={160} />
            </figure>
          </div>
          <div className="v3-rows">
            <a className="v3-row" href="/documenti/regolamento-comitato-genitori-rescaldina.pdf" target="_blank" rel="noreferrer">
              <span className="v3-row__title">Regolamento del Comitato Genitori Rescaldina</span>
              <span className="v3-row__kind">
                PDF <span aria-hidden="true">↗</span>
              </span>
              <VisuallyHidden>(si apre in una nuova scheda)</VisuallyHidden>
            </a>
            <a className="v3-row" href="/documenti/regolamento-comitato-genitori-dante-alighieri-rescaldina.pdf" target="_blank" rel="noreferrer">
              <span className="v3-row__title">Regolamento Comitato Genitori I.C. Dante Alighieri Rescaldina</span>
              <span className="v3-row__kind">
                PDF <span aria-hidden="true">↗</span>
              </span>
              <VisuallyHidden>(si apre in una nuova scheda)</VisuallyHidden>
            </a>
            <a className="v3-row" href="/documenti/regolamento-comitato-genitori-manzoni-rescalda.pdf" target="_blank" rel="noreferrer">
              <span className="v3-row__title">Regolamento Comitato Genitori I.C. Manzoni Rescalda</span>
              <span className="v3-row__kind">
                PDF <span aria-hidden="true">↗</span>
              </span>
              <VisuallyHidden>(si apre in una nuova scheda)</VisuallyHidden>
            </a>
            <a className="v3-row" href="/regole-community/">
              <span className="v3-row__title">Regole della Community WhatsApp</span>
              <span className="v3-row__kind">Pagina</span>
            </a>
            <a className="v3-row" href="/privacy/">
              <span className="v3-row__title">Informativa privacy</span>
              <span className="v3-row__kind">Pagina</span>
            </a>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
