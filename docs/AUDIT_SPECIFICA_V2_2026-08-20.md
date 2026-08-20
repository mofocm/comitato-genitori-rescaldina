# Audit della specifica V2

- Progetto: Comitato Genitori Rescaldina
- Data: 20 agosto 2026
- Revisore indipendente: Claude Code
- Verifica e recepimento: Codex
- Relazione originale: https://claude.ai/code/artifact/de1724f7-cfb8-4e88-9c8b-38dc66963f07
- Specifica revisionata: `docs/PROGETTO_SITO_V2.md`

## 1. Esito generale

La visione della V2 e confermata: sito fresco, moderno, leggero, accessibile e aggiornabile da Notion, con identita community editoriale e parallax selettivo.

L'audit ha individuato sette bloccanti, tredici miglioramenti e quattro preferenze. I rilievi infrastrutturali sono stati verificati nel repository. La specifica e stata corretta nei punti risolvibili senza modificare il codice del sito.

Lo spike tecnico ha concluso i blocchi export, baseline, GitHub Actions e SFTP. La prova SFTP ha usato directory isolate esterne al document root e non ha pubblicato o modificato il sito reale.

## 2. Verifiche effettuate

- Il remote Git attuale e `git.chatgpt-team.site`; GitHub verra aggiunto come fonte canonica della pubblicazione automatica.
- `scripts/export-static.mjs` esporta oggi una lista fissa di tre rotte.
- La versione installata di vinext contiene supporto per `output: "export"` e `generateStaticParams`.
- La configurazione Vite usa vinext, OpenAI Sites e il plugin Cloudflare con binding D1/R2.
- Il JavaScript client attuale e stato misurato dal revisore in circa 369 KB grezzi e 111 KB gzip.
- Il CSS attuale e stato misurato in circa 22,3 KB grezzi e 5,5 KB gzip.
- `framer-motion` e `lucide-react` sono presenti nelle modifiche locali non committate.
- `components/ui/minimalist-hero.tsx` non e importato dal sito.
- Il componente usa utility Tailwind e token che il progetto non genera.
- La suite attuale contiene 14 test e passa.
- Compressione, cache e pagina 404 corrette risultano pubblicate sul dominio.

## 3. Bloccanti

### B1 - GitHub Actions richiede un remote GitHub

Problema:

La prima specifica presumeva GitHub Actions, mentre il repository vive su `git.chatgpt-team.site`. GitHub Actions resta utilizzabile aggiungendo un repository GitHub come ulteriore remote.

Decisione:

- GitHub Actions approvato come piattaforma di automazione;
- verra creato un repository GitHub privato come fonte canonica della pubblicazione;
- spingere il commit sul ramo predefinito GitHub e parte obbligatoria della consegna destinata al sito;
- il remote `git.chatgpt-team.site` resta disponibile per collaborazione e backup;
- ogni deploy registra lo SHA Git pubblicato;
- token Notion e credenziali IONOS vivranno nei GitHub Actions Secrets;
- controllo programmato ogni trenta minuti e avvio manuale;
- confronto con il marcatore dell'ultimo deploy riuscito conservato fuori dal document root IONOS; nel dubbio si costruisce;
- pubblicazione manuale assistita ammessa solo come fallback.

Stato: risolto a livello progettuale. Restano configurazione e prova tecnica.

### B2 - L'export statico attuale non enumera rotte dinamiche

Problema:

Comunicazioni con identificatori di rotta, sitemap e file generati non possono dipendere dalla lista fissa attuale.

Decisione:

- `output: "export"` e `generateStaticParams` sono stati provati e generano correttamente le rotte dinamiche e i metadata;
- l'export nativo e stato comunque scartato perche non materializza la sitemap applicativa e introduce regressioni nel pacchetto Apache;
- si mantiene `scripts/export-static.mjs`, popolando `pages` con le rotte ricavate dai dati validati e includendo `/sitemap.xml`;
- `next.config.ts` resta senza `output`; `public/sitemap.xml` verra rimosso quando sara attiva quella generata.

Stato: risolto e verificato nei blocchi A dello spike. Non e piu una scelta aperta.

### B3 - Framer Motion contraddice leggerezza e CSS-first

Problema:

Rendere client la hero aumenta il JavaScript proprio sull'elemento LCP. Il parallax richiesto non giustifica da solo una libreria.

Decisione:

- parallax CSS scroll-driven dove supportato;
- fallback statico equivalente;
- nessuna libreria senza una funzione necessaria, motivazione scritta e misurazione;
- eventuale JavaScript isolato, senza rendere client l'intera hero.

### B4 - Contratti di veridicita mancanti nella specifica

Problema:

La specifica non elencava tre test esistenti nati da errori reali e non proteggeva l'assenza dei Consigli di intersezione.

Decisione:

Aggiunti i contratti:

- partecipazione libera attribuita correttamente ai Comitati di Istituto;
- nessuna regola non approvata sui casi individuali;
- priorita non presentate come proposte gia inviabili;
- nessuna citazione dei Consigli di intersezione.

