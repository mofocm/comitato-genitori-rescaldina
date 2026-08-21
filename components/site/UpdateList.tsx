import type { Communication } from "../../content/types.ts";
import { institutes } from "../../config/institutes.ts";

const ROME = "Europe/Rome";
const shortDate = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: ROME,
});

// Le etichette che i genitori leggono. In Notion la categoria e una scelta
// dell'autore; qui diventa una parola sola, perche in una riga di elenco non
// c'e spazio per una spiegazione e non serve.
const CATEGORY_LABELS: Record<Communication["category"], string> = {
  notice: "Avviso",
  update: "Aggiornamento",
  initiative: "Iniziativa",
  report: "Resoconto",
  document: "Documento",
};

export function categoryLabel(category: Communication["category"]) {
  return CATEGORY_LABELS[category];
}

export function audienceLabel(audience: Communication["audience"]) {
  if (audience === "all") return "Tutti gli istituti";
  return institutes.find(({ id }) => id === audience)?.name ?? audience;
}

export function formatUpdateDate(iso: string) {
  return shortDate.format(new Date(iso));
}

/**
 * Se una comunicazione e urgente adesso.
 *
 * "Adesso" e il momento in cui il sito viene generato, non quello della
 * visita: le pagine sono file statici. Un'urgenza scaduta resta quindi
 * visibile fino alla ripubblicazione successiva, ed e il motivo per cui la
 * scadenza va messa larga invece che precisa al minuto.
 */
export function isUrgentNow(communication: Communication, now: Date = new Date()) {
  return (
    communication.urgentUntil !== undefined &&
    Date.parse(communication.urgentUntil) > now.getTime()
  );
}

const romeDay = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: ROME,
});

/**
 * Se una comunicazione e stata davvero aggiornata dopo la pubblicazione.
 *
 * Il confronto e fra giorni, non fra istanti. Notion tiene "ultima modifica"
 * al secondo e quasi non coincide mai con la data di pubblicazione, che e un
 * giorno: confrontando gli istanti, ogni comunicazione direbbe "aggiornata
 * il" fin dal primo minuto, e la parola smetterebbe di voler dire qualcosa.
 */
export function isUpdatedLater(communication: Communication) {
  return romeDay.format(new Date(communication.updatedAt)) >
    romeDay.format(new Date(communication.publishedAt));
}

export function UpdateRow({ communication }: { communication: Communication }) {
  const archived = communication.status === "archived";
  const urgent = isUrgentNow(communication);

  return (
    <a className="v3-update" href={`/aggiornamenti/${communication.routeId}/`}>
      <div className="v3-update__main">
        <h3 className="v3-update__title">
          {/* Parola, non solo colore: lo stato non e mai affidato alla tinta. */}
          {urgent ? <span className="v3-update__flag">Urgente</span> : null}
          {communication.title}
        </h3>
        <p className="v3-update__summary">{communication.summary}</p>
        <span className="v3-tag">{categoryLabel(communication.category)}</span>
        {communication.audience === "all" ? null : (
          <span className="v3-tag">{audienceLabel(communication.audience)}</span>
        )}
        {archived ? <span className="v3-tag">Archiviato</span> : null}
      </div>

      <time className="v3-update__when" dateTime={communication.publishedAt}>
        {formatUpdateDate(communication.publishedAt)}
      </time>
    </a>
  );
}

export function UpdateList({ communications }: { communications: readonly Communication[] }) {
  return (
    <div className="v3-updates">
      {communications.map((communication) => (
        <UpdateRow communication={communication} key={communication.id} />
      ))}
    </div>
  );
}
