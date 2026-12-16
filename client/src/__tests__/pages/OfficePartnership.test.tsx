import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { OFFICE_FAQ, OFFICE_PARTNERSHIP } from "@shared/partnership/office";
import { officePartnershipMarkdown } from "@shared/seo/llmDocs";
import { llmsTxt } from "@shared/seo/llmsTxt";
import { PAGE_CHANGED_ON } from "@shared/seo/pages";
import { MACHINE_SPEC } from "@shared/machine/spec";

vi.mock("next/link", () => ({ default: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a> }));
vi.mock("@/components/layout/Navbar", () => ({ default: () => <nav aria-label="Main navigation" /> }));
vi.mock("@/components/footer/index", () => ({ default: () => <footer /> }));
vi.mock("framer-motion", () => import("@/test/framerMotion"));
import OfficePartnership from "@/pages/OfficePartnership";
import Page, { metadata } from "../../../../app/office-partnership/page";

describe("office partnership", () => {
  it("offers a corporate journey with no gym prices or guaranteed commercial terms", () => {
    const { container } = render(<OfficePartnership />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.querySelector(".lucide-arrow-right")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Protein shakes");
    expect(screen.getByText(OFFICE_PARTNERSHIP.proposalNote)).toBeInTheDocument();
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/₹|20%|50%|free installation|zero upfront|24 hours/i);
    expect(screen.getByRole("heading", { name: "Employer-sponsored" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Employer-subsidised" })).toBeInTheDocument();
    const demoLinks = screen.getAllByRole("link").filter((link) => link.getAttribute("href") === "/office-demo");
    expect(demoLinks.length).toBeGreaterThanOrEqual(2);
  });

  it("renders all workplace audiences, shared machine facts and FAQ questions", () => {
    render(<OfficePartnership />);
    for (const audience of OFFICE_PARTNERSHIP.audiences) expect(screen.getByRole("heading", { name: audience.title })).toBeInTheDocument();
    for (const faq of OFFICE_FAQ) expect(screen.getByText(faq.question)).toBeInTheDocument();
    expect(screen.getByText(`${MACHINE_SPEC.cupMl} ml`)).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
  });

  it("uses the global reduced-motion reset for every scroll reveal", () => {
    const { container } = render(<OfficePartnership />);
    expect(container.querySelectorAll(".scroll-reveal")).toHaveLength(5);
    const css = readFileSync("client/src/index.css", "utf8");
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.scroll-reveal \{\s*opacity: 1 !important;\s*transform: none !important;/);
  });

  it("publishes the visible FAQ as JSON-LD without a zero-price offer", () => {
    const { container } = render(<Page />);
    const schemas = [...container.querySelectorAll('script[type="application/ld+json"]')].map((node) => JSON.parse(node.textContent ?? "{}"));
    const faq = schemas.find((schema) => schema["@type"] === "FAQPage");
    expect(faq.mainEntity).toEqual(OFFICE_FAQ.map((item) => ({
      "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer },
    })));
    expect(schemas.find((schema) => schema["@type"] === "Service")).not.toHaveProperty("offers");
    expect(metadata.alternates).toEqual({ canonical: "/office-partnership", types: { "text/markdown": "/office-partnership.md" } });
  });

  it("keeps the corporate Markdown and llms entries aligned with the page", () => {
    const markdown = officePartnershipMarkdown();
    expect(markdown).toContain(OFFICE_PARTNERSHIP.proposalNote);
    expect(markdown).toContain(`updated: ${PAGE_CHANGED_ON["/office-partnership"]}`);
    for (const faq of OFFICE_FAQ) expect(markdown).toContain(faq.answer);
    expect(markdown).not.toMatch(/₹|20%|50%|—|undefined|NaN/);
    const txt = llmsTxt([]);
    expect(txt).toContain("/office-partnership.md");
    expect(txt).toContain("/office-demo");
    expect(txt.indexOf("## For Workplaces")).toBeLessThan(txt.indexOf("## For Gym Owners"));
  });

  it("lists both corporate pages for sitemap generation and IndexNow", () => {
    const config = readFileSync("next.config.mjs", "utf8");
    for (const path of ["/office-partnership", "/office-demo"] as const) {
      expect(PAGE_CHANGED_ON[path]).toBe("2026-12-14");
      expect(config).toContain(`"https://www.muscleboxpro.com${path}"`);
    }
  });
});
