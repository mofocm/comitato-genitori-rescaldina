import { EmptyState } from "../../components/content/EmptyState";
import { PageFrame } from "../../components/layout/PageFrame";

export const metadata = { title: "Comunicazioni | Comitato Genitori Rescaldina", description: "Avvisi e aggiornamenti del Comitato Genitori Rescaldina.", alternates: { canonical: "https://comitatogenitorirescaldina.it/comunicazioni/" } };

export default function CommunicationsPage() {
  return <PageFrame eyebrow="Dal Comitato" title="Comunicazioni" intro="Avvisi, aggiornamenti e notizie condivise dal Comitato Genitori Rescaldina."><section aria-label="Archivio comunicazioni" className="v2-inner__content"><EmptyState description="Le prossime comunicazioni saranno pubblicate in questa pagina." title="Nessuna comunicazione pubblicata al momento" /></section></PageFrame>;
}
