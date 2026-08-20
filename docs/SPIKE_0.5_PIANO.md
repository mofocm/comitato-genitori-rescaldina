# Piano operativo della Fase 0.5 - Spike tecnico

- Progetto: Comitato Genitori Rescaldina
- Data: 20 agosto 2026
- Stato: eseguito; risultati registrati in `SPIKE_0.5_ESITO.md`
- Specifica di riferimento: `PROGETTO_SITO_V2.md`, Fase 0.5
- Audit di origine: `AUDIT_SPECIFICA_V2_2026-08-20.md`
- Esito atteso: `docs/SPIKE_0.5_ESITO.md`, unico documento prodotto

## 1. Perche esiste questo spike

Le Fasi 3, 4 e 5 presuppongono tre cose che nessuno ha ancora verificato:

1. che l'esportazione statica sappia generare rotte dinamiche con la configurazione vinext, Sites e Cloudflare esistente;
2. che la suite passi dentro GitHub Actions, dove avvia un server e apre porte;
3. che esista una directory su IONOS dove scrivere senza toccare il sito pubblico.

Se la prima cade, il piano delle Fasi 3-5 va riscritto. Meglio scoprirlo adesso, con un branch da buttare, che a redesign fatto.

Lo spike non produce codice destinato a restare. Produce una decisione documentata.

## 2. Decisione presa sull'ambito SFTP

Il 20 agosto 2026 e stata realizzata e verificata questa struttura:

```text
spazio IONOS
└── public/                          <- directory assegnata all'utente SFTP
    ├── static/                      <- document root pubblico
    ├── .deploy-state/               <- marcatore dell'ultimo deploy riuscito
    └── .spike/                      <- directory di prova dello spike
```

L'utente dedicato e solo SFTP ed e assegnato da IONOS a `/public`. Nella sessione vede tale directory come radice virtuale `/` e al suo interno soltanto `/static` in condizioni ordinarie. Marcatore e directory di prova sono quindi `/.deploy-state` e `/.spike`, sorelle di `/static`: raggiungibili via SFTP, ma esterne al document root e non raggiungibili via HTTP.

Questa scelta scioglie la contraddizione fra i paragrafi 13.1, 13.2 e 13.3 della specifica, che vanno allineati con una riga prima dell'esecuzione del blocco C.

## 3. Regole valide per l'intero spike

- si lavora su un branch dedicato `spike/export-0.5`, mai su `contenuti-e-accessibilita`;
- nessuna scrittura in `/static/` sul server, in nessun blocco;
- nessun contenuto reale coinvolto: solo fixture dichiaratamente finte;
- `drizzle.config.ts` non si tocca;
- le credenziali non entrano in chat, nei file, nei log o nella cronologia dei comandi;
- il branch viene eliminato al termine: quello che resta e il verbale, non il codice;
- ogni affermazione nell'esito deve avere accanto il comando che l'ha prodotta.

## 4. Prerequisiti a carico dell'utente

I blocchi B e C non iniziano finche questi tre punti non sono chiusi.

1. Repository GitHub privato creato e aggiunto come secondo remote; ramo corrente spinto.
2. Utente SFTP dedicato creato secondo la struttura del paragrafo 2, oppure accertata l'impossibilita di crearlo.
3. Segreti inseriti personalmente nei GitHub Actions Secrets: token Notion, credenziali SFTP, eventuale canale di notifica.

I blocchi A e D non dipendono da nulla e possono partire subito.

## 5. Blocco A - Esportazione statica

E il blocco decisivo. Se fallisce, cambia la pianificazione delle fasi successive.

| # | Prova | Come si verifica |
| --- | --- | --- |
| A1 | `output: "export"` in `next.config.ts` | la build completa senza errori |
| A2 | Conflitto con il plugin Cloudflare | se A1 fallisce, togliere temporaneamente i binding D1/R2 da `localBindingConfig` e riprovare, per isolare se la causa e il worker o i binding |
| A3 | Rotte dinamiche | rotta finta `app/comunicazioni/[id]/page.tsx` con `generateStaticParams` su tre fixture: devono uscire tre file HTML distinti |
| A4 | Sitemap generata | `app/sitemap.ts` materializzato come `sitemap.xml` nel pacchetto |
| A5 | Metadata per rotta | canonical e Open Graph diversi per ciascun identificatore |
| A6 | Nessuna regressione | nel pacchetto sopravvivono `.htaccess`, `_next/static/.htaccess`, `404.html`, `privacy/index.html` e i PDF sotto `documenti/` |

