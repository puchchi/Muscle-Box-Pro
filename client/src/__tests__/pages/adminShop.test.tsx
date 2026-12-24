import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const m = vi.hoisted(() => ({
  fetchShopOrders: vi.fn(),
  fetchShopOrder: vi.fn(),
  refundShopOrder: vi.fn(),
  retryShopRefund: vi.fn(),
  reissueShopOrder: vi.fn(),
  fetchShopCustomers: vi.fn(),
  fetchShopCustomer: vi.fn(),
  searchShopCustomers: vi.fn(),
  refundCustomerBalance: vi.fn(),
  resolveShopPayout: vi.fn(),
  fetchShopMenu: vi.fn(),
  fetchAllMachines: vi.fn(),
  search: vi.fn(() => new URLSearchParams()),
}));

vi.mock("@/lib/shopAdminApi", () => ({
  shopAdminConfigured: () => true,
  fetchShopOrders: m.fetchShopOrders,
  fetchShopOrder: m.fetchShopOrder,
  refundShopOrder: m.refundShopOrder,
  retryShopRefund: m.retryShopRefund,
  reissueShopOrder: m.reissueShopOrder,
  fetchShopCustomers: m.fetchShopCustomers,
  fetchShopCustomer: m.fetchShopCustomer,
  searchShopCustomers: m.searchShopCustomers,
  refundCustomerBalance: m.refundCustomerBalance,
  resolveShopPayout: m.resolveShopPayout,
}));
vi.mock("@/lib/shopApi", () => ({ fetchShopMenu: m.fetchShopMenu }));
vi.mock("@/lib/adminMachineApi", async (orig) => ({ ...(await orig<typeof import("@/lib/adminMachineApi")>()), fetchAllMachines: m.fetchAllMachines }));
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
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }), useSearchParams: () => m.search() }));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { shopAdminOrderEnvelopeSchema, shopBalanceRefundSchema, shopCustomerDetailSchema, shopCustomerRowSchema } from "@shared/admin/shopAdminSchema";
import { shopMenuSchema } from "@shared/shop/shopSchema";
import AdminShopOrders from "@/pages/admin/AdminShopOrders";
import AdminShopOrderDetail from "@/pages/admin/AdminShopOrderDetail";
import AdminShopCustomers from "@/pages/admin/AdminShopCustomers";
import AdminShopCustomerDetail, { balanceRefundNotice } from "@/pages/admin/AdminShopCustomerDetail";
import { shopOrderOfCode } from "@/pages/admin/machines/shopBits";
import { withFreeCodes } from "@/pages/admin/machines/shopOrderRules";

const wireOrder = (over: Record<string, unknown> = {}) => ({
  shopOrderId: "so_1",
  status: "coded",
  sn: "S1",
  machineName: "Lab GS805",
  drink: { goodsId: "1001", name: "Chocolate protein shake", image: "" },
  pricePaise: 9900,
  code: "12345678",
  customerId: "cu_1",
  createdAt: "2026-10-02T05:00:00.000Z",
  ...over,
});

const order = (over: Record<string, unknown> = {}, usedCount = 0) =>
  shopAdminOrderEnvelopeSchema.parse({ order: wireOrder(over), codeStatus: { state: "active", usedCount, lastUsedAt: null } }).order;

const ok = <T,>(data: T) => ({ ok: true, data });

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  vi.clearAllMocks();
  m.search.mockImplementation(() => new URLSearchParams());
  m.fetchAllMachines.mockResolvedValue(ok([]));
  m.fetchShopCustomer.mockResolvedValue({ ok: false, error: { code: "not_found", message: "Not found." } });
});

const known = (rewards: unknown[] = [], email: string | null = "asha@example.com") =>
  shopCustomerDetailSchema.parse({ customer: { customerId: "cu_1", email, stamps: 0, createdAt: 1 }, rewards });

