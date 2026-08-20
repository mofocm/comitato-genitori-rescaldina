import { Resources } from "../../components/home/Resources";
import { Footer } from "../../components/layout/Footer";
import { Header } from "../../components/layout/Header";

export const metadata = { title: "Risorse | Comitato Genitori Rescaldina", description: "Regolamenti e documenti del Comitato Genitori Rescaldina.", alternates: { canonical: "https://comitatogenitorirescaldina.it/risorse/" } };

export default function ResourcesPage() {
  return <><Header /><main className="v2-inner"><header className="v2-inner__intro"><p className="v2-kicker">Documenti utili</p><h1>Risorse</h1><p>Regolamenti approvati e documenti del Comitato, consultabili senza doverli cercare altrove.</p></header><Resources /></main><Footer /></>;
}
