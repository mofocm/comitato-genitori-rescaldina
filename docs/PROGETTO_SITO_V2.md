# Progetto sito V2 - Comitato Genitori Rescaldina

- Stato: specifica progettuale da approvare prima dell'implementazione
- Data: 20 agosto 2026
- Destinatari: Comitato Genitori Rescaldina, Codex, Claude Code e futuri collaboratori
- Repository: `site/`
- Dominio: `https://comitatogenitorirescaldina.it/`

## 1. Scopo del documento

Questo documento definisce la riprogettazione del sito pubblico del Comitato Genitori Rescaldina. Deve permettere a piu persone e agenti di lavorare sul progetto senza perdere coerenza, introdurre contenuti non verificati o confondere decisioni gia approvate con proposte grafiche.

La specifica descrive:

- obiettivi e pubblico;
- principi editoriali e visivi;
- architettura della home e delle pagine interne;
- componenti e responsabilita;
- contenuti stabili e contenuti alimentati da Notion;
- modello dati e flusso editoriale;
- pubblicazione automatica su IONOS;
- accessibilita, privacy, sicurezza, SEO e prestazioni;
- strategia di test e criteri di accettazione;
- fasi di implementazione e regole di collaborazione.

Non e un piano di implementazione esecutivo e non autorizza modifiche al codice. L'implementazione iniziera soltanto dopo l'approvazione della presente specifica e la redazione di un piano tecnico separato.

## 2. Fonti e ordine di prevalenza

In caso di conflitto, le fonti prevalgono in questo ordine:

1. regolamenti approvati nei Google Docs indicati in `PROJECT_MEMORY.md`;
2. decisioni canoniche registrate in `PROJECT_MEMORY.md`;
3. presente specifica, dopo approvazione;
4. `docs/HANDOFF_CLAUDE_CODE.md`;
5. sito pubblico attuale;
6. prototipi, audit, componenti esterni e contenuti dimostrativi.

Il prototipo in `../gemini-audit/` e un riferimento di ritmo, immediatezza e organizzazione. Non e una fonte fattuale, normativa o grafica da copiare integralmente.

### 2.1 Stato delle decisioni al momento della stesura

| Tema | Stato | Conseguenza |
| --- | --- | --- |
| Regolamenti e assetto del Comitato | approvati | vincolanti per testi e funzionalita |
| Dominio, hosting IONOS ed email pubblica | attivi | da conservare |
| Identita, logo e palette | approvati | base del redesign |
| Direzione community editoriale | proposta in questa specifica | richiede approvazione prima del codice |
| Home a sette sezioni | proposta in questa specifica | richiede approvazione prima del codice |
| Notion per Comunicazioni e Agenda | architettura raccomandata | conferma finale prevista nella Fase 0 |
| Pubblicazione automatica | approvata su GitHub Actions | repository GitHub privato come remote di pubblicazione, IONOS come hosting |
| Community WhatsApp | struttura approvata, attivazione rinviata | nessun link pubblico |
| Modulo di contatto | rinviato | usare l'email |
| Secondo font e fotografie hero | rinviati | DM Sans, marchio e composizione tipografica |

## 3. Contesto organizzativo non negoziabile

Il Comitato Genitori Rescaldina:

- coordina i Comitati Genitori dell'I.C. Dante Alighieri e dell'I.C. Manzoni;
- e una struttura leggera e non un'associazione;
- non ha personalita giuridica autonoma;
- non gestisce ordinariamente fondi, non apre conti e non ha un tesoriere;
- non sostituisce scuola, Dirigenti o organi collegiali;
- coordina le questioni comuni e cura i rapporti esterni;
- comprende ordinariamente dodici componenti;
- elegge un Presidente con mandato triennale, distinto dai due Coordinatori di Istituto;
- consente a tutti i genitori di partecipare, intervenire e formulare proposte nei termini previsti dai regolamenti.

I due istituti non hanno Consigli di intersezione. Non devono essere citati nel sito o nei contenuti generati.

La formula redazionale pubblica da mantenere e:

> I Comitati di Istituto esaminano le questioni interne e ne trasmettono le risultanze. Il Comitato Genitori Rescaldina assume le decisioni del Comitato, definisce la posizione comune dei genitori e cura i rapporti con scuole, Comune e territorio.

## 4. Visione

Il sito V2 deve essere uno spazio pubblico vivo e utile alle famiglie, non la trasposizione grafica di un regolamento.

Deve comunicare contemporaneamente:

- affidabilita;
- vicinanza;
- partecipazione;
- concretezza;
- semplicita di consultazione;
- identita locale.

La direzione scelta e una **community editoriale**: la rapidita e la leggibilita del prototipo Gemini, combinate con il ritmo editoriale di The Plenary Clubhouse, la chiarezza funzionale di Screen Guild New Zealand e l'identita originale del Comitato.

La modernita non deve dipendere dalla quantita di riquadri o funzioni. Deve emergere da gerarchie nette, composizioni leggere, uso generoso dello spazio, colore ben distribuito e movimento controllato. Il parallax e una preferenza esplicita del progetto e puo diventare uno dei suoi segni distintivi, pur restando subordinato a leggibilita, accessibilita e prestazioni.

Il risultato non deve sembrare:

- un sito ministeriale;
- una pagina scolastica burocratica;
- una landing page commerciale;
- un gestionale SaaS;
- un social network;
- una copia di Notion.

## 5. Obiettivi misurabili

Il progetto e riuscito quando una famiglia, da telefono, riesce a:

1. capire chi e il Comitato entro il primo schermo;
2. distinguere il livello comune da Dante e Manzoni;
3. trovare una comunicazione recente in non piu di due azioni;
4. vedere il prossimo appuntamento senza leggere testi istituzionali;
5. raggiungere regolamenti, FAQ e contatti senza conoscere la struttura del Comitato;
6. capire come partecipare senza confondere il Comitato con la scuola;
7. condividere una pagina con un'anteprima WhatsApp riconoscibile;
8. utilizzare il sito con tastiera, screen reader, zoom al 200% e movimento ridotto.

Per chi pubblica, il progetto e riuscito quando e possibile:

1. creare una comunicazione o un appuntamento da Notion;
2. usare un modello guidato senza modificare codice;
3. pubblicare cambiando uno stato;
4. vedere il contenuto online senza Git, terminale o accesso a IONOS;
5. non poter alterare accidentalmente font, colori o struttura del sito.

## 6. Pubblico e bisogni

### 6.1 Famiglie che cercano un'informazione

Bisogno principale: capire rapidamente cosa e successo, cosa succedera e a chi si riferisce.

Priorita:

- comunicazioni;
- appuntamenti;
- filtro Dante, Manzoni o tutti;
- documenti;
- contatti.

### 6.2 Genitori interessati a partecipare

Bisogno principale: capire cosa fa il Comitato e come entrare in contatto.

Priorita:

- struttura dei tre comitati;
- modalita di partecipazione;
- Community WhatsApp, quando attiva;
- recapito email;
- FAQ.

### 6.3 Rappresentanti e componenti

Bisogno principale: pubblicare informazioni affidabili senza competenze tecniche.

Priorita:

- flusso editoriale chiaro;
- approvazione prima della pubblicazione;
- contenuti riutilizzabili nel sito e su WhatsApp;
- storico consultabile;
- prevenzione degli errori.

### 6.4 Scuole, Comune e soggetti esterni

Bisogno principale: identificare correttamente il Comitato, i documenti approvati e il recapito ufficiale.

