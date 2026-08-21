import type { Metadata } from "next";

import { Doors } from "../../components/site/Doors.tsx";
import { SiteFrame } from "../../components/layout/SiteFrame.tsx";

export const metadata: Metadata = {
  title: "Unisciti | Comitato Genitori Rescaldina",
  description: "Due modi per stare in contatto con il Comitato Genitori Rescaldina.",
  alternates: { canonical: "/unisciti/" },
};

export default function Join() {
  return (
    <SiteFrame current="join">
      <div className="v3-page v3-pad v3-wide">
        <p className="v3-eyebrow">Unisciti</p>
        <h1 className="v3-h1">Due strade per starci dentro. Vanno bene entrambe.</h1>
        <p className="v3-lede">
          Puoi seguire il Comitato nella Community WhatsApp oppure scrivere una
          mail. Non c&apos;è una strada principale e una di riserva.
        </p>
      </div>

      <section className="v3-band v3-band--brand">
        <div className="v3-pad v3-wide">
          <Doors />
        </div>
      </section>
    </SiteFrame>
  );
}
