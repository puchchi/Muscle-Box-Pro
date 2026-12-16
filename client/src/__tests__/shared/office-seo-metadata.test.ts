import { describe, expect, it } from "vitest";
import { OFFICE_SEO_PAGES } from "@shared/seo/officePages";
import { officeSeoMetadata } from "@shared/seo/officeMetadata";

describe("office page metadata", () => {
  it.each(OFFICE_SEO_PAGES.map((page) => [page.path, page] as const))("%s fits a search result", (_path, page) => {
    const { title, description } = officeSeoMetadata(page);
    expect(String(title).length).toBeLessThanOrEqual(60);
    expect(String(description).length).toBeGreaterThanOrEqual(110);
    expect(String(description).length).toBeLessThanOrEqual(160);
  });

  it("keeps the longer title as the heading", () => {
    const mumbai = OFFICE_SEO_PAGES.find((page) => page.slug === "mumbai")!;
    expect(mumbai.title).toBe("Protein vending machines for offices in Mumbai");
    expect(officeSeoMetadata(mumbai).title).toBe("Office Protein Vending Machines in Mumbai | MuscleBoxPro");
  });
});