Priorita:

- descrizione accurata;
- regolamenti;
- privacy;
- contatto ufficiale;
- assenza di attribuzioni o promesse non confermate.

## 7. Principi editoriali

### 7.1 Veridicita

Non pubblicare mai nomi, date, statistiche, iniziative, risultati, contatti, incontri o dichiarazioni senza fonte confermata.

I contenuti di esempio devono esistere soltanto in fixture di test chiaramente marcate e non devono poter entrare nella build pubblica.

### 7.2 Chiarezza

- Titoli brevi e informativi.
- Apertura con l'informazione importante.
- Un contenuto, un obiettivo principale.
- Linguaggio comprensibile, senza formule normative quando non necessarie.
- Distinzione visibile fra informazione del Comitato e collegamento a fonti esterne.

### 7.3 Attribuzione

Ogni comunicazione deve indicare l'ambito:

- Comitato Genitori Rescaldina;
- I.C. Dante Alighieri;
- I.C. Manzoni;
- tutti, quando il contenuto riguarda entrambi gli istituti.

L'ambito non equivale automaticamente all'autore. Il modello dati deve distinguere destinatario, fonte e autore editoriale quando necessario.

### 7.4 Privacy

Non pubblicare:

- situazioni individuali riconoscibili;
- dati personali di minori;
- recapiti privati;
- verbali integrali quando contengono informazioni riservate;
- fotografie senza titolo di utilizzo adeguato.

### 7.5 Stati vuoti

L'assenza di comunicazioni o appuntamenti non va mascherata con contenuti inventati. Lo stato vuoto deve essere utile e visivamente curato, per esempio offrendo accesso a contatti, documenti o modalita di partecipazione.

## 8. Architettura dell'informazione

### 8.1 Navigazione principale

Voci previste:

- Home;
- Comunicazioni;
- Agenda;
- Il Comitato;
- Risorse;
- Partecipa.

Desktop e mobile devono essere generate dalla stessa configurazione. Non sono ammesse liste duplicate mantenute a mano.

### 8.2 Home: sette sezioni principali

La home e composta da sette fasce, oltre a header e footer:

1. Hero editoriale;
2. I tre percorsi;
3. In evidenza;
4. Agenda;
5. Come funziona;
6. Partecipa;
7. Risorse.

Una barra avviso opzionale puo apparire sopra l'header soltanto in presenza di una comunicazione reale, urgente, con data di scadenza. Non occupa permanentemente spazio.

### 8.3 Pagine interne previste

- `/comunicazioni/`: archivio filtrabile;
- `/comunicazioni/[id]/`: pagina condivisibile di una comunicazione, con identificatore deterministico e stabile;
- `/appuntamenti/`: agenda completa e storico;
- `/comitato/`: struttura, finalita e partecipazione;
- `/risorse/`: documenti e materiali pubblicabili;
- `/privacy/`: informativa privacy;
- `/404.html`: pagina non trovata.

La prima versione puo concentrare alcune destinazioni nella home, ma il modello deve permettere di aggiungere le pagine interne senza rifare i componenti.

## 9. Progetto dettagliato della home

### 9.1 Header

Contenuto:

- logo orizzontale ufficiale;
- navigazione principale;
- comando Partecipa;
- menu mobile accessibile.

Comportamento:

- sticky ma compatto;
- nessun salto di layout;
- menu mobile chiudibile tramite voce, `Esc` e clic esterno;
- focus restituito al pulsante di apertura;
- stato corrente indicato con `aria-current` quando applicabile.

Il pulsante WhatsApp non appare finche la Community non e attiva e il link non e approvato.

### 9.2 Hero editoriale

Obiettivo: dichiarare immediatamente identita e utilita del sito.

Contenuto stabile:

- H1 letterale: `Comitato Genitori Rescaldina`;
- testo breve sulla rete fra famiglie, Dante e Manzoni;
- comando principale verso comunicazioni o partecipazione;
- comando secondario verso il funzionamento del Comitato.

Contenuto dinamico opzionale:

- una comunicazione marcata `in evidenza`;
- il prossimo appuntamento pubblicato.

Regole:

- nessuna statistica non verificata;
- nessuna promessa operativa;
- niente hero dentro una card;
- il primo viewport deve lasciare intravedere la sezione successiva;
- su mobile la gerarchia deve restare leggibile senza sovrapposizioni;
- quando non esistono contenuti dinamici, la composizione resta equilibrata e non mostra riquadri vuoti.

Direzione visuale:

- composizione tipografica ampia ma non monumentale;
- marchio come segnale di prima vista;
- parallax leggero fra marchio, immagine e forme cromatiche, senza muovere il testo necessario alla lettura;
- eventuali fotografie autentiche della comunita, con consenso e trattamento corretti;
- nessuna immagine stock generica;
- nessun globo, orbita, gradiente decorativo o illustrazione pseudo-istituzionale.

### 9.3 I tre percorsi

Obiettivo: rendere comprensibile la struttura senza chiedere di leggere il regolamento.

Scelte:

- Temi comuni;
- I.C. Dante Alighieri;
- I.C. Manzoni.

Il componente funziona come selettore di contesto e puo aggiornare le sezioni In evidenza e Agenda. Deve essere un controllo compatto, non tre grandi card promozionali.

Requisiti:

- stato selezionato leggibile anche senza colore;
- controllo utilizzabile da tastiera;
- URL o query string condivisibile nella fase in cui vengono introdotte pagine archivio;
- etichette coerenti in tutto il sito.

Il filtro e un miglioramento progressivo. L'HTML iniziale contiene la vista completa `Tutti`; JavaScript filtra elementi gia presenti e puo aggiornare la query string, ma non recupera contenuti dal browser. Senza JavaScript la vista completa resta leggibile. Quando il volume non sara piu adatto alla home, Dante e Manzoni useranno le pagine archivio, non un caricamento client.

### 9.4 In evidenza

Obiettivo: mostrare rapidamente le comunicazioni piu utili.

Composizione desktop:

- una comunicazione principale;
- fino a due comunicazioni secondarie;
- accesso all'archivio completo.

Composizione mobile:

- ordine cronologico e gerarchico;
- nessun carosello obbligatorio;
- card a larghezza piena;
- titolo e ambito visibili senza aprire il dettaglio.

Campi mostrati:

- ambito;
- categoria;
- data di pubblicazione;
- titolo;
- sommario;
- immagine, se disponibile;
- collegamento alla pagina completa.

Regole:

- massimo tre elementi in home;
- ordinamento: contenuti fissati, poi data di pubblicazione decrescente;
- un contenuto comune resta visibile nei filtri Dante e Manzoni;
- immagini con rapporto e ritaglio controllati dal componente;
- nessuna modale per leggere testi lunghi: usare una pagina con URL proprio, migliore per accessibilita, condivisione e SEO.

### 9.5 Agenda

Obiettivo: rendere immediati data, ora, luogo e destinatari.

Composizione:

- lista cronologica;
- data come elemento visuale forte;
- massimo tre appuntamenti futuri in home;
- accesso all'agenda completa;
- stato vuoto utile quando non esistono eventi.

Azioni possibili:

- aprire il dettaglio;
- aggiungere al calendario tramite file `.ics`;
- aprire Google Calendar tramite URL generato.

Regole:

