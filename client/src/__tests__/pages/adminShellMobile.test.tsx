import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ replace: vi.fn() })),
  usePathname: vi.fn(() => "/admin/inbox"),
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("@/lib/adminSession", () => ({
  ADMIN_SESSION_QUERY_KEY: ["admin-session"],
  signOutAsAdmin: vi.fn(),
}));

import { AdminShell } from "@/pages/admin/AdminShell";

const session = { email: "ops@mbp.in", role: "admin", displayName: "Ops Admin", expiresAt: "2026-12-14T20:00:00Z" };

describe("admin shell on a phone", () => {
  it("has one top bar with a menu button and a sign-out, and the sidebar is desktop only", () => {
    render(
      <AdminShell session={session}>
        <p>content</p>
      </AdminShell>,
    );
    expect(screen.getByTestId("button-open-menu")).toBeInTheDocument();
    expect(screen.getByTestId("button-signout")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Admin" }).closest("aside")).toHaveClass("hidden", "lg:flex");
  });

  it("opens a menu with every section, marks the current one and closes when one is chosen", async () => {
    render(
      <AdminShell session={session}>
        <p>content</p>
      </AdminShell>,
    );
    await userEvent.click(screen.getByTestId("button-open-menu"));
    const menu = await screen.findByRole("navigation", { name: "Admin menu" });
    const labels = within(menu).getAllByRole("link").map((link) => link.textContent);
    expect(labels).toEqual(["Overview", "Partners", "Inbox", "Enquiries", "Documents", "Machine console"]);
    expect(within(menu).getByRole("link", { name: "Inbox" })).toHaveAttribute("aria-current", "page");
    expect(within(screen.getByRole("dialog")).getByText("ops@mbp.in")).toBeInTheDocument();

    await userEvent.click(within(menu).getByRole("link", { name: "Partners" }));
    expect(screen.queryByRole("navigation", { name: "Admin menu" })).not.toBeInTheDocument();
  });
});
