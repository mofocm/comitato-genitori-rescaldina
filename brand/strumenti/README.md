# Strumenti dei loghi

Script che rigenerano la favicon da 16 px a partire dal marchio vettoriale.
Vanno eseguiti da questa cartella, in quest'ordine. Richiedono `playwright`,
`pillow`, `numpy` e `scipy`, e creano una cartella di lavoro `fav/` che non
viene versionata.

1. `rasterize.mjs` — legge `../loghi/ridisegnato/marchio.svg`, separa i tre
   tracciati e li rasterizza a 640 px come maschere in bianco e nero. Servono
   separate: erodere l'unione non allargherebbe le distanze fra le forme.
2. `build-favicon.py` — erode ogni maschera di 12 px, unisce, riquadra a 14 px
   su 16 (il margine da 1 px), riduce con LANCZOS e applica gamma 0,65
   sull'alfa. Produce `fav/favicon-16.png`.
3. `raster-fav.mjs` — rasterizza `../loghi/ridisegnato/favicon.svg` a colori,
   da cui si ricavano le tessere da 32 e 48 px dell'ICO.

`fav16.py` non produce file definitivi: prova diversi valori di erosione e
stampa, per ciascuno, l'area dei vuoti interni, le distanze fra le forme e lo
spessore del tratto. È lo strumento con cui è stato scelto 12 px. Rieseguirlo
prima di cambiare quel valore: la finestra utile è stretta, sotto le forme si
toccano e sopra i vuoti si chiudono.

Il contenitore `.ico` è assemblato a mano perché Pillow, salvando più misure,
ricampiona una sola immagine, mentre qui i 16 px sono un disegno diverso.