- memorizzare data e ora in formato ISO con fuso `Europe/Rome`;
- derivare mese, giorno e ora visualizzati, senza duplicarli nei dati;
- mostrare chiaramente eventi online, in presenza o misti;
- spostare automaticamente gli eventi trascorsi nello storico;
- non esportare eventi in bozza;
- non dichiarare `CONFIRMED` senza che lo stato editoriale sia Pubblicato.

La prima versione non prevede una pagina di dettaglio per ogni appuntamento. Agenda, eventuale collegamento esterno e calendario sono sufficienti finche il contenuto non richiede un approfondimento reale.

### 9.6 Come funziona

Obiettivo: spiegare i tre comitati e il flusso delle proposte con poche informazioni corrette.

Contenuto:

- Comitato Dante;
- Comitato Manzoni;
- Comitato Genitori Rescaldina;
- percorso dalle esigenze dei genitori al coordinamento;
- distinzione fra questioni interne e comuni;
- collegamento ai regolamenti.

Presentazione:

- schema visuale semplice;
- testo breve;
- approfondimento progressivo;
- nessun organigramma aziendale;
- nessuna affermazione ulteriore rispetto ai regolamenti.

### 9.7 Partecipa

Obiettivo: offrire una via concreta di contatto e partecipazione.

Prima dell'attivazione della Community:

- email `info@comitatogenitorirescaldina.it`;
- indicazione che la Community WhatsApp e in preparazione;
- nessun link WhatsApp;
- nessun modulo.

Dopo l'attivazione:

- accesso controllato, coerente con `docs/linee-guida-community-whatsapp.md`;
- il link non viene necessariamente pubblicato in chiaro;
- il sito spiega come richiedere l'accesso;
- nessun gruppo di classe viene inglobato nella Community.

Un modulo futuro richiede prima:

- destinazione reale dei messaggi;
- responsabilita operativa;
- protezione antispam;
- aggiornamento privacy;
- tempi di conservazione;
- messaggi di errore e conferma veritieri.

### 9.8 Risorse

Obiettivo: raccogliere documenti e risposte senza appesantire la home.

Contenuto:

- regolamento Comitato Genitori Rescaldina;
- regolamento uniforme dei Comitati di Istituto;
- protocollo d'intesa solo dopo approvazione;
- FAQ essenziali;
- privacy;
- contatti.

I documenti sono presentati come righe scaricabili con titolo, stato, data e formato. Non usare card grandi per ciascun PDF.

Il PDF del regolamento di istituto resta invariato finche l'utente non fornisce la versione corretta, come stabilito in `PROJECT_MEMORY.md`.

La pagina pubblica e denominata `Risorse`, ma gli URL dei due PDF approvati restano stabili per non rompere collegamenti gia condivisi:

- `/documenti/regolamento-comitato-genitori-rescaldina.pdf`;
- `/documenti/regolamento-comitato-genitori-istituto.pdf`.

La riorganizzazione della navigazione non comporta lo spostamento di questi file. Qualunque futura rinomina richiede un reindirizzamento permanente verificato.

### 9.9 Footer

Contenuto:

- marchio;
- descrizione breve;
- email;
- privacy;
- risorse;
- ritorno all'inizio;
- eventuali link social o WhatsApp soltanto quando reali.

Il footer e un landmark `contentinfo` e resta fuori da `main`.

## 10. Sistema dei componenti

### 10.1 Principio

Creare un componente quando rappresenta:

- una sezione autonoma;
- un elemento ripetuto;
- un comportamento interattivo isolato;
- un confine dati chiaro.

Non creare componenti per ogni elemento HTML privo di logica o riuso.

### 10.2 Struttura obiettivo

```text
app/
├── page.tsx
├── comunicazioni/
│   ├── page.tsx
│   └── [id]/page.tsx
├── appuntamenti/
│   └── page.tsx
├── comitato/page.tsx
├── risorse/page.tsx
├── privacy/page.tsx
└── not-found.tsx

components/
├── layout/
│   ├── Header.tsx
│   ├── MobileMenu.tsx
│   └── Footer.tsx
├── home/
│   ├── Hero.tsx
│   ├── ContextSwitcher.tsx
│   ├── FeaturedCommunications.tsx
│   ├── UpcomingEvents.tsx
│   ├── HowItWorks.tsx
│   ├── Participation.tsx
│   └── Resources.tsx
├── content/
│   ├── CommunicationCard.tsx
│   ├── EventRow.tsx
│   ├── DocumentRow.tsx
│   ├── EmptyState.tsx
│   └── AudienceBadge.tsx
└── ui/
    ├── Button.tsx
    ├── IconButton.tsx
    ├── SectionHeading.tsx
    └── VisuallyHidden.tsx

content/
├── types.ts
├── schemas.ts
├── repository.ts
├── local-repository.ts
├── notion-repository.ts
├── transforms.ts
└── fixtures/

config/
├── navigation.ts
├── site.ts
└── institutes.ts

styles/
├── tokens.css
├── base.css
└── utilities.css
```

La struttura e indicativa: durante il piano tecnico va adattata alle convenzioni effettive di vinext e alla build statica esistente.

### 10.3 Matrice dei componenti

| Componente | Dati | Interattivita | Client JS | Note |
| --- | --- | --- | --- | --- |
| Header | configurazione | menu mobile | solo menu | nav unica desktop/mobile |
| Hero | statici + contenuto evidenziato | minima | no, salvo animazione essenziale | nessuna statistica inventata |
| ContextSwitcher | configurazione | filtro | si | stato accessibile |
| FeaturedCommunications | Notion | filtro e link | possibilmente nel wrapper | massimo 3 in home |
| CommunicationCard | props | link | no | semantica `article` |
| UpcomingEvents | Notion | filtro | possibilmente nel wrapper | massimo 3 in home |
| EventRow | props | calendario | no o handler isolato | date derivate |
| HowItWorks | contenuto stabile | eventuale approfondimento | preferibilmente no | aderente ai regolamenti |
| Participation | configurazione | email/link | no | WhatsApp condizionale |
| Resources | locale, poi opzionalmente Notion | download | no | documenti verificati |
| FAQ | contenuto stabile | accordion/ricerca | si | ricerca opzionale |
| Footer | configurazione | link | no | fuori da `main` |

### 10.4 Componenti esterni

Componenti da shadcn, 21st.dev o altre raccolte sono materiale di partenza, non dipendenze progettuali intoccabili.

Prima dell'adozione devono essere:

1. verificati rispetto alla licenza;
2. ridotti al comportamento necessario;
3. adattati ai token del progetto;
4. privati di contenuti e stili dimostrativi;
5. testati con tastiera e screen reader;
6. verificati senza JavaScript quando il contenuto deve restare leggibile;
7. controllati su 390, 834 e 1440 pixel;
8. confrontati con il costo in dipendenze e JavaScript.

Il componente `components/ui/minimalist-hero.tsx` attualmente presente nel working tree e uno studio di composizione non utilizzabile nel progetto nella forma attuale: dipende da utility Tailwind non configurate, introduce header e footer propri, rende client l'intera hero, occupa tutto il viewport e non rispetta i contratti semantici della V2. Non deve essere importato nella home. Il piano tecnico decidera se riscriverne soltanto l'idea visuale o rimuovere esperimento e dipendenze.

## 11. Architettura dei contenuti

### 11.1 Separazione obbligatoria

I componenti non devono conoscere la struttura interna di Notion.

Il flusso deve essere:

```text
Notion API
   ↓
NotionRepository
   ↓
trasformazione e validazione
   ↓
modello interno del sito
   ↓
componenti React
```

