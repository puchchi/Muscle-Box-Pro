import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const api = vi.hoisted(() => ({
  fetchPartnerMachines: vi.fn(),
  setPartnerMaterialSet: vi.fn(),
  fetchMachineOwner: vi.fn(),
  moveMachine: vi.fn(),
  fetchMachines: vi.fn(),
  fetchModels: vi.fn(),
  fetchMaterialSets: vi.fn(),
}));
vi.mock("@/lib/partnersApi", () => ({ fetchPartnerMachines: api.fetchPartnerMachines, setPartnerMaterialSet: api.setPartnerMaterialSet }));
vi.mock("@/lib/adminOwnershipApi", () => ({ fetchMachineOwner: api.fetchMachineOwner, moveMachine: api.moveMachine, fetchPlacementTargets: vi.fn(), fetchActiveFranchises: vi.fn(), fetchFranchiseNetwork: vi.fn() }));
vi.mock("@/lib/adminMachineApi", () => ({ fetchMachines: api.fetchMachines, fetchModels: api.fetchModels, fetchMaterialSets: api.fetchMaterialSets }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useViewer: () => ({ role: "admin" }),
}));

import { PartnerMachinesTab, holdsOne } from "@/pages/admin/partners/PartnerMachinesTab";
import { PartnerMaterialSetTab, changeWarning } from "@/pages/admin/partners/PartnerMaterialSetTab";
import { machineListSchema, materialSetsSchema, modelsSchema } from "@shared/admin/machinesSchema";
import { partner } from "@/test/partnerFixture";

const machinesOf = (items: Record<string, unknown>[]) => ({
  ok: true,
  data: { items: items.map((m) => ({ sn: "SN1", name: "Lobby", model: "GS805", status: "online", since: "2026-12-01T05:00:00.000Z", ...m })) },
});

const stockRow = (sn: string, over: Record<string, unknown> = {}) => ({
  sn,
  name: "",
  modelId: "1",
  modelName: "GS805",
  enabled: true,
  online: true,
  lastSeenAt: null,
  runStatus: null,
  faultStatus: "normal",
  faultRemark: "",
  statusAt: null,
  stockStatus: "normal",
  stockRemark: "",
  restartPending: false,
  ownerState: "stock",
  ownerVersion: 3,
  owner: null,
  ...over,
});

const stockList = (rows: Record<string, unknown>[]) => ({ ok: true, data: machineListSchema.parse({ items: rows, total: rows.length, page: 1, pageSize: 20 }) });

beforeEach(() => {
  vi.clearAllMocks();
  api.fetchMachines.mockResolvedValue(stockList([stockRow("SN2"), stockRow("SN3")]));
});

