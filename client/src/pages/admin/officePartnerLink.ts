import type { OfficeEnquiryRecord } from "@shared/validation/officeEnquiry";

export function partnerHrefForOfficeEnquiry(enquiry: OfficeEnquiryRecord): string {
  const params = new URLSearchParams({
    type: "office",
    source: "office-demo",
    name: enquiry.organisation,
    email: enquiry.email,
    phone: enquiry.phone,
  });
  return `/admin/partners/new?${params.toString()}`;
}
