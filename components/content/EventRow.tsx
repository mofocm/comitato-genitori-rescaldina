import type { Event } from "../../content/types";

const formatter = new Intl.DateTimeFormat("it-IT", { day: "2-digit", month: "short", timeZone: "Europe/Rome" });

export function EventRow({ event }: { event: Event }) {
  const cancelled = event.status === "cancelled";
  return (
    <article className={`v2-event${cancelled ? " v2-event--cancelled" : ""}`}>
      <time dateTime={event.startsAt}>{formatter.format(new Date(event.startsAt))}</time>
      <div>{cancelled ? <strong className="v2-event__status">Annullato</strong> : null}<h3>{event.title}</h3>{event.location ? <p>{event.location}</p> : null}</div>
    </article>
  );
}
