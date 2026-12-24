import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockFetchGoods, mockFetchAllGoods, guard } = vi.hoisted(() => ({
  mockFetchGoods: vi.fn(),
  mockFetchAllGoods: vi.fn(),
  guard: { session: null as unknown },
}));
vi.mock("@/lib/adminMachineApi", () => ({
  fetchGoods: mockFetchGoods,
  fetchAllGoods: mockFetchAllGoods,
  fetchModels: vi.fn().mockResolvedValue({ ok: true, data: { items: [] } }),
  deleteGood: vi.fn(),
  setGoodListing: vi.fn(),
}));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineGuard: () => ({ state: "ready", session: guard.session }),
}));
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { goodSchema, type Good } from "@shared/admin/machinesSchema";
import { adminViewer } from "@shared/admin/viewerSchema";
import AdminMachineGoods from "@/pages/admin/AdminMachineGoods";

const wire = {
  goodsId: "g1",
  no: "1",
  name: "Mango",
  nameEn: "",
  spec: "",
  priceInr: 99,
  sort: 0,
  modelId: "1",
  image: null,
  recipe: [],
  machinesListed: 0,
  version: 1,
  createdAt: null,
  createdBy: null,
  updatedAt: null,
  updatedBy: null,
};

const drink = (goodsId: string, name: string, set: { setId: string; name: string; isGlobal?: boolean } | null): Good =>
  goodSchema.parse({ ...wire, goodsId, name, materialSet: set });

const all = [
  drink("g1", "Global shake", { setId: "global", name: "Global", isGlobal: true }),
  drink("g2", "Blaze shake", { setId: "s1", name: "MuscleBlazeIngredients" }),
  drink("g3", "Blaze two", { setId: "s1", name: "MuscleBlazeIngredients" }),
  drink("g4", "Plain shake", null),
];

const role = (kind: "admin" | "franchise" | "partner") => ({ ...adminViewer("A", "a@x.in"), role: kind, materialSetId: kind === "partner" ? "s1" : null });

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  vi.clearAllMocks();
  mockFetchGoods.mockResolvedValue({ ok: true, data: { items: all.slice(0, 2), total: 4 } });
  mockFetchAllGoods.mockResolvedValue({ ok: true, data: all });
});

describe("Ingredient set filter on the drinks list", () => {
  it.each(["admin", "franchise"] as const)("is offered to %s, with Global and each named set", async (kind) => {
    guard.session = role(kind);
    render(<AdminMachineGoods />);
    const select = await screen.findByTestId("filter-set");
    expect([...select.querySelectorAll("option")].map((o) => o.textContent)).toEqual(["All", "Global", "MuscleBlazeIngredients"]);
  });

  it("is not offered to a partner", async () => {
    guard.session = role("partner");
    render(<AdminMachineGoods />);
    await screen.findByTestId("goods-table");
    expect(screen.queryByTestId("filter-set")).not.toBeInTheDocument();
  });

  it("filters a partner's set itself when the server can't, so the total matches the rows", async () => {
    guard.session = role("partner");
    render(<AdminMachineGoods />);
    expect(await screen.findByText("Blaze shake")).toBeInTheDocument();
    expect(screen.getByText("Blaze two")).toBeInTheDocument();
    expect(screen.queryByText("Global shake")).not.toBeInTheDocument();
    expect(screen.getByTestId("pager-total")).toHaveTextContent("2");
    expect(mockFetchAllGoods).toHaveBeenCalled();
  });

  it("keeps the server's page and total when the server filtered by set", async () => {
    mockFetchGoods.mockResolvedValue({ ok: true, data: { items: all.slice(1, 3), total: 12, filteredBySet: true } });
    guard.session = role("partner");
    render(<AdminMachineGoods />);
    expect(await screen.findByText("Blaze two")).toBeInTheDocument();
    expect(screen.getByTestId("pager-total")).toHaveTextContent("12");
    expect(mockFetchAllGoods).not.toHaveBeenCalled();
  });

  it("shows only the drinks on the chosen set, across every page", async () => {
    guard.session = role("admin");
    render(<AdminMachineGoods />);
    await userEvent.selectOptions(await screen.findByTestId("filter-set"), "s1");
    await userEvent.click(screen.getByTestId("button-search"));
    expect(await screen.findByText("Blaze shake")).toBeInTheDocument();
    expect(screen.getByText("Blaze two")).toBeInTheDocument();
    expect(screen.queryByText("Global shake")).not.toBeInTheDocument();
    expect(screen.queryByText("Plain shake")).not.toBeInTheDocument();
  });

  it("treats a drink with no set as Global", async () => {
    guard.session = role("admin");
    render(<AdminMachineGoods />);
    await userEvent.selectOptions(await screen.findByTestId("filter-set"), "global");
    await userEvent.click(screen.getByTestId("button-search"));
    expect(await screen.findByText("Plain shake")).toBeInTheDocument();
    expect(screen.getByText("Global shake")).toBeInTheDocument();
    expect(screen.queryByText("Blaze shake")).not.toBeInTheDocument();
  });

  it("goes back to the paged list on Reset", async () => {
    guard.session = role("admin");
    render(<AdminMachineGoods />);
    await userEvent.selectOptions(await screen.findByTestId("filter-set"), "s1");
    await userEvent.click(screen.getByTestId("button-search"));
    await screen.findByText("Blaze two");
    await userEvent.click(screen.getByTestId("button-reset"));
    expect(await screen.findByText("Global shake")).toBeInTheDocument();
    expect(screen.queryByText("Blaze two")).not.toBeInTheDocument();
  });
});