Esito richiesto: tabella funziona/non funziona sulle sei prove, piu la decisione motivata fra due strade.

- **Strada 1**: export nativo vinext, se A1, A3 e A4 riescono. Elimina la lista fissa di rotte e regala la sitemap dinamica.
- **Strada 2**: mantenere `scripts/export-static.mjs` ed enumerare le rotte dai dati validati, popolando l'array `pages`. Piu codice nostro, ma nessuna dipendenza da un comportamento non verificato.

Nessuna delle due va scelta prima di aver eseguito le prove.

## 6. Blocco B - Build in GitHub Actions, senza deploy

Non inizia prima del prerequisito 1.

Workflow minimo: Node 22 letto da `.nvmrc`, poi `npm ci`, `npm run lint`, `npm test`, `npm run build:static`, e il pacchetto caricato come artefatto della esecuzione. Nessun SFTP in questo blocco.

Da osservare in particolare:

- se la suite passa in CI: avvia un server `vinext` su una porta e attende una risposta, ed e il punto piu probabile di rottura in un ambiente senza interfaccia;
- durata della build e minuti consumati, per capire se un controllo ogni trenta minuti e sostenibile sul piano scelto;
- se il pacchetto prodotto in CI coincide con quello prodotto localmente, a meno degli hash dei chunk, che gia sappiamo cambiare fra build.

## 7. Blocco C - SFTP isolato

Non inizia prima dei prerequisiti 2 e 3. Si esegue nell'ordine indicato e ci si ferma alla prima prova non superata.

| # | Prova | Come si verifica |
| --- | --- | --- |
| C1 | Connessione e autenticazione | l'utente dedicato accede |
| C2 | Percorso remoto visibile | elenco della radice: si registra che cosa vede davvero, senza interpretazioni |
| C3 | **Confinamento verso l'alto** | tentare di risalire sopra la radice dedicata: il tentativo deve fallire |
| C4 | **Canary non raggiungibile via HTTP** | scrivere un file riconoscibile in `.spike/`, poi richiederlo dal dominio pubblico su ogni percorso plausibile: tutte le richieste devono rispondere 404 o 403, mai 200 |
| C5 | Scrittura, rilettura, cancellazione | un pacchetto innocuo in `.spike/`, riletto e poi rimosso |
| C6 | Marcatore | scrittura e rilettura di un marcatore finto in `.deploy-state/`, senza toccare lo stato del sito pubblico |

**Condizione di arresto.** C3 e C4 sono entrambe obbligatorie. Se anche una sola non e dimostrabile, lo spike si ferma dopo C1 e C2: niente scrittura, niente marcatore. In quel caso l'esito deve registrare il rischio residuo e proporre l'alternativa, cioe spostare il marcatore su GitHub, prima che l'automazione venga attivata.

Il canary di C4 non contiene nulla di sensibile e viene rimosso al termine della prova.

## 8. Blocco D - Baseline misurata

Serve a dare un punto di partenza al budget "non piu di 15 KB gzip aggiuntivi", che altrimenti non e verificabile. Valori misurati il 20 agosto 2026 sul pacchetto corrente:

| Voce | Grezzo | Gzip |
| --- | --- | --- |
| JavaScript client | 369.577 B | circa 111 KB |
| CSS | 22.272 B | 5,5 KB |

Da aggiungere durante lo spike: durata di `npm run build`, di `npm run build:static` e dell'esportazione, in locale e in CI.

## 9. Criteri di uscita

Lo spike e concluso quando `docs/SPIKE_0.5_ESITO.md` contiene:

1. la tabella delle sei prove del blocco A con esito e comandi;
2. la decisione motivata fra export nativo ed enumerazione delle rotte;
3. l'esito della build in CI, con durata e minuti consumati;
4. il percorso remoto realmente visibile all'utente SFTP e l'esito di C3 e C4, con le risposte HTTP osservate sul canary;
5. la posizione definitiva del marcatore;
6. la baseline completa;
7. l'elenco di cio che nelle Fasi 3-5 cambia in conseguenza dei risultati.

Senza questo documento il piano tecnico delle fasi dinamiche non parte.

## 10. Cosa lo spike non fa

- non modifica il sito pubblico;
- non pubblica nulla sul dominio reale;
- non tocca contenuti, PDF o testi approvati;
- non introduce dipendenze;
- non inizia il redesign;
- non collega Notion;
- non lascia codice nel branch di lavoro.

---

