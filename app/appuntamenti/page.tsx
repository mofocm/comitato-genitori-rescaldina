import type { Metadata } from "next";

import type { Event } from "../../content/types.ts";
import { EventList } from "../../components/site/EventList.tsx";
import { SiteFrame } from "../../components/layout/SiteFrame.tsx";

export const metadata: Metadata = {
  title: "Appuntamenti | Comitato Genitori Rescaldina",
  description: "Riunioni, incontri e iniziative aperte alle famiglie dei due istituti.",
  alternates: { canonical: "/appuntamenti/" },
};

// In arrivo da Notion. L'archivio non si cancella: gli appuntamenti passati
// restano qui, compresi quelli annullati.
const upcoming: readonly Event[] = [];
const past: readonly Event[] = [];

export default function Agenda() {
  return (
    <SiteFrame current="agenda">
      <div className="v3-page v3-pad v3-wide">
        <p className="v3-eyebrow">Appuntamenti</p>
        <h1 className="v3-h1">Appuntamenti</h1>
        <p className="v3-lede">
          Le riunioni del Comitato, gli incontri per le famiglie e le iniziative
          della scuola o del Comune che vale la pena conoscere.
        </p>
      </div>

      <section className="v3-band v3-band--quiet">
        <div className="v3-pad v3-wide">
          <h2 className="v3-h2">Prossimi appuntamenti</h2>
          <EventList events={upcoming} />
        </div>
      </section>

      {past.length > 0 ? (
        <section className="v3-band">
          <div className="v3-pad v3-wide">
            <h2 className="v3-h2">Quello che è già passato</h2>
            <EventList events={past} />
          </div>
        </section>
      ) : null}
    </SiteFrame>
  );
}
