# Direzione visiva — decisa il 21 agosto 2026

Documento di consegna per chi implementa. Il riferimento eseguibile e
`docs/mockup/direzione-visiva.html`: si apre nel browser e si misura. Questo file
dice quello che una figura non puo dire.

La direzione precedente — sito come sportello pratico, con schede servizio su
mensa, iscrizioni, segreteria — **e stata scartata**, e con lei il ramo
`v2/home-redesign`. Non e un giudizio sul disegno: e che quelle schede
richiedono una riverifica due volte l'anno per ciascuna, e quel lavoro non ha
un responsabile. Meglio non costruirle che costruirle e lasciarle marcire.

## 1. Che cosa e questo sito

Una vetrina istituzionale del Comitato, non una piazza.

Il confronto quotidiano vive nella Community WhatsApp, che diventa canale
ufficiale anche per quello — nei gruppi *Famiglie* di ciascun istituto, mentre
*Annunci* resta riservato alle comunicazioni del Comitato. Il sito tiene cio che
in chat si perde: chi siete, i documenti, il calendario. E indica le due strade
per raggiungervi.

Detta cosi, la desertificazione smette di essere un rischio: un sito sembra
deserto solo se aveva promesso movimento.

## 2. Le quattro regole anti-deserto

Sono vincoli di progetto, non buone intenzioni. Sono la ragione per cui la
manutenzione ordinaria resta quasi nulla.

**Nessun blocco "notizie" o "ultimi aggiornamenti".** E la macchina che produce
deserto: si vede a colpo d'occhio quando l'ultima voce e di otto mesi fa. Se una
cosa e importante va sul gruppo; se deve restare, diventa una pagina.

**Niente date sui contenuti stabili.** "Chi siamo" non ha bisogno di "aggiornato
il". Le date compaiono solo dove significano qualcosa, cioe sul calendario.

**L'agenda vuota si trasforma, non si svuota.** Mai "Nessun appuntamento in
programma". Al suo posto resta una riga che dice come funziona la convocazione:
*"Le riunioni sono convocate quando se ne ravvisa la necessita. Le date compaiono
qui e nel gruppo Annunci appena vengono fissate."*

Quella riga e presa dall'art. 7 del Regolamento Rescaldina, che non prevede
alcuna periodicita. **Una cadenza inventata per riempire il vuoto e esattamente
l'errore che questa direzione vuole evitare:** se un giorno il Comitato decidera
di darsi un ritmo fisso, quella riga si potra riscrivere, ma sara una decisione
verbalizzata, non un riempitivo di impaginazione.

**Le guide compaiono quando esistono.** Nessuna sezione in attesa, nessun
"prossimamente". La voce di menu nasce con la prima guida scritta, non prima.

## 3. Le due porte

WhatsApp e posta elettronica hanno **la stessa larghezza, lo stesso titolo, lo
stesso peso tipografico**. La mail non e il ripiego in fondo alla pagina: e meta
della sezione, e il testo lo dice esplicitamente.

**La Community non e un gruppo unico**, ed e sbagliato presentarla come tale. La
struttura decisa in `docs/linee-guida-community-whatsapp.md` prevede *Annunci* -
comune a tutte le famiglie, dove pubblicano soltanto il Presidente e i due
Coordinatori, senza discussione - i due gruppi *Famiglie* per il confronto,
divisi per istituto, il gruppo *Operativo* riservato ai dodici componenti, e i
gruppi temporanei di progetto. Il percorso di ingresso e in due passi: prima
Annunci, poi il gruppo Famiglie del proprio istituto.

La porta sul sito deve raccontare quei due passi. "Entra nel gruppo" e una
semplificazione che confonde un canale di comunicazioni con un luogo di
confronto.

Non e una gentilezza. Molti genitori non vogliono entrare in un gruppo, e non e
una colpa: se l'unico canale reale fosse WhatsApp, quelle famiglie resterebbero
fuori dal Comitato.

L'unica differenza ammessa e il pulsante — pieno per la Community, con il solo
contorno per la mail. Se anche quella distinzione dovesse sembrare una gerarchia,
si toglie.

**Il pulsante dice "Chiedi l'accesso", non "Entra".** L'accesso alla Community e
controllato: il collegamento di invito non si pubblica, e il percorso ordinario
passa dal proprio rappresentante o dagli amministratori. Un pulsante che
promettesse l'ingresso immediato contraddirebbe le linee guida gia decise.

Ne segue che **la porta WhatsApp non aspetta niente per esistere**: non le serve
un indirizzo di invito, perche non ne pubblichera mai uno. La griglia resta
`repeat(auto-fit, minmax(280px, 1fr))`, cosi con una sola porta occupa da se
tutta la larghezza. Nessun "prossimamente", nessuna porta vuota in attesa.

