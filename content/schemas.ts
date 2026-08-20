import { z } from "zod";

import type { ContentBundle } from "./types.ts";

const textSchema = z.string().trim().min(1);
const dateTimeSchema = z.string().datetime({ offset: true });
const httpUrlSchema = z
  .string()
  .url()
  .refine((value) => ["http:", "https:"].includes(new URL(value).protocol), {
    message: "URL con protocollo non ammesso",
  });
const assetUrlSchema = z.string().refine(
  (value) => value.startsWith("/") || httpUrlSchema.safeParse(value).success,
  { message: "URL asset non valido" },
);

const imageAssetSchema = z.object({
  src: assetUrlSchema,
  alt: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const attachmentSchema = z.object({
  id: textSchema,
  label: textSchema,
  href: assetUrlSchema,
  mediaType: textSchema.optional(),
});

const contentBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("paragraph"), text: textSchema }),
  z.object({ type: z.literal("heading"), level: z.union([z.literal(2), z.literal(3)]), text: textSchema }),
  z.object({ type: z.literal("list"), ordered: z.boolean(), items: z.array(textSchema).min(1) }),
  z.object({ type: z.literal("quote"), text: textSchema, attribution: textSchema.optional() }),
  z.object({ type: z.literal("link"), label: textSchema, href: httpUrlSchema }),
  z.object({ type: z.literal("image"), image: imageAssetSchema }),
]);

const communicationSchema = z.object({
  id: textSchema,
  routeId: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: textSchema,
  summary: textSchema,
  body: z.array(contentBlockSchema),
  audience: z.enum(["all", "dante", "manzoni"]),
  category: z.enum(["notice", "update", "initiative", "report", "document"]),
  status: z.enum(["draft", "review", "published", "archived"]),
  publishedAt: dateTimeSchema,
  updatedAt: dateTimeSchema,
  sourceLabel: textSchema.optional(),
  sourceUrl: httpUrlSchema.optional(),
  image: imageAssetSchema.optional(),
  attachments: z.array(attachmentSchema),
  featured: z.boolean(),
  urgentUntil: dateTimeSchema.optional(),
});

const eventSchema = z
  .object({
    id: textSchema,
    title: textSchema,
    summary: textSchema.optional(),
    audience: z.enum(["all", "dante", "manzoni"]),
    status: z.enum(["draft", "review", "published", "archived", "cancelled"]),
    startsAt: dateTimeSchema,
    endsAt: dateTimeSchema.optional(),
    timezone: z.literal("Europe/Rome"),
    location: textSchema.optional(),
    attendanceMode: z.enum(["in-person", "online", "hybrid"]),
    externalUrl: httpUrlSchema.optional(),
    publishedAt: dateTimeSchema,
  })
  .refine((event) => !event.endsAt || Date.parse(event.endsAt) >= Date.parse(event.startsAt), {
    message: "La fine dell'evento non può precedere l'inizio",
    path: ["endsAt"],
  });

const contentBundleSchema = z
  .object({
    communications: z.array(communicationSchema),
    events: z.array(eventSchema),
  })
  .strict();

export function parseContentBundle(input: unknown): ContentBundle {
  return contentBundleSchema.parse(input) as ContentBundle;
}
