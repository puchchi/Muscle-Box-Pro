import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { OFFICE_SEO_CHANGED_ON, OFFICE_SEO_PAGES } from "@shared/seo/officePages";
import { officeGuideMarkdown } from "@shared/seo/llmDocs";
import { llmsTxt } from "@shared/seo/llmsTxt";
import { officeSeoMetadata } from "@shared/seo/officeMetadata";

const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("office page answer blocks", () => {
  it.each(OFFICE_SEO_PAGES.map((page) => [page.path, page] as const))("%s opens with a definition in a citable passage", (_path, page) => {
    const count = wordCount(page.answer.text);
    expect(count).toBeGreaterThanOrEqual(134);
    expect(count).toBeLessThanOrEqual(167);
    expect(page.answer.question.endsWith("?")).toBe(true);
    expect(page.answer.text.split(" ").slice(0, 60).join(" ")).toMatch(/ is a machine in a workplace/);
    expect(page.answer.text).not.toMatch(/—|free installation|zero upfront|guaranteed/i);
  });
});

describe("office page markdown mirrors", () => {
  const config = readFileSync("next.config.mjs", "utf8");

  it.each(OFFICE_SEO_PAGES.map((page) => [page.path, page] as const))("%s has a mirror that is advertised everywhere", (path, page) => {
    const doc = officeGuideMarkdown(page);
    expect(doc).toContain(`canonical: https://www.muscleboxpro.com${path}`);
    expect(doc).toContain(`updated: ${OFFICE_SEO_CHANGED_ON}`);
    expect(doc).toContain(`# ${page.title}`);
    expect(doc).toContain(page.answer.text);
    for (const faq of page.faq) expect(doc).toContain(`### ${faq.question}\n\n${faq.answer}`);
    expect(doc).not.toMatch(/—|undefined/);
    expect(officeSeoMetadata(page).alternates?.types).toEqual({ "text/markdown": `${path}.md` });
    expect(llmsTxt([])).toContain(`](https://www.muscleboxpro.com${path}.md)`);
    expect(config).toContain(`"${path}",`);
  });
});
