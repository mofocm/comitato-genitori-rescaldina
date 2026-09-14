/* eslint-disable @next/next/no-html-link-for-pages -- l'export statico deve usare
   navigazioni complete: sul web hosting non esiste un server RSC. */

import { BrandArt } from "../components/site/BrandArt.tsx";
import { Doors } from "../components/site/Doors.tsx";
import { EventList } from "../components/site/EventList.tsx";
import { SiteFrame } from "../components/layout/SiteFrame.tsx";

import { UpdateList } from "../components/site/UpdateList.tsx";
import { listHomeUpdates, listUpcomingEvents } from "../content/site-content.ts";

// La home mostra solo i prossimi. L'archivio sta in /appuntamenti/: qui
// servirebbe a niente e allontanerebbe le due porte.
export default async function Home() {
  const [upcoming, updates] = await Promise.all([listUpcomingEvents(), listHomeUpdates()]);

  return (
    <SiteFrame current="home">
      <section className="v3-open v3-pad v3-wide">
        <div>
          <h1 className="v3-h1">Siamo i genitori delle due scuole di Rescaldina.</h1>
          <p className="v3-lede">
            In ogni istituto c&apos;è un Comitato Genitori. Il{" "}
            <strong>Comitato Genitori Rescaldina</strong> è il tavolo dove i due
            si mettono d&apos;accordo: mette insieme le due voci e porta quello
            che serve alle famiglie a chi può deciderlo.
          </p>
        </div>
        <BrandArt />
      </section>

      <section className="v3-band v3-band--quiet" id="appuntamenti">
        <div className="v3-pad v3-wide">
          <p className="v3-eyebrow">Appuntamenti</p>
          <h2 className="v3-h2">Cosa succede nelle prossime settimane</h2>
          <EventList events={upcoming} />
        </div>
      </section>

      {/* Nessun riquadro in attesa: senza comunicazioni pubblicate la sezione
          non c'e. Una home che dichiara di non avere niente da dire fa piu
          danno di una home che non lo dice. */}
      {updates.length > 0 ? (
        <section className="v3-band" id="aggiornamenti">
          <div className="v3-pad v3-wide">
            <p className="v3-eyebrow">Aggiornamenti</p>
            <h2 className="v3-h2">Le ultime dal Comitato</h2>
            <UpdateList communications={updates} />
            <p className="v3-rhythm" style={{ marginTop: 26 }}>
              <a href="/aggiornamenti/">Tutti gli aggiornamenti →</a>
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

      <section className="v3-band v3-band--coral">
        <div className="v3-pad v3-wide">
          <p className="v3-eyebrow">Il Comitato</p>
          <h2 className="v3-h2">Chi siamo, e cosa possiamo fare</h2>
          <p>
            In ogni scuola c&apos;è un Comitato, e alle sue riunioni può venire
            qualsiasi genitore. Poi c&apos;è il tavolo comune, dodici persone,
            dove le due scuole si parlano. Qui trovi come funziona, senza giri
            di parole.
          </p>
          <a className="v3-link" href="/comitato/">
            Leggi la pagina →
          </a>
        </div>
      </section>

      <section className="v3-band">
        <div className="v3-pad v3-wide">
          <p className="v3-eyebrow">Documenti</p>
          <h2 className="v3-h2">Quello che è meglio non perdere in chat</h2>
          <div className="v3-rows">
            <a className="v3-row" href="/documenti/regolamento-comitato-genitori-rescaldina.pdf">
              <span className="v3-row__title">Regolamento del Comitato Genitori Rescaldina</span>
              <span className="v3-row__kind">PDF</span>
            </a>
            <a className="v3-row" href="/documenti/regolamento-comitato-genitori-istituto.pdf">
              <span className="v3-row__title">Regolamento del Comitato Genitori di Istituto</span>
              <span className="v3-row__kind">PDF</span>
            </a>
            <a className="v3-row" href="/regole-community/">
              <span className="v3-row__title">Regole della Community WhatsApp</span>
              <span className="v3-row__kind">Pagina</span>
            </a>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
