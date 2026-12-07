import * as z from "zod";
import { PHONE_RE } from "./invite";
import { toParse, type AdminParse } from "./parse";
import { partnerTypeSchema, type PartnerType } from "./partnerTypes";

export const PARTNER_LIMITS = { name: { min: 2, max: 200 } };

const id = z.string().min(1);
const count = z.number().int().min(0);
const instant = z.string().nullable();
const version = z.number().int().min(0);

export const PARTNER_STATUS_LABEL: Record<string, string> = {
  draft: "Draft",
  invited: "Invited",
  active: "Active",
  disabled: "Disabled",
};

export const partnerStatusLabel = (status: string): string =>
  PARTNER_STATUS_LABEL[status] ?? status.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

const partnerRowSchema = z.object({
  partnerId: id,
  partnerType: partnerTypeSchema,
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  status: z.string(),
  machineCount: count,
  features: z.array(z.string()).optional().transform((v) => v ?? []),
  materialSet: z
    .object({ setId: id, name: z.string() })
    .nullable()
    .optional()
    .transform((v) => v ?? null),
  franchise: z
    .object({ franchiseId: id, name: z.string().nullable().transform((n) => n ?? "") })
    .nullable()
    .optional()
    .transform((v) => v ?? null),
  hasOnboarding: z.boolean().optional().transform((v) => v === true),
  createdAt: z.string(),
});

export const partnerListSchema = z.object({
  items: z.array(partnerRowSchema),
  nextCursor: z.string().nullable().optional().transform((v) => v ?? null),
});

export const partnerSchema = partnerRowSchema.extend({
  version,
  updatedAt: instant.optional().transform((v) => v ?? null),
  updatedBy: z.string().nullable().optional().transform((v) => v ?? null),
  invite: z
    .object({
      state: z.string(),
      sentAt: instant.optional().transform((v) => v ?? null),
      expiresAt: instant.optional().transform((v) => v ?? null),
    })
    .nullable()
    .optional()
    .transform((v) => v ?? null),
  ownershipVersion: version.optional().transform((v) => v ?? 0),
});

export const partnerEnvelopeSchema = z.object({
  partner: partnerSchema,
  inviteSent: z.boolean().optional().transform((v) => v === true),
});

export const partnerMaterialSetResultSchema = z.object({
  partner: partnerSchema,
  machinesUpdated: count.optional().transform((v) => v ?? 0),
  goodsUnlisted: count.optional().transform((v) => v ?? 0),
});

export const partnerFeatureCatalogSchema = z.object({
  items: z.array(z.object({ key: id, label: z.string(), description: z.string(), grants: z.array(z.string()).optional().transform((v) => v ?? []) })),
});

export const partnerMachinesSchema = z.object({
  items: z.array(
    z.object({
      sn: id,
      name: z.string().nullable().optional().transform((v) => v ?? ""),
      model: z.string().nullable().optional().transform((v) => v ?? ""),
      status: z.string().nullable().optional().transform((v) => v ?? ""),
      since: instant.optional().transform((v) => v ?? null),
    }),
  ),
});

export type PartnerRow = z.infer<typeof partnerListSchema>["items"][number];
export type Partner = z.infer<typeof partnerSchema>;
export type PartnerFeature = z.infer<typeof partnerFeatureCatalogSchema>["items"][number];
export type PartnerMachine = z.infer<typeof partnerMachinesSchema>["items"][number];

export type PartnerListFilters = { type?: PartnerType; q?: string; status?: string; cursor?: string; pageSize?: number };

export type PartnerFields = { name: string; email: string; phone: string };
export type PartnerCreateInput = PartnerFields & { partnerType: PartnerType; sendInvite?: boolean; franchiseId?: string | null };
export type PartnerPatchInput = Partial<PartnerFields> & { franchiseId?: string | null };

const emailSchema = z.string().email();

export function checkPartnerFields(values: PartnerFields, only?: ReadonlyArray<keyof PartnerFields>): { errors: Partial<Record<keyof PartnerFields, string>>; fields: PartnerFields | null } {
  const errors: Partial<Record<keyof PartnerFields, string>> = {};
  const want = (key: keyof PartnerFields) => !only || only.includes(key);
  const name = values.name.trim();
  const email = values.email.trim().toLowerCase();
  const phone = values.phone.trim();
  if (want("name")) {
    if (name.length < PARTNER_LIMITS.name.min) errors.name = `At least ${PARTNER_LIMITS.name.min} characters.`;
    else if (name.length > PARTNER_LIMITS.name.max) errors.name = `Up to ${PARTNER_LIMITS.name.max} characters.`;
  }
  if (want("email") && !emailSchema.safeParse(email).success) errors.email = "A valid email is required.";
  if (want("phone") && !PHONE_RE.test(phone)) errors.phone = "A valid phone number is required.";
  return Object.keys(errors).length > 0 ? { errors, fields: null } : { errors, fields: { name, email, phone } };
}

export const parsePartnerList = (raw: unknown): AdminParse<z.infer<typeof partnerListSchema>> => toParse(partnerListSchema.safeParse(raw));

export type { PartnerType };
