# Strumenti dei loghi

Rigenerano `favicon-16.png` e `favicon.ico` a partire dal marchio vettoriale.
Vanno eseguiti **da questa cartella**, in quest'ordine. Creano una cartella di
lavoro `fav/`, non versionata.

```sh
node rasterize.mjs      # 1. tre maschere separate a 640 px
python3 build-favicon.py # 2. fav/favicon-16.png
node raster-fav.mjs     # 3. fav/colore-384.png
python3 build-ico.py    # 4. fav/favicon.ico con 16, 32 e 48 px
```

## Ambiente

Le dipendenze **non sono quelle del sito** e sono versionate qui, perché la
rasterizzazione dipende anche dalla revisione di Chromium che Playwright porta
con sé: una versione diversa può produrre bordi antialiasati diversi e quindi
file non identici.

```sh
npm ci                              # playwright 1.61.1, dal lockfile
npx playwright install chromium     # revisione 1228 — Chromium 149.0.7827.55
pip install -r requirements.txt     # pillow 12.1.1, numpy 2.4.4, scipy 1.17.1
```

Ambiente verificato: Node 22.23.1, Python 3.14.6.

I file definitivi si copiano poi in `../loghi/ridisegnato/` e in
`../../public/`. Verificato il 19 agosto 2026: la catena riproduce
`favicon-16.png` e `favicon.ico` **identici byte per byte** a quelli
versionati.

## Perché è fatto così

Le tre forme vengono rasterizzate **separate**: erodere l'unione non
allargherebbe le distanze fra loro. L'erosione arretra ogni bordo, quindi con
una sola operazione allarga sia le distanze fra le forme sia i vuoti interni.

`fav16.py` non produce file definitivi e misura la sola geometria, prima della
gamma: i suoi numeri non coincidono con quelli stampati al passo 2. Prova
diversi valori di erosione e
stampa, per ciascuno, l'area dei vuoti, le distanze fra le forme e lo spessore
del tratto. È lo strumento con cui è stato scelto 12 px. **Rieseguirlo prima di
cambiare quel valore**: la finestra utile è stretta. Senza erosione due forme si
toccano; oltre 20 px il vuoto della forma ocra si chiude del tutto.
