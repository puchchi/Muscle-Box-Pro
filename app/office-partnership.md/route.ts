import { officePartnershipMarkdown } from "@shared/seo/llmDocs";

export const dynamic = "force-static";

export function GET() {
  return new Response(officePartnershipMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
