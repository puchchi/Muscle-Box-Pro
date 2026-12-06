import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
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
  gymId: null,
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
