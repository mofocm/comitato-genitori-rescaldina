import type { Metadata } from "next";

import { SiteFrame } from "../../components/layout/SiteFrame.tsx";

export const metadata: Metadata = {
  title: "Documenti | Comitato Genitori Rescaldina",
  description: "Regolamenti, verbali e regole della Community del Comitato Genitori Rescaldina.",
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
    label: "Regolamento del Comitato Genitori di Istituto",
    href: "/documenti/regolamento-comitato-genitori-istituto.pdf",
    kind: "PDF",
  },
  { label: "Regole della Community WhatsApp", href: "/regole-community/", kind: "Pagina" },
  { label: "Informativa privacy", href: "/privacy/", kind: "Pagina" },
] as const;

export default function Documents() {
  return (
    <SiteFrame current="documents">
      <div className="v3-page v3-pad v3-wide">
        <p className="v3-eyebrow">Documenti</p>
        <h1 className="v3-h1">Documenti</h1>
        <p className="v3-lede">
          I regolamenti, i verbali delle riunioni e le regole della Community. Le
          cose che in una chat si perdono, e che qui restano.
        </p>

        <div className="v3-rows" style={{ marginTop: 40 }}>
          {documents.map((doc) => (
            <a className="v3-row" href={doc.href} key={doc.href}>
              <span className="v3-row__title">{doc.label}</span>
              <span className="v3-row__kind">{doc.kind}</span>
            </a>
          ))}
        </div>

        <p className="v3-rhythm" style={{ marginTop: 28, border: 0, padding: 0 }}>
          Se qualcosa scritto su questo sito sembra dire il contrario di quello
          che c&apos;è nei regolamenti, valgono i regolamenti.
        </p>
      </div>
    </SiteFrame>
  );
}
