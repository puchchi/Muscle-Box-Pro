import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { MachineForm } from "@/pages/admin/machines/MachineForm";
import { ViewerProvider } from "@/pages/admin/machines/viewer";
import { adminViewer } from "@shared/admin/viewerSchema";

const models = [{ id: "1", name: "GS805", protocol: "2_000", versions: "" }];

function renderAdd(fixedSn?: string) {
  const onSubmit = vi.fn().mockResolvedValue({ ok: true, data: {} });
  render(
    <ViewerProvider value={adminViewer("Ops", "o@x.in")}>
      <MachineForm machine={null} models={models} onSubmit={onSubmit} submitLabel="Add machine" fixedSn={fixedSn} />
    </ViewerProvider>,
  );
  return onSubmit;
}

describe("adding a machine from the unregistered list", () => {
  it("fills in the serial and does not let it be edited", () => {
    renderAdd("GS805NEW0001");
    const sn = screen.getByLabelText("Machine ID (SN)");
    expect(sn).toHaveValue("GS805NEW0001");
    expect(sn).toBeDisabled();
  });

  it("registers that serial", async () => {
    const onSubmit = renderAdd("GS805NEW0001");
    const user = userEvent.setup();
    await user.type(screen.getByLabelText("Machine Number"), "MBP-001-01");
    await user.type(screen.getByLabelText("Name"), "Test unit");
    await user.click(screen.getByTestId("button-save-machine"));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ sn: "GS805NEW0001", deviceExtNo: "MBP-001-01", name: "Test unit" }));
  });

  it("leaves the serial open to type when none is given", () => {
    renderAdd();
    const sn = screen.getByLabelText("Machine ID (SN)");
    expect(sn).toHaveValue("");
    expect(sn).toBeEnabled();
  });
});