In sviluppo e nei test:

```text
fixture locali
   ↓
LocalRepository
   ↓
stesso JSON normalizzato prodotto anche dal trasformatore Notion
   ↓
stessi componenti React
```

### 11.2 Tipi di dominio

```ts
type InstituteId = "dante" | "manzoni";
type Audience = "all" | InstituteId;
type PublicationStatus = "draft" | "review" | "published" | "archived";

type Communication = {
  id: string;
  routeId: string;
  title: string;
  summary: string;
  body: ContentBlock[];
  audience: Audience;
  category: CommunicationCategory;
  publishedAt: string;
  updatedAt: string;
  sourceLabel?: string;
  sourceUrl?: string;
  image?: ImageAsset;
  attachments: Attachment[];
  featured: boolean;
  urgentUntil?: string;
};

type Event = {
  id: string;
  title: string;
  summary?: string;
  audience: Audience;
  startsAt: string;
  endsAt?: string;
  timezone: "Europe/Rome";
  location?: string;
  attendanceMode: "in-person" | "online" | "hybrid";
  externalUrl?: string;
  publishedAt: string;
};
```

`InstituteId` e `Audience` restano distinti: `all` non e un istituto.

Il corpo non puo essere una stringa HTML arbitraria. Deve essere una collezione limitata di blocchi supportati, per esempio paragrafi, titoli, elenchi, citazioni, immagini e collegamenti. Non usare `dangerouslySetInnerHTML` per contenuti editoriali.

### 11.3 Validazione

Prima della build ogni elemento deve essere validato tramite schema TypeScript runtime, per esempio Zod o soluzione equivalente.

Errori bloccanti per il singolo contenuto:

- titolo assente;
- impossibilita di generare un identificatore di rotta valido e univoco;
- ambito sconosciuto;
- data non interpretabile;
- stato non ammesso;
- collegamento malformato o con protocollo non ammesso;
- evento con fine precedente all'inizio;
- contenuto Pubblicato privo dei campi obbligatori.

La politica iniziale e:

- bozze, elementi in revisione e archiviati vengono esclusi normalmente;
- un elemento marcato Pubblicato ma non valido fa fallire l'intera pubblicazione;
- la build produce un rapporto leggibile che identifica il contenuto senza esporre dati riservati;
- una rimozione o archiviazione intenzionale viene gestita editorialmente in Notion e non richiede il confronto automatico con il sito online;
- nessun errore mostra segreti o dati riservati nei log pubblici.

## 12. Notion come CMS editoriale

### 12.1 Perimetro iniziale

Notion alimenta:

1. Comunicazioni;
2. Agenda.

In una fase successiva puo alimentare documenti non istituzionali. Restano nel repository:

- regolamenti approvati;
- privacy;
- struttura del Comitato;
- testi identitari;
- configurazione degli istituti;
- design e navigazione.

### 12.2 Database Comunicazioni

Proprieta previste:

| Campo | Tipo Notion | Obbligatorio | Uso |
| --- | --- | --- | --- |
| Titolo | title | si | titolo pubblico |
| Stato | status | si | Bozza, Da approvare, Pubblicato, Archiviato |
| Ambito | select | si | Tutti, Dante, Manzoni |
| Categoria | select | si | Avviso, Aggiornamento, Iniziativa, Resoconto, Documento |
| Data pubblicazione | date | si per Pubblicato | ordinamento e visualizzazione |
| Sommario | rich text | si | anteprima card e social |
| In evidenza | checkbox | no | hero/home |
| Urgente fino al | date | no | barra avviso temporanea |
| Immagine | files | no | copertina |
| Fonte | rich text | no | attribuzione |
| URL fonte | url | no | collegamento originale |
| Allegati | files | no | materiali scaricabili |

Il testo esteso vive nel corpo della pagina Notion e usa soltanto blocchi supportati.

### 12.3 Database Agenda

| Campo | Tipo Notion | Obbligatorio | Uso |
| --- | --- | --- | --- |
| Titolo | title | si | nome appuntamento |
| Stato | status | si | Bozza, Da approvare, Pubblicato, Annullato, Archiviato |
| Ambito | select | si | Tutti, Dante, Manzoni |
| Inizio | date con ora | si | data e ora |
| Fine | date con ora | no | durata |
| Luogo | rich text | condizionale | incontro in presenza |
| Modalita | select | si | Presenza, Online, Misto |
| Collegamento | url | condizionale | incontro online o fonte |
| Sommario | rich text | no | breve descrizione |

L'identificatore della pagina comunicazione viene generato in sola lettura usando esclusivamente valori immutabili di Notion: data di creazione e suffisso dell'ID pagina. Non dipende dal titolo, e quindi resta stabile dopo una correzione editoriale ed e univoco per costruzione. Gli appuntamenti non hanno un identificatore di rotta nella prima versione, perche non hanno una pagina di dettaglio.

### 12.4 Ruoli editoriali

Ruoli logici, indipendenti dal piano Notion:

- Autore: prepara la bozza;
- Revisore: controlla forma, fonte, privacy e ambito;
- Pubblicatore: imposta Pubblicato.

Una stessa persona puo coprire piu ruoli. Il processo deve comunque rendere visibile lo stato di revisione.

### 12.5 Flusso editoriale

1. L'autore crea una voce da un template.
2. Compila i campi obbligatori e il corpo.
3. Imposta `Da approvare`.
4. Il revisore verifica veridicita, privacy, collegamenti, date e leggibilita.
5. Il pubblicatore imposta `Pubblicato`.
6. L'automazione legge il database e valida i contenuti.
7. Se trova un errore bloccante, non pubblica e invia un rapporto a `info@comitatogenitorirescaldina.it` con il contenuto da correggere e un collegamento all'esecuzione.
8. Se la validazione riesce, costruisce, verifica e pubblica.
9. La comunicazione appare nella home, nell'archivio e nella propria pagina.
10. Il collegamento della pagina puo essere condiviso su WhatsApp con Open Graph dedicato.

Un collegamento sintatticamente valido ma temporaneamente irraggiungibile produce un avviso e non blocca l'intero sito. Sono bloccanti soltanto URL malformati, protocolli non ammessi o collegamenti indispensabili privi di alternativa. Il canale tecnico di invio del rapporto viene configurato nello spike e conservato nei GitHub Actions Secrets.

### 12.6 Immagini e allegati

Gli URL Notion dei file ospitati sono temporanei. Durante la build:

1. l'integrazione recupera l'URL corrente e, se necessario, lo richiede nuovamente una volta in caso di scadenza;
2. scarica il file;
3. verifica tipo e dimensione;
4. genera un nome stabile basato sul contenuto;
5. ottimizza le immagini;
6. pubblica una copia locale insieme al sito.

Non inserire nel sito statico URL Notion temporanei.

Per le immagini definire:

- rapporto consigliato 16:10 per le comunicazioni;
- soggetto leggibile anche con ritaglio mobile;
- testo alternativo obbligatorio quando l'immagine e informativa;
- campo alt vuoto quando e puramente decorativa;
- limite di peso dopo ottimizzazione;
- fallback grafico del brand quando manca una fotografia.

Se una copertina non puo essere scaricata, la comunicazione usa il fallback del brand e la build registra un avviso. La build fallisce soltanto quando il file costituisce il contenuto indispensabile dell'elemento, per esempio un documento senza alternativa testuale.

## 13. Pubblicazione automatica

