import type { Event } from "../../content/types.ts";
import { EventRow } from "./EventRow.tsx";

/* Quando non ci sono date questa riga prende il posto dell'elenco. Mai
   "nessun appuntamento in programma": dice come funziona la convocazione, che
   e vero sempre, e cosi la pagina racconta un organismo vivo invece di un
   vuoto.

   Due fonti, e servono entrambe. Art. 6: almeno due riunioni per anno
   scolastico — non c'e una cadenza mensile, ma un minimo esiste e tacerlo lo
   fa sparire. Art. 7: le convoca il Presidente. La frase parla solo delle
   riunioni del Comitato: gli eventi di scuola e Comune finiscono in questo
   stesso elenco ma nessuno li convoca qui. */
export const CONVOCATION_NOTE =
  "Il Comitato si riunisce almeno due volte per anno scolastico, e ogni volta che ce n’è bisogno. Le convoca il Presidente quando serve, oppure su richiesta di un Coordinatore o di un terzo dei componenti. Appena una data è fissata, la trovi qui e nel gruppo Annunci.";

export function EventList({
  events,
  emptyNote = CONVOCATION_NOTE,
}: {
  events: readonly Event[];
  emptyNote?: string;
}) {
  if (events.length === 0) return <p className="v3-rhythm">{emptyNote}</p>;

  return (
    <div className="v3-events">
      {events.map((event) => (
        <EventRow event={event} key={event.id} />
      ))}
    </div>
  );
}
