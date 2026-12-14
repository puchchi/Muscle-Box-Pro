import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { OFFICE_AVAILABILITY_NOTE, OFFICE_CITY_PAGES, OFFICE_MARKET_PAGES, OFFICE_SEO_CHANGED_ON, OFFICE_SEO_HUB, OFFICE_SEO_PAGES, officeSeoPage } from "@shared/seo/officePages";
import { officeSeoMetadata } from "@shared/seo/officeMetadata";
import { llmsTxt } from "@shared/seo/llmsTxt";
import nextConfig from "../../../../next.config.mjs";
import sitemap from "../../../../app/sitemap";

vi.mock("next/link", () => ({ default: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a> }));
vi.mock("@/components/layout/Navbar", () => ({ default: () => <nav aria-label="Main navigation" /> }));
vi.mock("@/components/footer/index", () => ({ default: () => <footer /> }));
vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NOT_FOUND"); } }));
import OfficeSeoPageView from "@/components/marketing/officeSeoPage";
import MarketPage, { generateMetadata, generateStaticParams, dynamicParams } from "../../../../app/protein-vending-machine-for-offices/[market]/page";

describe("office SEO cluster", () => {
  it("defines one hub, one India guide and eight distinct city guides", () => {
    expect(OFFICE_SEO_PAGES).toHaveLength(10);
    expect(OFFICE_CITY_PAGES.map((page) => page.slug)).toEqual(["delhi", "bangalore", "gurgaon", "mumbai", "chennai", "hyderabad", "noida", "pune"]);
    expect(new Set(OFFICE_SEO_PAGES.map((page) => page.title)).size).toBe(10);
    expect(new Set(OFFICE_SEO_PAGES.map((page) => page.description)).size).toBe(10);
    expect(new Set(OFFICE_SEO_PAGES.map((page) => JSON.stringify(page.sections))).size).toBe(10);
    expect(officeSeoPage("india")?.sections.map((section) => section.title)).toContain("Who to involve");
    expect(officeSeoPage("bengaluru")).toBeUndefined();
    expect(officeSeoPage("unknown")).toBeUndefined();
  });

  it.each(OFFICE_SEO_PAGES)("renders $name with useful content, canonical metadata and matching FAQ markup", (page) => {
    const { container } = render(<OfficeSeoPageView page={page} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(page.title);
    expect(screen.getByText(page.intro)).toBeInTheDocument();
    expect(screen.getAllByText(OFFICE_AVAILABILITY_NOTE).length).toBeGreaterThan(0);
    for (const section of page.sections) {
      expect(screen.getByRole("heading", { name: section.title })).toBeInTheDocument();
      expect(screen.getByText(section.body)).toBeInTheDocument();
    }
    expect(container.querySelector(".lucide-arrow-right")).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/free installation|zero upfront|guaranteed|protien|—|\bundefined\b|\bNaN\b/i);
    for (const link of screen.getAllByRole("link", { name: "Request an office demo" })) expect(link).toHaveAttribute("href", "/office-demo");
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "More office guides" })).toBeInTheDocument();
    const metadata = officeSeoMetadata(page);
    expect(metadata.alternates?.canonical).toBe(page.path);
    expect(metadata.description).toBe(page.description);
    const schemas = [...container.querySelectorAll('script[type="application/ld+json"]')].map((node) => JSON.parse(node.textContent ?? "{}"));
    expect(schemas.find((schema) => schema["@type"] === "WebPage")).toMatchObject({ url: `https://www.muscleboxpro.com${page.path}`, dateModified: OFFICE_SEO_CHANGED_ON });
    expect(schemas.find((schema) => schema["@type"] === "FAQPage").mainEntity).toEqual(page.faq.map((faq) => ({
      "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })));
    expect(schemas.some((schema) => schema["@type"] === "LocalBusiness")).toBe(false);
    for (const faq of page.faq) {
      expect(screen.getByText(faq.question)).toBeInTheDocument();
      expect(screen.getAllByText(faq.answer).length).toBeGreaterThan(0);
    }
  });

  it("statically enumerates supported markets and rejects unsupported ones", async () => {
    expect(dynamicParams).toBe(false);
    expect(generateStaticParams()).toEqual(OFFICE_MARKET_PAGES.map((page) => ({ market: page.slug })));
    await expect(MarketPage({ params: Promise.resolve({ market: "unknown" }) })).rejects.toThrow("NOT_FOUND");
    await expect(generateMetadata({ params: Promise.resolve({ market: "unknown" }) })).rejects.toThrow("NOT_FOUND");
    expect(await generateMetadata({ params: Promise.resolve({ market: "delhi" }) })).toEqual(officeSeoMetadata(officeSeoPage("delhi")!));
  });

  it("lists only canonical office URLs in sitemap and discovery", () => {
    const urls = sitemap();
    const config = readFileSync("next.config.mjs", "utf8");
    const txt = llmsTxt([]);
    for (const page of OFFICE_SEO_PAGES) {
      const url = `https://www.muscleboxpro.com${page.path}`;
      expect(urls.filter((entry) => entry.url === url)).toEqual([{ url, lastModified: OFFICE_SEO_CHANGED_ON }]);
      expect(txt).toContain(url);
      expect(config).toContain(`"${url}"`);
    }
    expect(urls.some((entry) => entry.url.includes("/protein-vending-machine-for-offices/"))).toBe(false);
  });

  it("routes the office flat URLs before the existing broad gym rewrite", async () => {
    const rules = await nextConfig.rewrites!();
    expect(Array.isArray(rules)).toBe(true);
    if (!Array.isArray(rules)) throw new Error("Expected ordered rewrite rules");
    expect(rules[0]).toEqual({ source: "/protein-vending-machine-for-offices-:market", destination: "/protein-vending-machine-for-offices/:market" });
    expect(await nextConfig.redirects!()).toContainEqual({
      source: "/protein-vending-machine-for-offices/:market", destination: "/protein-vending-machine-for-offices-:market", permanent: true,
    });
    const partnership = readFileSync("client/src/pages/OfficePartnership.tsx", "utf8");
    expect(partnership).toContain(`href="${OFFICE_SEO_HUB.path}"`);
  });
});
