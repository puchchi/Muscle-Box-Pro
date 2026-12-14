import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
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
