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

Dipendenze, **nessuna delle quali è fra quelle del sito**: `playwright` va
installato a parte (`npm i playwright && npx playwright install chromium`),
insieme a `pillow`, `numpy` e `scipy`.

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
