import type { Metadata } from "next";

import { SiteFrame } from "../../components/layout/SiteFrame.tsx";

export const metadata: Metadata = {
  title: "Il Comitato | Comitato Genitori Rescaldina",
  description:
    "Come funziona il coordinamento fra i Comitati Genitori dell'I.C. Dante Alighieri e dell'I.C. Manzoni.",
  alternates: { canonical: "/comitato/" },
};

/* Ogni affermazione di questa pagina viene dai regolamenti; la fonte e nel
   commento accanto. Non aggiungere nulla che non sia ricavabile da li:
   docs/regolamento-rescaldina-snapshot.md e
   docs/regolamento-istituto-bozza-consolidata.md. */
export default function Committee() {
  return (
    <SiteFrame current="committee">
      <div className="v3-page v3-pad v3-wide">
        <p className="v3-eyebrow">Il Comitato</p>
        <h1 className="v3-h1">Due istituti, un tavolo comune.</h1>
        <p className="v3-lede">
          L&apos;I.C. Dante Alighieri e l&apos;I.C. Manzoni hanno ciascuno il
          proprio Comitato Genitori. Il Comitato Genitori Rescaldina è il tavolo
          dove i due si parlano e arrivano a una posizione comune.
        </p>

        <div className="v3-cols">
          <div className="v3-prose">
            {/* Istituto, art. 3 */}
            <h3 className="v3-h3">Alle riunioni del tuo istituto può venire ogni genitore</h3>
            <p>
              Puoi intervenire e fare proposte. Non serve un&apos;elezione e non
              serve un incarico.
            </p>
            <p>
              Del Comitato di Istituto fanno parte i rappresentanti eletti nei
              consigli di classe, di interclasse e nel Consiglio di Istituto. Per venire
              alle riunioni però non serve essere tra loro.
            </p>

            {/* Rescaldina, art. 3 */}
            <h3 className="v3-h3">Al tavolo comune siedono in dodici</h3>
            <p>
              Ne fanno parte i due Coordinatori di istituto e cinque
              collaboratori per ciascun istituto. Sono dodici persone, e votano
              tutte.
            </p>
            <p>
              Il Comitato può invitare i dirigenti, i docenti, il Comune o chi
              serve per l&apos;argomento in discussione. Gli invitati parlano, ma
              non votano.
            </p>

            {/* Rescaldina, art. 2 lettere b, e, l; art. 9 */}
            <h3 className="v3-h3">Cosa facciamo</h3>
            <p>
              Raccogliamo quello che emerge nei due istituti e lo portiamo dove si
              decide: ai dirigenti scolastici, agli organi della scuola, al
              Comune, a chi si occupa della questione.
            </p>
            <p>
              Organizziamo anche incontri e iniziative aperte alle famiglie e al
              paese.
            </p>

            {/* Rescaldina, art. 1 e art. 9 ultimo capoverso */}
            <h3 className="v3-h3">Cosa non possiamo fare</h3>
            <p>
              Le nostre proposte restano proposte.{" "}
              <strong>
                Non prendono il posto delle decisioni della scuola, del Comune o
                di chi ha la responsabilità di prenderle.
              </strong>{" "}
              Possiamo però farle arrivare come posizione comune dei genitori dei
              due istituti, non come la voce di una famiglia sola.
            </p>

            {/* Linee guida Community, paragrafo 7 */}
            <h3 className="v3-h3">Come arriva una proposta</h3>
            <ol className="v3-steps">
              <li>Ne parli nel gruppo Famiglie della tua scuola.</li>
              <li>I moderatori raccolgono i temi pertinenti e quello che ne esce.</li>
              <li>
                Il Coordinatore li porta al tavolo comune e, se serve, al Comitato
                del tuo istituto.
              </li>
              <li>Il Comitato di Istituto esamina quello che riguarda la sua scuola.</li>
              <li>
                Il tavolo comune mette insieme le due posizioni e decide quello
                che gli spetta.
              </li>
              <li>
                Le comunicazioni ufficiali tornano nel gruppo Annunci e, quando
                ha senso, qui sul sito.
              </li>
            </ol>
            <p>
              I sondaggi su WhatsApp aiutano a capire come la pensano le famiglie, ma
              le decisioni formali si prendono in riunione, con un voto, e
              finiscono a verbale.
            </p>
          </div>

          <aside className="v3-aside">
            <h4>I documenti</h4>
            <p>
              Se questa pagina sembra dire qualcosa di diverso dal regolamento
              del Comitato o da quello di istituto, valgono i regolamenti.
            </p>
            <h4>Le riunioni</h4>
            <p>
              Le convoca il Presidente quando serve, oppure su richiesta di un
              Coordinatore o di un terzo dei componenti. Di ogni riunione resta un
              verbale.
            </p>
          </aside>
        </div>
      </div>
    </SiteFrame>
  );
}
