import { partnerListSchema, partnerSchema } from "@shared/admin/partners";

export const partnerWire = (over: Record<string, unknown> = {}) => ({
  partnerId: "p1",
  partnerType: "office",
  name: "Acme HQ",
  email: "ops@acme.in",
  phone: "9876543210",
  status: "active",
  machineCount: 3,
  features: [],
  materialSet: null,
  franchise: null,
  hasOnboarding: false,
  createdAt: "2026-12-01T05:00:00.000Z",
  version: 2,
  updatedAt: "2026-12-02T05:00:00.000Z",
  updatedBy: "ops@mbp.in",
  invite: null,
  ownershipVersion: 4,
  ...over,
});

export const partner = (over: Record<string, unknown> = {}) => partnerSchema.parse(partnerWire(over));

export const partnerList = (items: Record<string, unknown>[] = [{}], nextCursor: string | null = null) =>
  partnerListSchema.parse({ items: items.map((over) => partnerWire(over)), nextCursor });
