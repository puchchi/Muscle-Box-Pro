import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { MachineForm } from "@/pages/admin/machines/MachineForm";
import { ViewerProvider } from "@/pages/admin/machines/viewer";
import { adminViewer, type MachineViewer } from "@shared/admin/viewerSchema";
import type { Machine } from "@shared/admin/machinesSchema";

const machine = {
  sn: "GS805TEST02",
  modelId: "1",
  modelName: "GS805",
  deviceExtNo: "E01",
  name: "Shake machine",
  servicePhone: "8888888888",
  address: "",
  latitude: null,
  longitude: null,
  hotMax: 85,
  hotMin: 80,
  coldMax: 8,
  coldMin: 5,
  enabled: true,
  qrPay: true,
  freeVend: false,
} as unknown as Machine;

const partner: MachineViewer = { ...adminViewer("P", "p@x.in"), role: "partner" };

async function turnOnFreeVendAndSave(viewer: MachineViewer) {
  const onSubmit = vi.fn().mockResolvedValue({ ok: true, data: {} });
  render(
    <ViewerProvider value={viewer}>
      <MachineForm machine={machine} models={[]} onSubmit={onSubmit} submitLabel="Save" />
    </ViewerProvider>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByTestId("input-freeVend"));
  await user.click(await screen.findByRole("button", { name: "Turn on" }));
  await user.click(screen.getByTestId("button-save-machine"));
  return onSubmit;
}

describe("turning free vend on", () => {
  it("tells the server a partner confirmed it", async () => {
    const onSubmit = await turnOnFreeVendAndSave(partner);
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ freeVend: true, confirmFreeVend: true }));
  });

  it("leaves the admin's request as it was", async () => {
    const onSubmit = await turnOnFreeVendAndSave(adminViewer("A", "a@x.in"));
    const sent = onSubmit.mock.calls[0][0];
    expect(sent.freeVend).toBe(true);
    expect(sent).not.toHaveProperty("confirmFreeVend");
  });
});

describe("turning a machine or QR payment off", () => {
  it.each(["input-enabled", "input-qrPay"])("asks before saving %s off", async (toggle) => {
    const onSubmit = vi.fn().mockResolvedValue({ ok: true, data: {} });
    render(
      <ViewerProvider value={adminViewer("A", "a@x.in")}>
        <MachineForm machine={machine} models={[]} onSubmit={onSubmit} submitLabel="Save" />
      </ViewerProvider>,
    );
    const user = userEvent.setup();
    await user.click(screen.getByTestId(toggle));
    await user.click(screen.getByTestId("button-save-machine"));
    const confirm = await screen.findByTestId("confirm-turn-off-confirm");
    expect(onSubmit).not.toHaveBeenCalled();
    await user.click(confirm);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
