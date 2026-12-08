import type * as z from "zod";
import { apiRequest, type ApiMethod } from "./apiClient";
import type { AdminReadResult } from "./adminApi";
import {
  partnerEnvelopeSchema,
  partnerFeatureCatalogSchema,
  partnerListSchema,
  partnerMachinesSchema,
  partnerMaterialSetResultSchema,
  type PartnerCreateInput,
  type PartnerListFilters,
  type PartnerPatchInput,
} from "@shared/admin/partners";
import { toParse } from "@shared/admin/parse";
import type { OnboardingError } from "@shared/onboarding/types";

const MALFORMED: OnboardingError = {
  code: "network",
  message: "The server answered in a shape this page does not understand. If you just saved, reload before trying again.",
};

const seg = encodeURIComponent;

async function call<S extends z.ZodTypeAny>(schema: S, method: ApiMethod, path: string, body?: unknown): Promise<AdminReadResult<z.infer<S>>> {
  const result = await apiRequest<unknown>(method, path, { api: "franchiseAdmin", serverMessages: true, ...(body === undefined ? {} : { body }) });
  if (!result.ok) return { ok: false, error: result.error, issues: [] };
  const parsed = toParse<z.infer<S>>(schema.safeParse(result.data));
  if (!parsed.ok) return { ok: false, error: MALFORMED, issues: parsed.issues };
  return { ok: true, data: parsed.data };
}

export const PARTNERS_QUERY_KEY = ["admin", "partners"] as const;
export const partnerQueryKey = (partnerId: string) => ["admin", "partner", partnerId] as const;

function query(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value !== undefined && value !== "") search.set(key, String(value));
  const text = search.toString();
  return text ? `?${text}` : "";
}

export const fetchPartners = (filters: PartnerListFilters = {}) =>
  call(partnerListSchema, "GET", `/admin/partners${query({ type: filters.type, q: filters.q?.trim(), status: filters.status, cursor: filters.cursor, pageSize: filters.pageSize })}`);

export const fetchPartner = (partnerId: string) => call(partnerEnvelopeSchema, "GET", `/admin/partners/${seg(partnerId)}`);

export const createPartner = (input: PartnerCreateInput) => call(partnerEnvelopeSchema, "POST", "/admin/partners", input);

export const updatePartner = (partnerId: string, input: PartnerPatchInput, expectedVersion: number) =>
  call(partnerEnvelopeSchema, "PATCH", `/admin/partners/${seg(partnerId)}`, { ...input, expectedVersion });

export const resendPartnerInvite = (partnerId: string) => call(partnerEnvelopeSchema, "POST", `/admin/partners/${seg(partnerId)}/invite`);

export const setPartnerDisabled = (partnerId: string, disabled: boolean, reason?: string) =>
  call(partnerEnvelopeSchema, "PUT", `/admin/partners/${seg(partnerId)}/disabled`, { disabled, ...(reason ? { reason } : {}) });

export const setPartnerFeatures = (partnerId: string, features: string[], expectedVersion: number) =>
  call(partnerEnvelopeSchema, "PUT", `/admin/partners/${seg(partnerId)}/features`, { features, expectedVersion });

export const setPartnerMaterialSet = (partnerId: string, setId: string | null, expectedVersion: number) =>
  call(partnerMaterialSetResultSchema, "PUT", `/admin/partners/${seg(partnerId)}/material-set`, { setId, expectedVersion });

export const fetchPartnerMachines = (partnerId: string) => call(partnerMachinesSchema, "GET", `/admin/partners/${seg(partnerId)}/machines`);

export const fetchPartnerFeatureCatalog = () => call(partnerFeatureCatalogSchema, "GET", "/admin/partner-features");
