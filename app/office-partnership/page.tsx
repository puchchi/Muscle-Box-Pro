import type { Metadata } from "next";
import OfficePartnership from "@/pages/OfficePartnership";
import { OFFICE_FAQ, OFFICE_PARTNERSHIP } from "@shared/partnership/office";
import { PAGE_CHANGED_ON } from "@shared/seo/pages";

const title = "Corporate Office Protein Vending Partnerships | MuscleBoxPro";
const description =
  "Bring MuscleBoxPro to your office, coworking space or business park. Discuss employer-sponsored or subsidised protein drinks with a tailored proposal.";
const url = "https://www.muscleboxpro.com/office-partnership";
const image = { url: "https://www.muscleboxpro.com/og-image.jpg", width: 1200, height: 800, alt: "MuscleBoxPro smart protein shake vending machine" };

export const metadata: Metadata = {
  title,
  description,
  keywords: ["office protein vending machine", "corporate protein drinks", "workplace nutrition", "coworking vending machine", "employer sponsored drinks"],
  alternates: { canonical: "/office-partnership", types: { "text/markdown": "/office-partnership.md" } },
  openGraph: { type: "website", url: "/office-partnership", title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url, name: title, description, inLanguage: "en-IN",
    dateModified: PAGE_CHANGED_ON["/office-partnership"],
    isPartOf: { "@id": "https://www.muscleboxpro.com/#website" },
    publisher: { "@id": "https://www.muscleboxpro.com/#organization" },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.muscleboxpro.com/" },
      { "@type": "ListItem", position: 2, name: "Corporate & offices", item: url },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Corporate and office protein drink programmes",
    description,
    provider: { "@id": "https://www.muscleboxpro.com/#organization" },
    audience: { "@type": "BusinessAudience", name: "Corporate offices, coworking spaces and business parks" },
    mainEntityOfPage: { "@id": `${url}#webpage` },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: OFFICE_FAQ.map((faq) => ({
      "@type": "Question", name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
];

export default function Page() {
  return (
    <>
      <OfficePartnership />
      {schemas.map((schema) => <script key={schema["@id"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}
    </>
  );
}
