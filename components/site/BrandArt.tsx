/* Il marchio usato in grande come elemento grafico, non come francobollo in
   alto a sinistra.
   
   Erano tre cerchi segnaposto, in attesa del disegno definitivo: il marchio
   vero e fatto delle stesse tre forme, ed e arrivato.

   Immagine e non SVG in linea: la testata carica gia /marchio.svg, quindi qui
   il browser lo ha in cache e la home non paga i suoi 9,4 KB una seconda
   volta. Le misure sono dichiarate perche il posto sia gia suo prima che
   arrivi.

   alt vuoto: il marchio non aggiunge informazione a chi non lo vede - il
   nome del Comitato e gia scritto nel titolo accanto e nella testata. */
export function BrandArt() {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG vettoriale, niente da ottimizzare.
    <img
      className="v3-open__art v3-mark"
      src="/marchio.svg"
      alt=""
      width={300}
      height={300}
    />
  );
}
