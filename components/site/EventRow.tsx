import type { Event } from "../../content/types.ts";
import { institutes } from "../../config/institutes.ts";

const ROME = "Europe/Rome";
const dow = new Intl.DateTimeFormat("it-IT", { weekday: "short", timeZone: ROME });
const day = new Intl.DateTimeFormat("it-IT", { day: "2-digit", timeZone: ROME });
const mon = new Intl.DateTimeFormat("it-IT", { month: "short", timeZone: ROME });
const full = new Intl.DateTimeFormat("it-IT", {
  weekday: "long", day: "numeric", month: "long", year: "numeric",
  hour: "2-digit", minute: "2-digit", timeZone: ROME,
});

function audienceLabel(audience: Event["audience"]) {
  if (audience === "all") return "Tutti gli istituti";
  return institutes.find(({ id }) => id === audience)?.name ?? audience;
}

export function EventRow({ event }: { event: Event }) {
  const start = new Date(event.startsAt);
  const cancelled = event.status === "cancelled";

  return (
    <article className={`v3-event${cancelled ? " v3-event--off" : ""}`}>
      {/* La data in colonna fissa, cifre tabulari: l'agenda si scorre leggendo
          solo il margine sinistro. */}
      <time className="v3-event__when" dateTime={event.startsAt}>
        <span className="v3-event__dow">{dow.format(start)}</span>
        <span className="v3-event__day">{day.format(start)}</span>
        <span className="v3-event__mon">{mon.format(start)}</span>
      </time>

      <div>
        <h3 className="v3-event__title">
          {/* Barrato piu la parola: lo stato non e mai affidato al solo colore. */}
          {cancelled ? <span className="v3-event__off">Annullato</span> : null}
          {event.title}
        </h3>
        <span className="v3-event__where">
          {full.format(start)}
          {event.location ? ` · ${event.location}` : ""}
        </span>
        <span className="v3-tag">{audienceLabel(event.audience)}</span>
      </div>

      {event.externalUrl ? (
        <a className="v3-event__go" href={event.externalUrl} rel="noreferrer">
          Dettagli ↗
        </a>
      ) : null}
    </article>
  );
}