describe("Shop orders list", () => {
  it("lists this month's orders and takes the customer from the link", async () => {
    m.search.mockImplementation(() => new URLSearchParams("customerId=cu_1"));
    m.fetchShopOrders.mockResolvedValue(ok({ items: [order()], nextCursor: null }));
    render(<AdminShopOrders />);
    const row = await screen.findByTestId("row-shop-order-so_1");
    expect(within(row).getByText("₹99")).toBeInTheDocument();
    expect(within(row).getByTestId("shop-status-so_1")).toHaveTextContent("Code issued");
    expect(m.fetchShopOrders).toHaveBeenCalledWith(expect.objectContaining({ customerId: "cu_1", month: expect.stringMatching(/^\d{4}-\d{2}$/) }), null);
  });
});

describe("Shop orders list, customers and free codes", () => {
  const NOW = Date.parse("2026-10-03T12:00:00Z");
  const later = () => order({ shopOrderId: "so_2", createdAt: "2026-10-02T06:00:00.000Z" });
  const reward = (over: Record<string, unknown> = {}) => ({ n: 1, status: "coded", code: "55554444", createdAt: "2026-10-02T05:30:00.000Z", codedAt: "2026-10-02T05:30:01.000Z", ...over });
  const kinds = (rows: ReturnType<typeof withFreeCodes>) => rows.map((r) => (r.kind === "order" ? r.order.shopOrderId : `free${r.n}`));

  it("shows each customer's email, and their free codes among the orders, marked free", async () => {
    m.search.mockImplementation(() => new URLSearchParams("customerId=cu_1"));
    m.fetchShopOrders.mockResolvedValue(ok({ items: [later(), order()], nextCursor: null }));
    m.fetchShopCustomer.mockResolvedValue(ok(known([reward()])));
    render(<AdminShopOrders />);

    expect(await screen.findByTestId("row-free-code-cu_1-1")).toHaveTextContent("Free drink 1");
    const rows = within(screen.getByTestId("shop-orders-table")).getAllByRole("row").slice(1);
    expect(rows.map((r) => r.dataset.testid)).toEqual(["row-shop-order-so_2", "row-free-code-cu_1-1", "row-shop-order-so_1"]);
    expect(screen.getByTestId("free-status-cu_1-1")).toHaveTextContent("Free code");
    expect(within(rows[1]!).getByRole("link", { name: "55554444" })).toHaveAttribute("href", "/admin/redeem-codes/55554444");
    expect(within(rows[0]!).getByTestId("customer-email-cu_1")).toHaveTextContent("asha@example.com");
    expect(m.fetchShopCustomer).toHaveBeenCalledTimes(1);
  });

  it("puts free codes only where they belong: this month, no machine or other status filter, within the loaded rows", () => {
    const customers = new Map([["cu_1", known([reward(), reward({ n: 2, status: "pending", code: null, createdAt: "2026-10-02T07:00:00.000Z" }), reward({ n: 3, createdAt: "2026-09-30T07:00:00.000Z" })])]]);
    const orders = [later(), order()];
    expect(kinds(withFreeCodes(orders, customers, { month: "2026-10" }, false, NOW))).toEqual(["free2", "so_2", "free1", "so_1"]);
    expect(kinds(withFreeCodes(orders, customers, {}, false, NOW))).toEqual(["free2", "so_2", "free1", "so_1"]);
    expect(kinds(withFreeCodes(orders, customers, { month: "2026-10", status: "coded" }, false, NOW))).toEqual(["so_2", "free1", "so_1"]);
    expect(kinds(withFreeCodes(orders, customers, { month: "2026-10", status: "refunded" }, false, NOW))).toEqual(["so_2", "so_1"]);
    expect(kinds(withFreeCodes(orders, customers, { month: "2026-10", sn: "S1" }, false, NOW))).toEqual(["so_2", "so_1"]);
    expect(kinds(withFreeCodes([later()], customers, { month: "2026-10" }, true, NOW))).toEqual(["free2", "so_2"]);
    expect(kinds(withFreeCodes(orders, customers, { customerId: "cu_1" }, false, NOW))).toEqual(["free2", "so_2", "free1", "so_1", "free3"]);
  });

  it("shows one customer's orders from the row, says it covers every month, and goes back to everyone", async () => {
    m.fetchShopOrders.mockResolvedValue(ok({ items: [later(), order({ customerId: null })], nextCursor: null }));
    m.fetchShopCustomer.mockResolvedValue(ok(known()));
    render(<AdminShopOrders />);
    const user = userEvent.setup();
    expect(screen.queryByTestId("shop-orders-customer")).not.toBeInTheDocument();
    expect(within(await screen.findByTestId("row-shop-order-so_1")).getByText("Guest")).toBeInTheDocument();

    await user.click(await screen.findByRole("button", { name: "Show only orders from asha@example.com" }));
    expect(m.fetchShopOrders).toHaveBeenLastCalledWith(expect.objectContaining({ customerId: "cu_1" }), null);
    expect(screen.getByTestId("filter-shop-customer")).toHaveValue("cu_1");
    const banner = await screen.findByTestId("shop-orders-customer");
    expect(banner).toHaveTextContent("asha@example.com");
    expect(banner).toHaveTextContent("in every month");
    expect(screen.queryByTestId("customer-only-cu_1")).not.toBeInTheDocument();

    await user.click(screen.getByTestId("button-all-customers"));
    expect(m.fetchShopOrders).toHaveBeenLastCalledWith(expect.objectContaining({ customerId: undefined }), null);
    expect(screen.queryByTestId("shop-orders-customer")).not.toBeInTheDocument();
  });

  it("copies the customer's email from the order page", async () => {
    m.fetchShopOrder.mockResolvedValue(ok({ order: order() }));
    m.fetchShopCustomer.mockResolvedValue(ok(known()));
    render(<AdminShopOrderDetail orderId="so_1" />);
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "Copy email" }));
    expect(await navigator.clipboard.readText()).toBe("asha@example.com");
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
  });

  it("names the customer on the order page, and a deleted account as one", async () => {
    m.fetchShopOrder.mockResolvedValue(ok({ order: order() }));
    m.fetchShopCustomer.mockResolvedValue(ok(known([], null)));
    render(<AdminShopOrderDetail orderId="so_1" />);
    expect(await screen.findByTestId("customer-email-cu_1")).toHaveTextContent("Deleted account");
  });
});

