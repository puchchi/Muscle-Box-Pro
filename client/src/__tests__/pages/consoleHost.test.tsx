import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { MachineViewer, Permission } from "@shared/admin/viewerSchema";

vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn() }) }));
vi.mock("@/pages/admin/machines/newFeedbackCount", () => ({ useNewFeedbackCount: () => 0 }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineSignOut: () => vi.fn(),
}));

import { ConsoleHost, MachinesShell } from "@/pages/admin/machines/MachinesShell";
import { AdminChecking } from "@/pages/admin/AdminShell";

const viewer = (can: Permission[]): MachineViewer => ({
  role: "franchise",
  name: "Peak Nutrition",
  email: "f@x.in",
  operatorId: null,
  franchiseId: "f1",
  gymId: null,
  can: new Set(can),
});

const CAN: Permission[] = ["machines.list.view", "stats.view"];

describe("The console layout", () => {
  it("keeps the same sidebar while the page beside it changes", () => {
    const { container, rerender } = render(
      <ConsoleHost>
        <MachinesShell session={viewer(CAN)} section="machines">
          machines page
        </MachinesShell>
      </ConsoleHost>,
    );
    const aside = container.querySelector("aside");
    expect(aside).not.toBeNull();
    expect(screen.getByTestId("machines-tab-machines")).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("machines page")).toBeInTheDocument();

    rerender(
      <ConsoleHost>
        <MachinesShell session={viewer(CAN)} section="statistics">
          statistics page
        </MachinesShell>
      </ConsoleHost>,
    );
    expect(container.querySelector("aside")).toBe(aside);
    expect(screen.getByTestId("machines-tab-statistics")).toHaveAttribute("aria-current", "page");
    expect(screen.getByTestId("machines-tab-machines")).not.toHaveAttribute("aria-current");
    expect(screen.getByText("statistics page")).toBeInTheDocument();
  });

  it("keeps the sidebar through a loading state and a page that mounts anew", () => {
    const { container, rerender } = render(
      <ConsoleHost>
        <MachinesShell session={viewer(CAN)} section="machines">
          first
        </MachinesShell>
      </ConsoleHost>,
    );
    const aside = container.querySelector("aside");

    rerender(
      <ConsoleHost>
        <AdminChecking />
      </ConsoleHost>,
    );
    expect(container.querySelector("aside")).toBe(aside);
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(container.querySelectorAll("aside")).toHaveLength(1);

    rerender(
      <ConsoleHost>
        <MachinesShell session={viewer(CAN)} section="statistics">
          second
        </MachinesShell>
      </ConsoleHost>,
    );
    expect(container.querySelector("aside")).toBe(aside);
    expect(screen.getByText("second")).toBeInTheDocument();
  });

  it("draws the whole page skeleton while nothing has loaded yet", () => {
    const { container } = render(
      <ConsoleHost>
        <AdminChecking />
      </ConsoleHost>,
    );
    expect(container.querySelectorAll("aside")).toHaveLength(1);
    expect(screen.queryByTestId("machines-tab-machines")).not.toBeInTheDocument();
    expect(screen.queryByTestId("button-signout")).not.toBeInTheDocument();
  });

  it("still refuses a page its viewer may not open", () => {
    render(
      <ConsoleHost>
        <MachinesShell session={viewer(["machines.list.view"])} section="apps">
          secret
        </MachinesShell>
      </ConsoleHost>,
    );
    expect(screen.getByTestId("machines-no-access")).toBeInTheDocument();
    expect(screen.queryByText("secret")).not.toBeInTheDocument();
    expect(screen.getByTestId("machines-tab-machines")).toBeInTheDocument();
  });

  it("signs out with the page's own handler", () => {
    const onSignOut = vi.fn();
    render(
      <ConsoleHost>
        <MachinesShell session={viewer(CAN)} section="machines" onSignOut={onSignOut}>
          x
        </MachinesShell>
      </ConsoleHost>,
    );
    screen.getByTestId("button-signout").click();
    expect(onSignOut).toHaveBeenCalled();
  });
});
