import { z } from "zod";

export const WORKPLACE_TYPES = ["office", "coworking", "business_park"] as const;
export type WorkplaceType = (typeof WORKPLACE_TYPES)[number];
export const WORKPLACE_LABELS: Record<WorkplaceType, string> = {
  office: "Corporate office",
  coworking: "Coworking space",
  business_park: "Business park",
};

export const FUNDING_PREFERENCES = ["sponsored", "subsidised", "undecided"] as const;
export type FundingPreference = (typeof FUNDING_PREFERENCES)[number];
export const FUNDING_LABELS: Record<FundingPreference, string> = {
  sponsored: "Employer-sponsored",
  subsidised: "Employer-subsidised",
  undecided: "Help us decide",
};

export const officeEnquirySchema = z.object({
  name: z.string().trim().min(2, "Your name is required").max(120, "Please keep your name under 120 characters"),
  organisation: z.string().trim().min(2, "Organisation name is required").max(200, "Please keep the organisation name under 200 characters"),
  email: z.string().trim().max(254).email("Enter a valid email address"),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(30, "Enter a valid phone number")
    .regex(/^\+?[\d ()-]+$/, "Enter a valid phone number")
    .refine((value) => value.replace(/\D/g, "").length >= 10, "Enter a valid phone number"),
  workplaceType: z.enum(WORKPLACE_TYPES, { required_error: "Choose your workplace type" }),
  location: z.string().trim().min(2, "City or location is required").max(200, "Please keep the location under 200 characters"),
  dailyAttendance: z.number({ required_error: "Enter the approximate daily attendance", invalid_type_error: "Enter the approximate daily attendance" })
    .int("Enter a whole number").min(1, "Enter at least one person").max(1_000_000, "Please check the attendance"),
  fundingPreference: z.enum(FUNDING_PREFERENCES),
  message: z.string().trim().max(2000, "Please keep the message under 2000 characters").optional(),
});

export type OfficeEnquiryInput = z.infer<typeof officeEnquirySchema>;
export const officeEnquiryRequestSchema = officeEnquirySchema.extend({
  source: z.literal("office-demo"),
});

export const officeEnquiryReceiptSchema = z.object({
  reference: z.string().startsWith("MBP-OF-").min(8),
  emailed: z.boolean().optional(),
});
export type OfficeEnquiryReceipt = z.infer<typeof officeEnquiryReceiptSchema>;

export const officeEnquiryRecordSchema = officeEnquiryRequestSchema.extend({
  id: z.string().min(1),
  reference: officeEnquiryReceiptSchema.shape.reference,
  createdAt: z.string().datetime({ offset: true }),
  message: z.string().nullable(),
});
export type OfficeEnquiryRecord = z.infer<typeof officeEnquiryRecordSchema>;

export const officeEnquiryPageSchema = z.object({
  enquiries: z.array(officeEnquiryRecordSchema),
  total: z.number().int().nonnegative().nullable(),
  nextCursor: z.string().nullable().optional(),
  capped: z.boolean().optional(),
});
