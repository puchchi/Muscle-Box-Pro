import { beforeEach, describe, expect, it, vi } from "vitest";
import { officeEnquiryInput, officeEnquiryRecord } from "@/test/officeEnquiryFixture";

vi.mock("@/lib/apiClient", () => ({ apiRequest: vi.fn() }));
import { apiRequest } from "@/lib/apiClient";
import { fetchOfficeEnquiries, submitOfficeEnquiry } from "@/lib/officeEnquiryApi";
const request = vi.mocked(apiRequest);

beforeEach(() => request.mockReset());

describe("office enquiry API", () => {
  it("sends a corporate payload and explicit source to its own AWS endpoint", async () => {
    request.mockResolvedValue({ ok: true, data: { reference: officeEnquiryRecord.reference, emailed: true } });
    expect((await submitOfficeEnquiry(officeEnquiryInput)).ok).toBe(true);
    expect(request).toHaveBeenCalledWith("POST", "/office/enquiries", { body: { ...officeEnquiryInput, source: "office-demo" } });
  });

  it("does not turn a missing backend or storage failure into success", async () => {
    const failure = { ok: false as const, error: { code: "network" as const, message: "Unable to submit your request." } };
    request.mockResolvedValue(failure);
    expect(await submitOfficeEnquiry(officeEnquiryInput)).toEqual(failure);
  });

  it("rejects a 2xx without the required reference", async () => {
    request.mockResolvedValue({ ok: true, data: { message: "Success" } });
    expect((await submitOfficeEnquiry(officeEnquiryInput)).ok).toBe(false);
  });

  it("accepts a saved enquiry even if the acknowledgement email failed", async () => {
    const data = { reference: officeEnquiryRecord.reference, emailed: false };
    request.mockResolvedValue({ ok: true, data });
    expect(await submitOfficeEnquiry(officeEnquiryInput)).toEqual({ ok: true, data });
  });

  it("accepts a deduplicated reference without claiming a new email", async () => {
    request.mockResolvedValue({ ok: true, data: { reference: officeEnquiryRecord.reference } });
    expect(await submitOfficeEnquiry(officeEnquiryInput)).toEqual({ ok: true, data: { reference: officeEnquiryRecord.reference } });
  });

  it("reads corporate enquiries separately from the legacy leads kinds", async () => {
    const data = { enquiries: [officeEnquiryRecord], total: null };
    request.mockResolvedValue({ ok: true, data });
    expect(await fetchOfficeEnquiries()).toEqual({ ok: true, data });
    expect(request).toHaveBeenCalledWith("GET", "/admin/office-enquiries?limit=100");
  });

  it("reports a malformed admin projection instead of rendering missing fields", async () => {
    request.mockResolvedValue({ ok: true, data: { enquiries: [{ ...officeEnquiryRecord, source: undefined }], total: 1 } });
    const result = await fetchOfficeEnquiries();
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.issues.length).toBeGreaterThan(0);
  });
});
