import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { MachineViewer, Permission } from "@shared/admin/viewerSchema";
import { matchConsoleRoute } from "@/pages/admin/machines/consoleRoutes";

vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("@/pages/admin/machines/newFeedbackCount", () => ({ useNewFeedbackCount: () => 0 }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineSignOut: () => vi.fn(),
}));

import { MachinesShell } from "@/pages/admin/machines/MachinesShell";

const viewer = (role: MachineViewer["role"], can: Permission[]): MachineViewer => ({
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

describe("App versions in the console", () => {
  it("has a nav item only for someone who can view app versions", () => {
    const { unmount } = render(
      <MachinesShell session={viewer("admin", ["apps.view", "machines.list.view"])} section="machines">
        x
      </MachinesShell>,
    );
    expect(screen.getByTestId("machines-tab-apps")).toHaveAttribute("href", "/admin-machines-dashboard/apps");
    unmount();

    render(
      <MachinesShell session={viewer("franchise", ["machines.list.view"])} section="machines">
        x
      </MachinesShell>,
    );
    expect(screen.queryByTestId("machines-tab-apps")).not.toBeInTheDocument();
  });

  it("refuses the page itself to someone without the permission", () => {
    render(
      <MachinesShell session={viewer("franchise", ["machines.list.view"])} section="apps">
        secret
      </MachinesShell>,
    );
    expect(screen.getByTestId("machines-no-access")).toBeInTheDocument();
    expect(screen.queryByText("secret")).not.toBeInTheDocument();
  });

  it("routes /apps before it could be read as a machine serial", () => {
    expect(matchConsoleRoute(["apps"])?.route.id).toBe("apps");
  });
});

describe("The console on a small screen", () => {
  it("has one Sign out, whatever the width, and shows who is signed in", () => {
    render(
      <MachinesShell session={viewer("franchise", ["machines.list.view"])} section="machines">
        x
      </MachinesShell>,
    );
    expect(screen.getAllByTestId("button-signout")).toHaveLength(1);
    expect(screen.getByTestId("shell-admin")).toHaveTextContent("A");
    expect(screen.getByTestId("shell-admin")).toHaveTextContent("Franchise");
  });

  it("opens the menu in a drawer with every page, and closes it on choosing one", async () => {
    const user = userEvent.setup();
    render(
      <MachinesShell session={viewer("franchise", ["machines.list.view", "orders.view"])} section="machines">
        x
      </MachinesShell>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await user.click(screen.getByTestId("button-open-menu"));
    const drawer = await screen.findByRole("dialog");
    expect(within(drawer).getByRole("navigation", { name: "Machine console menu" })).toBeInTheDocument();
    const orders = within(drawer).getByTestId("machines-tab-orders");
    expect(orders).toHaveAttribute("href", "/franchise/dashboard/console/orders");
    await user.click(orders);
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("names the menu button for a screen reader", () => {
    render(
      <MachinesShell session={viewer("franchise", ["machines.list.view"])} section="machines">
        x
      </MachinesShell>,
    );
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
  });
});
