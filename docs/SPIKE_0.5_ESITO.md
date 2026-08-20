# Esito della Fase 0.5 - Spike tecnico

- Progetto: Comitato Genitori Rescaldina
- Data: 20 agosto 2026
- Piano di riferimento: `SPIKE_0.5_PIANO.md`
- Branch di lavoro: `spike/export-0.5`, da eliminare
- Stato: blocchi A, B, C e D conclusi. Baseline canonica provvisoria ratificata; budget incrementale non ancora vincolante.
- Albero misurato: `e853698` piu le modifiche documentali non committate. Nessun file di codice modificato in modo permanente.

## 1. Decisione

**Si mantiene `scripts/export-static.mjs` e si popola il suo array `pages` con le rotte ricavate dai dati validati.** L'export nativo `output: "export"` funziona ma non copre due cose che il progetto usa gia oggi.

La decisione non e una preferenza: deriva da A4 e da A6.

## 2. Blocco A - Esportazione statica

| # | Prova | Esito |
| --- | --- | --- |
| A1 | `output: "export"` con vinext, Sites e Cloudflare | **funziona.** Build completata, tre rotte pre-renderizzate, nessun conflitto con worker o binding |
| A2 | Isolamento del conflitto con D1/R2 | **non necessario.** A1 non ha prodotto conflitti |
| A3 | Rotte dinamiche con `generateStaticParams` | **funziona.** Tre fixture, tre file HTML distinti |
| A4 | Sitemap generata da `app/sitemap.ts` | **fallisce.** La rotta risponde correttamente al server, ma il file **non viene scritto nel pacchetto** |
| A5 | Metadata per rotta | **funziona.** `title`, `canonical` e `og:url` corretti e diversi per ciascun identificatore |
| A6 | Nessuna regressione sul pacchetto | **fallisce.** Vedi sotto |

### A4 in dettaglio

`app/sitemap.ts` viene servito dal server di produzione con `Content-Type: application/xml` e contenuto corretto, ma `output: "export"` non lo materializza: nel pacchetto compare soltanto il file statico copiato da `public/`. Una sitemap che deve elencare le comunicazioni pubblicate non puo quindi passare dall'export nativo.

Lo stesso vale per qualunque altra rotta metadata generata a runtime.

### A6 in dettaglio

Quello che l'export nativo **non** produce e che il pacchetto attuale invece ha:

- `.htaccess` di radice e `_next/static/.htaccess`: assenti. Sono generati dallo script e portano compressione, cache, HSTS ed `ErrorDocument`;
- `privacy/index.html`: assente. L'export nativo scrive `privacy.html` **piatto**, mentre l'URL canonico dichiarato e `/privacy/` con la barra finale. Su Apache quella forma non risponde;
- artefatti gia rimossi dal nostro script: `_headers`, `vinext-client-entry-manifest.json` e `.vite/manifest.json` **tornano** nel pacchetto;
- cinque file `.rsc` vengono pubblicati insieme all'HTML.

### Il tentativo con `trailingSlash`

`trailingSlash: true` sembrava la soluzione alla forma piatta dei file. **Peggiora la situazione**: la rotta `/privacy` passa da `Static` a `Unknown` e viene **saltata** dal pre-rendering. La build riesce lo stesso e non segnala errori, quindi il pacchetto uscirebbe senza la pagina privacy senza che nessuno se ne accorga. Da non usare.

### Prova della strada scelta

Estendendo l'array `pages` dello script esistente con le tre rotte fixture e con `/sitemap.xml`, il pacchetto prodotto contiene:

```text
dist/static/index.html
dist/static/privacy/index.html
dist/static/404.html
dist/static/comunicazioni/2026-08-20-aa11bb/index.html
dist/static/comunicazioni/2026-08-19-cc22dd/index.html
dist/static/comunicazioni/2026-08-18-ee33ff/index.html
dist/static/sitemap.xml          <- generata da app/sitemap.ts
dist/static/.htaccess
dist/static/_next/static/.htaccess
```

Nessun file `.rsc`, nessun `_headers`, nessun `.vite/manifest.json`.

Verificato servendo il pacchetto con Apache 2.4.67 e il `.htaccess` reale, senza il blocco `mod_rewrite` che pretende HTTPS e dominio:

```text
/                                      200
/privacy/                              200
/comunicazioni/2026-08-20-aa11bb/      200   <title>Fixture di prova uno</title>
/sitemap.xml                           200
/non-esiste                            404
```

### Conseguenze per le Fasi 3-5

- La Fase 3 deve produrre la lista delle rotte **dai contenuti validati** e passarla allo script. E il punto in cui il repository dei contenuti e l'esportazione si incontrano.
- La sitemap resta una rotta applicativa: si genera con `app/sitemap.ts` e si cattura via `pages`. `public/sitemap.xml` va rimosso quando arriva quella generata, altrimenti vincono i file statici.
- Il file `404.html` continua a essere catturato accettando lo stato 404, come gia avviene.
- Non serve toccare `next.config.ts`: resta senza `output`.

## 3. Blocco D - Baseline

### Metodo

Una baseline che nasce da un albero modificato a mano non e una baseline: non e ricostruibile da nessuno. La prima misura di questo spike era stata ottenuta spostando temporaneamente `components/` e `lib/`, ed e stata scartata.

Le misure valide sono due, ottenute cosi:

- **misura 1**: build dell'albero di lavoro esattamente com'e, senza toccare nulla;
- **misura 2**: build di un checkout pulito del commit `e853698` in un worktree separato, con `node_modules` collegato. `components/` e `lib/` non sono tracciati, quindi in quel checkout non esistono.

La misura 2 e ricostruibile da chiunque abbia il commit. La misura 1 no.

### Le due misure

| Voce | 1. albero di lavoro | 2. checkout `e853698` | differenza |
| --- | --- | --- | --- |
| JavaScript grezzo | 369.577 B | 369.575 B | trascurabile |
| JavaScript gzip | 111.661 B | **111.657 B** | trascurabile |
| CSS grezzo | 29.989 B | **22.272 B** | +7.717 B |
| CSS gzip | 7.108 B | **5.580 B** | +1.528 B |
| `index.html` gzip | 12.109 B | 12.106 B | trascurabile |

Pacchetto: 25 file, 1,0 MB in entrambi i casi. Il JavaScript non cambia, perche il prototipo non e importato da nessuna pagina.

Conferma indipendente: il CSS servito oggi dal dominio pubblico pesa **22.272 byte**, esattamente la misura 2. Il sito online corrisponde a un checkout pulito di `e853698`.

### Perche il CSS cambia: due cause, non una

Il prototipo non e l'unica. Scomponendo:

| Stato | CSS grezzo | CSS gzip |
| --- | --- | --- |
| `e853698` pulito | 22.272 B | 5.580 B |
| piu i documenti V2 non committati | 24.126 B | 5.929 B |
| piu il prototipo, cioe l'albero attuale | 29.989 B | 7.108 B |

I **documenti Markdown** aggiungono da soli 1.854 byte grezzi. Tailwind 4 analizza i file sorgente per stringhe che somigliano a classi, e non distingue il codice dalla prosa: `docs/AUDIT_SPECIFICA_V2_2026-08-20.md` e `docs/SPIKE_0.5_ESITO.md` **nominano** `h-screen`, `bg-yellow-400` e `text-9xl` per spiegare perche il prototipo non va bene, e Tailwind le genera. Verificato: tutte e tre compaiono nel foglio di stile costruito da un albero che **non contiene il prototipo**.

Il documento che critica il prototipo sta quindi spedendo ai visitatori il CSS del prototipo.

### Baseline canonica provvisoria ratificata

**Misura 2, il checkout pulito di `e853698`: JavaScript 111.657 B gzip, CSS 5.580 B gzip.**

Questa misura e ratificata come baseline canonica provvisoria perche e riproducibile e coincide con il sito online. Non rende ancora vincolante il budget incrementale della V2.

Motivi:

- e l'unico stato ricostruibile da un identificatore preciso;
- coincide con quello che il dominio serve davvero;
- non incorpora un prototipo non approvato ne documenti ancora in revisione.

Due condizioni prima che il budget "non piu di 15 KB gzip aggiuntivi" diventi vincolante:

1. **Delimitare le sorgenti di Tailwind** ad `app/` e `components/`, disabilitando prima il rilevamento automatico, cosi la prosa non puo piu generare utility. Finche non e fatto, ogni documento nuovo sposta la baseline e il budget misura anche cio che scriviamo, non solo cio che costruiamo. Con Tailwind 4.2.1 la modifica dovra usare `source(none)` sull'import e dichiarazioni `@source` esplicite; la sintassi e i percorsi effettivi vanno verificati con una build.
2. **Ripuntare la baseline** al primo commit del repository GitHub che contiene quella delimitazione, quando il repository esistera. Da quel momento la baseline ha uno SHA verificabile, come richiesto dal piano.

