import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockFetchOrders, mockFetchOrder } = vi.hoisted(() => ({ mockFetchOrders: vi.fn(), mockFetchOrder: vi.fn() }));
vi.mock("@/lib/adminMachineApi", () => ({
  fetchOrders: mockFetchOrders,
  fetchAllOrders: vi.fn(),
  fetchOrder: mockFetchOrder,
  fetchMachine: vi.fn(async () => ({ ok: false, error: { code: "not_found", message: "" }, issues: [] })),
  fetchMaterials: vi.fn(),
}));
vi.mock("@/lib/adminOwnershipApi", () => ({
  fetchOwnerChoices: vi.fn(async () => ({ ok: false, error: { code: "forbidden", message: "" }, issues: [] })),
}));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => {
  const { adminViewer } = await import("@shared/admin/viewerSchema");
  return {
    ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
    useMachineGuard: () => ({ state: "ready", session: adminViewer("A", "a@x.in") }),
  };
});
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { orderDetailSchema, ordersSchema } from "@shared/admin/machinesSchema";
import AdminMachineOrders from "@/pages/admin/AdminMachineOrders";
import AdminMachineOrderDetail from "@/pages/admin/AdminMachineOrderDetail";

const wire = {
  orderId: "o1",
  sn: "SN1",
  deviceExtNo: "MBP-1",
  machineName: "Pune",
  goodsId: "g1",
  goodsName: "Mango",
  amountInr: 0,
  payMethod: "free",
  redeemCode: null,
  status: "made",
  dispensed: true,
  failReason: null,
  partnerId: null,
  partnerName: null,
  franchiseId: null,
  franchiseName: null,
  createdAt: "2026-12-14T10:00:00+05:30",
};

beforeEach(() => vi.clearAllMocks());

describe("machine orders list", () => {
  it("shows cancelled orders and flags the ones made after a refund", async () => {
    mockFetchOrders.mockResolvedValue({
      ok: true,
      data: ordersSchema.parse({
        items: [
          { ...wire, orderId: "c1", status: "cancelled", dispensed: false },
          { ...wire, orderId: "r1", madeAfterRefund: true, madeAfterRefundAt: "2026-12-14T10:05:00+05:30" },
          wire,
        ],
        nextCursor: null,
      }),
    });
    render(<AdminMachineOrders />);
    expect(await screen.findByTestId("status-c1")).toHaveTextContent("Cancelled");
    expect(screen.getByTestId("review-r1")).toHaveTextContent("Needs review");
    expect(screen.queryByTestId("review-c1")).not.toBeInTheDocument();
    expect(screen.queryByTestId("review-o1")).not.toBeInTheDocument();
  });

  it("asks only for flagged orders from the Review filter, and offers Cancelled as a status", async () => {
    mockFetchOrders.mockResolvedValue({ ok: true, data: ordersSchema.parse({ items: [], nextCursor: null }) });
    render(<AdminMachineOrders />);
    await screen.findByTestId("orders-table");
    expect(screen.getByRole("option", { name: "Cancelled" })).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByTestId("filter-review"), "true");
    await userEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(mockFetchOrders).toHaveBeenLastCalledWith(expect.objectContaining({ madeAfterRefund: "true" }), null);
  });

  it("reads orders from before the fields existed as not flagged", () => {
    const [order] = ordersSchema.parse({ items: [wire], nextCursor: null }).items;
    expect(order).toMatchObject({ madeAfterRefund: false, madeAfterRefundAt: null });
  });
});

describe("machine order detail", () => {
  const detail = (over: object) =>
    orderDetailSchema.parse({ order: { ...wire, materials: [], timeline: [{ state: "created", at: "2026-12-14T10:00:00+05:30" }, { state: "cancelled", at: "2026-12-14T10:01:00+05:30" }], ...over } });

  it("explains a cancelled order and ends the timeline with it", async () => {
    mockFetchOrder.mockResolvedValue({ ok: true, data: detail({ status: "cancelled", dispensed: false }) });
    render(<AdminMachineOrderDetail orderId="o1" />);
    expect(await screen.findByTestId("order-status")).toHaveTextContent("Cancelled");
    expect(screen.getByTestId("order-status")).toHaveTextContent("No refund, no stock change");
    expect(screen.getByTestId("card-timeline")).toHaveTextContent("Cancelled");
  });

  it("warns on an order made after a refund without offering a refund", async () => {
    mockFetchOrder.mockResolvedValue({ ok: true, data: detail({ madeAfterRefund: true, madeAfterRefundAt: "2026-12-14T10:05:00+05:30" }) });
    render(<AdminMachineOrderDetail orderId="o1" />);
    expect(await screen.findByTestId("order-review")).toHaveTextContent("Nothing is charged again");
    expect(screen.queryByRole("button", { name: /refund/i })).not.toBeInTheDocument();
  });
});
