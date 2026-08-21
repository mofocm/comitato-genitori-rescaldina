import type { Metadata } from "next";

import { SiteFrame } from "../../components/layout/SiteFrame.tsx";

export const metadata: Metadata = {
  title: "Regole della Community | Comitato Genitori Rescaldina",
  description: "Come funziona la Community WhatsApp del Comitato Genitori Rescaldina.",
  alternates: { canonical: "/regole-community/" },
};

/* Due livelli, ed e voluto. In cima il riassunto in italiano semplice: e quello
   che una persona legge davvero. Sotto, il testo integrale approvato dal
   Comitato, separato da un filetto e NON dietro un clic — nascondere le regole
   e un altro modo di dire che non contano.

   Il riassunto e piu corto della fonte, e lo dice. Due regole diverse:
   - quello che c'e non deve essere piu largo dell'originale. Vietare "la
     politica" invece della propaganda politica sembra una semplificazione
     innocua e invece proibisce anche parlare di una delibera comunale;
   - quello che manca non si finge coperto. "Senza fare nomi" non equivale al
     divieto di polemiche su episodi riconoscibili, "catene" non comprende i
     messaggi ripetuti: l'ultimo paragrafo rimanda al testo integrale e gli da
     la precedenza, invece di sostenere un'equivalenza che non c'e.
   Fonti: paragrafi 2, 5, 6 e 7.
   Il testo integrale e generato da docs/linee-guida-community-whatsapp.md. */
