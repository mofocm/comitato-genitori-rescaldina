import { z } from "zod";

import { institutes } from "../config/institutes.ts";
import type { InstituteId } from "../config/institutes.ts";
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
  (value) =>
    (value.startsWith("/") && !value.startsWith("//")) ||
    httpUrlSchema.safeParse(value).success,
  { message: "URL asset non valido" },
);

const instituteIds = institutes.map(({ id }) => id);
const audienceSchema = z.enum(["all", ...instituteIds] as ["all", ...InstituteId[]]);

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
  audience: audienceSchema,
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
    audience: audienceSchema,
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

const contentBundleSchema: z.ZodType<ContentBundle> = z
  .object({
    communications: z.array(communicationSchema),
    events: z.array(eventSchema),
  })
  .strict()
  .superRefine((bundle, context) => {
    const ids = new Set<string>();
    const routeIds = new Set<string>();

    bundle.communications.forEach((communication, index) => {
      if (ids.has(communication.id)) {
        context.addIssue({
          code: "custom",
          message: "L'identificatore del contenuto deve essere univoco",
          path: ["communications", index, "id"],
        });
      }
      ids.add(communication.id);

      if (routeIds.has(communication.routeId)) {
        context.addIssue({
          code: "custom",
          message: "Il routeId della comunicazione deve essere univoco",
          path: ["communications", index, "routeId"],
        });
      }
      routeIds.add(communication.routeId);
    });

    bundle.events.forEach((event, index) => {
      if (ids.has(event.id)) {
        context.addIssue({
          code: "custom",
          message: "L'identificatore del contenuto deve essere univoco",
          path: ["events", index, "id"],
        });
      }
      ids.add(event.id);
    });
  });

export function parseContentBundle(input: unknown): ContentBundle {
  return contentBundleSchema.parse(input);
}
