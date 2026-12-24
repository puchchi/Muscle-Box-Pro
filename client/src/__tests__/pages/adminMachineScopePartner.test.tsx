import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { adminOnlyScope, MachineScopeField } from "@/pages/admin/machines/scopeBits";
import { blankRow } from "@/pages/admin/machines/adRules";
import { ViewerProvider } from "@/pages/admin/machines/viewer";
import { adminViewer } from "@shared/admin/viewerSchema";

const field = (allMachines: boolean, onChange = vi.fn()) => (
  <MachineScopeField name="scope" allMachines={allMachines} sns={["SN1"]} machines={[]} onChange={onChange} testId="scope" />
);

describe("machine scope for a partner", () => {
  const partner = { ...adminViewer("Acme", "p@x.in"), role: "partner" as const };

  it("offers only chosen machines, because the backend refuses all machines for a partner", () => {
    render(<ViewerProvider value={partner}>{field(false)}</ViewerProvider>);
    expect(screen.queryByTestId("scope-all")).not.toBeInTheDocument();
    expect(screen.getByTestId("scope-chosen")).toBeChecked();
  });

  it("moves a form that starts on all machines to chosen machines", () => {
    const onChange = vi.fn();
    render(<ViewerProvider value={partner}>{field(true, onChange)}</ViewerProvider>);
    expect(onChange).toHaveBeenCalledWith({ allMachines: false, sns: ["SN1"] });
  });

  it("keeps all machines for an admin", () => {
    const onChange = vi.fn();
    render(<ViewerProvider value={adminViewer("A", "a@x.in")}>{field(true, onChange)}</ViewerProvider>);
    expect(screen.getByTestId("scope-all")).toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("a saved all-machines record", () => {
  it("is read-only for everyone but an admin", () => {
    for (const role of ["partner", "franchise", "operator"]) expect(adminOnlyScope(role, { allMachines: true })).toBe(true);
    expect(adminOnlyScope("admin", { allMachines: true })).toBe(false);
    expect(adminOnlyScope("partner", { allMachines: false })).toBe(false);
  });
});

describe("a new ad schedule row", () => {
  it("starts on all machines unless told otherwise", () => {
    expect(blankRow(1).allMachines).toBe(true);
    expect(blankRow(1, false).allMachines).toBe(false);
  });
});