### 13.1 Architettura raccomandata

```text
Editor modifica Notion
        ↓
Stato = Pubblicato
        ↓
GitHub Actions
        ↓
lettura API + download asset + validazione
        ↓
lint + test + build:static
        ↓
pacchetto dist/static
        ↓
pubblicazione IONOS
        ↓
controlli sul dominio reale
```

Il repository attuale usa `git.chatgpt-team.site`. Verra creato un repository GitHub privato aggiuntivo come remote di pubblicazione, senza perdere il remote esistente. GitHub Actions eseguira validazione, test, build statica e caricamento SFTP su IONOS. La pubblicazione manuale assistita resta soltanto un fallback operativo.

Il repository GitHub privato e la fonte canonica della pubblicazione: un rilascio automatico puo partire soltanto da un commit presente nel suo ramo predefinito. `git.chatgpt-team.site` resta il remote di collaborazione e backup. Ogni deploy registra nei log e nello stato operativo lo SHA del commit pubblicato, cosi il sito online e sempre riconducibile a una revisione precisa.

Struttura canonica dello spazio IONOS, verificata il 20 agosto 2026:

```text
spazio IONOS
└── public/                          <- directory assegnata all'utente SFTP
    ├── static/                      <- document root, unica directory pubblica
    ├── .deploy-state/               <- marcatore dell'ultimo deploy riuscito
    └── .spike/                      <- directory di prova dello spike
```

Nel pannello IONOS l'account e limitato a `/public`; nella sessione SFTP quella directory viene presentata come radice letterale `/`. I percorsi usati dall'automazione sono quindi `/static`, `/.deploy-state` e `/.spike`. `.deploy-state/` e `.spike/` sono sorelle di `/static`: interne alla radice SFTP e scrivibili dall'automazione, ma esterne al document root e non raggiungibili via HTTP. Nessuna delle due va collocata dentro `/static/`.

La prima versione controlla Notion ogni trenta minuti e offre anche l'avvio manuale del workflow. Il controllo confronta il contenuto corrente con un marcatore dell'ultimo deploy riuscito conservato in `.deploy-state/`. Il marcatore contiene almeno impronta dei contenuti Notion, ultima modifica considerata e SHA Git pubblicato; viene aggiornato soltanto dopo build, caricamento e verifiche pubbliche riuscite. Se manca, non e leggibile o e ambiguo, il workflow esegue la build completa. Un webhook Notion potra sostituire o affiancare la pianificazione soltanto se servira una pubblicazione piu rapida.

### 13.2 Segreti

Conservare come segreti dell'automazione:

- token Notion;
- ID dei database, se si decide di non renderli configurazione pubblica;
- credenziali IONOS/SFTP;
- eventuale chiave per notifiche operative.

I segreti vivono nei GitHub Actions Secrets del repository privato. Il workflow usa permessi minimi e non stampa valori sensibili nei log. Per SFTP e stato creato un utente dedicato, solo SFTP, assegnato da IONOS a `/public` e confinato nella radice `/` della propria sessione. Non e limitato alla sola `/static/`, perche deve poter scrivere `/.deploy-state/` e `/.spike/`, e non puo accedere al resto dello spazio IONOS.

Lo spike deve dimostrare due proprieta distinte e registrare i comandi usati:

1. **confinamento verso l'alto**: risalendo dalla radice SFTP si deve restare nella stessa radice virtuale `/`, senza vedere directory esterne alla porzione assegnata;
2. **isolamento HTTP**: un file-canary scritto in `.spike/` non deve essere raggiungibile dal dominio pubblico su nessun percorso plausibile.

Se anche una sola delle due non e dimostrabile, **non viene eseguita alcuna scrittura**: lo spike si ferma dopo connessione, autenticazione ed elenco remoto. In quel caso il rischio residuo, le protezioni compensative e l'alternativa di conservare il marcatore fuori da IONOS vanno registrati prima di attivare l'automazione.

Non salvare segreti in:

- repository;
- `.env.example`;
- JavaScript client;
- file esportati;
- log;
- Notion pubblico.

### 13.3 Pubblicazione affidabile

Requisiti:

- una build fallita non modifica il sito online;
- pubblicare l'intero `dist/static`, non il solo HTML;
- preservare i `.htaccess` generati;
- controllare che tutte le rotte dinamiche siano incluse nell'esportazione;
- verificare almeno home, privacy, una comunicazione, una 404 e un PDF;
- mantenere una copia dell'ultimo pacchetto valido;
- produrre un log comprensibile per chi gestisce il Comitato.

Se IONOS non consente una sostituzione atomica della directory, il piano tecnico deve definire una strategia di staging o un ordine di caricamento che riduca il periodo di inconsistenza.

Lo spike SFTP non scrive mai in `/static/`. Carica, rilegge e rimuove esclusivamente file innocui in `/.spike/` e `/.deploy-state/`, dopo aver dimostrato confinamento verso l'alto e isolamento HTTP come richiesto dal paragrafo 13.2. In assenza di entrambe le dimostrazioni la prova di scrittura non si esegue e lo spike resta limitato a connessione, autenticazione ed elenco remoto.

Regola minima di caricamento: pubblicare prima i nuovi asset, poi HTML, sitemap e file di indice; non cancellare i vecchi asset hashati nella stessa sessione. Conservare il pacchetto statico precedente come base del rollback.

## 14. Design system

### 14.1 Personalita

Parole guida:

- fresco;
- umano;
- editoriale;
- concreto;
- energico;
- ordinato;
- locale.

Da evitare:

- burocratico;
- aziendale;
- infantile;
- decorativo senza funzione;
- monocromatico;
- eccessivamente morbido o pieno di card.

### 14.2 Colori

La palette approvata resta il punto di partenza:

- blu `#12355B`;
- blu profondo `#0B2340`;
- verde `#75A481`;
- ocra `#D9A01D`;
- corallo `#DC6B52`;
- carta `#F7F4EE`;
- corallo testuale `#B4442B`;
- testo secondario `#5D6873`.

Regole:

- blu per testo, navigazione e struttura;
- carta come fondo principale;
- verde, ocra e corallo distribuiti come accenti, non come tema monocromatico;
- corallo chiaro e ocra non usati per testo piccolo su carta o bianco;
- nessuna distinzione Dante/Manzoni affidata soltanto a blu e viola estranei al marchio;
- ogni combinazione va misurata secondo WCAG AA.

### 14.3 Tipografia

DM Sans resta il carattere dell'interfaccia e del marchio.

Il redesign puo valutare un secondo carattere editoriale per titoli selezionati soltanto se:

- e self-hostato;
- ha licenza compatibile;
- non peggiora le prestazioni;
- mantiene leggibilita in italiano;
- non viene usato nei controlli;
- il sito resta coerente senza dipendere da un CDN.

In assenza di una scelta esplicita, usare soltanto DM Sans con gerarchie piu decise.

### 14.4 Spaziatura e forma

- sezioni come bande a piena larghezza con contenuto interno vincolato;
- card soltanto per elementi ripetuti o strumenti realmente incorniciati;
- nessuna card dentro un'altra card;
- raggi massimi ordinari di 8 px;
- controlli con dimensioni stabili;
- ombre rare e leggere;
- separazioni ottenute con spazio, colore e tipografia prima che con contenitori;
- nessun font scalato direttamente con la larghezza del viewport;
- nessuna spaziatura negativa delle lettere.

### 14.5 Immagini

Preferire:

