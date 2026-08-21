import type { Metadata } from "next";

import { SiteFrame } from "../../components/layout/SiteFrame.tsx";
import { UpdateList } from "../../components/site/UpdateList.tsx";
import { listAllUpdates } from "../../content/site-content.ts";

export const metadata: Metadata = {
  title: "Aggiornamenti | Comitato Genitori Rescaldina",
  description: "Avvisi, aggiornamenti e resoconti del Comitato Genitori Rescaldina.",
  alternates: { canonical: "/aggiornamenti/" },
};

export default async function Updates() {
  const updates = await listAllUpdates();

  return (
    <SiteFrame>
      <div className="v3-page v3-pad v3-wide">
        <p className="v3-eyebrow">Aggiornamenti</p>
        <h1 className="v3-h1">Aggiornamenti</h1>
        <p className="v3-lede">
          Quello che il Comitato ha comunicato alle famiglie. L&apos;archivio
          resta: anche le comunicazioni vecchie si ritrovano da qui.
        </p>

        {updates.length > 0 ? (
          <div style={{ marginTop: 40 }}>
            <UpdateList communications={updates} />
          </div>
        ) : (
          /* Non "nessun aggiornamento": la pagina dice dove si trova quello che
             qui non c'e ancora. Il canale ordinario e il gruppo Annunci, e
             questo resta vero anche quando l'archivio si riempira. */
          <p className="v3-rhythm" style={{ marginTop: 40 }}>
            Le comunicazioni del Comitato passano dal gruppo Annunci della
            Community. Quelle che vale la pena ritrovare anche fra un anno
            finiscono anche qui.
          </p>
        )}
      </div>
    </SiteFrame>
  );
}
