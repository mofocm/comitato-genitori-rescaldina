import type { Metadata } from "next";

import { SiteFrame } from "../../components/layout/SiteFrame.tsx";
import { VisuallyHidden } from "../../components/ui/VisuallyHidden.tsx";

export const metadata: Metadata = {
  title: "Documenti | Comitato Genitori Rescaldina",
  description: "Regolamenti e regole della Community del Comitato Genitori Rescaldina.",
  alternates: { canonical: "/documenti/" },
};

// I verbali si aggiungono qui quando il Comitato indica quali pubblicare.
// Nessuna voce inventata e nessuna sezione in attesa.
const documents = [
  {
    label: "Regolamento del Comitato Genitori Rescaldina",
    href: "/documenti/regolamento-comitato-genitori-rescaldina.pdf",
    kind: "PDF",
  },
  {
    label: "Regolamento Comitato Genitori I.C. Dante Alighieri Rescaldina",
    href: "/documenti/regolamento-comitato-genitori-dante-alighieri-rescaldina.pdf",
    kind: "PDF",
  },
  {
    label: "Regolamento Comitato Genitori I.C. Manzoni Rescalda",
    href: "/documenti/regolamento-comitato-genitori-manzoni-rescalda.pdf",
    kind: "PDF",
  },
  { label: "Regole della Community WhatsApp", href: "/regole-community/", kind: "Pagina" },
  { label: "Informativa privacy", href: "/privacy/", kind: "Pagina" },
] as const;

export default function Documents() {
  return (
    <SiteFrame current="documents">
      <div className="v3-page v3-pad v3-wide">
        <h1 className="v3-h1">Documenti</h1>
        <p className="v3-lede">
          I regolamenti e le regole della Community. In una chat si perdono, qui
          restano.
        </p>

        <div className="v3-rows" style={{ marginTop: 40 }}>
          {/* I PDF si aprono in una nuova scheda: il visore del browser li fa
              gia scorrere e scaricare, e chiudendo la scheda si torna qui. */}
          {documents.map((doc) =>
            doc.kind === "PDF" ? (
              <a className="v3-row" href={doc.href} key={doc.href} target="_blank" rel="noreferrer">
                <span className="v3-row__title">{doc.label}</span>
                <span className="v3-row__kind">
                  PDF <span aria-hidden="true">↗</span>
                </span>
                <VisuallyHidden>(si apre in una nuova scheda)</VisuallyHidden>
              </a>
            ) : (
              <a className="v3-row" href={doc.href} key={doc.href}>
                <span className="v3-row__title">{doc.label}</span>
                <span className="v3-row__kind">{doc.kind}</span>
              </a>
            ),
          )}
        </div>

        <p className="v3-rhythm" style={{ marginTop: 28, border: 0, padding: 0 }}>
          Se qualcosa scritto su questo sito sembra dire il contrario di quello
          che c&apos;è nei regolamenti, valgono i regolamenti.
        </p>
      </div>
    </SiteFrame>
  );
}
