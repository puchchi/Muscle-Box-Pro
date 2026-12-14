import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// ─── Mocks ────────────────────────────────────────────────────────────────────
vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/"),
}));

// Passes the rest of the props through, so the `rel` on the two portal links is visible here.
vi.mock("next/link", () => ({
  default: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a>,
}));

// framer-motion is not used in Navbar, but mock sheet open/close via Radix
// Sheet is a Radix component — test relies on real Radix implementation in jsdom.

import Navbar from "@/components/layout/Navbar";
import { usePathname } from "next/navigation";

const mockPathname = vi.mocked(usePathname);

describe("Navbar", () => {
  beforeEach(() => {
    mockPathname.mockReturnValue("/");
  });

  // The wordmark next to the logo is commented out in Navbar.tsx; the image is
  // the only brand element rendered.
  it("renders the brand logo", () => {
    render(<Navbar />);
    expect(screen.getByAltText("MuscleBoxPro")).toBeInTheDocument();
  });

  it("renders the navigation links and audience menus", () => {
    render(<Navbar />);
    expect(screen.getAllByText("HOME").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "REQUEST A DEMO" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "PARTNERSHIP" })).toBeInTheDocument();
    expect(screen.getAllByText("SPECS").length).toBeGreaterThan(0);
    expect(screen.getAllByText("ADVERTISE").length).toBeGreaterThan(0);
  });

  it("no longer links to the removed consumer account page", () => {
    render(<Navbar />);
    expect(screen.queryByText("MY ACCOUNT")).not.toBeInTheDocument();
    const accountLink = screen
      .getAllByRole("link")
      .find((el) => el.getAttribute("href") === "/account");
    expect(accountLink).toBeUndefined();
  });

  it("offers one login that crawlers may follow", () => {
    render(<Navbar />);
    const link = screen.getByTestId("button-login");
    expect(link).toHaveAttribute("href", "/login");
    expect(link).not.toHaveAttribute("rel");
  });

  it("marks the demo menu active for a gym demo", () => {
    mockPathname.mockReturnValue("/gym-demo");
    render(<Navbar />);

    expect(screen.getByRole("button", { name: "REQUEST A DEMO" })).toHaveClass("text-primary-ink");
  });

  it("marks the home link as active when on '/'", () => {
    mockPathname.mockReturnValue("/");
    render(<Navbar />);

    const homeLinks = screen.getAllByText("HOME");
    const hasActiveClass = homeLinks.some((el) =>
      el.className.includes("text-primary")
    );
    expect(hasActiveClass).toBe(true);
  });

  it("non-active links use text-muted-foreground class", () => {
    mockPathname.mockReturnValue("/");
    render(<Navbar />);

    const specsLinks = screen.getAllByText("SPECS");
    const allMuted = specsLinks.some((el) =>
      el.className.includes("text-muted-foreground")
    );
    expect(allMuted).toBe(true);
  });

  it("the logo links to '/'", () => {
    render(<Navbar />);
    const logoLinks = screen.getAllByRole("link").filter((el) =>
      el.getAttribute("href") === "/"
    );
    expect(logoLinks.length).toBeGreaterThan(0);
  });

  it("keeps login reachable from the mobile sheet", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    const triggers = screen.getAllByRole("button");
    await user.click(triggers[triggers.length - 1]);

    const hrefs = (await screen.findAllByRole("link")).map((el) => el.getAttribute("href"));
    expect(hrefs.filter((href) => href === "/login").length).toBeGreaterThan(0);
  });

  /**
   * These two replace a pair that asserted the button became "DASHBOARD" for a signed-in
   * gym. It cannot: the portal session is an `HttpOnly` cookie, so nothing here can read
   * whether one exists, and `/login` forwards an existing session to the dashboard
   * instead. What is worth pinning is that the nav does not try — a reinstated probe would
   * be one request per visitor on every marketing page, and a reinstated
   * `/partner/dashboard` href would send a signed-out visitor to a page that bounces them
   * back. Both are the kind of change that looks like an improvement in review.
   */
  it("never links straight to the dashboard", () => {
    render(<Navbar />);
    const hrefs = screen.getAllByRole("link").map((el) => el.getAttribute("href"));
    expect(hrefs).not.toContain("/partner/dashboard");
  });

  it("makes no request when it renders", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    render(<Navbar />);
    expect(fetchSpy).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it("renders the mobile menu trigger button", () => {
    render(<Navbar />);
    // The Sheet trigger renders a ghost icon button
    const menuButtons = screen.getAllByRole("button");
    expect(menuButtons.length).toBeGreaterThan(0);
  });

  it.each([
    ["PARTNERSHIP", "/office-partnership", "/gym-partnership"],
    ["REQUEST A DEMO", "/office-demo", "/gym-demo"],
  ])("offers corporate first and gym second under %s, and restores focus on Escape", async (label, office, gym) => {
    mockPathname.mockReturnValue(office);
    const user = userEvent.setup();
    render(<Navbar />);
    const trigger = screen.getByRole("button", { name: label });
    expect(trigger).toHaveClass("text-primary-ink");
    expect(trigger).toHaveClass("outline-none", "focus-visible:ring-inset");
    await user.click(trigger);
    const items = await screen.findAllByRole("menuitem");
    expect(items.map((item) => item.getAttribute("href"))).toEqual([office, gym]);
    expect(items[0]).toHaveAttribute("aria-current", "page");
    for (const item of items) {
      expect(item).toHaveClass("text-foreground", "focus:bg-secondary", "focus:text-foreground");
      expect(item.querySelector(".lucide-arrow-up-right")).not.toBeInTheDocument();
    }
    await user.keyboard("{Escape}");
    expect(trigger).toHaveFocus();
  });

  it("keeps all audience destinations in the mobile menu and closes on selection", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const dialog = screen.getByRole("dialog", { name: "Site menu" });
    const hrefs = [...dialog.querySelectorAll("a")].map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual(expect.arrayContaining(["/office-partnership", "/gym-partnership", "/office-demo", "/gym-demo"]));
    const officeLink = [...dialog.querySelectorAll("a")].find((link) => link.getAttribute("href") === "/office-demo");
    expect(officeLink).toBeDefined();
    await user.click(officeLink!);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
