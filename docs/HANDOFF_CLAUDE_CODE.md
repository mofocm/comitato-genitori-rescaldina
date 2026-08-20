# Handoff per Claude Code - Comitato Genitori Rescaldina

## Prima di lavorare

Leggi `PROJECT_MEMORY.md`: è la memoria canonica. I due regolamenti approvati prevalgono su testi del sito, snapshot locali e interpretazioni degli agenti. Non modificare `drizzle.config.ts`: è un file locale non versionato e fuori scopo.

## Contesto

Il Comitato Genitori Rescaldina è il coordinamento leggero tra i Comitati Genitori dell'I.C. Dante Alighieri e dell'I.C. Manzoni. Non è un'associazione, non ha personalità giuridica autonoma, non gestisce ordinariamente fondi e non sostituisce scuola, Dirigenti o organi collegiali.

Regola redazionale da mantenere:

> I Comitati di Istituto esaminano le questioni interne e ne trasmettono le risultanze. Il Comitato Genitori Rescaldina assume le decisioni del Comitato, definisce la posizione comune dei genitori e cura i rapporti con scuole, Comune e territorio.

I due istituti non hanno Consigli di intersezione. Non reintrodurli.

## Stato pubblico

- Dominio canonico: https://comitatogenitorirescaldina.it/
- `http://` e `www` reindirizzano al dominio HTTPS canonico.
- Hosting: IONOS Hosting Plus, directory `/public/static`.
- Recapito: `info@comitatogenitorirescaldina.it`.
- Privacy: https://comitatogenitorirescaldina.it/privacy/ (sempre con la barra finale: senza, l'URL fa 301)
- Regolamento Rescaldina: https://comitatogenitorirescaldina.it/documenti/regolamento-comitato-genitori-rescaldina.pdf
- Regolamento di Istituto: https://comitatogenitorirescaldina.it/documenti/regolamento-comitato-genitori-istituto.pdf
- Community WhatsApp: non ancora attiva; il sito dice «prossimamente» e non deve contenere un link.
- Protocollo d'intesa: in lavorazione, non pubblicato come documento approvato.

Il titolare indicato nell'informativa è il Presidente pro tempore del Comitato Genitori Rescaldina. Il sito non usa moduli, profilazione o analytics e, al controllo del 20 agosto 2026, non impostava cookie.

## Repository e build

`site/` è l'unico repository Git. Stack: React 19, TypeScript, vinext e Vite. Richiede Node 22.13 o superiore; `.nvmrc` indica la versione prevista.

Comandi:

```bash
npm run lint
npm test
npm run build:static
```

`npm run build:static` produce il pacchetto da pubblicare in `dist/static`. La pubblicazione IONOS deve includere l'intera cartella: gli hash degli asset in `_next/static/` possono cambiare anche per una modifica testuale. Non caricare solo `index.html`.

Lo stesso script genera i due `.htaccess` (radice e `_next/static/`) con compressione, cache, HSTS e `ErrorDocument`. Non modificarli sul server: la ripubblicazione successiva li sovrascrive. Le pagine esportate sono quelle elencate nell'array `pages` dello script: una rotta nuova va aggiunta lì, altrimenti non finisce nel pacchetto.

Stato verificato il 20 agosto 2026: lint pulito, 14 test su 14, build ed esportazione verdi.

## Fondazioni V2 pronte per revisione

Branch GitHub: `v2/fondazioni`, basato su `github/main` al commit `c4a8334`.

Commit del branch:

- `cdddb3d` — sorgenti Tailwind limitate a `app/` e `components/`;
- `847fa6c` — baseline prestazionale vincolante;
- `346cd04` — configurazione canonica di sito, navigazione e istituti;
- `8ddd409` — tipi, validazione Zod, repository locale e fixture editoriali;
- `a87d49c` — token e componenti UI server accessibili.

Contratti congelati: `config/*.ts`, `content/types.ts`, `content/schemas.ts` e `content/repository.ts`. Prima di proporre modifiche, verificare l'impatto con chi lavora sui componenti. La prossima area assegnabile a Claude è l'adattatore Notion (`content/notion-repository.ts` e `content/transforms.ts`), ma va iniziata dopo la revisione e integrazione di questo branch. Non modificare `app/page.tsx` durante tale lavoro.

