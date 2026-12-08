import * as z from "zod";

export const PARTNER_TYPES = ["gym", "wellness_center", "office", "mall", "franchise"] as const;
export type PartnerType = (typeof PARTNER_TYPES)[number];

export const HOST_TYPES = ["gym", "wellness_center", "office", "mall"] as const;
export type HostType = (typeof HOST_TYPES)[number];

export const partnerTypeSchema = z.enum(PARTNER_TYPES);

export const PARTNER_TYPE_LABEL: Record<PartnerType, string> = {
  gym: "Gym",
  wellness_center: "Wellness center",
  office: "Office",
  mall: "Mall",
  franchise: "Franchise",
};

export const partnerNameLabel = (type: PartnerType): string => `${PARTNER_TYPE_LABEL[type]} name`;

export const PARTNER_NAME_HINT = "Shown on their dashboard. Use the business name, not a person's.";

export const PARTNER_NAME_EXAMPLE: Record<PartnerType, string> = {
  gym: "Iron Temple Fitness",
  wellness_center: "Serenity Wellness",
  office: "Acme HQ",
  mall: "City Centre Mall",
  franchise: "Northline Beverages",
};

// "your gym", "your office": the possessive form the partner's own pages use.
export const PARTNER_TYPE_NOUN: Record<PartnerType, string> = {
  gym: "gym",
  wellness_center: "wellness center",
  office: "office",
  mall: "mall",
  franchise: "franchise",
};

export const isHostType = (type: PartnerType): type is HostType => type !== "franchise";

// Gym and franchise keep their agreement onboarding; the other types have none.
export const hasOnboarding = (type: PartnerType): boolean => type === "gym" || type === "franchise";