## 4. Tipografia

Due caratteri, ed e una scelta, non un vezzo: e il display a fare meta del
lavoro. Con un carattere solo resta un sito ordinato e anonimo.

- **Bricolage Grotesque** — titoli, date grandi, etichette di testata. Pesi
  600/700/800, tracking stretto (da `-.02em` a `-.05em` al crescere del corpo).
- **DM Sans** — testo corrente, occhiellature, interfaccia. Gia presente.

**Costo da mettere agli atti.** Bricolage va auto-ospitato come DM Sans: niente
richieste a terzi, niente questione privacy. Sottoinsieme latino e soltanto i
pesi usati — indicativamente **una trentina di KB in piu**. E l'unico costo reale
di questa direzione, e va misurato e registrato accanto alla baseline prima di
dichiarare che il budget regge.

## 5. Colore come superficie

La differenza piu visibile fra un sito del 2026 e un portale comunale: il portale
usa il colore come bordino, qui il colore e la sezione.

Navy e corallo occupano fasce intere. Ocra solo per le azioni. La salvia resta
inutilizzata in questa direzione.

**Contrasti gia verificati con la formula WCAG 2.1**, su tema chiaro e scuro:

| coppia | rapporto |
| --- | --- |
| carta su navy | 11,35:1 |
| carta su navy profondo | 14,40:1 |
| navy profondo su corallo | 4,72:1 |
| navy profondo su ocra | 6,77:1 |
| inchiostro su carta | 13,64:1 |

Tre correzioni fatte durante la verifica, da non reintrodurre: il testo della
fascia corallo **non segue il tema** (in scuro faceva 4,28:1 ed e ora un valore
fisso); l'occhiello sul corallo non usa l'opacita (faceva 1,83:1, ora si
distingue per corpo e peso); l'ocra dei bordi su fondo carta va scurita, perche
`#d9a01d` fa 2,13:1 e non raggiunge il 3:1 richiesto agli elementi non testuali.

## 6. Struttura e rotte

Cinque voci. "Unisciti" e non "Contatti", perche l'azione che si vuole e quella.

| rotta | pagina |
| --- | --- |
| `/` | Home |
| `/comitato/` | Il Comitato |
| `/appuntamenti/` | Appuntamenti |
| `/documenti/` | Documenti |
| `/unisciti/` | Unisciti |
| `/regole-community/` | Regole della community WhatsApp |
| `/privacy/` | Privacy (esistente) |

Le rotte vanno aggiunte all'array `pages` di `scripts/export-static.mjs`:
**l'esportazione non le scopre da sola.**

La pagina delle regole non e un di piu. Un gruppo WhatsApp non puo custodire
durevolmente le proprie regole: si perdono nello scorrimento e chi entra a marzo
non le ha mai lette. Sul sito diventano stabili, e il messaggio di benvenuto ci
rimanda. E anche la risposta pronta quando qualcuno chiede "ma chi l'ha deciso".

## 7. Che cosa esce di scena

- le schede servizio e tutta la direzione "sportello pratico";
- la sezione **Comunicazioni** e la voce **Risorse**;
- il carosello, le briciole di pane, il menu laterale, il testo giustificato;
- le fotografie di repertorio;
- i numeri autocelebrativi in home — componenti, anni, sedi.

## 8. Contratti da scongelare

Due, entrambi con un commit esplicito. Niente modifiche di straforo.

**`config/navigation.ts`.** Oggi elenca Comunicazioni, Agenda, Il Comitato,
Risorse, Partecipa. Diventa Home, Il Comitato, Appuntamenti, Documenti, Unisciti.
Attenzione a `findParticipationLink`, che pretende un collegamento con
`emphasis: true` e solleva un errore all'import se non lo trova: la voce
"Unisciti" prende quel ruolo.

**`config/site.ts`.** `whatsapp.enabled` passa a `true` quando la Community e
attiva. **Il campo `href` non contiene un collegamento di invito**: le linee
guida stabiliscono che «il collegamento di invito non viene pubblicato
liberamente sul sito o su canali aperti». La porta rimanda alla richiesta di
accesso, non all'ingresso diretto. L'indirizzo di posta c'e gia.

I contratti editoriali — `content/types.ts`, `content/schemas.ts`,
`content/repository.ts` — **restano congelati e non cambiano.**

## 9. Notion e i contenuti

Senza sezione comunicazioni, l'unico contenuto che cambia nel tempo sono gli
appuntamenti.

**Notion resta, con un solo archivio: Appuntamenti.** Non per il codice — per chi
scrive: i membri del Comitato non apriranno mai un file nel repository, e Notion
e l'unica interfaccia di redazione che possono usare da soli.

