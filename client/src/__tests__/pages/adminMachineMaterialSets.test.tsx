import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { MachineViewer, Permission, ViewerRole } from "@shared/admin/viewerSchema";

const api = vi.hoisted(() => ({
  fetchModels: vi.fn(),
  fetchMaterials: vi.fn(),
  fetchMaterialSets: vi.fn(),
  fetchSetMaterials: vi.fn(),
  createMaterialSet: vi.fn(),
  renameMaterialSet: vi.fn(),
  deleteMaterialSet: vi.fn(),
  updateSetMaterial: vi.fn(),
  updateMaterial: vi.fn(),
  createMaterial: vi.fn(),
}));
const viewerRef = vi.hoisted(() => ({ current: null as MachineViewer | null }));

vi.mock("@/lib/adminMachineApi", () => api);
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineGuard: () => ({ state: "ready", session: viewerRef.current }),
}));
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import { materialSetsSchema, modelsSchema, setMaterialsSchema, materialsSchema } from "@shared/admin/machinesSchema";
import AdminMachineMaterials from "@/pages/admin/AdminMachineMaterials";
import { validateSetName } from "@/pages/admin/machines/MaterialSetDialog";

const viewer = (can: Permission[], role: ViewerRole = "admin"): MachineViewer => ({
  role,
  name: "A",
  email: "a@x.in",
  operatorId: null,
  franchiseId: null,
  partnerId: null,
  partnerType: null,
  partnerName: null,
  can: new Set(can),
});

const ADMIN: Permission[] = ["materials.view", "materials.edit", "materialSets.view", "materialSets.edit"];

const material = (over: Record<string, unknown> = {}) => ({
  materialId: "p2",
  no: "2",
  name: "Powder 2",
  position: "2",
  rawType: "powder",
  unit: "g",
  capacity: 2000,
  warnCapacity: 200,
  expendRate: 1,
  gramsPerUnit: 0.5,
  enabled: true,
  version: 1,
  updatedAt: null,
  updatedBy: null,
  ...over,
});

const sets = (extra: Record<string, unknown>[] = []) =>
  materialSetsSchema.parse({
    items: [
      { setId: "global", name: "Global", isGlobal: true, machines: 12, goods: 9, version: 1 },
      {
        setId: "acme",
        name: "Acme blend",
        partners: [{ partnerId: "p1", name: "Acme HQ" }],
        machines: 3,
        goods: 2,
        uncalibrated: 1,
        version: 4,
      },
      ...extra,
    ],
  });

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  vi.clearAllMocks();
  viewerRef.current = viewer(ADMIN);
  api.fetchModels.mockResolvedValue({ ok: true, data: modelsSchema.parse({ items: [{ id: "m", name: "Model", protocol: "1", versions: "2" }] }) });
  api.fetchMaterials.mockResolvedValue({ ok: true, data: materialsSchema.parse({ items: [material()] }) });
  api.fetchMaterialSets.mockResolvedValue({ ok: true, data: sets() });
  api.fetchSetMaterials.mockResolvedValue({
    ok: true,
    data: setMaterialsSchema.parse({
      items: [material({ name: "Acme whey", capacity: 1800, sameAsGlobal: { name: "Powder 2", capacity: 2000, warnCapacity: 200, gramsPerUnit: 0.5 } })],
    }),
  });
});

describe("validateSetName", () => {
  const existing = [{ setId: "acme", name: "Acme blend" }];

  it("refuses short, long, reserved and duplicate names", () => {
    expect(validateSetName("a", existing)).toMatch(/2 characters/);
    expect(validateSetName("x".repeat(61), existing)).toMatch(/60/);
    expect(validateSetName(" Global ", existing)).toMatch(/taken/);
    expect(validateSetName("acme BLEND", existing)).toMatch(/already exists/);
  });

  it("lets a set keep its own name when renamed, and accepts a fresh one", () => {
    expect(validateSetName("Acme blend", existing, "acme")).toBeNull();
    expect(validateSetName("Gym blend", existing)).toBeNull();
  });
});