describe("Shop order detail", () => {
  it("refunds only with a reason, and shows the queued state", async () => {
    m.fetchShopOrder.mockResolvedValue(ok({ order: order() }));
    const refunded = order({ status: "refund_owed", refund: { reason: "Not poured", requestedBy: "a@x.in", requestedAt: 1, retries: 0 } });
    m.refundShopOrder.mockResolvedValue(ok({ order: refunded }));
    render(<AdminShopOrderDetail orderId="so_1" />);
    const user = userEvent.setup();
    await user.click(await screen.findByTestId("button-shop-refund"));
    const confirm = screen.getByTestId("dialog-shop-refund-confirm");
    expect(confirm).toBeDisabled();
    m.fetchShopOrder.mockResolvedValue(ok({ order: refunded }));
    await user.type(screen.getByTestId("dialog-shop-refund-reason"), "  Not poured ");
    await user.click(confirm);
    expect(m.refundShopOrder).toHaveBeenCalledWith("so_1", "Not poured");
    expect(await screen.findByTestId("shop-order-done")).toBeInTheDocument();
    expect(screen.getByTestId("shop-order-status")).toHaveTextContent("Refund queued");
    expect(screen.queryByTestId("button-shop-refund")).not.toBeInTheDocument();
    expect(screen.getByTestId("card-shop-refund")).toHaveTextContent("Not poured");
  });

  it("reads whether the code was used from the code status, and not knowing is not used", () => {
    expect(order({}, 1).codeUsed).toBe(true);
    expect(order().codeUsed).toBe(false);
    expect(shopAdminOrderEnvelopeSchema.parse({ order: wireOrder(), codeStatus: null }).order).toMatchObject({ codeUsed: null, drinkName: "Chocolate protein shake", goodsId: "1001" });
  });

  it("offers nothing on a used code, and says why", async () => {
    m.fetchShopOrder.mockResolvedValue(ok({ order: order({}, 1) }));
    render(<AdminShopOrderDetail orderId="so_1" />);
    expect(await screen.findByTestId("shop-no-actions")).toHaveTextContent("has been used");
    expect(screen.getByTestId("shop-order-code").querySelector("a")).toHaveAttribute("href", "/admin/redeem-codes/12345678");
  });

  it("reissues only for a drink at the price paid or lower", async () => {
    m.fetchShopOrder.mockResolvedValue(ok({ order: order() }));
    m.fetchShopMenu.mockResolvedValue(
      ok(
        shopMenuSchema.parse({
          sn: "S1",
          drinks: [
            { goodsId: "1001", name: "Chocolate", pricePaise: 9900 },
            { goodsId: "1002", name: "Big shake", pricePaise: 14900 },
            { goodsId: "1003", name: "Vanilla", pricePaise: 7900, soldOut: true },
            { goodsId: "1004", name: "Mango", pricePaise: 0, comingSoon: true },
            { goodsId: "1005", name: "Small shake", pricePaise: 4900 },
          ],
        }),
      ),
    );
    const reissued = order({ code: "87654321", drink: { goodsId: "1005", name: "Small shake", image: "" }, reissues: 1, previousCodes: [{ code: "12345678", replacedAt: 2, by: "a@x.in", reissue: 1 }] });
    m.reissueShopOrder.mockResolvedValue(ok({ order: reissued }));
    render(<AdminShopOrderDetail orderId="so_1" />);
    const user = userEvent.setup();
    await user.click(await screen.findByTestId("button-shop-reissue"));
    await screen.findByTestId("reissue-drinks");
    expect(screen.getByTestId("reissue-drink-1001")).toBeInTheDocument();
    expect(screen.getByTestId("reissue-drink-1005")).toBeInTheDocument();
    for (const id of ["1002", "1003", "1004"]) expect(screen.queryByTestId(`reissue-drink-${id}`)).not.toBeInTheDocument();
    await user.click(screen.getByTestId("reissue-drink-1005"));
    expect(screen.getByTestId("dialog-shop-reissue-confirm")).toBeDisabled();
    await user.type(screen.getByTestId("input-shop-reissue-reason"), "Jammed");
    m.fetchShopOrder.mockResolvedValue(ok({ order: reissued }));
    await user.click(screen.getByTestId("dialog-shop-reissue-confirm"));
    expect(m.reissueShopOrder).toHaveBeenCalledWith("so_1", { sn: "S1", goodsId: "1005", reason: "Jammed" });
    expect(await screen.findByTestId("card-shop-earlier-codes")).toHaveTextContent("12345678");
  });

  it("finishes a half-done reissue before anything else", async () => {
    m.fetchShopOrder.mockResolvedValue(ok({ order: order({ pendingReissue: { n: 1, sn: "S2", machineName: "Gym 2", goodsId: "1005", drinkName: "Small shake" } }) }));
    m.reissueShopOrder.mockResolvedValue(ok({ order: order({ code: "87654321" }) }));
    render(<AdminShopOrderDetail orderId="so_1" />);
    const user = userEvent.setup();
    expect(await screen.findByTestId("shop-pending-reissue")).toBeInTheDocument();
    expect(screen.queryByTestId("button-shop-refund")).not.toBeInTheDocument();
    await user.click(screen.getByTestId("button-shop-finish-reissue"));
    await user.type(screen.getByTestId("dialog-finish-reissue-reason"), "Jammed");
    await user.click(screen.getByTestId("dialog-finish-reissue-confirm"));
    expect(m.reissueShopOrder).toHaveBeenCalledWith("so_1", { sn: "S2", goodsId: "1005", reason: "Jammed" });
  });

  it("retries a failed refund, and shows a refusal as the server words it", async () => {
    m.fetchShopOrder.mockResolvedValue(ok({ order: order({ status: "refund_failed", refund: { requestedAt: 1, retries: 0 } }) }));
    m.retryShopRefund.mockResolvedValue({ ok: false, error: { code: "conflict", message: "The refund is already in the queue." }, issues: [] });
    render(<AdminShopOrderDetail orderId="so_1" />);
    const user = userEvent.setup();
    await user.click(await screen.findByTestId("button-shop-retry-refund"));
    await user.click(screen.getByTestId("dialog-retry-refund-confirm"));
    expect(await screen.findByText("The refund is already in the queue.")).toBeInTheDocument();
  });
});

