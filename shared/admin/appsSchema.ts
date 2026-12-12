import * as z from "zod";

const count = z.number().int().min(0).catch(0);
const stamp = z.string().nullable().optional().transform((v) => v ?? null);
const person = z.string().nullable().optional().transform((v) => v ?? null);

export const releaseCountsSchema = z.object({
  onIt: count,
  offered: count,
  downloading: count,
  waiting: count,
  failed: count,
});

const emptyCounts = { onIt: 0, offered: 0, downloading: 0, waiting: 0, failed: 0 };

export const releaseSchema = z.object({
  versionCode: z.number().int(),
  versionName: z.string(),
  appName: z.string().nullable().optional().transform((v) => v ?? ""),
  sha256: z.string().optional(),
  size: z.number().min(0).catch(0),
  signedBy: z.string().nullable().optional().transform((v) => v ?? null),
  uploadedBy: person,
  uploadedAt: stamp,
  counts: releaseCountsSchema.optional().transform((v) => v ?? emptyCounts),
});

export const OFFER_STATES = ["pending", "active", "rejected", "stopped"] as const;

export const offerSchema = z.object({
  id: z.string().min(1),
  versionCode: z.number().int(),
  versionName: z.string().nullable().optional().transform((v) => v ?? null),
  serials: z.array(z.string()),
  note: z.string().nullable().optional().transform((v) => v ?? ""),
  state: z.enum(OFFER_STATES),
  requestedBy: person,
  requestedAt: stamp,
  approvedBy: person,
  approvedAt: stamp,
  counts: releaseCountsSchema.optional().transform((v) => v ?? emptyCounts),
});

export const auditRowSchema = z.object({
  at: stamp,
  by: person,
  action: z.string(),
  versionCode: z.number().int().nullable().optional().transform((v) => v ?? null),
  serials: z.array(z.string()).optional().transform((v) => v ?? []),
  note: z.string().nullable().optional().transform((v) => v ?? ""),
});

export const releasesSchema = z.object({ items: z.array(releaseSchema) });
export const releaseEnvelopeSchema = z.object({ release: releaseSchema });
export const offersSchema = z.object({ items: z.array(offerSchema) });
export const offerEnvelopeSchema = z.object({ offer: offerSchema.optional() });
export const auditSchema = z.object({
  items: z.array(auditRowSchema),
  nextCursor: z.string().nullable().optional().transform((v) => v ?? null),
});

export type Release = z.infer<typeof releaseSchema>;
export type Offer = z.infer<typeof offerSchema>;
export type AuditRow = z.infer<typeof auditRowSchema>;
export type OfferInput = { versionCode: number; serials: string[]; note: string };
