import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockPush, signIn, viewer } = vi.hoisted(() => ({
  mockPush: vi.fn(),
  signIn: { switchPartnerPortal: vi.fn() },
  viewer: { forgetVerifiedViewer: vi.fn() },
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mockPush }) }));
vi.mock("@/lib/machineConsoleSignIn", () => signIn);
vi.mock("@/pages/admin/machines/viewer", () => viewer);

import { SwitchPortalButton } from "@/pages/admin/ShellTopBar";
import { forgetPartner, rememberPartner } from "@/lib/partnerHint";

beforeEach(() => {
  vi.clearAllMocks();
  forgetPartner();
});

describe("Switching between a gym and a franchise", () => {
  it("shows nothing to someone with one account", () => {
    rememberPartner("partner");
    render(<SwitchPortalButton current="partner" />);
    expect(screen.queryByTestId("button-switch-portal")).not.toBeInTheDocument();
  });

  it("offers the other portal, and switches without signing out", async () => {
    rememberPartner("partner", null, Date.now(), ["partner", "franchise"]);
    render(<SwitchPortalButton current="partner" />);
    const button = await screen.findByRole("button", { name: "Switch to Franchise" });
    await userEvent.setup().click(button);
    expect(signIn.switchPartnerPortal).toHaveBeenCalledWith("franchise");
    expect(viewer.forgetVerifiedViewer).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith("/franchise/dashboard");
  });

  it("offers the gym from a franchise", async () => {
    rememberPartner("franchise", null, Date.now(), ["partner", "franchise"]);
    render(<SwitchPortalButton current="franchise" />);
    await userEvent.setup().click(await screen.findByTestId("button-switch-portal"));
    expect(signIn.switchPartnerPortal).toHaveBeenCalledWith("partner");
    expect(mockPush).toHaveBeenCalledWith("/partner/dashboard");
  });
});
