import type { Metadata } from "next";
import { OFFICE_SEO_CHANGED_ON, OFFICE_SEO_HUB_PATH, type OfficeSeoPage } from "./officePages";

const BASE_URL = "https://www.muscleboxpro.com";

export function officeSeoMetadata(page: OfficeSeoPage): Metadata {
  const title = `${page.metaTitle ?? page.title} | MuscleBoxPro`;
  const images = [{ url: `${BASE_URL}/og-image.jpg`, width: 1200, height: 800, alt: "MuscleBoxPro protein shake vending machine" }];
  return {
    title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: { type: "website", url: page.path, title, description: page.description, images },
    twitter: { card: "summary_large_image", title, description: page.description, images },
  };
}

export function officeSeoSchemas(page: OfficeSeoPage) {
  const url = `${BASE_URL}${page.path}`;
  const crumbs = [
    { name: "Home", path: "/" },
    ...(page.path === OFFICE_SEO_HUB_PATH ? [] : [{ name: "Office protein vending", path: OFFICE_SEO_HUB_PATH }]),
    { name: page.path === OFFICE_SEO_HUB_PATH ? "Office protein vending" : page.name, path: page.path },
  ];
  return [
    {
      "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`,
      url, name: page.title, description: page.description, inLanguage: "en-IN",
      dateModified: OFFICE_SEO_CHANGED_ON,
      isPartOf: { "@id": `${BASE_URL}/#website` },
      publisher: { "@id": `${BASE_URL}/#organization` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: `${BASE_URL}${crumb.path}` })),
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage", "@id": `${url}#faq`,
      mainEntity: page.faq.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
    },
  ];
}
