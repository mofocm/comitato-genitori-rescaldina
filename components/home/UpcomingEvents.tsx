import type { Event } from "../../content/types";
import { EmptyState } from "../content/EmptyState";
import { EventRow } from "../content/EventRow";
import { SectionHeading } from "../ui/SectionHeading";

export function UpcomingEvents({ events }: { events: readonly Event[] }) {
  return <section className="v2-agenda" id="agenda"><SectionHeading eyebrow="Agenda" id="agenda-title" title="Prossimi appuntamenti" description="Riunioni, tavoli di confronto e iniziative aperte alle famiglie." /><div className="v2-agenda__list">{events.length ? events.map((event) => <EventRow event={event} key={event.id} />) : <EmptyState title="Calendario in aggiornamento" description="Le nuove date verranno pubblicate qui e condivise attraverso i canali del Comitato." />}</div></section>;
}
