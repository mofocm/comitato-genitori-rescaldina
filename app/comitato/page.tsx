import { HowItWorks } from "../../components/home/HowItWorks";
import { Participation } from "../../components/home/Participation";
import { Footer } from "../../components/layout/Footer";
import { Header } from "../../components/layout/Header";

export const metadata = { title: "Il Comitato | Comitato Genitori Rescaldina", description: "Struttura, responsabilità e partecipazione nel Comitato Genitori Rescaldina.", alternates: { canonical: "https://comitatogenitorirescaldina.it/comitato/" } };

export default function CommitteePage() {
  return <><Header /><main className="v2-inner"><header className="v2-inner__intro"><p className="v2-kicker">La nostra struttura</p><h1>Il Comitato</h1><p>Un coordinamento tra i Comitati Genitori dei due istituti, vicino alle famiglie e al territorio.</p></header><HowItWorks /><Participation /></main><Footer /></>;
}
