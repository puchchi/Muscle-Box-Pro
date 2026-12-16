import * as z from "zod";
import { PARTNER_TYPE_LABEL, partnerTypeSchema, type PartnerType } from "./partnerTypes";

// mbp-backend services/machine/src/admin/lib/permissions.ts, in its order.
export const PERMISSIONS = [
  "machines.list.view",
  "machines.health.view",
  "machines.salesToday.view",
  "machines.add.edit",
  "machines.factoryPinBulk.edit",
  "settings.facts.view",
  "settings.name.view",
  "settings.name.edit",
  "settings.machineNumber.view",
  "settings.machineNumber.edit",
  "settings.servicePhone.view",
  "settings.servicePhone.edit",
  "settings.location.view",
  "settings.location.edit",
  "settings.hotWater.view",
  "settings.hotWater.edit",
  "settings.coldWater.view",
  "settings.coldWater.edit",
  "settings.enabled.view",
  "settings.enabled.edit",
  "settings.qrPay.view",
  "settings.qrPay.edit",
  "settings.freeVend.view",
  "settings.freeVend.edit",
  "owner.view",
  "owner.move.edit",
  "machineGoods.view",
  "machineGoods.add.edit",
  "machineGoods.listing.view",
  "machineGoods.listing.edit",
  "machineGoods.price.view",
  "machineGoods.price.edit",
  "machineGoods.sort.view",
  "machineGoods.sort.edit",
  "stock.view",
  "stock.restock.edit",
  "stock.history.view",
  "machineVoices.view",
  "machineVoices.edit",
  "pins.operator.view",
  "pins.operator.edit",
  "pins.factory.view",
  "pins.factory.edit",
  "remote.mqtt.edit",
  "remote.clean.edit",
  "remote.door.edit",
  "remote.lock.edit",
  "remote.unlock.edit",
  "remote.water.edit",
  "remote.uploadLog.edit",
  "remote.reload.edit",
  "remote.restart.edit",
  "remote.live.view",
  "alerts.view",
  "alerts.edit",
  "deviceSettings.view",
  "dataSync.view",
  "files.logs.view",
  "files.backups.view",
  "logs.equipment.view",
  "logs.operations.view",
  "orders.view",
  "stats.view",
  "feedback.view",
  "feedback.edit",
  "redeemCodes.view",
  "redeemCodes.edit",
  "shopOrders.view",
  "shopOrders.refund.edit",
  "customers.view",
  "customers.edit",
  "customers.refund.edit",
  "goodsLibrary.view",
  "goodsLibrary.edit",
  "materials.view",
  "materials.edit",
  "discounts.view",
  "discounts.edit",
  "newProducts.view",
  "newProducts.edit",
  "ads.view",
  "ads.edit",
  "voiceDefaults.view",
  "voiceDefaults.edit",
  "qr.view",
  "qr.edit",
  "operators.view",
  "operators.edit",
  "inventory.view",
  "inventory.edit",
  "assets.view",
  "assets.edit",
  "apps.view",
  "apps.edit",
  "apps.approve.edit",
  "partners.view",
  "partners.edit",
  "partners.viewAs.edit",
  "materialSets.view",
  "materialSets.edit",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

const KNOWN: ReadonlySet<string> = new Set(PERMISSIONS);

export const VIEWER_ROLES = ["admin", "franchise", "partner", "operator"] as const;
export type ViewerRole = (typeof VIEWER_ROLES)[number];

export type MachineViewer = {
  role: ViewerRole;
  name: string;
  email: string | null;
  operatorId: string | null;
  franchiseId: string | null;
  partnerId: string | null;
  partnerType: PartnerType | null;
  partnerName: string | null;
  materialSetId?: string | null;
  can: ReadonlySet<Permission>;
};

export const viewerSchema = z
  .object({
    role: z.enum(VIEWER_ROLES),
    name: z.string(),
    email: z.string().nullable().catch(null),
    operatorId: z.string().nullable().optional().catch(null).transform((v) => v ?? null),
    franchiseId: z.string().nullable().catch(null),
    partnerId: z.string().nullable().catch(null),
    partnerType: partnerTypeSchema.nullable().optional().catch(null).transform((v) => v ?? null),
    partnerName: z.string().nullable().optional().catch(null).transform((v) => v ?? null),
    materialSetId: z.string().nullable().optional().catch(undefined),
    can: z.array(z.string()),
  })
  .transform(
    (raw): MachineViewer => ({
      ...raw,
      can: new Set(raw.can.filter((p): p is Permission => KNOWN.has(p))),
    }),
  );

export const adminViewer = (name: string, email: string): MachineViewer => ({
  role: "admin",
  name,
  email,
  operatorId: null,
  franchiseId: null,
  partnerId: null,
  partnerType: null,
  partnerName: null,
  can: new Set(PERMISSIONS),
});

// A partner is worded by what it is: "Office", "Mall". Without a type it is just "Partner".
export const roleLabelOf = (viewer: Pick<MachineViewer, "role" | "partnerType">): string =>
  viewer.role === "partner" && viewer.partnerType ? PARTNER_TYPE_LABEL[viewer.partnerType] : ROLE_LABEL[viewer.role];

// Under the name in the account menu, where a bare "Office" reads as a place rather than who you are.
export const roleTitleOf = (viewer: Pick<MachineViewer, "role" | "partnerType">): string => {
  if (viewer.role === "partner" && viewer.partnerType) return `${PARTNER_TYPE_LABEL[viewer.partnerType]} partner`;
  return viewer.role === "franchise" ? "Franchise owner" : ROLE_LABEL[viewer.role];
};

export const ROLE_LABEL: Record<ViewerRole, string> = {
  admin: "MBP team",
  franchise: "Franchise",
  partner: "Partner",
  operator: "Operator",
};