Verifica del branch dopo la revisione: lint e typecheck dedicato verdi, 28 test su 28, esportazione statica riuscita. Con i componenti UI presenti ma non ancora usati, `scripts/measure-assets.mjs` rileva CSS 5.895 B gzip e JavaScript 111.643 B gzip; la crescita CSS rispetto alla baseline è 577 B e resta ampiamente entro il budget V2.

## Redesign V2 pronto per revisione

Branch: `v2/home-redesign`, basato su `github/main` al commit `dba90c3`. Il lavoro è stato svolto in worktree isolato e non modifica il sito pubblico.

- `components/home/`: sette sezioni della home;
- `components/layout/`: header, footer, menu mobile e telaio delle pagine;
- `components/content/`: stati editoriali ed eventi;
- `styles/home.css` e `styles/layout.css`: composizione responsive e movimento CSS;
- `app/{comunicazioni,appuntamenti,comitato,risorse}/page.tsx`: destinazioni reali della navigazione;
- `scripts/export-static.mjs`: esporta tutte le nuove rotte.

Non modificare questi file durante il lavoro sull'adattatore Notion. Claudio può lavorare in `content/notion-repository.ts` e `content/transforms.ts`; il collegamento dei dati ai componenti avverrà dopo la revisione di entrambi i rami.

Verifica eseguita: lint e typecheck verdi, 33 test su 33, build statica riuscita. Browser reale a 390x844, 834x1112 e 1440x900: nessun overflow orizzontale, un solo `h1`, menu responsive corretto. Asset: CSS 8.057 B gzip, JavaScript 111.827 B gzip; incremento dalla baseline V2 rispettivamente 2.739 B e 183 B.

## Architettura e contenuti

File principali:

- `app/page.tsx`: composizione della home V2;
- `app/privacy/page.tsx`: informativa privacy;
- `app/globals.css`: ingresso degli stili;
- `components/layout/MobileMenu.tsx`: unico componente client interattivo;
- `scripts/export-static.mjs`: esportazione e configurazione Apache;
- `public/documenti/`: PDF approvati;
- `brand/`: sorgenti e strumenti del logo;
- `tests/rendered-html.test.mjs`: contratti di veridicità e struttura.

Le comunicazioni e il calendario sono volutamente vuoti finché non esistono contenuti reali. Non inventare notizie, date, recapiti, nomi o iniziative. I documenti approvati sono solo i due regolamenti; il protocollo resta in lavorazione.

## Design

Direzione: istituzionale, calda, editoriale e mobile-first. Riferimenti: The Plenary Clubhouse per il ritmo e Screen Guild New Zealand per la chiarezza. Non trasformare la home in una landing commerciale.

Palette: `#12355B`, `#0B2340`, `#75A481`, `#D9A01D`, `#DC6B52`, fondo `#F7F4EE`. Font: DM Sans self-hostato. Logo ufficiale: `brand/loghi/ridisegnato/`; `brand/loghi/tracciato/` è solo archivio e non va usato.

Vincoli: niente overflow orizzontale, niente testo corallo chiaro su fondo carta, navigazioni desktop/mobile generate dallo stesso array, `header` e `footer` fuori da `main`, nessun CMS o database senza decisione esplicita.

## Verifiche pubbliche

Il 20 agosto 2026 sono stati controllati viewport 390x844 e 1440x900, menu mobile, ancore, immagini, landmark, contrasto, canonical, Open Graph, HTTPS, `www`, cookie, PDF, robots e sitemap.

Lighthouse mobile finale: prestazioni 87, accessibilità 100, buone pratiche 100, SEO 100; FCP 2,1 s, LCP 3,3 s, CLS 0, TBT 200 ms. Nessun errore console nel controllo browser finale.

Il 20 agosto 2026 la revisione tecnica ha aggiunto compressione degli asset (448 KB → 139 KB), cache corretta, pagina 404 propria e HSTS. Il punteggio prestazioni non è stato rimisurato dopo la pubblicazione di queste modifiche.

## Lavoro aperto

1. Definire Community WhatsApp, amministratori e link.
2. Rendere comunicazioni, appuntamenti e documenti aggiornabili da non tecnici, mantenendo il sito statico.
3. Creare pagine dedicate quando arriveranno comunicazioni reali condivisibili su WhatsApp.
4. Finalizzare il protocollo d'intesa con il Comune.
5. Revisionare e unire il branch `contenuti-e-accessibilita` in `main` quando concordato.

Prima di consegnare modifiche: esegui lint, test, build statica e un controllo reale mobile/desktop. Aggiorna `PROJECT_MEMORY.md` per ogni decisione duratura.
