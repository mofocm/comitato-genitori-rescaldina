import type { Event } from "../../content/types.ts";
import { EventRow } from "./EventRow.tsx";

/* Quando non ci sono date questa riga prende il posto dell'elenco. Mai
   "nessun appuntamento in programma": dice come funziona la convocazione, che
   e vero sempre, e cosi la pagina racconta un organismo vivo invece di un
   vuoto. Fonte: Regolamento Rescaldina, art. 7 — nessuna cadenza fissa. */
export const CONVOCATION_NOTE =
  "Le convoca il Presidente quando serve, oppure su richiesta di un Coordinatore o di un terzo dei componenti. Appena una data è fissata, la trovi qui e nel gruppo Annunci.";

export function EventList({
  events,
  emptyNote = CONVOCATION_NOTE,
}: {
  events: readonly Event[];
  emptyNote?: string;
}) {
  if (events.length === 0) return <p className="v3-rhythm">{emptyNote}</p>;

  return (
    <div>
      {events.map((event) => (
        <EventRow event={event} key={event.id} />
      ))}
    </div>
  );
}