### B5 - Impossibile riconoscere automaticamente un contenuto gia online

Problema:

La build non puo sapere se un contenuto escluso era online senza un manifesto precedente.

Decisione semplificata:

- bozze e archiviati vengono esclusi normalmente;
- un elemento marcato Pubblicato ma non valido fa fallire tutta la pubblicazione;
- rimozione e archiviazione restano decisioni editoriali in Notion;
- il pacchetto precedente viene conservato per rollback, senza introdurre ora un manifesto di confronto.

### B6 - Filtro istituti non definito senza JavaScript

Problema:

Il filtro deve essere utile senza introdurre fetch client o rendere il contenuto inaccessibile senza JavaScript.

Decisione:

- l'HTML contiene la vista completa Tutti;
- JavaScript filtra elementi gia presenti;
- nessuna chiamata Notion dal browser;
- senza JavaScript la vista completa resta leggibile;
- quando i contenuti crescono, si usano le pagine archivio.

### B7 - Minimalist Hero non e adottabile nella forma attuale

Problemi verificati:

- utility Tailwind non generate;
- token `background` e `foreground` assenti;
- header e footer duplicati;
- hero alta un intero viewport;
- testo principale privo di H1 corretto;
- menu senza comportamento;
- giallo fuori palette;
- intera hero client tramite Framer Motion;
- provenienza e licenza da verificare.

Decisione:

Il file resta intatto come studio non approvato e non deve essere importato. Il futuro piano decidera se riprendere solo la composizione o rimuovere file e dipendenze.

## 4. Miglioramenti consigliati

### M1 - Budget JavaScript misurabile

Recepito: baseline canonica provvisoria ratificata sul checkout pulito `e853698`, coincidente con il sito online: JavaScript 111.657 B gzip e CSS 5.580 B gzip. Il limite di 15 KB gzip aggiuntivi diventera vincolante dopo aver ristretto le sorgenti Tailwind ad `app/` e `components/` e rimisurato il primo commit GitHub contenente la correzione. La documentazione non dovra piu generare utility CSS.

### M2 - Budget CSS troppo largo

Recepito: obiettivo ridotto da 40 KB a 15 KB gzip.

### M3 - Requisiti WCAG 2.2 incompleti

Recepito:

- target minimo 24 x 24 CSS px, con obiettivo 44 x 44;
- focus non oscurato dall'header sticky;
- aiuto ed email in posizione coerente.

### M4 - Identificatori di rotta fragili

Recepito:

- identificatore generato automaticamente da data di creazione e suffisso dell'ID pagina Notion;
- indipendente dal titolo e stabile senza scrivere in Notion;
- univoco per costruzione, con controllo di unicita come rete di sicurezza;
- nessun campo editoriale o override manuale nella prima versione.

### M5 - Fotografie e identita community

Recepito parzialmente.

Le fotografie autentiche migliorano il progetto, ma non sono considerate un blocco assoluto. Senza fotografie il design deve usare marchio, campiture, ritagli grafici e parallax in modo sostanzialmente diverso dal sito attuale. Restano escluse immagini stock generiche e immagini di minori senza gestione dei consensi.

### M6 - Risorse e Documenti incoerenti

Recepito: nome pubblico e rotta uniformati su `Risorse` e `/risorse/`. I due PDF approvati restano ai rispettivi URL stabili sotto `/documenti/`; la sostituzione del regolamento corretto avverra allo stesso indirizzo.

### M7 - ICS e fuso orario

Recepito:

- niente pagina appuntamento nella prima versione;
- file ICS in UTC oppure con `VTIMEZONE` per `Europe/Rome`;
- nessuna esportazione delle bozze.

### M8 - Sitemap dinamica

Recepito nello spike B2. La scelta dipende dall'export vinext effettivamente funzionante.

### M9 - Drizzle e binding starter

Registrato, non modificato. La Fase 1 verifichera se le dipendenze sono inutilizzate. `drizzle.config.ts` resta intatto finche non esiste un'indicazione esplicita.

### M10 - Immagine Notion scaduta

Recepito:

- un tentativo di rinnovo URL;
- fallback del brand se la copertina non e disponibile;
- avviso nei log;
- fallimento soltanto se il file e il contenuto indispensabile.

### M11 - Pubblicazione IONOS non atomica

Recepito:

- asset nuovi prima;
- HTML, sitemap e indici dopo;
- vecchi asset hashati non cancellati nella stessa sessione;
- pacchetto precedente conservato per rollback.

### M12 - Tecnica del parallax

Recepito: CSS scroll-driven come prima scelta, fallback statico e nessuna libreria senza motivazione e misurazione.

### M13 - Parallelismo prematuro nella Fase 2

Recepito:

- Fase 2a: una sola persona estrae e compone le sette sezioni;
- Fase 2b: lavoro parallelo dopo il congelamento dei contratti.

## 5. Preferenze del revisore

### P1 - Ridurre la home da sette a cinque sezioni