describe("the partner's Machines tab", () => {
  it("lists its machines with a way to open each, or says there are none", async () => {
    api.fetchPartnerMachines.mockResolvedValue(machinesOf([{ sn: "SN1" }]));
    const { unmount } = render(<PartnerMachinesTab partner={partner()} onChanged={vi.fn()} />);
    expect(await screen.findByTestId("row-machine-SN1")).toHaveTextContent("Lobby");
    expect(screen.getByTestId("open-machine-SN1")).toHaveAttribute("href", "/admin/SN1");
    unmount();
    api.fetchPartnerMachines.mockResolvedValue(machinesOf([]));
    render(<PartnerMachinesTab partner={partner()} onChanged={vi.fn()} />);
    expect(await screen.findByTestId("partner-machines-empty")).toBeInTheDocument();
  });

  it("won't offer to assign while the partner's machines are unknown", async () => {
    api.fetchPartnerMachines.mockResolvedValue({ ok: false, error: { code: "network", message: "No connection" }, issues: [] });
    render(<PartnerMachinesTab partner={partner()} onChanged={vi.fn()} />);
    await screen.findByText("No connection");
    expect(screen.getByTestId("button-assign")).toBeDisabled();
    expect(screen.queryByTestId("partner-machines-empty")).not.toBeInTheDocument();
  });

  it("assigns a machine from MBP stock to an office with nothing more to fill in", async () => {
    const user = userEvent.setup();
    const onChanged = vi.fn();
    api.fetchPartnerMachines.mockResolvedValue(machinesOf([]));
    api.moveMachine.mockResolvedValue({ ok: true, data: { sn: "SN2", changed: true, owner: {}, goodsUnlisted: 2 } });
    render(<PartnerMachinesTab partner={partner()} onChanged={onChanged} />);
    await user.click(await screen.findByTestId("button-assign"));
    const dialog = await screen.findByTestId("assign-machine-dialog");
    expect(api.fetchMachines).toHaveBeenCalledWith({ ownerState: "stock" }, 1, 20);
    expect(within(dialog).getByTestId("button-assign-machine")).toBeDisabled();
    await user.click(await within(dialog).findByTestId("pick-machine-SN2"));
    expect(within(dialog).queryByTestId("input-move-value")).not.toBeInTheDocument();
    api.fetchPartnerMachines.mockResolvedValue(machinesOf([{ sn: "SN2" }]));
    await user.click(within(dialog).getByTestId("button-assign-machine"));
    await waitFor(() => expect(api.moveMachine).toHaveBeenCalledWith("SN2", { to: "partner", partnerId: "p1", expectedVersion: 3 }));
    expect(await screen.findByTestId("partner-machines-notice")).toHaveTextContent("SN2 assigned. 2 recipes were unlisted");
    expect(onChanged).toHaveBeenCalled();
  });

  it("asks a gym for the machine's value, as onboarding always has, and takes only one", async () => {
    const user = userEvent.setup();
    const gym = partner({ partnerId: "g1", partnerType: "gym", name: "Iron Temple", hasOnboarding: true });
    api.fetchPartnerMachines.mockResolvedValue(machinesOf([]));
    api.moveMachine.mockResolvedValue({ ok: true, data: { sn: "SN2", changed: true, owner: {}, goodsUnlisted: 0 } });
    render(<PartnerMachinesTab partner={gym} onChanged={vi.fn()} />);
    await user.click(await screen.findByTestId("button-assign"));
    const dialog = await screen.findByTestId("assign-machine-dialog");
    await user.click(await within(dialog).findByTestId("pick-machine-SN2"));
    expect(within(dialog).getByTestId("input-move-model")).toHaveValue("GS805");
    await user.click(within(dialog).getByTestId("button-assign-machine"));
    expect(within(dialog).getByTestId("error-move-value")).toBeInTheDocument();
    expect(api.moveMachine).not.toHaveBeenCalled();
    await user.type(within(dialog).getByTestId("input-move-value"), "250000");
    await user.click(within(dialog).getByTestId("button-assign-machine"));
    await waitFor(() => expect(api.moveMachine).toHaveBeenCalledWith("SN2", { to: "partner", partnerId: "g1", model: "GS805", valueInr: 250000, expectedVersion: 3 }));
  });

  it("stops a gym taking a second machine", async () => {
    api.fetchPartnerMachines.mockResolvedValue(machinesOf([{ sn: "SN1" }]));
    render(<PartnerMachinesTab partner={partner({ partnerType: "gym" })} onChanged={vi.fn()} />);
    await screen.findByTestId("row-machine-SN1");
    expect(screen.getByTestId("button-assign")).toBeDisabled();
    expect(holdsOne({ partnerType: "gym" })).toBe(true);
    expect(holdsOne({ partnerType: "mall" })).toBe(false);
  });

  it("returns a machine to MBP stock with the owner's current version", async () => {
    const user = userEvent.setup();
    api.fetchPartnerMachines.mockResolvedValue(machinesOf([{ sn: "SN1" }]));
    api.fetchMachineOwner.mockResolvedValue({ ok: true, data: { owner: { version: 7 } } });
    api.moveMachine.mockResolvedValue({ ok: true, data: { sn: "SN1", changed: true, owner: {}, goodsUnlisted: 0 } });
    render(<PartnerMachinesTab partner={partner()} onChanged={vi.fn()} />);
    await user.click(await screen.findByTestId("remove-machine-SN1"));
    expect(api.moveMachine).not.toHaveBeenCalled();
    await user.click(await screen.findByTestId("remove-machine-confirm-confirm"));
    await waitFor(() => expect(api.moveMachine).toHaveBeenCalledWith("SN1", { to: "stock", expectedVersion: 7 }));
    expect(await screen.findByTestId("partner-machines-notice")).toHaveTextContent("SN1 is back in MBP stock");
  });

  it("shows the reason when the machine is refused", async () => {
    const user = userEvent.setup();
    api.fetchPartnerMachines.mockResolvedValue(machinesOf([]));
    api.moveMachine.mockResolvedValue({ ok: false, error: { code: "validation", message: "A gym can hold one machine.", fieldErrors: {} }, issues: [] });
    render(<PartnerMachinesTab partner={partner()} onChanged={vi.fn()} />);
    await user.click(await screen.findByTestId("button-assign"));
    const dialog = await screen.findByTestId("assign-machine-dialog");
    await user.click(await within(dialog).findByTestId("pick-machine-SN3"));
    await user.click(within(dialog).getByTestId("button-assign-machine"));
    expect(await within(dialog).findByTestId("assign-machine-error")).toHaveTextContent("A gym can hold one machine");
  });
});

