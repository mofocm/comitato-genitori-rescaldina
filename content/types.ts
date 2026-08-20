import type { InstituteId } from "../config/institutes.ts";

export type Audience = "all" | InstituteId;
export type PublicationStatus = "draft" | "review" | "published" | "archived";
export type EventStatus = PublicationStatus | "cancelled";
export type CommunicationCategory =
  | "notice"
  | "update"
  | "initiative"
  | "report"
  | "document";

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Attachment = {
  id: string;
  label: string;
  href: string;
  mediaType?: string;
};

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "link"; label: string; href: string }
  | { type: "image"; image: ImageAsset };

export type Communication = {
  id: string;
  routeId: string;
  title: string;
  summary: string;
  body: ContentBlock[];
  audience: Audience;
  category: CommunicationCategory;
  status: PublicationStatus;
  publishedAt: string;
  updatedAt: string;
  sourceLabel?: string;
  sourceUrl?: string;
  image?: ImageAsset;
  attachments: Attachment[];
  featured: boolean;
  urgentUntil?: string;
};

export type Event = {
  id: string;
  title: string;
  summary?: string;
  audience: Audience;
  status: EventStatus;
  startsAt: string;
  endsAt?: string;
  timezone: "Europe/Rome";
  location?: string;
  attendanceMode: "in-person" | "online" | "hybrid";
  externalUrl?: string;
  publishedAt: string;
};

export type ContentBundle = {
  communications: Communication[];
  events: Event[];
};