describe("the Materials page with material sets", () => {
  it("looks as before against a backend with no sets", async () => {
    api.fetchMaterialSets.mockResolvedValue({ ok: false, error: { code: "not_found", message: "Not found" }, issues: [] });
    render(<AdminMachineMaterials />);
    await screen.findByTestId("row-material-p2");
    expect(screen.queryByTestId("filter-set")).not.toBeInTheDocument();
    expect(screen.queryByTestId("button-new-set")).not.toBeInTheDocument();
    expect(screen.queryByTestId("set-use")).not.toBeInTheDocument();
    expect(screen.queryByTestId("materials-error")).not.toBeInTheDocument();
  });

  it("opens its own set for a partner whose list has no global entry, with Edit", async () => {
    viewerRef.current = viewer(["materials.view", "materials.edit", "materialSets.view"], "partner");
    api.fetchMaterialSets.mockResolvedValue({
      ok: true,
      data: materialSetsSchema.parse({ items: [{ setId: "acme", name: "Acme blend", machines: 3, goods: 2, version: 4 }] }),
    });
    render(<AdminMachineMaterials />);
    await screen.findByText("Acme whey");
    expect(api.fetchSetMaterials).toHaveBeenCalledWith("acme");
    expect(api.fetchMaterials).not.toHaveBeenCalled();
    expect(screen.getByTestId("edit-material-p2")).toBeInTheDocument();
  });

  it("opens a set's own materials, says who uses it and which differ from global", async () => {
    const user = userEvent.setup();
    render(<AdminMachineMaterials />);
    await screen.findByTestId("row-material-p2");
    expect(screen.getByTestId("set-use")).toHaveTextContent("Every machine without its own set");

    await user.selectOptions(screen.getByTestId("filter-set"), "acme");
    await screen.findByText("Acme whey");
    expect(api.fetchSetMaterials).toHaveBeenCalledWith("acme");
    expect(screen.getByTestId("set-use")).toHaveTextContent("Used by Acme HQ.");
    expect(screen.getByTestId("set-uncalibrated")).toHaveTextContent("1 powder is not calibrated");
    expect(screen.queryByText("Differs from global")).not.toBeInTheDocument();
    expect(screen.queryByTestId("button-add-material")).not.toBeInTheDocument();
  });

  it("shows and edits water in litres, saving millilitres", async () => {
    const user = userEvent.setup();
    const water = material({ materialId: "w1", name: "Water", rawType: "water", capacity: 5000, warnCapacity: 200, gramsPerUnit: null });
    api.fetchMaterials.mockResolvedValue({ ok: true, data: materialsSchema.parse({ items: [water] }) });
    api.updateMaterial.mockResolvedValue({ ok: true, data: { material: water, machinesUpdated: 1 } });
    render(<AdminMachineMaterials />);
    const row = await screen.findByTestId("row-material-w1");
    expect(row).toHaveTextContent("5 L");
    expect(row).toHaveTextContent("0.2 L");

    await user.click(screen.getByTestId("edit-material-w1"));
    const dialog = await screen.findByTestId("material-dialog");
    expect(within(dialog).getByTestId("input-capacity")).toHaveValue("5");
    await user.clear(within(dialog).getByTestId("input-capacity"));
    await user.type(within(dialog).getByTestId("input-capacity"), "6");
    await user.click(within(dialog).getByTestId("button-save-material"));

    await waitFor(() => expect(api.updateMaterial).toHaveBeenCalled());
    expect(api.updateMaterial.mock.calls[0]![2]).toMatchObject({ capacity: 6000, warnCapacity: 200 });
  });

  it("saves a set's material by its set, with the tests and without moving the slot", async () => {
    const user = userEvent.setup();
    api.updateSetMaterial.mockResolvedValue({
      ok: true,
      data: { material: material({ name: "Acme whey" }), machinesUpdated: 3, recipesUpdated: 2 },
    });
    render(<AdminMachineMaterials />);
    await screen.findByTestId("row-material-p2");
    await user.selectOptions(screen.getByTestId("filter-set"), "acme");
    await user.click(await screen.findByTestId("edit-material-p2"));

    const dialog = await screen.findByTestId("material-dialog");
    expect(within(dialog).getByTestId("input-position")).toBeDisabled();
    expect(within(dialog).getByTestId("input-unit")).toBeDisabled();
    for (const [i, grams] of ["8", "8.4", "8.2"].entries()) {
      await user.type(within(dialog).getByTestId(`input-test-${i}-units`), "20");
      await user.type(within(dialog).getByTestId(`input-test-${i}-grams`), grams);
    }
    await user.click(within(dialog).getByTestId("button-save-material"));

    await waitFor(() => expect(api.updateSetMaterial).toHaveBeenCalled());
    expect(api.updateSetMaterial).toHaveBeenCalledWith(
      "acme",
      "p2",
      {
        name: "Acme whey",
        capacity: 1800,
        warnCapacity: 200,
        enabled: true,
        calibration: { tests: [{ units: 20, grams: 8 }, { units: 20, grams: 8.4 }, { units: 20, grams: 8.2 }] },
      },
      1,
    );
    expect(api.updateMaterial).not.toHaveBeenCalled();
    expect(await screen.findByTestId("materials-notice")).toHaveTextContent("3 machines will update within a minute");
  });

  it("creates a set copied from global, with no partner needed", async () => {
    const user = userEvent.setup();
    api.createMaterialSet.mockResolvedValue({
      ok: true,
      data: { set: materialSetsSchema.parse({ items: [{ setId: "new", name: "Mall blend", version: 1 }] }).items[0] },
    });
    render(<AdminMachineMaterials />);
    await screen.findByTestId("row-material-p2");
    await user.click(screen.getByTestId("button-new-set"));
    const dialog = await screen.findByTestId("material-set-dialog");
    await user.click(within(dialog).getByTestId("button-save-set"));
    expect(within(dialog).getByTestId("error-set-name")).toHaveTextContent("2 characters");
    expect(api.createMaterialSet).not.toHaveBeenCalled();

    await user.type(within(dialog).getByTestId("input-set-name"), "Mall blend");
    await user.click(within(dialog).getByTestId("button-save-set"));
    await waitFor(() => expect(api.createMaterialSet).toHaveBeenCalledWith("m", { name: "Mall blend", copyFromSetId: "global" }));
    expect(await screen.findByTestId("materials-notice")).toHaveTextContent("Mall blend created");
  });

  it("shows the backend's reason when a set cannot be deleted", async () => {
    const user = userEvent.setup();
    api.deleteMaterialSet.mockResolvedValue({
      ok: false,
      error: { code: "set_in_use", message: "Acme blend is used by 1 partner and 2 recipes." },
      issues: [],
    });
    render(<AdminMachineMaterials />);
    await screen.findByTestId("row-material-p2");
    await user.selectOptions(screen.getByTestId("filter-set"), "acme");
    await user.click(await screen.findByTestId("button-delete-set"));
    await user.click(await screen.findByTestId("delete-set-confirm-confirm"));
    expect(await screen.findByTestId("materials-error")).toHaveTextContent("used by 1 partner");
  });

  it("gives a partner with the Materials feature its own set only: no new sets, no shared set to edit", async () => {
    viewerRef.current = viewer(["materials.view", "materials.edit"], "partner");
    const user = userEvent.setup();
    render(<AdminMachineMaterials />);
    await screen.findByTestId("row-material-p2");
    expect(screen.queryByTestId("button-add-material")).not.toBeInTheDocument();
    expect(screen.queryByTestId("button-new-set")).not.toBeInTheDocument();
    expect(screen.queryByTestId("edit-material-p2")).not.toBeInTheDocument();

    await user.selectOptions(screen.getByTestId("filter-set"), "acme");
    expect(await screen.findByTestId("edit-material-p2")).toBeInTheDocument();
    expect(screen.queryByTestId("button-delete-set")).not.toBeInTheDocument();
  });
});
