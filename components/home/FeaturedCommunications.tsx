import type { Communication } from "../../content/types";
import { EmptyState } from "../content/EmptyState";
import { SectionHeading } from "../ui/SectionHeading";

export function FeaturedCommunications({ communications }: { communications: readonly Communication[] }) {
  return <section className="v2-section" id="comunicazioni"><SectionHeading eyebrow="Da sapere" id="comunicazioni-title" title="Comunicazioni" description="Aggiornamenti del Comitato, ordinati e facili da ritrovare." />{communications.length === 0 ? <EmptyState title="Nessuna comunicazione pubblicata al momento" description="Le comunicazioni confermate compariranno qui e resteranno consultabili nel tempo." /> : null}</section>;
}
