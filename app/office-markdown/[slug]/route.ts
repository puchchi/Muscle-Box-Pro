import { notFound } from "next/navigation";
import { officeGuideMarkdown } from "@shared/seo/llmDocs";
import { OFFICE_SEO_PAGES } from "@shared/seo/officePages";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return OFFICE_SEO_PAGES.map((page) => ({ slug: page.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = OFFICE_SEO_PAGES.find((item) => item.slug === slug);
  if (!page) notFound();
  return new Response(officeGuideMarkdown(page), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
