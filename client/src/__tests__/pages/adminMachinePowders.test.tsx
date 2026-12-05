import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { MachineViewer, Permission } from "@shared/admin/viewerSchema";

const { mockFetchStock, mockFetchPowders, mockSetSlotPowder, mockCreatePowder, viewerRef } = vi.hoisted(() => ({
  mockFetchStock: vi.fn(),
  mockFetchPowders: vi.fn(),
  mockSetSlotPowder: vi.fn(),
  mockCreatePowder: vi.fn(),
  viewerRef: { current: null as MachineViewer | null },
}));
vi.mock("@/lib/adminMachineApi", () => ({
  fetchStock: mockFetchStock,
  restock: vi.fn(),
  fetchRestockHistory: vi.fn(),
  fetchPowders: mockFetchPowders,
  setSlotPowder: mockSetSlotPowder,
  createPowder: mockCreatePowder,
  updatePowder: vi.fn(),
}));
vi.mock("@/lib/inventoryApi", () => ({ fetchItems: vi.fn(async () => ({ ok: true, data: { items: [] } })) }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useCan: () => (p: Permission) => viewerRef.current!.can.has(p),
  useMachineGuard: () => ({ state: "ready", session: viewerRef.current }),
}));
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import { powderSchema, stockSchema } from "@shared/admin/machinesSchema";
import { MachineStockTab } from "@/pages/admin/machines/MachineStockTab";
import AdminMachinePowders, { validatePowder } from "@/pages/admin/AdminMachinePowders";

const viewer = (can: Permission[]): MachineViewer => ({
  role: "admin",
  name: "A",
  email: "a@x.in",
  operatorId: null,
  franchiseId: null,
  gymId: null,
  can: new Set(can),
});

const slot = (over: Record<string, unknown> = {}) => ({
  slotId: "s1",
  materialId: "m1",
  name: "Powder 2",
  position: "2",
  rawType: "powder",
  unit: "g",
  capacity: 2000,
  warnCapacity: 200,
  residueQty: 900,
  low: false,
  ...over,
});

const powderWire = (over: Record<string, unknown> = {}) => ({
  powderId: "pw1",
  name: "Brand B chocolate",
  rawType: "powder",
  gramsPerUnit: 0.48,
  capacity: 1900,
  version: 1,
  updatedAt: null,
  updatedBy: null,
  ...over,
});

beforeEach(() => {
  vi.clearAllMocks();
  viewerRef.current = viewer(["stock.view", "stock.powder.edit", "powders.view", "powders.edit"]);
  mockFetchPowders.mockResolvedValue({ ok: true, data: { items: [powderSchema.parse(powderWire())] } });
});

describe("powder fields in the shared schema", () => {
  it("leaves them undefined for a backend that predates them, and keeps null for the model default", () => {
    expect(stockSchema.parse({ items: [slot()] }).items[0]!.powder).toBeUndefined();
    expect(stockSchema.parse({ items: [slot({ powder: null })] }).items[0]!.powder).toBeNull();
    expect(stockSchema.parse({ items: [slot({ powder: { powderId: "pw1", name: "B" }, gramsPerUnit: 0.48 })] }).items[0]).toMatchObject({
      powder: { powderId: "pw1" },
      gramsPerUnit: 0.48,
    });
  });

  it("fills in what a powder row may leave out", () => {
    expect(powderSchema.parse(powderWire())).toMatchObject({ itemId: null, active: true, machines: 0 });
  });
});

