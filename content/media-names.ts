// Come si chiamano i file copiati da Notion, e come si rilegge il loro nome.
//
// ab12cd34ef567890-1600x900.webp
// └── impronta ────┘└ misure ┘└ tipo
//
// L'impronta rende il nome stabile: ripubblicare senza cambiare niente non
// cambia un solo indirizzo, e cambiare un file ne cambia l'indirizzo, quindi
// nessuna cache serve la versione vecchia.
//
// Le misure sembrano un vezzo e non lo sono. Il contratto Attachment e
// congelato e ha solo id, etichetta, indirizzo e tipo: non c'e dove mettere
// larghezza e altezza. Senza quelle, l'anteprima di un allegato riserva zero
// spazio e fa saltare la pagina quando l'immagine arriva. Il nome del file e
// l'unico posto che le porta fino alla pagina viaggiando insieme
// all'indirizzo, senza toccare un contratto congelato.
//
// Chi scrive il nome e chi lo rilegge stanno qui, uno accanto all'altro: sono
// due meta della stessa convenzione, e separarle vorrebbe dire poterne
// cambiare una sola.

export const MEDIA_PREFIX = "/media/generated";

export type MediaSize = { readonly width: number; readonly height: number };

/** Il nome di un file copiato. Le misure ci sono solo se e un'immagine. */
export function formatMediaName(digest: string, extension: string, size?: MediaSize): string {
  const measures = size ? `-${size.width}x${size.height}` : "";
  return `${digest}${measures}.${extension}`;
}

const MIRRORED_IMAGE = new RegExp(
  `^${MEDIA_PREFIX}/[0-9a-f]{16}-(\\d+)x(\\d+)\\.(?:webp|png|jpe?g|gif)$`,
);

/**
 * Le misure di un'immagine copiata, dal suo indirizzo.
 *
 * Restituisce niente per tutto il resto: un PDF, un indirizzo altrui, un file
 * senza misure nel nome. In quei casi non si mostra un'anteprima, perche non
 * si saprebbe quanto spazio riservarle.
 */
export function readMediaSize(href: string): MediaSize | undefined {
  const match = MIRRORED_IMAGE.exec(href);
  if (!match) return undefined;
  return { width: Number(match[1]), height: Number(match[2]) };
}
