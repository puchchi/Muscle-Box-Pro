import { apiRequest } from "./apiClient";
import type { AdminReadResult } from "./adminApi";
import type { OnboardingResult } from "@shared/onboarding/types";
import { toParse } from "@shared/admin/parse";
import {
  officeEnquiryPageSchema,
  officeEnquiryReceiptSchema,
  type OfficeEnquiryInput,
  type OfficeEnquiryReceipt,
} from "@shared/validation/officeEnquiry";
import type { z } from "zod";

export async function submitOfficeEnquiry(input: OfficeEnquiryInput): Promise<OnboardingResult<OfficeEnquiryReceipt>> {
  const result = await apiRequest<unknown>("POST", "/office/enquiries", {
    body: { ...input, source: "office-demo" },
  });
  if (!result.ok) return result;
  const parsed = officeEnquiryReceiptSchema.safeParse(result.data);
  if (!parsed.success) {
    return { ok: false, error: { code: "network", message: "We could not confirm your request. Please contact us before submitting again." } };
  }
  return { ok: true, data: parsed.data };
}

type OfficeEnquiryPage = z.infer<typeof officeEnquiryPageSchema>;

export async function fetchOfficeEnquiries(cursor?: string | null): Promise<AdminReadResult<OfficeEnquiryPage>> {
  const suffix = cursor ? `&cursor=${encodeURIComponent(cursor)}` : "";
  return readOfficeEnquiries(await apiRequest<unknown>("GET", `/admin/office-enquiries?limit=100${suffix}`));
}

export async function searchOfficeEnquiries(query: string, cursor: string | null): Promise<AdminReadResult<OfficeEnquiryPage>> {
  return readOfficeEnquiries(await apiRequest<unknown>("POST", "/admin/office-enquiries/search", { body: { query, limit: 100, cursor } }));
}

function readOfficeEnquiries(result: OnboardingResult<unknown>): AdminReadResult<OfficeEnquiryPage> {
  if (!result.ok) return { ok: false, error: result.error, issues: [] };
  const parsed = toParse(officeEnquiryPageSchema.safeParse(result.data));
  if (!parsed.ok) {
    return { ok: false, error: { code: "network", message: "The corporate enquiry list came back in a shape this page does not recognise." }, issues: parsed.issues };
  }
  return { ok: true, data: parsed.data };
}