- fotografie autentiche di luoghi, iniziative o materiali;
- dettagli riconoscibili del territorio;
- marchio ufficiale;
- fallback grafici generati dal sistema del brand.

Evitare:

- stock fotografico generico;
- immagini di minori senza gestione esplicita dei consensi;
- immagini scure o atmosferiche che non mostrano il soggetto;
- illustrazioni SVG decorative quando una fotografia reale sarebbe piu informativa.

Le fotografie autentiche rafforzano la direzione community editoriale, ma non sono un prerequisito bloccante. In loro assenza il fallback non deve ripetere il sito attuale: usa composizioni del marchio, campiture della palette, ritagli grafici e movimento editoriale. Lo stock resta escluso.

### 14.6 Movimento

Movimento ammesso:

- un parallax editoriale riconoscibile nella hero;
- parallax piu discreti su una o due immagini o fasce narrative successive;
- ingresso leggero e differenziato delle sezioni;
- transizione del selettore di contesto;
- feedback di hover e focus;
- apertura controllata di menu e accordion.

Il parallax deve essere costruito per livelli, non applicato all'intera pagina:

- livello fermo: testo, pulsanti, navigazione e informazioni necessarie;
- livello lento: fotografia, marchio o grande elemento editoriale;
- livello di accento: una forma cromatica o un dettaglio del brand con spostamento leggermente diverso;
- movimento complessivo contenuto, indicativamente fra 8 e 24 px nel tratto di scorrimento interessato;
- trasformazioni limitate preferibilmente a `transform` e `opacity`;
- nessuna dipendenza dal movimento per rivelare informazioni.

Tecnica predefinita: animazioni CSS legate allo scorrimento dove supportate, con composizione statica equivalente negli altri browser. Nessuna libreria di animazione entra nel bundle senza una funzione necessaria, una motivazione registrata e una misurazione comparativa. Se CSS non basta, valutare un componente client isolato che non renda client l'intera hero.

Vincoli:

- nessun movimento necessario per capire il contenuto;
- nessun autoplay invasivo;
- nessuna animazione continua;
- supporto a `prefers-reduced-motion`;
- parallax disattivato con movimento ridotto e ridotto ulteriormente sui dispositivi mobili;
- nessuna intercettazione o alterazione della velocita naturale dello scroll;
- nessun effetto che sposti testo, pulsanti o target durante l'interazione;
- miglioramento progressivo: senza JavaScript la composizione deve restare completa e gradevole;
- fluidita verificata sul dispositivo mobile, non soltanto su desktop potente;
- evitare librerie di animazione quando CSS e sufficiente.

## 15. Responsive design

Viewport di riferimento:

- mobile stretto: 320 px;
- mobile principale: 390 x 844;
- tablet: 834 px;
- desktop: 1440 x 900;
- desktop largo: 1920 px.

Requisiti:

- nessun overflow orizzontale;
- nessun testo sovrapposto;
- elementi interattivi di almeno 44 x 44 px quando possibile;
- titoli lunghi che vanno a capo senza uscire;
- immagini con dimensioni e rapporto stabili;
- sticky header che non copre le ancore;
- contenuto non nascosto dalla navigazione mobile inferiore;
- hero che non occupa tutto il viewport e lascia intravedere il seguito;
- nessuna dipendenza dall'hover.

La prima versione non include una navigazione mobile inferiore. Puo essere rivalutata soltanto se un test d'uso mostra che il menu mobile non rende raggiungibili le destinazioni principali. In quel caso contiene al massimo quattro destinazioni:

- Home;
- Comunicazioni;
- Agenda;
- Partecipa.

Deve essere verificata con safe area iOS, zoom, tastiera e screen reader.

## 16. Accessibilita

Obiettivo minimo: WCAG 2.2 AA per le pagine e i flussi pubblici.

Requisiti:

- un solo `h1` per pagina;
- gerarchia dei titoli senza salti arbitrari;
- landmark `banner`, `navigation`, `main`, `contentinfo`;
- header e footer fuori da `main`;
- skip link visibile al focus;
- focus evidente e non affidato al solo colore;
- menu, filtri e accordion utilizzabili da tastiera;
- `aria-expanded`, `aria-controls` e nomi accessibili corretti;
- modali evitate per contenuti editoriali;
- messaggi dinamici esposti tramite live region quando necessari;
- etichette reali per campi di ricerca e moduli;
- alt text controllati;
- date espresse semanticamente con `time`;
- lingua italiana dichiarata;
- target tattili adeguati;
- target interattivi di almeno 24 x 24 CSS px secondo WCAG 2.2 AA e obiettivo progettuale di 44 x 44 px quando il contesto lo consente;
- il focus non deve essere interamente nascosto da header sticky o altri contenuti;
- email e meccanismi di aiuto devono comparire in posizioni coerenti nelle diverse pagine;
- reflow corretto al 200% e 400%;
- contrasto misurato, non stimato;
- movimento ridotto rispettato.

Test automatici non sostituiscono la verifica manuale con tastiera e VoiceOver.

## 17. SEO e condivisione

### 17.1 Metadata

Ogni pagina pubblica deve avere:

- title unico;
- description aderente al contenuto;
- canonical assoluto;
- Open Graph;
- immagine social;
- tipo appropriato;
- `robots` coerente.

### 17.2 Comunicazioni condivise

Le pagine comunicazione devono produrre anteprime WhatsApp riconoscibili:

- logo o immagine reale;
- titolo leggibile;
- sommario breve;
- dominio ufficiale;
- nessun riferimento alla piattaforma di build.

Quando manca un'immagine, generare o utilizzare un fallback del brand con categoria e marchio. Non usare direttamente copertine temporanee di Notion.

### 17.3 Dati strutturati

La prima versione introduce dati strutturati `Event` soltanto per appuntamenti pubblici reali. `Article`, breadcrumb e un eventuale tipo organizzativo saranno valutati quando esisteranno pagine e contenuti che ne giustifichino l'uso, senza attribuire personalita giuridica inesistente.

I dati strutturati devono riflettere contenuto visibile e confermato.

### 17.4 Sitemap

La sitemap deve includere automaticamente:

- pagine stabili;
- comunicazioni pubblicate;
- la pagina `/appuntamenti/`;
- documenti indicizzabili.

Bozze, anteprime, pagine di test e 404 devono essere escluse.

## 18. Privacy e sicurezza

### 18.1 Stato iniziale

Il sito mantiene:

- nessun analytics;
- nessuna profilazione;
- nessun modulo;
- nessun cookie non necessario;
- font self-hostati;
- titolare indicato nell'informativa come Presidente pro tempore.

### 18.2 Notion

Il token Notion opera soltanto durante la build e non viene inviato al browser.

La connessione deve avere accesso soltanto ai database necessari. Il sito legge solo elementi pubblicabili e non espone proprieta editoriali interne non necessarie.

### 18.3 Contenuti

- sanificare e trasformare i blocchi supportati;
- non rendere HTML arbitrario;
- verificare protocolli e domini dei link;
- limitare tipo e dimensione degli allegati;
- rimuovere metadati sensibili dalle immagini quando opportuno;
- non esporre ID, token o risposte complete dell'API nei file statici.

### 18.4 Dipendenze

- dipendenze ridotte e versioni bloccate;
- aggiornamenti deliberati;
- nessuna libreria per funzioni banali;
- verifica licenze;
- controllo del bundle client;
- nessun pacchetto del database se non necessario al sito pubblico.

## 19. Prestazioni

