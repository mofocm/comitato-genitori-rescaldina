// Lo store dei file specchiati da Notion.
//
// Scarica, controlla, converte, scrive. E l'unico punto che tocca la rete e
// il disco per i media: la logica di riscrittura sta in content/media-mirror.ts
// e non sa niente di tutto questo.
//
// Il nome del file e l'impronta del suo contenuto. Due conseguenze utili:
// ripubblicare senza cambiare nulla non cambia un solo nome, e cambiare
// un'immagine ne cambia l'indirizzo, quindi nessuna cache serve la versione
// vecchia. E il motivo per cui questi file possono avere cache lunga.
//
// Per le immagini il nome porta anche le misure: ab12cd34-1600x900.webp.
// Sembra un vezzo e non lo e. Il contratto Attachment e congelato e ha solo
// id, etichetta, indirizzo e tipo: non c'e dove mettere larghezza e altezza.
// Senza quelle, un'anteprima riserva zero spazio e fa saltare la pagina
// quando l'immagine arriva. Il nome del file e l'unico posto che regge le
// misure senza toccare un contratto congelato, e viaggia insieme
// all'indirizzo ovunque esso vada.

import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";

import { MediaRejected } from "../content/media-mirror.ts";
import { formatMediaName, MEDIA_PREFIX } from "../content/media-names.ts";

const OUTPUT_DIR = new URL("../public/media/generated/", import.meta.url);

// Dieci megabyte. Un verbale in PDF ne pesa meno di uno; oltre questa soglia
// non e un allegato, e un file che qualcuno ha caricato per sbaglio.
const MAX_BYTES = 10 * 1024 * 1024;

/**
 * I tipi ammessi, riconosciuti dai primi byte e non dall'intestazione HTTP.
 *
 * Il Content-Type lo dichiara chi serve il file: se bastasse quello, un file
 * qualunque potrebbe presentarsi come PDF. I primi byte no.
 *
 * SVG e escluso di proposito: e un documento che puo contenere script, e
 * verrebbe servito dallo stesso dominio del sito.
 */
const SIGNATURES = [
  { ext: "pdf", mediaType: "application/pdf", magic: [0x25, 0x50, 0x44, 0x46] },
  { ext: "png", mediaType: "image/png", magic: [0x89, 0x50, 0x4e, 0x47] },
  { ext: "jpg", mediaType: "image/jpeg", magic: [0xff, 0xd8, 0xff] },
  { ext: "gif", mediaType: "image/gif", magic: [0x47, 0x49, 0x46, 0x38] },
];

function sniff(bytes) {
  for (const signature of SIGNATURES) {
    if (signature.magic.every((byte, index) => bytes[index] === byte)) return signature;
  }
  // WebP: "RIFF" ai primi quattro byte e "WEBP" dall'ottavo.
  const riff = [0x52, 0x49, 0x46, 0x46].every((byte, index) => bytes[index] === byte);
  const webp = [0x57, 0x45, 0x42, 0x50].every((byte, index) => bytes[8 + index] === byte);
  if (riff && webp) return { ext: "webp", mediaType: "image/webp" };
  return undefined;
}

const RASTER = new Set(["png", "jpg", "webp"]);

function digest(bytes) {
  return createHash("sha256").update(bytes).digest("hex").slice(0, 16);
}

/**
 * Scarica con un tetto di dimensione applicato mentre arriva.
 *
 * Leggere tutto e poi misurare vorrebbe dire tenere in memoria un file che si
 * e gia deciso di rifiutare, e fidarsi di un Content-Length dichiarato da
 * altri.
 */
async function download(url, fetchImpl) {
  const response = await fetchImpl(url);
  if (!response.ok) throw new MediaRejected(`scaricamento fallito (HTTP ${response.status})`);

  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BYTES) {
    throw new MediaRejected(`pesa ${Math.round(declared / 1024 / 1024)} MB, oltre il limite di 10 MB`);
  }

  const chunks = [];
  let total = 0;
  for await (const chunk of response.body) {
    total += chunk.length;
    if (total > MAX_BYTES) throw new MediaRejected("supera il limite di 10 MB");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

/**
 * Lo store vero.
 *
 * sharp arriva da una dipendenza dichiarata: prima era presente solo di
 * rimbalzo, tirato dentro da miniflare, e sarebbe potuto sparire al primo
 * aggiornamento del lockfile portandosi via la pubblicazione delle immagini.
 */
export function createMediaStore({ fetchImpl = fetch, outputDir = OUTPUT_DIR } = {}) {
  const written = new Map();

  return {
    /** Quello che e stato scritto, per il riepilogo. */
    assets: () => [...written.values()],

    async store({ sourceUrl, kind, label }) {
      const bytes = await download(sourceUrl, fetchImpl);
      const signature = sniff(bytes);

      if (!signature) {
        throw new MediaRejected(
          "il tipo di file non e riconosciuto o non e ammesso (PDF, PNG, JPEG, GIF, WebP)",
        );
      }

      if (kind === "image" && signature.ext === "pdf") {
        throw new MediaRejected("e un PDF, non un'immagine");
      }

      let output = bytes;
      let { ext, mediaType } = signature;
      let width;
      let height;

      // Anche un allegato, se e un'immagine, viene convertito e misurato: la
      // pagina ne mostra l'anteprima, e un allegato da un megabyte e mezzo
      // scaricato per essere guardato su un telefono e un costo che nessuno
      // ha scelto di pagare.
      const isImage = kind === "image" || signature.mediaType.startsWith("image/");

      if (isImage) {
        const sharp = (await import("sharp")).default;
        const metadata = await sharp(bytes).metadata();
        width = metadata.width;
        height = metadata.height;
        if (!width || !height) throw new MediaRejected("non e stato possibile misurarla");

        if (RASTER.has(ext)) {
          // Il GIF resta com'e: convertirlo perderebbe l'animazione, e
          // un'animazione ferma e un errore piu visibile di qualche kilobyte.
          const converted = await sharp(bytes).webp({ quality: 82 }).toBuffer();
          // Se la conversione non guadagna niente, si tiene l'originale:
          // riscrivere un file per farlo pesare di piu non e ottimizzare.
          if (converted.length < bytes.length) {
            output = converted;
            ext = "webp";
            mediaType = "image/webp";
          }
        }
      }

      const name = formatMediaName(digest(output), ext, width && height ? { width, height } : undefined);
      const asset = { url: `${MEDIA_PREFIX}/${name}`, mediaType, width, height };

      if (!written.has(name)) {
        await mkdir(outputDir, { recursive: true });
        await writeFile(new URL(name, outputDir), output);
        written.set(name, {
          name,
          mediaType,
          bytes: output.length,
          originalBytes: bytes.length,
          label,
        });
      }

      return asset;
    },
  };
}
