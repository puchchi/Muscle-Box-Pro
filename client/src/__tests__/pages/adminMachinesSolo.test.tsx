import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { adminViewer, type MachineViewer, type Permission } from "@shared/admin/viewerSchema";

const api = vi.hoisted(() => ({
  fetchMachines: vi.fn(),
  fetchMachineSummary: vi.fn(),
  fetchUnregisteredMachines: vi.fn(),
  viewer: { current: null as MachineViewer | null },
}));
vi.mock("@/lib/adminMachineApi", () => ({
  fetchMachines: api.fetchMachines,
  fetchMachineSummary: api.fetchMachineSummary,
  fetchModels: vi.fn(async () => ({ ok: true, data: { items: [] } })),
  fetchUnregisteredMachines: api.fetchUnregisteredMachines,
  fetchMachine: vi.fn(async () => ({ ok: true, data: { machine: { sn: "GS805TEST02", name: "Protein Shake machine", lastSeenAt: null } } })),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineGuard: () => ({ state: "ready", session: api.viewer.current }),
}));
vi.mock("@/pages/admin/machines/MachinesShell", () => ({ MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock("@/pages/admin/machines/MachineStockTab", () => ({ MachineStockTab: () => <div data-testid="stock-tab" /> }));
vi.mock("@/pages/admin/machines/MachineSettingsTab", () => ({ MachineSettingsTab: () => <div data-testid="settings-tab" /> }));
vi.mock("@/pages/admin/machines/MachineOwnerTab", () => ({ MachineOwnerTab: () => <div data-testid="owner-tab" /> }));
vi.mock("@/pages/admin/machines/MachineGoodsTab", () => ({ MachineGoodsTab: () => <div data-testid="goods-tab" /> }));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import AdminMachines from "@/pages/admin/AdminMachines";

const machine = {
  sn: "GS805TEST02",
  deviceExtNo: "",
  name: "Protein Shake machine",
  modelId: "1",
  modelName: "GS805",
  enabled: true,
  online: false,
  lastSeenAt: null,
  runStatus: 1,
  faultStatus: "normal",
  faultRemark: "",
  statusAt: null,
  stockStatus: "lack",
  stockRemark: "Powder 2",
  restartPending: true,
};

const partner = (can: Permission[]): MachineViewer => ({ ...adminViewer("Acme HQ", "p@x.in"), role: "partner", can: new Set(can) });

const open = (viewer: MachineViewer, machines: number, row: typeof machine = machine) => {
  api.viewer.current = viewer;
  api.fetchMachineSummary.mockResolvedValue({ ok: true, data: { machines, online: 0, offline: machines, faulty: 0, lowStock: 1, restartPending: 1, ordersToday: 4, salesTodayInr: 1200 } });
  api.fetchMachines.mockResolvedValue({ ok: true, data: { items: [row], total: machines, page: 1, pageSize: 20 } });
  return render(<AdminMachines />);
};

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  vi.clearAllMocks();
  api.fetchUnregisteredMachines.mockResolvedValue({ ok: true, data: { items: [], total: 0 } });
});

describe("a single machine", () => {
  it("is shown to a partner as a card with its status, stock and today's sales", async () => {
    open(partner(["machines.list.view", "machines.salesToday.view"]), 1);
    const hero = await screen.findByTestId("machine-hero");
    expect(hero).toHaveTextContent("Protein Shake machine");
    expect(hero).toHaveTextContent("GS805TEST02");
    expect(screen.getByTestId("hero-stock")).toHaveTextContent("Low");
    expect(screen.getByTestId("hero-orders")).toHaveTextContent("4");
    expect(screen.getByTestId("hero-sales")).toHaveTextContent("₹1,200");
    expect(screen.queryByTestId("button-open-machine")).not.toBeInTheDocument();
    expect(screen.queryByTestId("filter-search")).not.toBeInTheDocument();
    expect(screen.queryByTestId("tile-all")).not.toBeInTheDocument();
  });

  it("shows a fault as its own row under the status, not as a faint line beside it", async () => {
    open(partner(["machines.list.view"]), 1, { ...machine, online: true, runStatus: 2, faultStatus: "exception", faultRemark: "E01: Machine no water" });
    const hero = await screen.findByTestId("machine-hero");
    expect(screen.getByTestId("hero-fault")).toHaveTextContent("E01: Machine no water");
    expect(hero.querySelector("[data-testid^='fault-']")).toHaveTextContent("Faulty");
    expect(hero.querySelectorAll("[title='E01: Machine no water']")).toHaveLength(0);
  });

  it("shows no fault row on a healthy machine", async () => {
    open(partner(["machines.list.view"]), 1);
    await screen.findByTestId("machine-hero");
    expect(screen.queryByTestId("hero-fault")).not.toBeInTheDocument();
  });

  it("puts stock and goods on the card itself, stock first", async () => {
    open(partner(["machines.list.view", "stock.view", "machineGoods.view"]), 1);
    expect(await screen.findByTestId("stock-tab")).toBeInTheDocument();
    expect(screen.queryByTestId("goods-tab")).not.toBeInTheDocument();
    fireEvent.click(screen.getByTestId("workspace-tab-goods"));
    expect(screen.getByTestId("goods-tab")).toBeInTheDocument();
  });

  it("puts settings and owner beside stock and goods, in that order", async () => {
    open(partner(["machines.list.view", "stock.view", "machineGoods.view", "settings.facts.view", "owner.view"]), 1);
    await screen.findByTestId("stock-tab");
    const labels = screen.getAllByRole("tab").map((tab) => tab.textContent);
    expect(labels).toEqual(["Stock", "Drinks", "Settings", "Owner"]);
    fireEvent.click(screen.getByTestId("workspace-tab-settings"));
    expect(await screen.findByTestId("settings-tab")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("workspace-tab-owner"));
    expect(await screen.findByTestId("owner-tab")).toBeInTheDocument();
  });

  it("shows only what the partner may see, without a switcher for one", async () => {
    open(partner(["machines.list.view", "machineGoods.view"]), 1);
    expect(await screen.findByTestId("goods-tab")).toBeInTheDocument();
    expect(screen.queryByTestId("workspace-tab-goods")).not.toBeInTheDocument();
  });

  it("adds nothing for a partner who can see neither", async () => {
    open(partner(["machines.list.view"]), 1);
    await screen.findByTestId("machine-hero");
    expect(screen.queryByTestId("machine-workspace")).not.toBeInTheDocument();
  });

  it("shows a skeleton, not the fleet layout, until it knows how many machines there are", async () => {
    api.viewer.current = partner(["machines.list.view"]);
    api.fetchMachineSummary.mockReturnValue(new Promise(() => {}));
    api.fetchMachines.mockResolvedValue({ ok: true, data: { items: [machine], total: 1, page: 1, pageSize: 20 } });
    render(<AdminMachines />);
    expect(await screen.findByTestId("machines-skeleton")).toBeInTheDocument();
    expect(screen.queryByTestId("tile-all")).not.toBeInTheDocument();
    expect(screen.queryByTestId("filter-search")).not.toBeInTheDocument();
  });

  it("is still a list for a partner with several machines", async () => {
    open(partner(["machines.list.view"]), 3);
    expect(await screen.findByTestId("row-machine-GS805TEST02")).toBeInTheDocument();
    expect(screen.queryByTestId("machine-hero")).not.toBeInTheDocument();
  });

  it("is still a list for an admin", async () => {
    open(adminViewer("Ops", "o@x.in"), 1);
    expect(await screen.findByTestId("row-machine-GS805TEST02")).toBeInTheDocument();
    expect(screen.queryByTestId("machine-hero")).not.toBeInTheDocument();
  });

  it("links an admin to the unregistered machines, with how many there are", async () => {
    api.fetchUnregisteredMachines.mockResolvedValue({ ok: true, data: { items: [], total: 2 } });
    open(adminViewer("Ops", "o@x.in"), 1);
    expect(await screen.findByTestId("unregistered-count")).toHaveTextContent("2");
    expect(screen.getByTestId("link-unregistered")).toHaveAttribute("href", "/admin/unregistered");
  });

  it("shows no count when none are waiting", async () => {
    open(adminViewer("Ops", "o@x.in"), 1);
    await screen.findByTestId("link-unregistered");
    expect(screen.queryByTestId("unregistered-count")).not.toBeInTheDocument();
  });

  it("does not ask a partner for them", async () => {
    open(partner(["machines.list.view"]), 1);
    await screen.findByTestId("machine-hero");
    expect(screen.queryByTestId("link-unregistered")).not.toBeInTheDocument();
    expect(api.fetchUnregisteredMachines).not.toHaveBeenCalled();
  });
});