export default function CommunityRules() {
  return (
    <SiteFrame>
      <div className="v3-page v3-pad v3-wide">
        <p className="v3-eyebrow">Community WhatsApp</p>
        <h1 className="v3-h1">Qui dentro come funziona</h1>

        <div className="v3-prose" style={{ fontSize: "1.0625rem" }}>
          <p>
            {"Il gruppo "}<strong>{"Annunci"}</strong>{" \u00e8 per le comunicazioni del Comitato: lo leggono tutti, ci scrivono il Presidente e i due Coordinatori. Per parlare c\u2019\u00e8 il gruppo "}<strong>{"Famiglie"}</strong>{" della tua scuola."}
          </p>
          <p>
            {"Scrivi pure quando qualcosa non va, "}<strong>{"ma senza fare nomi."}</strong>{" \u00abLe uscite sono disorganizzate\u00bb \u00e8 una segnalazione che possiamo portare avanti. \u00abLa maestra X ha detto Y\u00bb no, e mette tutti in difficolt\u00e0 \u2014 te compreso."}
          </p>
          <p>
            {"Niente foto o informazioni che rendano riconoscibili bambini, famiglie o personale della scuola. Niente propaganda politica, sindacale o religiosa, niente pubblicit\u00e0 e niente catene: parlare di una decisione del Comune o di un\u2019iniziativa della parrocchia si pu\u00f2, farne campagna no."}
          </p>
          <p>
            {"Niente messaggi offensivi o discriminatori, e niente che non c\u2019entri con la scuola e con il Comitato."}
          </p>
          <p>
            {"I casi personali non si trattano nei gruppi. Se un problema riguarda solo te, puoi comunque raccontarlo in termini generali, senza nomi: serve a farlo arrivare a chi se ne deve occupare."}
          </p>
          <p>
            {"Se un messaggio non rispetta le regole te lo diciamo, se serve lo togliamo e poi te ne scriviamo in privato. Si arriva a togliere qualcuno dal gruppo solo per cose gravi o che si ripetono. Davanti a un messaggio gravemente offensivo gli amministratori intervengono subito."}
          </p>
          <p>
            {"Se hai qualcosa da ridire sulla moderazione, scrivilo agli amministratori in privato invece che nel gruppo."}
          </p>
          <p className="v3-rhythm" style={{ marginTop: 26 }}>
            {"Queste sono le regole principali, in breve. Qui sotto c\u2019\u00e8 il testo completo: contiene anche gli altri contenuti che non sono ammessi, ed \u00e8 quello che vale se hai un dubbio."}
          </p>
        </div>

        <section className="v3-full">
          <h2 className="v3-h2">Il testo integrale</h2>
          <div className="v3-prose">
            <h3 className="v3-h3">{"Comitato Genitori Rescaldina"}</h3>
            <p>{"Stato: struttura operativa approvata il 20 agosto 2026. I collegamenti di accesso e l'apertura effettiva della Community saranno definiti successivamente."}</p>
            <h3 className="v3-h3">{"1. Funzione della Community"}</h3>
            <p>{"La Community WhatsApp del Comitato Genitori Rescaldina è il canale quotidiano di informazione, partecipazione e confronto rivolto alle famiglie dell'I.C. Dante Alighieri e dell'I.C. Manzoni."}</p>
            <p>{"La Community:"}</p>
            <ul>
              <li>{"diffonde comunicazioni, appuntamenti e iniziative del Comitato;"}</li>
              <li>{"permette ai genitori dei due istituti di condividere esigenze generali, osservazioni e proposte;"}</li>
              <li>{"facilita il passaggio delle risultanze dai gruppi delle famiglie al Comitato Genitori Rescaldina;"}</li>
              <li>{"supporta l'organizzazione di iniziative specifiche."}</li>
            </ul>
            <p>{"La Community non sostituisce i gruppi delle singole classi, che restano autonomi e non ne fanno parte. Non sostituisce inoltre i canali ufficiali delle scuole né le competenze dei Dirigenti, dei docenti, degli organi collegiali e delle altre istituzioni."}</p>
            <h3 className="v3-h3">{"2. Struttura"}</h3>
            <h4>{"Annunci | Comitato Genitori Rescaldina"}</h4>
            <p>{"Gruppo comune a tutte le famiglie. È utilizzato esclusivamente per comunicazioni ufficiali, appuntamenti, iniziative e aggiornamenti del Comitato. Pubblicano soltanto il Presidente e i due Coordinatori di Istituto. Le eventuali discussioni proseguono nei gruppi dedicati alle famiglie."}</p>
            <p>{"Le comunicazioni possono essere contrassegnate con:"}</p>
            <ul>
              <li>{"`[TUTTI]` per i contenuti rivolti a entrambe le comunità scolastiche;"}</li>
              <li>{"`[DANTE]` per i contenuti riguardanti l'I.C. Dante Alighieri;"}</li>
              <li>{"`[MANZONI]` per i contenuti riguardanti l'I.C. Manzoni."}</li>
            </ul>
            <h4>{"Famiglie Dante Alighieri"}</h4>
            <p>{"Gruppo di confronto aperto ai genitori dell'I.C. Dante Alighieri. Tutti i partecipanti possono intervenire e formulare proposte nel rispetto delle presenti linee guida."}</p>
            <h4>{"Famiglie Manzoni"}</h4>
            <p>{"Gruppo di confronto aperto ai genitori dell'I.C. Manzoni. Tutti i partecipanti possono intervenire e formulare proposte nel rispetto delle presenti linee guida."}</p>
            <h4>{"Comitato Genitori Rescaldina | Operativo"}</h4>
            <p>{"Gruppo riservato ai dodici componenti del Comitato Genitori Rescaldina. È utilizzato per il coordinamento, la preparazione delle riunioni, la condivisione delle risultanze provenienti dai due istituti e l'organizzazione delle attività conseguenti alle decisioni del Comitato."}</p>
            <p>{"Il gruppo WhatsApp facilita il lavoro ma non sostituisce le riunioni, le votazioni formali o i verbali previsti dal Regolamento."}</p>
            <h4>{"Gruppi temporanei di progetto"}</h4>
            <p>{"Sono creati soltanto quando necessari per organizzare un'iniziativa concreta. Il nome segue la forma `Progetto | Nome iniziativa` e la descrizione indica obiettivo, referenti e durata."}</p>
            <p>{"I gruppi di progetto:"}</p>
            <ul>
              <li>{"comprendono soltanto le persone che collaborano all'iniziativa;"}</li>
              <li>{"trasmettono aggiornamenti sintetici al gruppo Operativo;"}</li>
              <li>{"non assumono decisioni autonome a nome del Comitato;"}</li>
              <li>{"vengono chiusi al termine dell'attività, dopo un eventuale riepilogo conclusivo."}</li>
            </ul>
            <h3 className="v3-h3">{"3. Accesso"}</h3>
            <p>{"L'accesso alla Community è controllato. Il collegamento di invito non viene pubblicato liberamente sul sito o su canali aperti."}</p>
            <p>{"Il percorso ordinario è il seguente:"}</p>
            <ul>
              <li>{"il genitore richiede l'accesso al proprio rappresentante;"}</li>
              <li>{"il rappresentante trasmette il collegamento riservato;"}</li>
              <li>{"un amministratore verifica informalmente l'appartenenza a uno dei due istituti e approva la richiesta;"}</li>
              <li>{"il genitore entra nel gruppo Annunci;"}</li>
              <li>{"il genitore sceglie il gruppo Famiglie Dante Alighieri o Famiglie Manzoni."}</li>
            </ul>
            <p>{"Chi ha figli in entrambi gli istituti può partecipare a entrambi i gruppi. Chi non riesce a rivolgersi al proprio rappresentante può richiedere l'accesso direttamente agli amministratori del Comitato."}</p>
            <p>{"Non sono richiesti documenti, elenchi di alunni o altre verifiche invasive."}</p>
            <p>{"Il gruppo Operativo è accessibile esclusivamente mediante inserimento diretto dei dodici componenti. I gruppi temporanei sono accessibili alle persone coinvolte nelle rispettive iniziative."}</p>
            <h3 className="v3-h3">{"4. Amministrazione e moderazione"}</h3>
            <p>{"Gli amministratori generali della Community sono:"}</p>
            <ul>
              <li>{"il Presidente del Comitato Genitori Rescaldina;"}</li>
              <li>{"il Coordinatore del Comitato Genitori dell'I.C. Dante Alighieri;"}</li>
              <li>{"il Coordinatore del Comitato Genitori dell'I.C. Manzoni."}</li>
            </ul>
            <p>{"Nel gruppo Famiglie Dante Alighieri la moderazione quotidiana è affidata al relativo Coordinatore e a due collaboratori designati. Lo stesso criterio si applica al gruppo Famiglie Manzoni."}</p>
            <p>{"Il Presidente mantiene la supervisione complessiva della Community senza essere necessariamente coinvolto nella moderazione quotidiana dei due gruppi di istituto."}</p>
            <p>{"Ogni gruppo temporaneo comprende almeno un amministratore generale e uno o più referenti dell'iniziativa."}</p>
            <h3 className="v3-h3">{"5. Argomenti ammessi"}</h3>
            <p>{"Nei gruppi Famiglie Dante Alighieri e Famiglie Manzoni è possibile:"}</p>
            <ul>
              <li>{"segnalare esigenze generali della comunità scolastica;"}</li>
              <li>{"formulare osservazioni e proposte;"}</li>
              <li>{"proporre iniziative educative, culturali, sociali o sportive;"}</li>
              <li>{"condividere informazioni pertinenti alle attività del Comitato;"}</li>
              <li>{"discutere questioni da sottoporre al Comitato di Istituto e al Comitato Genitori Rescaldina."}</li>
            </ul>
            <p>{"Non sono ammessi:"}</p>
            <ul>
              <li>{"casi personali o individuali;"}</li>
              <li>{"nomi, immagini o informazioni che rendano riconoscibili minori, famiglie, docenti o personale;"}</li>
              <li>{"accuse, giudizi o polemiche riferiti a singole persone o singoli episodi;"}</li>
              <li>{"contenuti offensivi, discriminatori o estranei alle finalità del Comitato;"}</li>
              <li>{"propaganda politica, sindacale, confessionale o contenuti commerciali;"}</li>
              <li>{"catene, messaggi ripetuti e materiale non pertinente."}</li>
            </ul>
            <p>{"Le difficoltà emerse nel contesto scolastico possono essere rappresentate in termini generali, affinché siano raccolte e indirizzate correttamente ai soggetti competenti, senza esporre situazioni personali."}</p>
            <h3 className="v3-h3">{"6. Moderazione delle violazioni"}</h3>
            <p>{"La moderazione segue, di norma, un criterio progressivo:"}</p>
            <ul>
              <li>{"richiamo alla regola applicabile;"}</li>
              <li>{"eliminazione del contenuto, quando necessaria;"}</li>
              <li>{"avvertimento privato;"}</li>
              <li>{"rimozione dal gruppo o dalla Community in caso di recidiva o violazione grave."}</li>
            </ul>
            <p>{"In presenza di contenuti gravemente offensivi, discriminatori o lesivi della riservatezza, gli amministratori possono intervenire immediatamente senza applicare tutti i passaggi precedenti."}</p>
            <p>{"Le segnalazioni relative alla moderazione devono essere inviate privatamente agli amministratori o ai moderatori, evitando discussioni pubbliche sul singolo intervento."}</p>
            <h3 className="v3-h3">{"7. Dalle proposte alle decisioni"}</h3>
            <ul>
              <li>{"I genitori discutono e formulano proposte nei gruppi Dante e Manzoni."}</li>
              <li>{"I moderatori raccolgono i temi pertinenti e le principali risultanze."}</li>
              <li>{"Il Coordinatore di Istituto le porta al gruppo Operativo e, quando necessario, al rispettivo Comitato di Istituto."}</li>
              <li>{"I Comitati di Istituto esaminano le questioni interne e trasmettono le proprie risultanze."}</li>
              <li>{"Il Comitato Genitori Rescaldina coordina le proposte, definisce la posizione comune dei genitori e assume le decisioni di propria competenza."}</li>
              <li>{"Le comunicazioni ufficiali vengono diffuse nel gruppo Annunci e, quando opportuno, sul sito pubblico."}</li>
            </ul>
            <p>{"Sondaggi e reazioni su WhatsApp possono aiutare a raccogliere orientamenti, ma non sostituiscono le deliberazioni, le votazioni formali e i verbali previsti dai regolamenti."}</p>
            <h3 className="v3-h3">{"8. Descrizioni pronte per WhatsApp"}</h3>
            <h4>{"Annunci | Comitato Genitori Rescaldina"}</h4>
            <blockquote>{"Comunicazioni ufficiali, appuntamenti e iniziative per le famiglie dell'I.C. Dante Alighieri e dell'I.C. Manzoni. Pubblicano il Presidente e i Coordinatori. Per osservazioni e proposte usa il gruppo del tuo istituto. Questo gruppo non sostituisce i canali ufficiali delle scuole."}</blockquote>
            <h4>{"Famiglie Dante Alighieri"}</h4>
            <blockquote>{"Spazio di confronto per i genitori dell'I.C. Dante Alighieri: esigenze generali, osservazioni, proposte e iniziative da portare al Comitato. Non condividere casi personali, nomi o dati riconoscibili. Manteniamo il confronto rispettoso, pertinente e costruttivo."}</blockquote>
            <h4>{"Famiglie Manzoni"}</h4>
            <blockquote>{"Spazio di confronto per i genitori dell'I.C. Manzoni: esigenze generali, osservazioni, proposte e iniziative da portare al Comitato. Non condividere casi personali, nomi o dati riconoscibili. Manteniamo il confronto rispettoso, pertinente e costruttivo."}</blockquote>
            <h4>{"Comitato Genitori Rescaldina | Operativo"}</h4>
            <blockquote>{"Gruppo riservato ai 12 componenti del Comitato Genitori Rescaldina per coordinamento, preparazione delle riunioni e organizzazione delle attività. Le decisioni formali e i verbali seguono le modalità previste dal Regolamento."}</blockquote>
            <h3 className="v3-h3">{"9. Messaggio di benvenuto"}</h3>
            <blockquote>{"Benvenuta/o nella Community WhatsApp del Comitato Genitori Rescaldina."}</blockquote>
            <blockquote>{"Qui trovi le comunicazioni comuni alle famiglie dell'I.C. Dante Alighieri e dell'I.C. Manzoni. Il gruppo Annunci è riservato alle comunicazioni del Comitato; per partecipare al confronto puoi entrare nel gruppo Famiglie del tuo istituto."}</blockquote>
            <blockquote>{"Nei gruppi delle famiglie puoi condividere esigenze generali, osservazioni, proposte e iniziative. Ti chiediamo di non pubblicare casi personali, nomi, immagini o informazioni riconoscibili su minori, famiglie, docenti o personale e di mantenere sempre un tono rispettoso e pertinente."}</blockquote>
            <blockquote>{"Le proposte raccolte vengono esaminate e portate al Comitato. WhatsApp facilita il confronto, ma non sostituisce le riunioni e le decisioni previste dai regolamenti."}</blockquote>
            <blockquote>{"I gruppi delle singole classi restano autonomi e non fanno parte di questa Community. Per informazioni sul Comitato: https://comitatogenitorirescaldina.it/"}</blockquote>
          </div>
        </section>
      </div>
    </SiteFrame>
  );
}
