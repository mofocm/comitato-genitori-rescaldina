import { VisuallyHidden } from "../ui/VisuallyHidden.tsx";
import { readMediaSize } from "../../content/media-names.ts";
import type { Attachment, ContentBlock } from "../../content/types.ts";

/**
 * Il corpo di una comunicazione.
 *
 * I blocchi arrivano gia normalizzati dall'adattatore: qui non si interpreta
 * niente, si sceglie soltanto l'elemento HTML. Il tipo di ContentBlock e
 * chiuso, quindi aggiungere un blocco in transforms.ts senza gestirlo qui
 * diventa un errore di compilazione invece di un buco silenzioso nella pagina.
 */
function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;

    case "heading":
      // Nella pagina il titolo della comunicazione e gia un h1: i titoli
      // interni partono da h2 e non saltano livelli.
      return block.level === 2 ? (
        <h2 className="v3-h3">{block.text}</h2>
      ) : (
        <h3 className="v3-h3">{block.text}</h3>
      );

    case "list":
      return block.ordered ? (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      ) : (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <blockquote>
          {block.text}
          {block.attribution ? <cite>{block.attribution}</cite> : null}
        </blockquote>
      );

    case "link":
      return (
        <p>
          <a href={block.href} rel="noreferrer">
            {block.label}
          </a>
        </p>
      );

    case "image":
      // Immagini da Notion, senza il servizio di ottimizzazione: il sito e
      // statico e non c'e un server che possa ridimensionarle.
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="v3-update__image"
          src={block.image.src}
          alt={block.image.alt}
          width={block.image.width}
          height={block.image.height}
        />
      );
  }
}

export function UpdateBody({ blocks }: { blocks: readonly ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <Block block={block} key={`${block.type}-${index}`} />
      ))}
    </>
  );
}

function attachmentKind(attachment: Attachment) {
  if (attachment.mediaType === "application/pdf" || attachment.href.endsWith(".pdf")) return "PDF";
  return readMediaSize(attachment.href) ? "Immagine" : "File";
}

export function UpdateAttachments({ attachments }: { attachments: readonly Attachment[] }) {
  if (attachments.length === 0) return null;

  return (
    <section className="v3-full">
      <h2 className="v3-h3">Allegati</h2>
      <div className="v3-rows">
        {attachments.map((attachment) => {
          const image = readMediaSize(attachment.href);
          const pdf = attachmentKind(attachment) === "PDF";

          return (
            <a
              className="v3-row v3-row--file"
              href={attachment.href}
              key={attachment.id}
              rel="noopener noreferrer"
              target={pdf ? "_blank" : undefined}
            >
              {image ? (
                /* Decorativa: l'etichetta accanto e gia il nome del
                   collegamento, e ripeterla nell'alt la farebbe leggere due
                   volte a chi usa uno screen reader. */
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="v3-row__thumb"
                  src={attachment.href}
                  alt=""
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                />
              ) : null}
              <span className="v3-row__title">{attachment.label}</span>
              <span className="v3-row__kind">
                {attachmentKind(attachment)}
                {pdf ? <span aria-hidden="true"> ↗</span> : null}
              </span>
              {pdf ? <VisuallyHidden>(si apre in una nuova scheda)</VisuallyHidden> : null}
            </a>
          );
        })}
      </div>
    </section>
  );
}
