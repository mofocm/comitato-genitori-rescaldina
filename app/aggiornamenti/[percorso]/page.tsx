/* eslint-disable @next/next/no-html-link-for-pages -- l'export statico deve usare
   navigazioni complete: sul web hosting non esiste un server RSC. */

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFrame } from "../../../components/layout/SiteFrame.tsx";
import { UpdateAttachments, UpdateBody } from "../../../components/site/UpdateBody.tsx";
import {
  audienceLabel,
  categoryLabel,
  formatUpdateDate,
  isUpdatedLater,
  isUrgentNow,
} from "../../../components/site/UpdateList.tsx";
import { findUpdate, updateRoutes } from "../../../content/site-content.ts";

type Params = { params: Promise<{ percorso: string }> };

/**
 * Le pagine da costruire.
 *
 * L'esportazione statica non scopre le rotte: senza questo elenco le pagine
 * di dettaglio non esisterebbero, e i collegamenti dell'archivio porterebbero
 * tutti a un 404.
 */
export async function generateStaticParams() {
  const routes = await updateRoutes();
  return routes.map((percorso) => ({ percorso }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { percorso } = await params;
  const update = await findUpdate(percorso);
  if (!update) return { title: "Pagina non trovata | Comitato Genitori Rescaldina" };

  return {
    title: `${update.title} | Comitato Genitori Rescaldina`,
    description: update.summary,
    alternates: { canonical: `/aggiornamenti/${update.routeId}/` },
  };
}

export default async function Update({ params }: Params) {
  const { percorso } = await params;
  const update = await findUpdate(percorso);
  if (!update) notFound();

  const urgent = isUrgentNow(update);
  const updated = isUpdatedLater(update);

  return (
    <SiteFrame>
      <div className="v3-page v3-pad v3-wide">
        <div className="v3-prose">
          <p className="v3-eyebrow">{categoryLabel(update.category)}</p>
          <h1 className="v3-h1">{update.title}</h1>
          <p className="v3-lede">{update.summary}</p>

          <p className="v3-update__meta">
            {/* Parola e non solo colore, come per gli appuntamenti annullati. */}
            {urgent ? <span className="v3-update__flag">Urgente</span> : null}
            <time dateTime={update.publishedAt}>{formatUpdateDate(update.publishedAt)}</time>
            {updated ? ` · aggiornata il ${formatUpdateDate(update.updatedAt)}` : ""}
            {update.audience === "all" ? "" : ` · ${audienceLabel(update.audience)}`}
            {update.status === "archived" ? " · archiviata" : ""}
          </p>
        </div>

        <div className="v3-prose v3-update__body">
          <UpdateBody blocks={update.body} />

          {update.sourceUrl ? (
            <p>
              Fonte:{" "}
              <a href={update.sourceUrl} rel="noreferrer">
                {update.sourceLabel ?? update.sourceUrl}
              </a>
            </p>
          ) : update.sourceLabel ? (
            <p>Fonte: {update.sourceLabel}</p>
          ) : null}

          <UpdateAttachments attachments={update.attachments} />

          <p className="v3-rhythm" style={{ marginTop: 34 }}>
            <a href="/aggiornamenti/">← Comunicazioni e iniziative</a>
          </p>
        </div>
      </div>
    </SiteFrame>
  );
}