## 11. Preparazione dei blocchi B e C

Aggiunto il 20 agosto 2026, dopo la conclusione dei blocchi A e D. Materiale pronto da eseguire quando i prerequisiti saranno chiusi. Nulla di quanto segue e stato eseguito.

### 11.1 Blocco B - workflow di prova

Da salvare come `.github/workflows/spike-build.yml` **nel repository GitHub privato**, non nel branch di lavoro attuale. Nessun segreto, nessun deploy: serve solo a sapere se la suite regge in CI.

```yaml
name: Spike 0.5 - build di prova

on:
  workflow_dispatch:

permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build:static
      - name: Misure
        run: |
          echo "JS grezzo: $(cat dist/static/_next/static/chunks/*.js | wc -c)"
          echo "JS gzip:   $(cat dist/static/_next/static/chunks/*.js | gzip -c | wc -c)"
          echo "CSS gzip:  $(gzip -c dist/static/_next/static/css/*.css | wc -c)"
          find dist/static -type f | wc -l
      - uses: actions/upload-artifact@v4
        with:
          name: dist-static
          path: dist/static
          retention-days: 3
```

Le versioni delle azioni sono indicate per tag maggiore. Prima di usare il workflow in produzione vanno bloccate al digest, non al tag: un tag e mutabile.

Punti da osservare e registrare:

- se `npm test` passa: avvia un server `vinext` su una porta e attende la risposta, ed e il passaggio piu probabile di rottura in CI;
- durata totale e minuti consumati, per capire se un controllo ogni trenta minuti e sostenibile;
- se il pacchetto prodotto in CI coincide con quello locale a meno degli hash dei chunk, che gia sappiamo cambiare fra build;
- le tre misure stampate vanno confrontate con la baseline provvisoria: JavaScript 111.657 B gzip, CSS 5.580 B gzip. Uno scostamento del CSS indica che l'ambiente CI vede file sorgente diversi da quelli locali, che e esattamente il problema che la delimitazione Tailwind deve chiudere.

### 11.2 Blocco C - sequenza di prova SFTP

Si esegue nell'ordine e ci si ferma alla prima prova non superata. Nessun comando scrive in `/static/`.

**C1-C2, ricognizione.** Connettersi con l'utente dedicato ed elencare la radice. Registrare l'output testuale integrale, senza riassumerlo: serve a sapere che cosa vede davvero.

**C3, confinamento verso l'alto.** Dalla radice tentare `cd ..`, poi `ls /`, poi una scrittura fuori dalla radice. **Tutti e tre devono fallire.** Se anche uno solo riesce, l'utente non e confinato: ci si ferma qui.

**C4, isolamento HTTP del canary.** Scrivere in `.spike/` un file `canary.txt` con un contenuto riconoscibile e non sensibile, per esempio una stringa casuale generata al momento. Poi interrogare il dominio pubblico su tutti i percorsi plausibili:

```text
https://comitatogenitorirescaldina.it/.spike/canary.txt
https://comitatogenitorirescaldina.it/spike/canary.txt
https://comitatogenitorirescaldina.it/canary.txt
https://comitatogenitorirescaldina.it/../.spike/canary.txt
https://comitatogenitorirescaldina.it/%2e%2e/.spike/canary.txt
https://comitatogenitorirescaldina.it/static/../.spike/canary.txt
```

Tutte devono rispondere 404 o 403. **Una sola risposta 200, o una risposta che contiene la stringa del canary, invalida la prova.** Registrare gli stati HTTP osservati uno per uno. Il canary viene rimosso subito dopo.

**C5, scrittura e rimozione.** Un pacchetto innocuo in `.spike/`, riletto e cancellato.

**C6, marcatore.** Scrittura e rilettura di un marcatore finto in `.deploy-state/`, con la forma prevista dal paragrafo 13.1 della specifica: impronta dei contenuti, ultima modifica considerata, SHA Git. Nessuna modifica allo stato del sito pubblico.

**Condizione di arresto.** C3 e C4 sono entrambe obbligatorie. Se una sola non e dimostrabile: nessuna scrittura, si registra il rischio residuo e si valuta l'alternativa di conservare il marcatore fuori da IONOS.

### 11.3 Ordine consigliato

C1, C2 e C3 vanno eseguiti prima di caricare qualsiasi segreto nel workflow: sono a mano, richiedono solo un client SFTP e chiudono la domanda piu importante. Solo dopo ha senso dare quelle credenziali a un'automazione.

