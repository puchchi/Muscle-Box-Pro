import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { MachineViewer, Permission } from "@shared/admin/viewerSchema";

const { mockFetchGoods, mockFetchAllGoods, viewerRef } = vi.hoisted(() => ({
  mockFetchGoods: vi.fn(),
  mockFetchAllGoods: vi.fn(async (): Promise<unknown> => ({ ok: true, data: [] })),
  viewerRef: { current: null as MachineViewer | null },
}));
vi.mock("@/lib/adminMachineApi", () => ({
  fetchGoods: mockFetchGoods,
  fetchAllGoods: mockFetchAllGoods,
  fetchModels: vi.fn(async () => ({ ok: true, data: { items: [] } })),
  deleteGood: vi.fn(),
  setGoodListing: vi.fn(),
}));
vi.mock("@/lib/machineIotApi", () => ({ machineIotConfigured: () => true }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineGuard: () => ({ state: "ready", session: viewerRef.current }),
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

import { goodSchema } from "@shared/admin/machinesSchema";
import AdminMachineGoods from "@/pages/admin/AdminMachineGoods";
import { visibleTabs } from "@/pages/admin/AdminMachineDetail";

const viewer = (role: MachineViewer["role"], can: Permission[]): MachineViewer => ({
  role,
  name: "Pune Fitness",
  email: "p@x.in",
  operatorId: null,
  franchiseId: null,
  partnerId: null,
  partnerType: null,
  partnerName: null,
  can: new Set(can),
});

const good = goodSchema.parse({
  goodsId: "g1",
  no: "SHAKE1",
  name: "Chocolate protein shake",
  nameEn: "",
  spec: "300 ml",
  priceInr: 149,
  sort: 1,
  modelId: "1",
  image: { url: "https://cdn.example/g.png", path: "g.png", fileName: "g.png", md5: "x" },
  recipe: [],
  machinesListed: 2,
  version: 3,
  createdAt: null,
  createdBy: null,
  updatedAt: null,
  updatedBy: null,
});

describe("Goods library for a viewer who may only look", () => {
  it("has no new, edit or row menu, and the name links to the read-only view", async () => {
    viewerRef.current = viewer("franchise", ["goodsLibrary.view"]);
    mockFetchGoods.mockResolvedValue({ ok: true, data: { items: [good], total: 1 } });
    render(<AdminMachineGoods />);
    const row = await screen.findByTestId("row-good-g1");
    expect(row).toHaveTextContent("Chocolate protein shake");
    expect(screen.queryByTestId("button-new-good")).not.toBeInTheDocument();
    expect(screen.queryByTestId("edit-g1")).not.toBeInTheDocument();
    expect(screen.queryByTestId("more-g1")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Chocolate protein shake" })).toBeInTheDocument();
  });

  it("keeps them for an editor", async () => {
    viewerRef.current = viewer("admin", ["goodsLibrary.view", "goodsLibrary.edit"]);
    mockFetchGoods.mockResolvedValue({ ok: true, data: { items: [good], total: 1 } });
    render(<AdminMachineGoods />);
    await screen.findByTestId("row-good-g1");
    expect(screen.getByTestId("button-new-good")).toBeInTheDocument();
    expect(screen.getByTestId("edit-g1")).toBeInTheDocument();
  });
});

describe("Goods library for a partner with its own material set", () => {
  const inSet = (goodsId: string, materialSet: { setId: string; name: string } | null) =>
    goodSchema.parse({ ...good, goodsId, name: goodsId, materialSet });

  it("lists only goods of the partner's set", async () => {
    viewerRef.current = { ...viewer("partner", ["goodsLibrary.view"]), materialSetId: "acme" };
    mockFetchAllGoods.mockResolvedValue({
      ok: true,
      data: [inSet("mine", { setId: "acme", name: "Acme" }), inSet("global-good", null), inSet("other", { setId: "zen", name: "Zen" })],
    });
    render(<AdminMachineGoods />);
    await screen.findByTestId("row-good-mine");
    expect(screen.queryByTestId("row-good-global-good")).not.toBeInTheDocument();
    expect(screen.queryByTestId("row-good-other")).not.toBeInTheDocument();
  });

  it("lists only global goods for a partner on the global set", async () => {
    viewerRef.current = { ...viewer("partner", ["goodsLibrary.view"]), materialSetId: null };
    mockFetchAllGoods.mockResolvedValue({ ok: true, data: [inSet("mine", { setId: "acme", name: "Acme" }), inSet("global-good", null)] });
    render(<AdminMachineGoods />);
    await screen.findByTestId("row-good-global-good");
    expect(screen.queryByTestId("row-good-mine")).not.toBeInTheDocument();
  });

  it("shows everything when the session does not say which set it uses", async () => {
    viewerRef.current = viewer("partner", ["goodsLibrary.view"]);
    mockFetchGoods.mockResolvedValue({ ok: true, data: { items: [inSet("other", { setId: "zen", name: "Zen" })], total: 1 } });
    render(<AdminMachineGoods />);
    await screen.findByTestId("row-good-other");
  });
});

describe("machine page tabs", () => {
  const ids = (can: Permission[]) => visibleTabs(viewer("operator", can)).map((t) => t.id);

  it("shows only the tabs a role has any permission for", () => {
    expect(ids(["settings.facts.view", "stock.view", "remote.clean.edit"])).toEqual(["settings", "stock", "remote"]);
    expect(ids(["settings.facts.view", "pins.operator.view"])).toEqual(["settings", "pin"]);
    expect(ids([])).toEqual([]);
  });
});