describe("the partner's Material set tab", () => {
  const sets = materialSetsSchema.parse({
    items: [
      { setId: "global", name: "Global", isGlobal: true, version: 1 },
      { setId: "acme", name: "Acme blend", version: 2 },
    ],
  });

  beforeEach(() => {
    api.fetchModels.mockResolvedValue({ ok: true, data: modelsSchema.parse({ items: [{ id: "m", name: "Model", protocol: "1", versions: "2" }] }) });
    api.fetchMaterialSets.mockResolvedValue({ ok: true, data: sets });
  });

  it("says so when the backend has no sets", async () => {
    api.fetchMaterialSets.mockResolvedValue({ ok: false, error: { code: "not_found", message: "Not found" }, issues: [] });
    render(<PartnerMaterialSetTab partner={partner()} onChanged={vi.fn()} />);
    expect(await screen.findByTestId("partner-set-unsupported")).toBeInTheDocument();
  });

  it("reports a failed load with a retry, not as an unsupported backend", async () => {
    const user = userEvent.setup();
    api.fetchMaterialSets.mockResolvedValueOnce({ ok: false, error: { code: "network", message: "No connection" }, issues: [] });
    render(<PartnerMaterialSetTab partner={partner()} onChanged={vi.fn()} />);
    expect(await screen.findByTestId("partner-set-load-error")).toHaveTextContent("No connection");
    expect(screen.queryByTestId("partner-set-unsupported")).not.toBeInTheDocument();
    await user.click(screen.getByTestId("partner-set-load-error-retry"));
    await waitFor(() => expect(screen.queryByTestId("partner-set-load-error")).not.toBeInTheDocument());
  });

  it("warns before moving the partner's machines to another set, then says what changed", async () => {
    const user = userEvent.setup();
    const onChanged = vi.fn();
    api.setPartnerMaterialSet.mockResolvedValue({ ok: true, data: { partner: partner({ materialSet: { setId: "acme", name: "Acme blend" }, version: 3 }), machinesUpdated: 3, goodsUnlisted: 2 } });
    render(<PartnerMaterialSetTab partner={partner({ version: 2 })} onChanged={onChanged} />);
    await waitFor(() => expect(screen.getByTestId("input-partner-set")).not.toBeDisabled());
    expect(screen.getByTestId("button-save-set")).toBeDisabled();
    await user.selectOptions(screen.getByTestId("input-partner-set"), "acme");
    await user.click(screen.getByTestId("button-save-set"));
    expect(await screen.findByTestId("partner-set-confirm")).toHaveTextContent("3 machines will take powder names");
    expect(api.setPartnerMaterialSet).not.toHaveBeenCalled();
    await user.click(screen.getByTestId("partner-set-confirm-confirm"));
    await waitFor(() => expect(api.setPartnerMaterialSet).toHaveBeenCalledWith("p1", "acme", 2));
    expect(await screen.findByTestId("partner-set-notice")).toHaveTextContent("3 machines updated, 2 recipes unlisted");
    expect(onChanged).toHaveBeenCalled();
  });

  it("sends null to go back to the global set", async () => {
    const user = userEvent.setup();
    api.setPartnerMaterialSet.mockResolvedValue({ ok: true, data: { partner: partner(), machinesUpdated: 0, goodsUnlisted: 0 } });
    render(<PartnerMaterialSetTab partner={partner({ materialSet: { setId: "acme", name: "Acme blend" }, version: 4 })} onChanged={vi.fn()} />);
    await waitFor(() => expect(screen.getByTestId("input-partner-set")).toHaveValue("acme"));
    await user.selectOptions(screen.getByTestId("input-partner-set"), "");
    await user.click(screen.getByTestId("button-save-set"));
    await user.click(await screen.findByTestId("partner-set-confirm-confirm"));
    await waitFor(() => expect(api.setPartnerMaterialSet).toHaveBeenCalledWith("p1", null, 4));
  });

  it("words the warning for a partner with no machines yet", () => {
    expect(changeWarning({ machineCount: 0 }, "Acme blend")).toMatch(/^Its machines, when it has some,/);
    expect(changeWarning({ machineCount: 1 }, "Acme blend")).toMatch(/^1 machine will take/);
  });
});
