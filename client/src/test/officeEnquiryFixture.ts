import type { OfficeEnquiryInput, OfficeEnquiryRecord } from "@shared/validation/officeEnquiry";

export const officeEnquiryInput: OfficeEnquiryInput = {
  name: "Asha Sharma",
  organisation: "Example Workplace",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  workplaceType: "office",
  location: "Bengaluru",
  dailyAttendance: 250,
  fundingPreference: "subsidised",
  message: "Hybrid attendance; interested in the options.",
};

export const officeEnquiryRecord: OfficeEnquiryRecord = {
  ...officeEnquiryInput,
  message: officeEnquiryInput.message ?? null,
  id: "office-enquiry-1",
  reference: "MBP-OF-7E19A263AF",
  createdAt: "2026-12-14T10:00:00.000Z",
  source: "office-demo",
};