Budget iniziali per una visita mobile alla home, esclusi contenuti fotografici straordinari:

- JavaScript iniziale: misurare la baseline prima del redesign e non aggiungere piu di 15 KB gzip di codice client attribuibile alla V2 senza approvazione esplicita;
- CSS compresso: obiettivo inferiore a 15 KB gzip;
- immagine hero: preferibilmente inferiore a 180 KB nel formato servito;
- immagini card: preferibilmente inferiori a 100 KB ciascuna;
- CLS: 0 o prossimo a 0;
- LCP mobile: obiettivo inferiore a 2,5 s su connessione simulata standard;
- nessuna richiesta a Google Fonts;
- nessuna chiamata Notion dal browser.

Baseline canonica della V2 fissata sul commit `cdddb3d`: JavaScript 111.644 B gzip e CSS 5.318 B gzip. La misura usa `node scripts/measure-assets.mjs <directory-asset>`, comprime separatamente ogni file `.js` e `.css` con `zlib` a livello 9 e somma i risultati in ordine stabile. Per il JavaScript e ammessa una tolleranza di 32 B, perche vinext genera identificatori e nomi hash che possono cambiare senza modificare il codice spedito; il budget incrementale di 15 KB si applica oltre tale tolleranza. Tailwind usa `source(none)` e analizza esplicitamente soltanto `app/` e `components/`; documentazione e file non applicativi non influenzano piu il CSS generato.

Strategie:

- rendering server e successiva esportazione statica;
- componenti client isolati;
- immagini locali ottimizzate durante la build;
- dimensioni riservate per media e controlli;
- cache hashata per asset `_next/static`;
- compressione Apache gia configurata;
- caricamento differito delle immagini sotto la piega;
- nessuna animazione che ritardi la leggibilita.

## 20. Test

### 20.1 Test dei contenuti

Verificare:

- zero comunicazioni;
- una comunicazione;
- molte comunicazioni;
- titolo lungo;
- sommario lungo;
- immagine assente;
- immagine non valida;
- contenuto comune visibile nei filtri corretti;
- bozza mai pubblicata;
- identificatore di rotta deterministico, univoco e invariato quando cambia il titolo;
- URL malformato o con protocollo non ammesso bloccato;
- URL valido ma temporaneamente irraggiungibile segnalato senza bloccare;
- rapporto di errore inviato al recapito operativo senza dati riservati;
- allegato assente o non raggiungibile.

### 20.2 Test degli appuntamenti

Verificare:

- zero eventi;
- evento senza ora finale;
- evento in presenza, online e misto;
- passaggio ora legale in `Europe/Rome`;
- evento passato spostato nello storico;
- evento annullato riconoscibile;
- file ICS valido;
- file ICS espresso correttamente in UTC oppure completo di `VTIMEZONE` per `Europe/Rome`;
- link Google Calendar corretto;
- nessuna esportazione di bozze.

### 20.3 Test strutturali

Mantenere e ampliare i contratti esistenti:

- lingua italiana;
- un solo H1;
- nessuna ancora morta;
- header e footer fuori da `main`;
- Community non presentata come attiva prima del tempo;
- documenti approvati corretti;
- protocollo non presentato come approvato;
- partecipazione libera attribuita correttamente ai Comitati di Istituto;
- nessuna regola non approvata sui casi individuali;
- priorita e temi non presentati come proposte gia inviabili;
- nessuna citazione dei Consigli di intersezione;
- nessun contenuto dimostrativo nella build;
- 404 propria e `noindex`;
- canonical e Open Graph assoluti;
- sitemap coerente;
- nessun residuo dello starter.

### 20.4 Test browser

Playwright deve coprire almeno:

- 390 x 844;
- 834 x 1112;
- 1440 x 900;
- navigazione da tastiera;
- menu mobile;
- filtro istituti;
- accordion FAQ;
- assenza di overflow;
- focus visibile;
- riduzione movimento;
- screenshot di riferimento;
- controllo pixel/canvas solo se vengono introdotti elementi grafici che lo richiedono.

### 20.5 Verifica pubblica

Dopo la pubblicazione:

- HTTPS e redirect `www`;
- status e cache degli asset;
- PDF;
- privacy con barra finale;
- robots e sitemap;
- pagina inesistente;
- anteprima social;
- email;
- Lighthouse mobile e desktop;
- errori console;
- assenza di richieste Notion o token nel browser.

## 21. Strategia di implementazione

L'implementazione deve procedere per fasi verificabili.

### Fase 0 - Approvazione

- revisione collegiale della presente specifica;
- conferma della direzione visuale;
- conferma di Notion come CMS;
- definizione di chi puo pubblicare;
- nessuna modifica al sito.

### Fase 0.5 - Spike tecnico obbligatorio

- decisione export conclusa: mantenere `scripts/export-static.mjs` e popolare `pages` con le rotte ricavate dai contenuti validati;
- non usare `output: "export"`: pur generando correttamente le rotte dinamiche, non materializza la sitemap applicativa e produce regressioni nel pacchetto Apache, come documentato in `docs/SPIKE_0.5_ESITO.md`;
- nella Fase 3, generare la lista delle rotte dai dati validati, passarla allo script e catturare anche `/sitemap.xml`;
- mantenere `next.config.ts` senza `output` e rimuovere `public/sitemap.xml` quando verra attivata la sitemap generata;
- verificare da GitHub Actions una build completa e un collegamento SFTP IONOS usando `.spike/`, esterna al document root;
- dimostrare il confinamento dell'utente SFTP alla radice dedicata e l'irraggiungibilita via HTTP di un file-canary in `.spike/`, documentando il percorso remoto visibile;
- provare lettura e aggiornamento del marcatore in `.deploy-state/`, senza modificare lo stato del sito pubblico;
- misurare baseline JavaScript, CSS, build e tempi di esportazione;
- completare e documentare i blocchi GitHub Actions e SFTP prima delle Fasi 3-5.

### Fase 1 - Fondazioni

- token di design;
- configurazione unica di navigazione e istituti;
- tipi di dominio;
- formato JSON normalizzato, trasformatore e fixture realistiche chiaramente fittizie;
- componenti UI di base;
- test sui contratti.

Il sito pubblico continua a usare contenuti reali o stati vuoti.

### Fase 2 - Redesign statico

- Fase 2a: estrazione e composizione delle sette sezioni da parte di un solo proprietario;
- Fase 2b: lavoro parallelo sui componenti dopo il congelamento dei contratti;
- pagine stabili;
- responsive design;
- accessibilita;
- test visuali;
- nessuna dipendenza da Notion.

Questa fase consente di approvare il design prima di introdurre il CMS.

### Fase 3 - Pagine contenuto

- archivio comunicazioni;
- pagina comunicazione;
- agenda;
- metadata e Open Graph dinamici;
- sitemap.

### Fase 4 - Notion

- database e template;
- integrazione in sola lettura;
- trasformazione e validazione;
- download e ottimizzazione media;
- anteprima locale;
- documentazione editoriale.

### Fase 5 - Automazione IONOS

- repository GitHub privato come fonte canonica della pubblicazione e `git.chatgpt-team.site` come remote di collaborazione e backup;
- workflow GitHub Actions programmato ogni trenta minuti e avviabile manualmente;
- controllo delle modifiche Notion rispetto al marcatore dell'ultimo deploy riuscito;
- segreti;
- build e test;
- utente dedicato solo SFTP, assegnato a `/public` e confinato nella radice virtuale `/`;
- caricamento sicuro e aggiornamento del marcatore soltanto dopo le verifiche;
- verifica pubblica;
- procedura di rollback.

