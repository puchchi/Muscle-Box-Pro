import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { COMPANY } from "@shared/company";
import { OFFICE_SEO_PAGES, OFFICE_SEO_HUB_PATH } from "@shared/seo/officePages";

// Passes the rest of the props through, so the `rel` on the two portal links is visible here.
vi.mock("next/link", () => ({
  default: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a>,
}));

import Footer from "@/components/footer/index";

describe("Footer component", () => {
  it("renders without crashing", () => {
    render(<Footer />);
  });

  it("shows MUSCLE BOX PRO brand name", () => {
    render(<Footer />);
    // "MUSCLE BOX" and "PRO" are in separate text nodes
    expect(screen.getAllByText(/muscle box/i).length).toBeGreaterThan(0);
  });

  it("shows copyright notice", () => {
    render(<Footer />);
    expect(screen.getByText(/2026 muscle box pro/i)).toBeInTheDocument();
  });

  it("shows Locations section heading", () => {
    render(<Footer />);
    expect(screen.getByText(/locations/i)).toBeInTheDocument();
  });

  it("shows city links in locations section", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: /^india$/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^delhi$/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^mumbai$/i })).toBeInTheDocument();
  });

  it("shows Company section heading", () => {
    render(<Footer />);
    expect(screen.getByText(/company/i)).toBeInTheDocument();
  });

  it("groups workplace and gym journeys and links every office guide", () => {
    render(<Footer />);
    const workplaces = screen.getByRole("link", { name: "Protein Vending for Offices" });
    expect(workplaces).toHaveAttribute("href", OFFICE_SEO_HUB_PATH);
    const guides = screen.getByRole("navigation", { name: "Office vending guides" });
    expect(within(guides).getAllByRole("link")).toHaveLength(9);
    for (const page of OFFICE_SEO_PAGES.filter((item) => item.path !== OFFICE_SEO_HUB_PATH)) {
      const link = within(guides).getByRole("link", { name: `Office protein vending in ${page.name}` });
      expect(link).toHaveAttribute("href", page.path);
      expect(link).toHaveClass("min-h-9", "focus-visible:ring-2");
      expect(link.parentElement?.tagName).toBe("LI");
    }
    const gyms = screen.getByRole("navigation", { name: "Gym machine locations" });
    expect(within(gyms).getAllByRole("link")).toHaveLength(12);
    expect(within(gyms).getByRole("link", { name: "Delhi" })).toHaveAttribute("href", "/protein-vending-machine-delhi");
    expect(screen.getByRole("link", { name: "Request a Gym Demo" })).toHaveAttribute("href", "/gym-demo");
    expect(screen.getByRole("link", { name: "Request an Office Demo" })).toHaveAttribute("href", "/office-demo");
    expect(document.querySelectorAll("ul > a")).toHaveLength(0);
  });

  it("shows About Us company link", () => {
    render(<Footer />);
    const aboutLink = screen.getByRole("link", { name: /about us/i });
    expect(aboutLink).toHaveAttribute("href", "/about");
  });

  it("links the company's LinkedIn and Instagram profiles from one source", () => {
    render(<Footer />);
    const list = screen.getByRole("list", { name: "Follow MuscleBoxPro" });
    const linkedin = within(list).getByRole("link", { name: "MuscleBoxPro on LinkedIn" });
    expect(within(list).getAllByRole("link").map((link) => link.getAttribute("aria-label"))).toEqual(["MuscleBoxPro on Instagram", "MuscleBoxPro on LinkedIn"]);
    const instagram = within(list).getByRole("link", { name: "MuscleBoxPro on Instagram" });
    expect(linkedin).toHaveAttribute("href", COMPANY.social.linkedin);
    expect(instagram).toHaveAttribute("href", COMPANY.social.instagram);
    for (const link of [linkedin, instagram]) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
      expect(link.getAttribute("rel")).not.toContain("nofollow");
    }
  });

  it("shows Support section heading", () => {
    render(<Footer />);
    expect(screen.getByText(/support/i)).toBeInTheDocument();
  });

  it("shows Help Center support link", () => {
    render(<Footer />);
    const helpLink = screen.getByRole("link", { name: /help center/i });
    expect(helpLink).toHaveAttribute("href", "/help");
  });

  it("shows Contact Us support link", () => {
    render(<Footer />);
    const contactLink = screen.getByRole("link", { name: /contact us/i });
    expect(contactLink).toHaveAttribute("href", "/contact");
  });

  it("links to the two customer shop pages", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Buy a Shake" })).toHaveAttribute("href", "/drinks");
    expect(screen.getByRole("link", { name: "Every 10th Shake Free" })).toHaveAttribute("href", "/join");
  });

  it("shows Privacy Policy link", () => {
    render(<Footer />);
    const privacyLink = screen.getByRole("link", { name: /privacy policy/i });
    expect(privacyLink).toHaveAttribute("href", "/privacy");
  });

  it("shows Terms & Conditions link", () => {
    render(<Footer />);
    const termsLink = screen.getByRole("link", { name: /terms & conditions/i });
    expect(termsLink).toHaveAttribute("href", "/terms");
  });

  it("shows one sign-in link that crawlers may follow", () => {
    render(<Footer />);
    const link = screen.getByRole("link", { name: /partner sign in/i });
    expect(link).toHaveAttribute("href", "/login");
    expect(link).not.toHaveAttribute("rel");
  });
});