La meta dell'adattatore dedicata alle comunicazioni — blocchi, allegati,
collegamenti in linea — **non si cancella e non si collega**. E provata, da ferma
non pesa, e se le comunicazioni torneranno sara gia pronta.

Sui selettori: `upcomingEvents` e `pastEvents` servono; `leadCommunications` no,
finche non torna una sezione comunicazioni.

Ogni evento porta un collegamento proprio.

**Gli appuntamenti passati non si cancellano.** La home mostra soltanto i
prossimi; `/appuntamenti/` conserva anche l'archivio. Cancellare la riga
distruggerebbe informazione utile — a partire dagli appuntamenti **annullati**,
che per decisione di prodotto restano visibili come tali: chi contava di esserci
deve poterlo scoprire, e deve poterlo ritrovare anche dopo.

I due elenchi esistono gia nell'adattatore, provati: `upcomingEvents` e
`pastEvents`. Un appuntamento e considerato concluso alla sua fine dichiarata,
oppure — se la fine non e indicata — a fine giornata, cosi una riunione delle
18:00 non sparisce dalla pagina alle 18:00 in punto.

La manutenzione ordinaria si riduce quindi ad aggiungere le date nuove.

## 10. Da implementare

In ordine. Ogni punto e verificabile da solo.

1. **Carattere.** Auto-ospitare Bricolage Grotesque, sottoinsieme latino, solo i
   pesi usati. Misurare e registrare il peso aggiunto.
2. **Token.** Portare in `styles/tokens.css` le variabili nuove: `--on-coral`
   fisso, i due caratteri, la scala tipografica del mockup.
3. **Navigazione.** Scongelare e riscrivere `config/navigation.ts`.
4. **Impianto di pagina.** Testata, piede, fasce a fondo pieno.
5. **Home.** Apertura, appuntamenti, due porte, fascia corallo, documenti.
6. **Pagine interne.** Il Comitato, Documenti, Unisciti, Regole della community.
7. **Rotte.** Aggiungere le sei voci a `scripts/export-static.mjs`.
8. **Appuntamenti da Notion.** Collegare l'adattatore, un solo archivio, e
   stampare `issues()` a fine esportazione.

## 11. Che cosa non si tocca

Regge tutto il resto, ed e parecchio: token e palette, i componenti UI
accessibili, `export-static.mjs` con `.htaccess`, politiche di cache, 404 e HSTS,
il menu mobile, la delimitazione delle sorgenti Tailwind con la baseline, la
pipeline riproducibile del favicon, GitHub Actions e l'accesso SFTP gia
verificato.

Il sito pubblico resta online per tutto il percorso. Niente va offline in attesa.

## 12. Le fonti dei testi

Questa e la regola che ha fatto rifare mezzo mockup, e vale per chiunque scriva
in queste pagine.

**Ogni affermazione sul Comitato deve venire dai regolamenti**, non dalla memoria
e non da cio che suona plausibile. Le fonti sono
`docs/regolamento-rescaldina-snapshot.md`,
`docs/regolamento-istituto-bozza-consolidata.md` e, per i canali,
`docs/linee-guida-community-whatsapp.md`.

Nel mockup ogni testo inventato porta la classe `.finto`, che lo sottolinea e gli
stampa accanto la parola **[FINTO]**. Serve a impedire che una riga di prova
finisca in produzione per distrazione.

### Affermazioni corrette in revisione, da non reintrodurre

| affermazione | perche e sbagliata |
| --- | --- |
| "Il Comitato e unico" | Esistono due Comitati di Istituto piu il coordinamento Rescaldina. La frase appiattisce proprio la distinzione che i regolamenti proteggono. |
| "Non trattiamo i casi individuali", con percorso docente → rappresentante → Dirigente | Nessun regolamento prevede quel percorso. Era gia stato rimosso una volta. Al suo posto vale la formula dei regolamenti: le proposte del Comitato non sostituiscono le competenze degli organi scolastici. |
| "Le riunioni sono aperte a tutti i genitori dei due istituti" | Vale per i **Comitati di Istituto**. Al coordinamento partecipano i dodici componenti; altri possono essere invitati, senza diritto di voto. |
| "Il Comitato si riunisce di norma una volta al mese" | L'art. 7 non prevede periodicita: le riunioni sono convocate quando se ne ravvisa la necessita. |
| Feste, mercatini e serate indicati come attivita svolte | Sono inventati. I regolamenti autorizzano *categorie* di attivita, non questi eventi. Nel mockup sono ora segnaposto marcati. |

Il punto non e il singolo errore: e che un mockup viene letto come testo pronto.
Se una riga non e vera, deve essere **impossibile scambiarla per vera.**