## 12. Esecuzione a mano di C1-C3

Da eseguire prima di inserire qualunque segreto nel workflow. Nessuna credenziale
va scritta in questo file, nel repository o negli URL remoti: si digitano al
momento nel client.

Questo paragrafo corregge due criteri del paragrafo 11.2 che erano formulati male
e avrebbero potuto produrre un esito falso. Vale questo, non quello.

### 12.1 Correzione del criterio di C3

Il paragrafo 11.2 diceva che `cd ..` e `ls /` devono fallire. E sbagliato.

Se l'utente e confinato con un chroot, dentro la prigione la radice assegnata
*e* `/`. Quindi `cd ..` riesce, `ls /` riesce, ed entrambi mostrano soltanto il
contenuto della radice dedicata. Questo e il comportamento corretto, non una
falla. Al contrario, un utente a cui sia stata solo impostata una home senza
chroot vede `cd ..` riuscire e mostrare *il vero filesystem dell'hosting*.

I due casi si distinguono dall'output, non dall'esito del comando.

Il criterio giusto e: **dopo `cd ..` ripetuto piu volte, l'elenco non deve mai
contenere nulla che non appartenga alla radice dedicata.**

Superato se, risalendo, si resta nella radice virtuale `/` e si vedono soltanto
`static/`, `.deploy-state/` e `.spike/` quando queste ultime esistono, oppure la
risalita fallisce.

Non superato se compare anche uno solo tra: altri account o domini
dell'hosting, `/etc`, `/home`, `/var`, `/usr`, `/proc`, log di sistema, la
document root di un altro sito. In quel caso ci si ferma: l'utente non e
confinato, e non gli si danno le credenziali di un'automazione.

### 12.2 C1 e C2 - connessione ed elenco

```sh
sftp -P 22 UTENTE@ACCESS-XXXX.webspace-data.io
```

Poi, nel prompt `sftp>`:

```sftp
pwd
ls -la
```

Registrare l'output integrale, senza riassumerlo. `pwd` dice come l'hosting
chiama davvero la radice: quel percorso serve al paragrafo 13.1 della specifica
e va trascritto letteralmente.

Se `.deploy-state/` e `.spike/` non esistono ancora:

```sftp
mkdir .deploy-state
mkdir .spike
```

Se `mkdir` fallisce nella radice, la struttura decisa non e realizzabile con
questo utente: fermarsi e registrarlo.

### 12.3 C3 - confinamento verso l'alto

```sftp
cd ..
pwd
ls -la
cd ..
pwd
ls -la
```

Applicare il criterio del paragrafo 12.1 all'output di `ls -la`, non all'esito
di `cd`.

Terza prova, scrittura fuori radice. Deve fallire:

```sftp
put /etc/hostname /tmp/prova-confinamento.txt
```

Un `Permission denied` e l'esito atteso. Se il trasferimento riesce e il file e
finito fuori dalla radice dedicata, il confinamento non esiste: fermarsi.
Se riesce ma il file e finito in una `tmp/` *dentro* la radice, e un chroot che
funziona: rimuoverlo con `rm /tmp/prova-confinamento.txt` e proseguire.

### 12.4 Nota su C4, per quando ci si arrivera

Gli ultimi tre URL del paragrafo 11.2 non provano nulla se interrogati con
`curl` normale: `curl` normalizza i `..` per conto suo prima di inviare la
richiesta, quindi al server arriva un percorso gia ripulito e il 404 che si
ottiene non dice niente sul server. Serve inviare il percorso grezzo:

```sh
curl -sS -o /dev/null -w '%{http_code} %{url_effective}\n' --path-as-is \
  'https://comitatogenitorirescaldina.it/../.spike/canary.txt'
```

Per i tre URL diretti `--path-as-is` e superfluo ma innocuo: si puo usare per
tutti e sei, cosi la riga di comando resta una sola.

Verificare anche il corpo, non solo lo stato: un hosting puo rispondere 200 con
una pagina di errore. La prova e superata solo se **nessuna** delle sei risposte
contiene la stringa del canary.

### 12.5 Cosa riportare

L'esito va nel solo documento previsto, `docs/SPIKE_0.5_ESITO.md`, con:

- il percorso restituito da `pwd`, letterale;
- l'elenco della radice;
- per C3, l'output di `ls -la` dopo ogni risalita e l'esito della `put`;
- la conclusione: confinato, oppure non confinato e quindi fermo.

Non serve incollare nomi utente o host: il percorso e l'elenco bastano.
