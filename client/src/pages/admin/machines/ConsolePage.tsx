"use client";

import { Suspense, useEffect, type ComponentType } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import type { ViewerRole } from "@shared/admin/viewerSchema";
import { AdminChecking } from "../AdminShell";
import { CONSOLE_BASE, consoleHref } from "./consolePaths";
import { useMachineGuard } from "./viewer";

type Params = Record<string, string>;
type Entry = { Component: ComponentType<any>; props?: (params: Params) => Record<string, unknown> };

const page = (load: () => Promise<{ default: ComponentType<any> }>): ComponentType<any> => dynamic(load);

const Promotions = page(() => import("../AdminMachinePromotions"));
const PromotionNew = page(() => import("../AdminMachinePromotionNew"));
const PromotionDetail = page(() => import("../AdminMachinePromotionDetail"));

const ENTRIES: Record<string, Entry> = {
  machines: { Component: page(() => import("../AdminMachines")) },
  "machine-new": { Component: page(() => import("../AdminMachineNew")) },
  account: { Component: page(() => import("../AdminAccount")) },
  alerts: { Component: page(() => import("../AdminMachineAlerts")) },
  apps: { Component: page(() => import("../AdminMachineApps")) },
  ads: { Component: page(() => import("../AdminMachineAds")) },
  ad: { Component: page(() => import("../AdminMachineAdDetail")), props: (p) => ({ adId: p.adId }) },
  assets: { Component: page(() => import("../AdminMachineAssets")) },
  customers: { Component: page(() => import("../AdminShopCustomers")) },
  customer: { Component: page(() => import("../AdminShopCustomerDetail")), props: (p) => ({ customerId: p.customerId }) },
  "device-settings": { Component: page(() => import("../AdminDeviceSettings")) },
  discounts: { Component: Promotions, props: () => ({ kind: "discount" }) },
  "discount-new": { Component: PromotionNew, props: () => ({ kind: "discount" }) },
  discount: { Component: PromotionDetail, props: (p) => ({ kind: "discount", promoId: p.promoId }) },
  feedback: { Component: page(() => import("../AdminMachineFeedback")) },
  goods: { Component: page(() => import("../AdminMachineGoods")) },
  "good-new": { Component: page(() => import("../AdminMachineGoodNew")) },
  good: { Component: page(() => import("../AdminMachineGoodEdit")), props: (p) => ({ goodsId: p.goodsId }) },
  inventory: { Component: page(() => import("../AdminInventoryStock")) },
  "inventory-costs": { Component: page(() => import("../AdminInventoryCosts")) },
  "inventory-history": { Component: page(() => import("../AdminInventoryHistory")) },
  "inventory-items": { Component: page(() => import("../AdminInventoryItems")) },
  "inventory-warehouses": { Component: page(() => import("../AdminInventoryWarehouses")) },
  logs: { Component: page(() => import("../AdminMachineLogs")) },
  materials: { Component: page(() => import("../AdminMachineMaterials")) },
  "new-products": { Component: Promotions, props: () => ({ kind: "new" }) },
  "new-product-new": { Component: PromotionNew, props: () => ({ kind: "new" }) },
  "new-product": { Component: PromotionDetail, props: (p) => ({ kind: "new", promoId: p.promoId }) },
  operators: { Component: page(() => import("../AdminMachineOperators")) },
  orders: { Component: page(() => import("../AdminMachineOrders")) },
  order: { Component: page(() => import("../AdminMachineOrderDetail")), props: (p) => ({ orderId: p.orderId }) },
  qr: { Component: page(() => import("../AdminMachineQr")) },
  "redeem-codes": { Component: page(() => import("../AdminMachineRedeemCodes")) },
  "redeem-code-new": { Component: page(() => import("../AdminMachineRedeemCodeNew")) },
  "redeem-code": { Component: page(() => import("../AdminMachineRedeemCodeDetail")), props: (p) => ({ code: p.code }) },
  "shop-orders": { Component: page(() => import("../AdminShopOrders")) },
  "shop-order": { Component: page(() => import("../AdminShopOrderDetail")), props: (p) => ({ orderId: p.orderId }) },
  statistics: { Component: page(() => import("../AdminMachineStatistics")) },
  sync: { Component: page(() => import("../AdminMachineSync")) },
  voices: { Component: page(() => import("../AdminMachineVoices")) },
  unregistered: { Component: page(() => import("../AdminMachinesUnregistered")) },
  machine: { Component: page(() => import("../AdminMachineDetail")), props: (p) => ({ sn: p.sn }) },
  "machine-files": { Component: page(() => import("../AdminMachineFiles")), props: (p) => ({ sn: p.sn }) },
};

export function ConsolePage({ role, routeId, params }: { role: ViewerRole; routeId: string; params: Params }) {
  const guard = useMachineGuard();
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const viewerRole = guard.state === "ready" ? guard.session.role : null;
  const wrongPrefix = viewerRole !== null && viewerRole !== role;

  useEffect(() => {
    if (!wrongPrefix || viewerRole === null) return;
    const base = CONSOLE_BASE[role];
    const rest = pathname.startsWith(base) ? pathname.slice(base.length) : "";
    const path = role === "admin" ? rest.replace(/^\/machines(?=\/|$)/, "") : rest;
    router.replace(`${consoleHref(viewerRole, path || "/")}${window.location.search}`);
  }, [wrongPrefix, viewerRole, role, pathname, router]);

  const entry = ENTRIES[routeId];
  if (guard.state === "checking" || wrongPrefix || !entry) return <AdminChecking />;
  const { Component, props } = entry;
  return (
    <Suspense fallback={<AdminChecking />}>
      <Component {...(props?.(params) ?? {})} />
    </Suspense>
  );
}
