import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { adminViewer, type MachineViewer } from "@shared/admin/viewerSchema";

const state = vi.hoisted(() => ({ viewer: null as MachineViewer | null }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineGuard: () => ({ state: "ready", session: state.viewer }),
}));
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  NoAccess: () => <div data-testid="machines-no-access" />,
}));
vi.mock("@/pages/gym/PayoutAccountCard", () => ({ default: () => <div data-testid="card-payout-account" /> }));
vi.mock("next/link", () => ({ default: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a> }));

import AdminAccount from "@/pages/admin/AdminAccount";

const partner: MachineViewer = {
  ...adminViewer("Muscle Blaze Test", "owner@x.in"),
  role: "partner",
  partnerId: "p_1",
  partnerType: "office",
  partnerName: "Muscle Blaze Test",
};

beforeEach(() => {
  state.viewer = partner;
});

describe("Account details", () => {
  it("shows a partner who they are and the bank account card", () => {
    render(<AdminAccount />);
    const details = screen.getByTestId("card-account-details");
    expect(details).toHaveTextContent("Muscle Blaze Test");
    expect(details).toHaveTextContent("Office");
    expect(details).toHaveTextContent("owner@x.in");
    expect(details).toHaveTextContent("p_1");
    expect(screen.getByTestId("card-payout-account")).toBeInTheDocument();
  });

  it("is not for anyone but a partner", () => {
    state.viewer = adminViewer("Ops", "ops@x.in");
    render(<AdminAccount />);
    expect(screen.getByTestId("machines-no-access")).toBeInTheDocument();
    expect(screen.queryByTestId("card-payout-account")).not.toBeInTheDocument();
  });
});
