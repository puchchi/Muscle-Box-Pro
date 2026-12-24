import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { MachineViewer } from "@shared/admin/viewerSchema";

const m = vi.hoisted(() => ({
  can: null as string[] | null,
  fetchOrder: vi.fn(),
  fetchMachine: vi.fn(),
  fetchMaterials: vi.fn(),
  fetchAds: vi.fn(),
  fetchSalesStats: vi.fn(),
  fetchShopCustomer: vi.fn(),
  fetchOwnerChoices: vi.fn(),
}));

vi.mock("@/lib/adminMachineApi", () => ({
  fetchOrder: m.fetchOrder,
  fetchMachine: m.fetchMachine,
  fetchMaterials: m.fetchMaterials,
  fetchAds: m.fetchAds,
  createAd: vi.fn(),
  deleteAd: vi.fn(),
  fetchOrderStats: vi.fn(async () => ({ ok: false, error: { code: "network", message: "Offline" }, issues: [] })),
  fetchSalesStats: m.fetchSalesStats,
  fetchAdStats: vi.fn(),
}));
vi.mock("@/lib/adminOpsApi", () => ({ machineOpsConfigured: () => false, fetchGameStats: vi.fn() }));
vi.mock("@/lib/adminOwnershipApi", () => ({ fetchOwnerChoices: m.fetchOwnerChoices }));
vi.mock("@/lib/shopAdminApi", () => ({ shopAdminConfigured: () => true, fetchShopCustomer: m.fetchShopCustomer }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => {
  const { adminViewer } = await import("@shared/admin/viewerSchema");
  return {
    ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
    useMachineGuard: () => {
      const session = adminViewer("A", "a@x.in");
      return { state: "ready", session: m.can ? { ...session, can: new Set(m.can) as MachineViewer["can"] } : session };
    },
  };
});
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/admin/statistics",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { orderDetailSchema } from "@shared/admin/machinesSchema";
import { shopCustomerDetailSchema } from "@shared/admin/shopAdminSchema";
import AdminMachineAds from "@/pages/admin/AdminMachineAds";
import AdminMachineOrderDetail from "@/pages/admin/AdminMachineOrderDetail";
import AdminMachineStatistics from "@/pages/admin/AdminMachineStatistics";
import AdminShopCustomerDetail from "@/pages/admin/AdminShopCustomerDetail";
import { useOwnerChoices } from "@/pages/admin/machines/ownerBits";

const ok = <T,>(data: T) => ({ ok: true, data });
const failed = { ok: false, error: { code: "network", message: "Offline" }, issues: [] };

beforeEach(() => {
  vi.clearAllMocks();
  m.can = null;
  window.history.replaceState(null, "", "/");
  m.fetchOwnerChoices.mockResolvedValue(ok({ franchises: [], partners: [] }));
});

describe("permission gates", () => {
  it("shows ads read-only without ads.edit", async () => {
    m.can = ["ads.view"];
    m.fetchAds.mockResolvedValue(ok({ items: [], total: 0, page: 1, pageSize: 20 }));
    render(<AdminMachineAds />);
    expect(await screen.findByTestId("ads-readonly")).toBeInTheDocument();
    expect(screen.queryByTestId("button-add-ad")).not.toBeInTheDocument();
  });

  it.each([
    [["customers.refund.edit"], true],
    [[], false],
  ])("offers a balance refund only with %j", async (can, offered) => {
    m.can = can;
    m.fetchShopCustomer.mockResolvedValue(
      ok(shopCustomerDetailSchema.parse({ customer: { customerId: "cu_1", email: "a@b.in", stamps: 0, balancePaise: 30200, createdAt: 1 } })),
    );
    render(<AdminShopCustomerDetail customerId="cu_1" />);
    await screen.findAllByText("a@b.in");
    expect(Boolean(screen.queryByTestId("button-refund-balance"))).toBe(offered);
  });
});

describe("report filters in the address", () => {
  it("restores the report and filters, and keeps them when switching report", async () => {
    window.history.replaceState(null, "", "/admin/statistics?report=sales&machine=MBP-1&partnerId=p1&period=month");
    m.fetchSalesStats.mockResolvedValue(failed);
    render(<AdminMachineStatistics />);
    await waitFor(() => expect(m.fetchSalesStats).toHaveBeenCalledWith(expect.objectContaining({ machine: "MBP-1", partnerId: "p1", period: "month" })));
    expect(await screen.findByTestId("stats-error-retry")).toBeInTheDocument();
    await userEvent.click(screen.getByTestId("stats-error-retry"));
    await waitFor(() => expect(m.fetchSalesStats).toHaveBeenCalledTimes(2));
    await userEvent.click(screen.getByTestId("tab-orders"));
    await waitFor(() => expect(window.location.search).not.toContain("report="));
    expect(window.location.search).toContain("partnerId=p1");
    expect(window.location.search).toContain("machine=MBP-1");
  });
});

describe("secondary lookups", () => {
  it("says ingredient names could not be loaded and retries", async () => {
    m.fetchOrder.mockResolvedValue(
      ok(
        orderDetailSchema.parse({
          order: {
          orderId: "o1",
          sn: "SN1",
          deviceExtNo: "MBP-1",
          machineName: "Pune",
          partnerId: null,
          partnerName: null,
          franchiseId: null,
          franchiseName: null,
          redeemCode: null,
          failReason: null,
          goodsId: "g1",
          goodsName: "Mango",
          amountInr: 0,
          payMethod: "free",
          status: "made",
          dispensed: true,
          createdAt: "2026-12-14T10:00:00+05:30",
          materials: [{ materialId: "mat-1", amount: 1, time: 1, strengthOffset: 0 }],
          timeline: [],
          },
        }),
      ),
    );
    m.fetchMachine.mockResolvedValue(failed);
    render(<AdminMachineOrderDetail orderId="o1" />);
    expect(await screen.findByTestId("order-names-error")).toHaveTextContent("material IDs are shown");
    expect(screen.getByTestId("order-materials")).toHaveTextContent("mat-1");
    m.fetchMachine.mockResolvedValue(ok({ machine: { modelId: "x" } }));
    m.fetchMaterials.mockResolvedValue(ok({ items: [{ materialId: "mat-1", name: "Whey" }] }));
    await userEvent.click(screen.getByTestId("order-names-error-retry"));
    await waitFor(() => expect(screen.getByTestId("order-materials")).toHaveTextContent("Whey"));
  });

  it("reports failed owner choices and retries them", async () => {
    m.fetchOwnerChoices.mockResolvedValueOnce(failed);
    const { result } = renderHook(() => useOwnerChoices());
    await waitFor(() => expect(result.current?.error).toBe("Offline"));
    result.current?.retry?.();
    await waitFor(() => expect(result.current).toEqual({ franchises: [], partners: [] }));
  });
});
