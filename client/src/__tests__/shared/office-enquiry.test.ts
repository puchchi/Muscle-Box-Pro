import { describe, expect, it } from "vitest";
import { officeEnquiryInput, officeEnquiryRecord } from "@/test/officeEnquiryFixture";
import { officeEnquirySchema, officeEnquiryRecordSchema, officeEnquiryReceiptSchema } from "@shared/validation/officeEnquiry";
import { partnerHrefForOfficeEnquiry } from "@/pages/admin/officePartnerLink";

describe("office enquiries", () => {
  it("accepts and trims a workplace enquiry without requiring a company email domain", () => {
    const result = officeEnquirySchema.parse({ ...officeEnquiryInput, name: " Asha Sharma ", email: "asha@gmail.com" });
    expect(result.name).toBe("Asha Sharma");
    expect(result.email).toBe("asha@gmail.com");
  });

  it.each([
    ["name", " "], ["name", "a".repeat(121)], ["organisation", ""],
    ["organisation", "a".repeat(201)], ["email", "not-an-email"],
    ["phone", "----------"], ["phone", "+12345"],
    ["phone", "a".repeat(12)], ["location", ""],
    ["workplaceType", "gym"], ["fundingPreference", "free"],
    ["dailyAttendance", 0], ["dailyAttendance", -1], ["dailyAttendance", 1.5],
    ["dailyAttendance", 1_000_001], ["dailyAttendance", "250"],
    ["message", "a".repeat(2001)],
  ])("rejects invalid %s: %s", (field, value) => {
    expect(officeEnquirySchema.safeParse({ ...officeEnquiryInput, [field]: value }).success).toBe(false);
  });

  it("allows all workplace types and both funding models, without a message", () => {
    for (const workplaceType of ["office", "coworking", "business_park"]) {
      for (const fundingPreference of ["sponsored", "subsidised", "undecided"]) {
        expect(officeEnquirySchema.safeParse({ ...officeEnquiryInput, workplaceType, fundingPreference, message: undefined }).success).toBe(true);
      }
    }
  });

  it("requires a real reference before acknowledging a saved submission", () => {
    expect(officeEnquiryReceiptSchema.safeParse({}).success).toBe(false);
    expect(officeEnquiryReceiptSchema.safeParse({ reference: "" }).success).toBe(false);
    expect(officeEnquiryReceiptSchema.safeParse({ reference: "MBP-OF-7E19A263AF" }).success).toBe(true);
  });

  it("rejects incomplete admin projections instead of hiding workplace details", () => {
    expect(officeEnquiryRecordSchema.safeParse({ ...officeEnquiryRecord, dailyAttendance: undefined }).success).toBe(false);
    expect(officeEnquiryRecordSchema.safeParse({ ...officeEnquiryRecord, fundingPreference: undefined }).success).toBe(false);
  });

  it.each(["office", "coworking", "business_park"] as const)("maps %s leads to an office account, never gym onboarding", (workplaceType) => {
    const href = partnerHrefForOfficeEnquiry({ ...officeEnquiryRecord, workplaceType });
    const url = new URL(href, "https://www.muscleboxpro.com");
    expect(url.pathname).toBe("/admin/partners/new");
    expect(url.searchParams.get("type")).toBe("office");
    expect(url.searchParams.get("name")).toBe(officeEnquiryInput.organisation);
    expect(url.searchParams.get("email")).toBe(officeEnquiryInput.email);
    expect(url.searchParams.get("phone")).toBe(officeEnquiryInput.phone);
    expect(url.searchParams.get("source")).toBe("office-demo");
  });
});