### Fase 6 - Attivazioni future

- Community WhatsApp;
- eventuale modulo reale;
- eventuali documenti gestiti da Notion;
- notifiche editoriali;
- ulteriori funzioni soltanto sulla base di bisogni osservati.

## 22. Collaborazione fra Codex, Claude e persone

### 22.1 Prima di lavorare

Ogni collaboratore deve leggere:

1. `PROJECT_MEMORY.md`;
2. questo documento;
3. `docs/HANDOFF_CLAUDE_CODE.md`;
4. regolamenti o snapshot pertinenti;
5. stato Git e modifiche non committate.

### 22.2 Suddivisione del lavoro

Lavori parallelizzabili dopo l'approvazione del piano:

- design system e token;
- modelli dati e validazione;
- componenti editoriali;
- componenti agenda;
- integrazione Notion;
- automazione e deploy;
- accessibilita e test.

Ogni area deve avere file e contratti concordati prima di iniziare. Evitare che due persone modifichino contemporaneamente `app/page.tsx`, `app/globals.css` o il medesimo componente.

Assegnazione iniziale raccomandata:

| Area | Proprietario | File principali |
| --- | --- | --- |
| Design system e token | Codex | `styles/`, `app/globals.css` |
| Componenti visuali e home | Codex | `components/home/`, `components/ui/`, `app/page.tsx` |
| Componenti di contenuto | Codex | `components/content/`, dopo il congelamento dei tipi |
| Tipi, schema e repository | Claude | `content/types.ts`, `content/schemas.ts`, `content/repository.ts` |
| Trasformazione e Notion | Claude | `content/notion-repository.ts`, `content/transforms.ts` |
| Export, metadata e deploy | Claude | `scripts/`, configurazione build, `app/layout.tsx` |
| Test | Claude | `tests/`, con criteri concordati con Codex |

I contratti vengono prima dei componenti: `content/types.ts`, formato JSON normalizzato e configurazione della navigazione sono scritti e committati da una sola parte, poi congelati. `PROJECT_MEMORY.md` e `app/page.tsx` hanno sempre un solo proprietario per volta.

### 22.3 Regole Git

- non lavorare direttamente su `main`;
- un obiettivo coerente per commit;
- non includere modifiche estranee;
- non modificare `drizzle.config.ts`;
- non annullare cambiamenti non propri;
- eseguire `git diff --check` escludendo la nota gia documentata su `public/fonts/OFL.txt`;
- eseguire lint, test e build prima della consegna;
- aggiornare `PROJECT_MEMORY.md` soltanto per decisioni durature approvate.

### 22.4 Handoff

Ogni consegna deve indicare:

- obiettivo completato;
- file modificati;
- decisioni introdotte;
- verifiche eseguite;
- risultati;
- aspetti non verificati;
- modifiche locali lasciate intatte;
- prossimo passo consigliato.

Non usare come prova soltanto una descrizione: allegare output, test, screenshot o riferimenti verificabili quando pertinenti.

## 23. Criteri di accettazione della V2

La V2 puo essere pubblicata quando:

- la home usa la nuova architettura a sette sezioni;
- l'identita e fresca, editoriale e riconoscibile;
- non appare come landing commerciale o dashboard SaaS;
- il marchio ufficiale e utilizzato correttamente;
- il movimento include almeno un parallax editoriale leggero e accessibile, senza alterare lo scroll naturale;
- contenuti e appuntamenti sono reali o sostituiti da stati vuoti;
- il filtro Dante, Manzoni e Tutti e accessibile;
- comunicazioni e appuntamenti hanno URL condivisibili;
- Notion non espone token o URL temporanei;
- la pubblicazione automatica non sostituisce il sito in caso di errore;
- il sito funziona a 320, 390, 834, 1440 e 1920 pixel;
- non esiste overflow orizzontale;
- navigazione, accordion e filtri funzionano con tastiera;
- contrasto e landmark rispettano WCAG 2.2 AA;
- `prefers-reduced-motion` e rispettato;
- Open Graph produce un'anteprima utile su WhatsApp;
- privacy e comportamento reale coincidono;
- lint, test, build statica e verifiche pubbliche sono verdi;
- `PROJECT_MEMORY.md`, README e guida editoriale sono aggiornati.

## 24. Funzioni esplicitamente fuori dalla prima versione

- autenticazione sul sito;
- area riservata;
- commenti pubblici;
- chat;
- gruppi di classe;
- pagamenti o raccolta fondi;
- analytics o profilazione;
- notifiche push;
- modulo di segnalazione senza backend;
- pubblicazione diretta senza revisione;
- gestione dei regolamenti approvati da Notion;
- dashboard amministrativa personalizzata;
- ricerca globale complessa;
- ricerca dedicata nelle FAQ finche il numero delle domande resta contenuto;
- app mobile dedicata.

## 25. Decisioni rinviate con comportamento predefinito

### Secondo font editoriale

Decisione rinviata. Comportamento predefinito: usare soltanto DM Sans.

### Navigazione mobile inferiore

Esclusa dalla prima versione. Puo essere rivalutata soltanto dopo un problema d'uso osservato.

### Fotografie nella hero

Decisione rinviata alla disponibilita di immagini autentiche utilizzabili. Comportamento predefinito: composizione del marchio, campiture, ritagli grafici e movimento editoriale, senza stock e senza ripetere il layout del sito attuale.

### Webhook Notion

Decisione rinviata. Comportamento predefinito: GitHub Actions controlla Notion ogni trenta minuti e costruisce soltanto quando rileva modifiche.

### Modulo di contatto

Decisione rinviata fino alla definizione di backend, privacy e responsabilita. Comportamento predefinito: collegamento email.

### Community WhatsApp

Decisione rinviata fino all'attivazione reale. Comportamento predefinito: `prossimamente`, senza link.

## 26. Riferimenti per la ricerca dei componenti

Termini utili da cercare su 21st.dev, shadcn e raccolte analoghe:

- hero: `editorial hero`, `community hero`, `asymmetric hero`, `hero with featured content`;
- contesto: `segmented tabs`, `content filter tabs`, `category switcher`;
- comunicazioni: `featured articles grid`, `editorial news section`, `magazine layout`;
- appuntamenti: `event timeline`, `calendar event list`, `upcoming events`;
- funzionamento: `process steps`, `how it works`, `network diagram`;
- partecipazione: `community call to action`, `contact CTA`;
- risorse: `document download list`, `resource list`;
- FAQ: `accessible accordion`, `searchable FAQ`;
- navigazione: `accessible mobile navigation`, `mobile bottom navigation`.

Valutare singoli componenti, non template completi. La struttura del progetto e l'identita del Comitato devono prevalere sullo stile della raccolta.

## 27. Esito progettuale

La V2 mantiene il sito economico, statico e veloce, ma lo trasforma da documento istituzionale ben impaginato a spazio editoriale della comunita.

Il codice controlla struttura, accessibilita e identita. Notion controlla comunicazioni e appuntamenti. Le persone pubblicano contenuti attraverso un processo guidato; nessuno deve modificare il design per aggiornare il sito.

La formula sintetica del progetto e:

> Un sito fresco e immediato per le famiglie, affidabile nei contenuti, semplice da aggiornare e abbastanza rigoroso da restare coerente nel tempo.
