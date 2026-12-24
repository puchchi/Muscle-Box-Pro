import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const api = vi.hoisted(() => ({
  fetchMachines: vi.fn(),
  fetchMachineSummary: vi.fn(),
  fetchModels: vi.fn(),
  fetchAllMachines: vi.fn(),
  setFactoryPinBulk: vi.fn(),
  fetchMachineGoods: vi.fn(),
  updateMachineGoods: vi.fn(),
}));
vi.mock("@/lib/adminMachineApi", () => api);
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => {
  const { adminViewer } = await import("@shared/admin/viewerSchema");
  return {
    ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
    useMachineGuard: () => ({ state: "ready", session: { ...adminViewer("Acme", "p@x.in"), role: "partner" } }),
  };
});
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import { machineGoodSchema } from "@shared/admin/machinesSchema";
import AdminMachines from "@/pages/admin/AdminMachines";
import { FactoryPinBulkDialog } from "@/pages/admin/machines/FactoryPinBulkDialog";
import { MachineGoodsTab } from "@/pages/admin/machines/MachineGoodsTab";

const ok = <T,>(data: T) => ({ ok: true, data });
const fail = { ok: false, error: { code: "server", message: "Boom" }, issues: [] };

beforeEach(() => {
  vi.clearAllMocks();
  window.history.replaceState(null, "", "/");
  api.fetchModels.mockResolvedValue(ok({ items: [] }));
  api.fetchMachines.mockResolvedValue(ok({ items: [], total: 0, page: 1, pageSize: 20 }));
});

describe("machine list", () => {
  it("shows a summary failure with a retry instead of a skeleton that never ends", async () => {
    api.fetchMachineSummary.mockResolvedValue(fail);
    render(<AdminMachines />);
    expect(await screen.findByTestId("machines-summary-error")).toHaveTextContent("Boom");
    await userEvent.click(screen.getByTestId("machines-summary-error-retry"));
    expect(api.fetchMachineSummary).toHaveBeenCalledTimes(2);
  });

  it("starts from the filters and page in the address", async () => {
    window.history.replaceState(null, "", "/?health=offline&q=gym&page=3");
    api.fetchMachineSummary.mockResolvedValue(fail);
    render(<AdminMachines />);
    await waitFor(() => expect(api.fetchMachines).toHaveBeenCalledWith(expect.objectContaining({ network: "offline", name: "gym" }), 3, 20));
    await new Promise((resolve) => setTimeout(resolve, 350));
    expect(window.location.search).toContain("page=3");
  });
});

describe("bulk factory PIN", () => {
  it("says how many PINs it replaces and waits for a confirmation", async () => {
    const row = (sn: string, hasFactoryPin: boolean) => ({ sn, name: sn, deviceExtNo: "", hasFactoryPin });
    api.fetchAllMachines.mockResolvedValue(ok([row("SN1", true), row("SN2", false)]));
    api.setFactoryPinBulk.mockResolvedValue(ok({ updated: 2 }));
    render(<FactoryPinBulkDialog open onClose={vi.fn()} onDone={vi.fn()} />);
    for (const box of await screen.findAllByRole("checkbox")) await userEvent.click(box);
    await userEvent.type(screen.getByLabelText("New PIN"), "4321");
    await userEvent.type(screen.getByLabelText("Confirm PIN"), "4321");
    await userEvent.click(screen.getByTestId("button-save-factory-pin-bulk"));

    expect(screen.getByTestId("dialog-bulk-pin-confirm")).toHaveTextContent("2 machines. 1 already has one");
    expect(api.setFactoryPinBulk).not.toHaveBeenCalled();
    await userEvent.click(screen.getByTestId("dialog-bulk-pin-confirm-confirm"));
    expect(api.setFactoryPinBulk).toHaveBeenCalledWith(["SN1", "SN2"], "4321", "4321");
    expect(await screen.findByText("Machines (0 chosen)")).toBeInTheDocument();
    expect(api.fetchAllMachines).toHaveBeenCalledTimes(2);
  });
});

describe("unlisting drinks on a machine", () => {
  it("asks first", async () => {
    const good = machineGoodSchema.parse({
      goodsId: "g1",
      no: "SHAKE1",
      name: "Mango",
      nameEn: "",
      spec: "",
      image: null,
      libraryPriceInr: 149,
      devicePriceInr: null,
      shownPriceInr: 149,
      listed: true,
      soldOut: false,
      sort: 1,
      updatedAt: null,
      updatedBy: null,
    });
    api.fetchMachineGoods.mockResolvedValue(ok({ items: [good], total: 1 }));
    api.updateMachineGoods.mockResolvedValue(ok({}));
    render(<MachineGoodsTab sn="SN1" />);
    await userEvent.click(await screen.findByTestId("select-good-g1"));
    await userEvent.click(screen.getByTestId("button-batch-unlist"));
    expect(screen.getByTestId("unlist-goods")).toHaveTextContent("no drinks to sell");
    expect(api.updateMachineGoods).not.toHaveBeenCalled();
    await userEvent.click(screen.getByTestId("unlist-goods-confirm"));
    expect(api.updateMachineGoods).toHaveBeenCalledWith("SN1", [{ goodsId: "g1", listed: false }]);
  });
});