describe("powder in this jar on the stock tab", () => {
  it("offers nothing when the backend does not know per-machine powders", async () => {
    mockFetchStock.mockResolvedValue({ ok: true, data: stockSchema.parse({ items: [slot()] }) });
    render(<MachineStockTab sn="SN1" />);
    await screen.findByTestId("row-slot-s1");
    expect(screen.queryByTestId("input-powder-s1")).not.toBeInTheDocument();
    expect(mockFetchPowders).not.toHaveBeenCalled();
  });

  it("shows who may only look the powder this machine uses, and no selector", async () => {
    viewerRef.current = viewer(["stock.view"]);
    mockFetchStock.mockResolvedValue({ ok: true, data: stockSchema.parse({ items: [slot({ powder: { powderId: "pw1", name: "Brand B chocolate" } })] }) });
    render(<MachineStockTab sn="SN1" />);
    expect(await screen.findByTestId("powder-s1")).toHaveTextContent("Own powder for this machine");
    expect(screen.queryByTestId("input-powder-s1")).not.toBeInTheDocument();
  });

  it("changes the powder only after a confirmation, then shows what the backend answers", async () => {
    mockFetchStock.mockResolvedValue({ ok: true, data: stockSchema.parse({ items: [slot({ powder: null })] }) });
    mockSetSlotPowder.mockResolvedValue({
      ok: true,
      data: stockSchema.parse({ items: [slot({ name: "Brand B chocolate", capacity: 1900, powder: { powderId: "pw1", name: "Brand B chocolate" } })] }),
    });
    const user = userEvent.setup();
    render(<MachineStockTab sn="SN1" />);
    const select = await screen.findByTestId("input-powder-s1");
    await waitFor(() => expect(screen.getByRole("option", { name: "Brand B chocolate" })).toBeInTheDocument());

    await user.selectOptions(select, "pw1");
    expect(mockSetSlotPowder).not.toHaveBeenCalled();
    await user.click(await screen.findByRole("button", { name: "Change powder" }));

    await waitFor(() => expect(mockSetSlotPowder).toHaveBeenCalledWith("SN1", "s1", "pw1"));
    expect(await screen.findByTestId("stock-saved")).toHaveTextContent("Powder changed");
    expect(screen.getByTestId("powder-s1")).toBeInTheDocument();
  });

  it("only offers powders of the jar's own type", async () => {
    mockFetchPowders.mockResolvedValue({
      ok: true,
      data: { items: [powderSchema.parse(powderWire()), powderSchema.parse(powderWire({ powderId: "sg1", name: "Sugar", rawType: "sugar" }))] },
    });
    mockFetchStock.mockResolvedValue({ ok: true, data: stockSchema.parse({ items: [slot({ powder: null })] }) });
    render(<MachineStockTab sn="SN1" />);
    await screen.findByTestId("input-powder-s1");
    await waitFor(() => expect(screen.getByRole("option", { name: "Brand B chocolate" })).toBeInTheDocument());
    expect(screen.queryByRole("option", { name: "Sugar" })).not.toBeInTheDocument();
  });
});

describe("validatePowder", () => {
  const values = { name: "Brand B", rawType: "powder", gramsPerUnit: "0.48", capacity: "1900", itemId: "", active: true };

  it("accepts a complete powder", () => {
    expect(validatePowder(values).input).toEqual({ name: "Brand B", rawType: "powder", gramsPerUnit: 0.48, capacity: 1900, itemId: null, active: true });
  });

  it("wants a name, a sensible constant and a jar weight", () => {
    const { errors } = validatePowder({ ...values, name: " ", gramsPerUnit: "0", capacity: "0" });
    expect(Object.keys(errors).sort()).toEqual(["capacity", "gramsPerUnit", "name"]);
  });
});

describe("Powders page", () => {
  it("lists the powders and adds one", async () => {
    mockCreatePowder.mockResolvedValue({ ok: true, data: { powder: powderSchema.parse(powderWire({ powderId: "pw2", name: "Brand C" })), machinesUpdated: 0 } });
    const user = userEvent.setup();
    render(<AdminMachinePowders />);
    expect(await screen.findByTestId("row-powder-pw1")).toHaveTextContent("Brand B chocolate");
    await user.click(screen.getByTestId("button-add-powder"));
    await user.type(screen.getByTestId("input-name"), "Brand C");
    await user.type(screen.getByTestId("input-gramsPerUnit"), "0.5");
    await user.type(screen.getByTestId("input-capacity"), "1800");
    await user.click(screen.getByTestId("button-save-powder"));
    await waitFor(() => expect(mockCreatePowder).toHaveBeenCalledWith({ name: "Brand C", rawType: "powder", gramsPerUnit: 0.5, capacity: 1800, itemId: null, active: true }));
    expect(await screen.findByTestId("powders-notice")).toHaveTextContent("Brand C saved");
  });

  it("gives someone who may only look no add or edit", async () => {
    viewerRef.current = viewer(["powders.view"]);
    render(<AdminMachinePowders />);
    await screen.findByTestId("row-powder-pw1");
    expect(screen.queryByTestId("button-add-powder")).not.toBeInTheDocument();
    expect(screen.queryByTestId("edit-powder-pw1")).not.toBeInTheDocument();
  });
});
