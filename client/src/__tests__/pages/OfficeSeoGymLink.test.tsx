import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { OFFICE_SEO_PAGES } from "@shared/seo/officePages";

vi.mock("next/link", () => ({ default: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a> }));
vi.mock("@/components/layout/Navbar", () => ({ default: () => <nav aria-label="Main navigation" /> }));
vi.mock("@/components/footer/index", () => ({ default: () => <footer /> }));
import OfficeSeoPageView from "@/components/marketing/officeSeoPage";

const gymLink = () => screen.getByRole("link", { name: /protein vending machines for gyms/i });

describe("office guides point to the gym guide for the same place", () => {
  it.each(OFFICE_SEO_PAGES.filter((page) => !["offices", "india"].includes(page.slug)))("$name links to its own gym city page", (page) => {
    render(<OfficeSeoPageView page={page} />);
    expect(gymLink()).toHaveAttribute("href", `/protein-vending-machine-${page.slug}`);
    expect(gymLink()).toHaveTextContent(`in ${page.name}`);
  });

  it.each(["offices", "india"])("%s links to the India gym guide", (slug) => {
    render(<OfficeSeoPageView page={OFFICE_SEO_PAGES.find((page) => page.slug === slug)!} />);
    expect(gymLink()).toHaveAttribute("href", "/protein-vending-machine-india");
  });
});

describe("office guide links use descriptive anchor text", () => {
  const guides = () => screen.getByRole("navigation", { name: "More office guides" });

  it("names each city in the chips instead of showing a bare city name", () => {
    render(<OfficeSeoPageView page={OFFICE_SEO_PAGES.find((page) => page.slug === "pune")!} />);
    const links = within(guides()).getAllByRole("link");
    expect(links.map((link) => link.textContent)).toContain("Office protein vending in Delhi");
    expect(links.map((link) => link.textContent)).toContain("Office protein vending across India");
    expect(links.map((link) => link.textContent)).toContain("Protein vending machines for offices");
    expect(links.map((link) => link.textContent)).not.toContain("Delhi");
    expect(links.map((link) => link.textContent)).not.toContain("Office protein vending in Pune");
  });

  it("points the hub to the India rollout guide and the India guide back to the hub", () => {
    const { unmount } = render(<OfficeSeoPageView page={OFFICE_SEO_PAGES.find((page) => page.slug === "offices")!} />);
    expect(screen.getByRole("link", { name: "See office protein vending across India" })).toHaveAttribute("href", "/protein-vending-machine-for-offices-india");
    unmount();
    render(<OfficeSeoPageView page={OFFICE_SEO_PAGES.find((page) => page.slug === "india")!} />);
    expect(screen.getByRole("link", { name: "Start with the guide to protein vending machines for offices" })).toHaveAttribute("href", "/protein-vending-machine-for-offices");
  });
});