### Chiusura delle condizioni in Fase 1

Entrambe le condizioni sono state chiuse dal commit `cdddb3d`. `app/globals.css` usa `source(none)` e dichiara come sorgenti soltanto `app/` e `components/`; un test strutturale impedisce di perdere la delimitazione. Ricostruita con Node 22.23.1 e misurata tramite `scripts/measure-assets.mjs`, la build pulita del commit misura JavaScript 111.644 B gzip e CSS 5.318 B gzip. Lo script comprime separatamente ogni asset con `zlib` a livello 9 e somma i risultati in ordine stabile. Per il JavaScript si ammette una tolleranza tecnica di 32 B per identificatori e nomi hash generati dalla build. Questa e la baseline canonica vincolante della V2.

Se il prototipo venisse committato nella forma attuale, la baseline partirebbe con circa 1,2 KB gzip gia spesi: **poco meno di un decimo del budget della V2, per codice che nessuna pagina usa**. Non e una ragione per rimuoverlo adesso, ma e una ragione per non committarlo cosi.

### Tempi

`npm run build` 4,63 s, esportazione 1,42 s, totale `build:static` circa 6,0 s in locale. Suite: 14 test, verdi.

## 4. Blocchi B e C

### Blocco B - GitHub Actions

Creato il repository GitHub privato `mofocm/comitato-genitori-rescaldina` e aggiunto il workflow manuale di build. L'esecuzione `32409310096`, sul commit `0aa6e083e9006f3c9676cc1829813840077add0f`, ha concluso con successo lint, 14 test su 14, `build:static`, controlli sugli artefatti e caricamento del pacchetto. Misure CI: JavaScript 110.747 B gzip, CSS 5.569 B gzip, 25 file.

### Blocco C - SFTP isolato

Creato un account dedicato, solo SFTP, assegnato nel pannello IONOS a `/public`. Nella sessione SFTP la directory assegnata viene presentata come radice virtuale:

```text
pwd
Remote working directory: /

ls -la
.
..
static
```

La radice non espone directory esterne, altri domini o directory di sistema. `/static` e il document root; `/.spike` e `/.deploy-state` sono directory sorelle esterne al sito pubblico.

Il workflow manuale `Spike 0.6 - SFTP isolato` usa permessi GitHub minimi, segreti del repository, chiave pubblica IONOS fissata tramite impronta ED25519 e un file `netrc` temporaneo con permessi `0600`, cosi la password non compare negli argomenti di `curl`. L'esecuzione finale `32413736293`, sul commit `353dee9a3d686a34484b0906443e6a3cd5af4b6f`, ha:

1. scritto e riletto un canary in `/.spike/`;
2. scritto e riletto un marcatore JSON finto in `/.deploy-state/`;
3. interrogato dodici percorsi HTTP diretti, relativi e codificati con `curl --path-as-is`;
4. verificato per ogni risposta sia lo stato non 200 sia l'assenza del canary nel corpo;
5. rimosso sempre file e directory di prova con uno step `always()`.

Una verifica locale indipendente ha osservato `404` sul percorso diretto e `400` sui cinque tentativi di attraversamento di `/.spike`, senza esposizione del canary. Il run finale ha confermato la stessa proprieta anche per `/.deploy-state/` e si e concluso con tutti i passaggi verdi.

## 5. Stato del repository al termine dei blocchi A e D

Tutte le modifiche di prova sono state annullate. `git diff` fra l'albero e `e853698` limitato ad `app/`, `scripts/`, `next.config.ts` e `public/` e **vuoto**. Lint pulito, 14 test su 14.

Restano non committati gli esperimenti in `components/` e `lib/`, le modifiche a `package.json` e `package-lock.json`, `PROJECT_MEMORY.md`, `docs/HANDOFF_CLAUDE_CODE.md` e `drizzle.config.ts`. I quattro documenti della V2 sono invece versionati separatamente senza includere tali modifiche.

Il branch `spike/export-0.5` non contiene commit e va eliminato dopo la lettura di questo documento.