Non recepito come regola. Le sette sezioni restano l'architettura obiettivo, ma le fasce dinamiche devono adattarsi agli stati vuoti e non fingere contenuti. La struttura puo essere visualmente compatta quando Agenda o Comunicazioni sono vuote.

### P2 - Eliminare la navigazione mobile inferiore

Recepito per la prima versione. Sara rivalutata soltanto se test d'uso mostrano un problema reale.

### P3 - Usare soltanto DM Sans

Recepito come comportamento predefinito. Un secondo font richiede una necessita visuale dimostrata.

### P4 - Portare il modello dati prima del design

Recepito in parte: formato normalizzato e fixture realistiche vengono definiti nelle Fondazioni, prima di progettare Comunicazioni e Agenda. L'integrazione Notion completa resta successiva al redesign statico.

## 6. Semplificazioni adottate

- niente pagina di dettaglio appuntamento nella prima versione;
- niente ricerca FAQ finche le domande restano poche;
- dati strutturati `Event` soltanto nella prima versione;
- un solo formato JSON normalizzato per fonte locale e Notion;
- navigazione mobile inferiore esclusa inizialmente;
- pubblicazione manuale mantenuta come fallback, non come flusso ordinario.

## 7. Divisione iniziale del lavoro

### Codex

- design system e token;
- `styles/` e `app/globals.css`;
- componenti visuali in `components/home/` e `components/ui/`;
- composizione di `app/page.tsx`;
- componenti di contenuto dopo il congelamento dei tipi.

### Claude

- tipi, schema e repository;
- trasformazione Notion;
- export, metadata e deploy;
- layout e rotte metadata;
- test e verifiche.

### Regola comune

I contratti vengono prima del codice. Tipi, formato JSON e navigazione sono scritti da un solo proprietario, committati e congelati. `PROJECT_MEMORY.md` e `app/page.tsx` hanno un proprietario unico per volta.

## 8. Seconda revisione

La seconda lettura indipendente ha confermato B4, budget e parallax, e ha individuato undici punti residui. Sono stati tutti risolti nella specifica senza modificare il codice applicativo.

### C1 - Identificatore stabile senza stato persistente

Risolto con un identificatore deterministico composto da data di creazione e suffisso dell'ID pagina Notion. Non dipende dal titolo, non richiede scrittura in Notion e non necessita di un manifesto degli URL precedenti.

### C2 - Albero delle rotte e footer

Risolto: nessuna pagina di dettaglio per gli appuntamenti, pagina pubblica `Risorse` su `/risorse/` e voce footer coerente.

### C3 - Sitemap appuntamenti

Risolto: la sitemap include soltanto `/appuntamenti/`, non i singoli eventi privi di URL.

### D1 - Link e notifica degli errori

Risolto: URL malformati o con protocolli non ammessi bloccano; URL validi ma temporaneamente irraggiungibili producono un avviso. Un fallimento bloccante invia un rapporto a `info@comitatogenitorirescaldina.it`, oltre a registrarlo nell'esecuzione GitHub Actions.

### D2 - Duplicati

Risolto per costruzione tramite l'identificatore basato sull'ID pagina. Il controllo di unicita resta una rete di sicurezza tecnica.

### D3 - URL dei PDF

Risolto: la pagina e `/risorse/`, mentre i due PDF approvati restano ai rispettivi URL pubblici sotto `/documenti/`.

### N1 - Due remote

Decisione: GitHub e la fonte canonica della pubblicazione; il push sul ramo predefinito e parte della consegna. `git.chatgpt-team.site` resta per collaborazione e backup. Ogni deploy registra lo SHA pubblicato.

### N2 - Memoria del controllo Notion

Decisione: il confronto usa un marcatore dell'ultimo deploy riuscito, conservato su IONOS fuori dal document root e aggiornato solo dopo le verifiche pubbliche. Se lo stato e assente o incerto, si esegue una build completa.

### N3 - Ambito delle credenziali SFTP

Esito: creato e verificato un utente dedicato, solo SFTP, assegnato nel pannello IONOS a `/public`. La sessione presenta tale directory come radice virtuale `/`; il document root e `/static`, mentre `/.spike` e `/.deploy-state` restano esterne al sito pubblico.

### N4 - Destinazione dello spike SFTP

Esito: `/.spike` e stata scritta, riletta, verificata via HTTP con `curl --path-as-is` e rimossa da GitHub Actions. Tutte le sonde dirette e di attraversamento hanno restituito stato non 200 e nessun corpo conteneva il canary.

## 9. Prossimo passo

Prima dell'implementazione completa:

1. approvare la specifica revisionata;
2. eseguire lo spike tecnico Fase 0.5;
3. registrare l'esito su export statico e collegamento GitHub Actions/IONOS;
4. preparare il piano di implementazione;
5. iniziare dai contratti e dalle fixture realistiche;
6. procedere con il redesign statico senza Notion;
7. collegare Notion e automazione dopo la validazione del design.

Nessun codice applicativo e stato modificato durante audit e recepimento.
