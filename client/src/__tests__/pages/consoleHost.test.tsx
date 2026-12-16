import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { MachineViewer, Permission } from "@shared/admin/viewerSchema";

vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
const { pathname } = vi.hoisted(() => ({ pathname: { value: "/admin" } }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => pathname.value,
}));
const feedbackAsked = vi.hoisted(() => [] as boolean[]);
vi.mock("@/pages/admin/machines/newFeedbackCount", () => ({
  useNewFeedbackCount: (enabled: boolean) => {
    feedbackAsked.push(enabled);
    return 0;
  },
}));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineSignOut: () => vi.fn(),
}));

import { ConsoleHost, MachinesShell } from "@/pages/admin/machines/MachinesShell";
import { AdminChecking, AdminShell } from "@/pages/admin/AdminShell";
import type { AdminSession } from "@/lib/adminSession";

const viewer = (can: Permission[]): MachineViewer => ({
  role: "franchise",
  name: "Peak Nutrition",
  email: "f@x.in",
  operatorId: null,
  franchiseId: "f1",
  partnerId: null,
  partnerType: null,
  partnerName: null,
  can: new Set(can),
});

const CAN: Permission[] = ["machines.list.view", "stats.view"];

describe("The console layout", () => {
  it("does not ask for feedback before a page has said who is signed in", () => {
    feedbackAsked.length = 0;
    render(<ConsoleHost>loading</ConsoleHost>);
    expect(feedbackAsked.length).toBeGreaterThan(0);
    expect(feedbackAsked.every((asked) => asked === false)).toBe(true);
  });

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

  it("signs out with the page's own handler", async () => {
    const onSignOut = vi.fn();
    render(
      <ConsoleHost>
        <MachinesShell session={viewer(CAN)} section="machines" onSignOut={onSignOut}>
          x
        </MachinesShell>
      </ConsoleHost>,
    );
    await userEvent.setup().click(screen.getByTestId("button-account-menu"));
    await userEvent.setup().click(await screen.findByTestId("button-signout"));
    expect(onSignOut).toHaveBeenCalled();
  });
});

describe("The admin layout", () => {
  const session = { email: "ops@x.in", displayName: "Ops", role: "admin", expiresAt: "2999-01-01T00:00:00.000Z" } as AdminSession;

  it("keeps the sidebar while the page beside it changes, and says where you are", () => {
    pathname.value = "/admin/gyms";
    const { container, rerender } = render(
      <ConsoleHost>
        <AdminShell session={session}>gyms page</AdminShell>
      </ConsoleHost>,
    );
    const aside = container.querySelector("aside");
    expect(aside).not.toBeNull();
    expect(screen.getByTestId("machines-tab-partners")).toHaveAttribute("aria-current", "page");
    expect(screen.getByTestId("shell-crumb")).toHaveTextContent("Business");
    expect(screen.getByTestId("shell-crumb")).toHaveTextContent("Partners");

    pathname.value = "/admin/leads";
    rerender(
      <ConsoleHost>
        <AdminShell session={session}>leads page</AdminShell>
      </ConsoleHost>,
    );
    expect(container.querySelector("aside")).toBe(aside);
    expect(screen.getByTestId("machines-tab-leads")).toHaveAttribute("aria-current", "page");
    expect(screen.getByTestId("machines-tab-partners")).not.toHaveAttribute("aria-current");
    expect(screen.getByText("leads page")).toBeInTheDocument();
  });

  it("puts the business pages and the machine pages in one menu", () => {
    pathname.value = "/admin";
    render(
      <ConsoleHost>
        <AdminShell session={session}>home</AdminShell>
      </ConsoleHost>,
    );
    expect(screen.getByTestId("machines-tab-overview")).toHaveAttribute("aria-current", "page");
    const hrefs = ["overview", "partners", "inbox", "leads", "documents", "machines", "goods"].map((id) =>
      screen.getByTestId(`machines-tab-${id}`).getAttribute("href"),
    );
    expect(hrefs).toEqual(["/admin", "/admin/partners", "/admin/inbox", "/admin/leads", "/admin/documents", "/admin/machines", "/admin/goods"]);
    expect(screen.getByTestId("machines-nav-group-0")).toHaveAccessibleName("Business");
  });

  it("draws content only while loading once the sidebar is up, and a whole page before", () => {
    pathname.value = "/admin";
    const { container, rerender } = render(
      <ConsoleHost>
        <AdminChecking />
      </ConsoleHost>,
    );
    expect(container.querySelectorAll("aside")).toHaveLength(1);
    expect(screen.queryByTestId("machines-tab-partners")).not.toBeInTheDocument();

    rerender(
      <ConsoleHost>
        <AdminShell session={session}>home</AdminShell>
      </ConsoleHost>,
    );
    const aside = container.querySelector("aside");
    rerender(
      <ConsoleHost>
        <AdminChecking />
      </ConsoleHost>,
    );
    expect(container.querySelector("aside")).toBe(aside);
    expect(container.querySelectorAll("aside")).toHaveLength(1);
  });

  it("leaves a page with no admin session, like the sign-in, without a sidebar", () => {
    pathname.value = "/admin/login";
    const { container } = render(
      <ConsoleHost>
        <p>sign in form</p>
      </ConsoleHost>,
    );
    expect(container.querySelector("aside")).toBeNull();
    expect(screen.getByText("sign in form")).toBeInTheDocument();
  });
});