describe("Customers", () => {
  it("searches customers that aren't loaded yet", async () => {
    const asha = shopCustomerRowSchema.parse({ customerId: "cu_1", email: "asha@example.com", stamps: 0, createdAt: 2 });
    const old = shopCustomerRowSchema.parse({ customerId: "cu_9", email: "zoya@example.com", stamps: 0, createdAt: 1 });
    m.fetchShopCustomers.mockResolvedValue(ok({ items: [asha], nextCursor: "c2" }));
    m.searchShopCustomers.mockResolvedValue(ok({ items: [old], nextCursor: null }));
    render(<AdminShopCustomers />);
    await screen.findByTestId("row-customer-cu_1");

    await userEvent.setup().type(screen.getByTestId("customers-find"), "zoya");
    expect(await screen.findByTestId("row-customer-cu_9")).toBeInTheDocument();
    expect(m.searchShopCustomers).toHaveBeenLastCalledWith("zoya", null);
    expect(screen.queryByTestId("row-customer-cu_1")).not.toBeInTheDocument();
    expect(screen.queryByTestId("button-load-more")).not.toBeInTheDocument();
  });

  it("lists each customer by email with their balance, and finds one in the loaded rows", async () => {
    const asha = shopCustomerRowSchema.parse({ customerId: "cu_1", email: "asha@example.com", name: "Asha", joinedSn: "GS805TEST01", stamps: 4, lifetimeDrinks: 13, rewardsIssued: 1, balancePaise: 25000, createdAt: 1 });
    const ravi = shopCustomerRowSchema.parse({ customerId: "cu_2", email: "ravi@example.com", stamps: 0, createdAt: 2 });
    const gone = shopCustomerRowSchema.parse({ customerId: "cu_3", email: null, stamps: 0, createdAt: 3, deletedAt: 4 });
    m.fetchShopCustomers.mockResolvedValue(ok({ items: [asha, ravi, gone], nextCursor: "c2" }));
    render(<AdminShopCustomers />);

    const row = await screen.findByTestId("row-customer-cu_1");
    expect(within(row).getByRole("link", { name: "asha@example.com" })).toHaveAttribute("href", "/admin/customers/cu_1");
    expect(row).toHaveTextContent("₹250");
    expect(screen.getByTestId("row-customer-cu_2")).toHaveTextContent("₹0");
    expect(screen.getByTestId("row-customer-cu_3")).toHaveTextContent("Deleted account");
    expect(screen.getByTestId("customers-count")).toHaveTextContent("3 loaded");

    await userEvent.setup().type(screen.getByTestId("customers-find"), "RAVI");
    expect(screen.queryByTestId("row-customer-cu_1")).not.toBeInTheDocument();
    expect(screen.getByTestId("row-customer-cu_2")).toBeInTheDocument();
    expect(screen.getByTestId("customers-count")).toHaveTextContent("1 of 3 loaded");
  });

  it("shows the customer's own page", async () => {
    const row = shopCustomerRowSchema.parse({ customerId: "cu_1", name: "Asha", stamps: 4, lifetimeDrinks: 13, rewardsIssued: 1, createdAt: 1, email: "asha@example.com" });

    m.fetchShopCustomer.mockResolvedValue(
      ok(shopCustomerDetailSchema.parse({ customer: row, orders: [wireOrder({ createdAt: 1 })], nextCursor: null, rewards: [{ n: 1, status: "coded", code: "55554444", createdAt: 1, codedAt: 2 }, { n: 2, status: "pending", createdAt: 3 }] })),
    );
    render(<AdminShopCustomerDetail customerId="cu_1" />);
    expect(await screen.findByTestId("customer-email")).toHaveTextContent("asha@example.com");
    expect(screen.getByTestId("customer-stamps")).toHaveTextContent("4 of 9");
    expect(screen.getByTestId("customer-orders")).toHaveTextContent("so_1");
    expect(screen.getByRole("link", { name: "55554444" })).toHaveAttribute("href", "/admin/redeem-codes/55554444");
    expect(screen.getByText("Free drink 2, code being made")).toBeInTheDocument();
  });

  it("shows the balance, its history with more on request, the top-ups and the refunds paid back", async () => {
    const customer = { customerId: "cu_1", email: "asha@example.com", stamps: 0, balancePaise: 30200, createdAt: 1 };
    const entry = (kind: string, amountPaise: number, balanceAfterPaise: number, extra: Record<string, string> = {}) => ({ kind, amountPaise, balanceAfterPaise, createdAt: 1, ...extra });
    const first = shopCustomerDetailSchema.parse({
      customer,
      orders: [],
      rewards: [],
      ledger: [entry("purchase", -9900, 30200, { shopOrderId: "so_9" }), entry("support_refund", -10000, 40100, { payoutId: "po_1" })],
      ledgerCursor: "l2",
      topUps: [{ topUpId: "tu_1", status: "credited", amountPaise: 50100, refundedPaise: 10000, createdAt: 1, refundableUntil: 2 }],
      payouts: [{ payoutId: "po_1", status: "unknown", amountPaise: 10000, requestedBy: "a@x.in", reason: "Moving city", createdAt: 1 }],
    });
    const second = shopCustomerDetailSchema.parse({ customer, ledger: [entry("top_up", 50100, 50100, { topUpId: "tu_1" })], ledgerCursor: null });
    m.fetchShopCustomer.mockResolvedValueOnce(ok(first)).mockResolvedValueOnce(ok(second));
    render(<AdminShopCustomerDetail customerId="cu_1" />);

    expect(await screen.findByTestId("customer-balance")).toHaveTextContent("₹302");
    expect(screen.getByTestId("card-customer-balance")).toHaveTextContent("₹501 in 1 top-up");
    const ledger = screen.getByTestId("customer-ledger");
    expect(within(ledger).getByRole("link", { name: "so_9" })).toHaveAttribute("href", "/admin/shop-orders/so_9");
    expect(ledger).toHaveTextContent("Refunded to the customer");
    expect(ledger).toHaveTextContent("−₹100");
    expect(screen.getByTestId("payout-po_1")).toHaveTextContent("Check in Razorpay");

    await userEvent.setup().click(screen.getByRole("button", { name: /load more/i }));
    expect(m.fetchShopCustomer).toHaveBeenLastCalledWith("cu_1", "l2");
    expect(await within(ledger).findByText("Top-up")).toBeInTheDocument();
    expect(within(ledger).getAllByRole("row")).toHaveLength(4);
    expect(screen.queryByRole("button", { name: /load more/i })).not.toBeInTheDocument();
  });

  it("refunds the balance with a reason, says what stayed behind, and reloads", async () => {
    const withBalance = shopCustomerDetailSchema.parse({ customer: { customerId: "cu_1", email: "a@b.in", stamps: 0, balancePaise: 30200, createdAt: 1 } });
    const emptied = shopCustomerDetailSchema.parse({ customer: { customerId: "cu_1", email: "a@b.in", stamps: 0, balancePaise: 9900, createdAt: 1 } });
    m.fetchShopCustomer.mockResolvedValueOnce(ok(withBalance)).mockResolvedValueOnce(ok(emptied));
    m.refundCustomerBalance.mockResolvedValue(ok(shopBalanceRefundSchema.parse({ payouts: [], refundedPaise: 20300, balancePaise: 9900, remainderPaise: 9900, remainderReason: "outside_refund_window" })));
    render(<AdminShopCustomerDetail customerId="cu_1" />);
    const user = userEvent.setup();

    await user.click(await screen.findByTestId("button-refund-balance"));
    const confirm = screen.getByTestId("dialog-refund-balance-confirm");
    expect(confirm).toBeDisabled();
    await user.type(screen.getByTestId("dialog-refund-balance-reason"), "Moving city");
    await user.click(confirm);

    expect(m.refundCustomerBalance).toHaveBeenCalledWith("cu_1", "Moving city");
    expect(await screen.findByTestId("customer-done")).toHaveTextContent("₹203 is queued to go back");
    expect(screen.getByTestId("customer-done")).toHaveTextContent("₹99 stays on the balance");
    expect(await screen.findByTestId("customer-balance")).toHaveTextContent("₹99");
  });

  it("warns when nothing could go back to a payment, and asks to press again past the cap", () => {
    const none = balanceRefundNotice(shopBalanceRefundSchema.parse({ refundedPaise: 0, balancePaise: 9900, remainderPaise: 9900, remainderReason: "outside_refund_window" }));
    expect(none.tone).toBe("warn");
    expect(none.text).toContain("Nothing could be refunded");
    expect(balanceRefundNotice(shopBalanceRefundSchema.parse({ refundedPaise: 100, remainderPaise: 50, remainderReason: "payout_cap" })).text).toContain("Press Refund balance again");
  });

  it("hides Refund balance at zero, and records Razorpay's answer for a stuck refund", async () => {
    const payout = { payoutId: "po_1", status: "unknown", amountPaise: 10000, paymentId: "pay_9", requestedBy: "a@x.in", reason: "r", createdAt: 1 };
    const stuck = shopCustomerDetailSchema.parse({ customer: { customerId: "cu_1", email: "a@b.in", stamps: 0, balancePaise: 0, createdAt: 1 }, payouts: [payout] });
    const settled = shopCustomerDetailSchema.parse({ customer: { customerId: "cu_1", email: "a@b.in", stamps: 0, balancePaise: 10000, createdAt: 1 }, payouts: [{ ...payout, status: "failed" }] });
    m.fetchShopCustomer.mockResolvedValueOnce(ok(stuck)).mockResolvedValueOnce(ok(settled));
    m.resolveShopPayout.mockResolvedValue(ok({ payout: { ...payout, status: "failed" } }));
    render(<AdminShopCustomerDetail customerId="cu_1" />);
    const user = userEvent.setup();

    await user.click(await screen.findByTestId("button-resolve-po_1"));
    expect(screen.queryByTestId("button-refund-balance")).not.toBeInTheDocument();
    expect(screen.getByTestId("dialog-resolve-payout")).toHaveTextContent("pay_9");
    await user.type(screen.getByTestId("dialog-resolve-payout-reason"), "Dashboard shows no refund");
    expect(screen.getByTestId("dialog-resolve-payout-confirm")).toBeDisabled();
    await user.click(screen.getByTestId("resolve-not_refunded"));
    await user.click(screen.getByTestId("dialog-resolve-payout-confirm"));

    expect(m.resolveShopPayout).toHaveBeenCalledWith("po_1", "not_refunded", "Dashboard shows no refund");
    expect(await screen.findByTestId("customer-done")).toHaveTextContent("₹100 is back on the balance");
    expect(await screen.findByTestId("payout-po_1")).toHaveTextContent("Refused, put back");
    expect(screen.queryByTestId("button-resolve-po_1")).not.toBeInTheDocument();
  });
});

describe("shopOrderOfCode", () => {
  it("finds the order behind a purchase or reissue code, and none behind a reward", () => {
    expect(shopOrderOfCode("so_1")).toBe("so_1");
    expect(shopOrderOfCode("reissue:so_1:2")).toBe("so_1");
    expect(shopOrderOfCode("reward:cu_1:1")).toBeNull();
  });
});
