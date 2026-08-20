import { EmptyState } from "../../components/content/EmptyState";
import { PageFrame } from "../../components/layout/PageFrame";

export const metadata = { title: "Appuntamenti | Comitato Genitori Rescaldina", description: "Riunioni e appuntamenti del Comitato Genitori Rescaldina.", alternates: { canonical: "https://comitatogenitorirescaldina.it/appuntamenti/" } };

export default function EventsPage() {
  return <PageFrame eyebrow="In agenda" title="Appuntamenti" intro="Riunioni e momenti aperti alle famiglie, raccolti in un unico calendario."><section aria-label="Agenda del Comitato" className="v2-inner__content"><EmptyState description="Le date confermate saranno pubblicate qui." title="Nessun appuntamento in calendario" /></section></PageFrame>;
}
