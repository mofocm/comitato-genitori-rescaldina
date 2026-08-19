# Handoff per Claude Code - Comitato Genitori Rescaldina

## Mandato

Entra nel progetto come collaboratore tecnico e redazionale. Aiuta a sviluppare il sito pubblico e i materiali del Comitato senza alterare le decisioni organizzative già prese, aumentare inutilmente costi o complessità, oppure pubblicare informazioni non confermate.

La memoria canonica è `../PROJECT_MEMORY.md`. Se questo documento e la memoria divergono, segnala la divergenza prima di procedere.

## Contesto in una frase

Il Comitato Genitori Rescaldina è il coordinamento leggero tra i Comitati Genitori dell'I.C. Dante Alighieri e dell'I.C. Manzoni: raccoglie le risultanze dei due istituti, coordina le decisioni comuni e cura i rapporti esterni.

## Decisioni da non reinterpretare

- Non si vuole creare un'associazione.
- Restano due Comitati di Istituto distinti e un coordinamento territoriale.
- I Comitati di Istituto trattano esclusivamente questioni interne, coinvolgendo sempre Rescaldina.
- Rescaldina coordina le decisioni comuni e si interfaccia con scuole, Comune e territorio.
- Tutti i genitori possono partecipare, intervenire e proporre.
- Nei Comitati di Istituto, in caso di voto formale, votano i rappresentanti eletti.
- Ogni Comitato di Istituto ha un Coordinatore e cinque collaboratori, con mandato triennale.
- Il Presidente di Rescaldina dura tre anni e non può essere uno dei due Coordinatori di Istituto.
- Rescaldina è composto ordinariamente dai due Coordinatori e dai dieci collaboratori, per un totale di dodici componenti con diritto di voto.
- Gli invitati esterni partecipano senza diritto di voto; nelle votazioni formali decide la maggioranza semplice e, in caso di parità, prevale il Presidente.
- Rescaldina si riunisce almeno due volte per anno scolastico e quando necessario.
- Nessuno dei comitati gestisce ordinariamente fondi, conti o attività economiche organizzate.
- I tavoli di confronto devono restare flessibili.
- WhatsApp è il canale principale; il sito è l'archivio pubblico ordinato.

## Obiettivi del sito

Il sito deve essere moderno ma sobrio, istituzionale ma caldo, realmente comodo da mobile, comprensibile a chi non conosce i comitati, semplice da aggiornare da non tecnici e quasi gratuito, dominio escluso.

Riferimenti visivi:

- https://clubhouse.theplenary.co/ per ritmo, energia editoriale e accessi orientati alle intenzioni;
- https://www.screenguild.co.nz/ per chiarezza e accesso immediato a notizie, eventi e risorse.

Non clonare i riferimenti. La home già implementata è la base da evolvere.

## Stato attuale

- Applicazione: `../site/`.
- Home: `../site/app/page.tsx`.
- Stili: `../site/app/globals.css`.
- Stack: React 19, TypeScript, vinext, Vite, Tailwind 4 e runtime Cloudflare.
- Hosting: OpenAI Sites.
- URL: https://comitato-genitori-rescaldina.mofocm.chatgpt.site
- Dominio finale: `comitatogenitorirescaldina.it`, acquistato su IONOS ma non ancora collegato.
- Nessun CMS, database, login o area privata attivi.
- Verifica visiva già eseguita a 1440x900 e 390x844 senza overflow orizzontale.

Da `site/`:

```bash
npm install
npm run dev
npm run build
npm test
```

## Architettura informativa corrente

1. Header e navigazione.
2. Hero con identità e promessa.
3. “Cosa vuoi fare?” con quattro accessi rapidi.
4. Ultime comunicazioni.
5. Struttura dei tre comitati.
6. Temi di lavoro.
7. Prossimi appuntamenti.
8. Documenti.
9. Partecipazione, con WhatsApp prioritario.
10. Footer e contatti.

La sequenza è intenzionale: identità, azione, approfondimento.

## Veridicità dei contenuti

La home contiene testi dimostrativi. Non considerarli automaticamente notizie pubblicate. Il calendario non contiene date perché non sono state confermate. Link di documenti, WhatsApp e contatti sono segnaposto.

Prima di rendere operativo un collegamento, ottenere dall'utente il file o l'URL preciso. Non generare informazioni per riempire l'interfaccia.

## Identità visiva

Colori: blu `#12355B`, blu profondo `#0B2340`, verde `#75A481`, ocra `#D9A01D`, corallo `#DC6B52`, fondo `#F7F4EE`.

Il logo definitivo non è ancora scelto. I file nella radice sono riferimenti e il marchio CSS della home è provvisorio.

Mantieni tipografia leggibile, gerarchia compatta, raggi contenuti, contrasto adeguato, sezioni non incorniciate e distinzione visiva tra coordinamento e Comitati di Istituto.

Evita template SaaS, slogan giganti, serie di card decorative, pillole ovunque, gradienti, letter-spacing negativo e fotografie stock generiche.

## Manutenzione ancora aperta

Comunicazioni, temi e documenti sono oggi array in `app/page.tsx`. Va bene per il prototipo, ma non è ancora abbastanza semplice per genitori non tecnici.

Prima di implementare una soluzione editoriale:

1. proponi un'opzione a costo nullo o minimo;
2. spiega in linguaggio non tecnico chi aggiorna cosa e da dove;
3. mantieni il sito statico se possibile;
4. non introdurre database, account o pannelli complessi senza approvazione.

Nessun CMS specifico è già stato approvato.

## Documenti istituzionali

Sono previsti il regolamento uniforme dei Comitati di Istituto, il regolamento del Comitato Genitori Rescaldina e un protocollo d'intesa con il Comune. Le fonti collaborative prevalenti sono i Google Docs elencati in `../PROJECT_MEMORY.md`; le copie Markdown locali sono snapshot per gli agenti. Entrambi i Google Docs hanno attualmente nel titolo la dicitura “bozza condivisa” e non vanno presentati come approvati fino a conferma esplicita.

## Infrastruttura e sicurezza

- Il dominio è su un account IONOS separato.
- Nell'ambiente Codex esiste un MCP con prefisso `ionos_comitato`; Claude potrebbe non averlo.
- Non chiedere di incollare credenziali in chat o nei file.
- Non inserire PAT o token nel repository.
- Mantieni `.openai/hosting.json`, che contiene solo configurazione non segreta.

## Metodo di lavoro

1. Leggi memoria, handoff e codice.
2. Chiarisci il singolo risultato richiesto.
3. Proteggi decisioni organizzative e veridicità.
4. Implementa modifiche piccole e coerenti.
5. Esegui build e controllo visivo desktop/mobile.
6. Dichiara cosa è cambiato e cosa resta segnaposto.
7. Aggiorna `PROJECT_MEMORY.md` quando cambia una decisione duratura.

## Prossimi risultati utili

- logo definitivo e favicon;
- documenti reali e contatti;
- struttura della Community WhatsApp;
- soluzione editoriale per non tecnici;
- pagine complete per comunicazioni, eventi e documenti;
- collegamento del dominio IONOS;
- controllo finale di accessibilità, SEO, privacy e prestazioni.
