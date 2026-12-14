import type { Metadata } from "next";
import OfficeDemo from "@/pages/OfficeDemo";

const title = "Request a Corporate & Office Machine Demo | MuscleBoxPro";
const description = "Request a MuscleBoxPro demo for your office, coworking space or business park. Discuss employer-sponsored or subsidised protein drinks and a tailored proposal.";
const image = { url: "https://www.muscleboxpro.com/og-image.jpg", width: 1200, height: 800, alt: "MuscleBoxPro smart protein shake vending machine" };

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/office-demo" },
  openGraph: { type: "website", url: "/office-demo", title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function Page() {
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.muscleboxpro.com/" },
      { "@type": "ListItem", position: 2, name: "Corporate & offices", item: "https://www.muscleboxpro.com/office-partnership" },
      { "@type": "ListItem", position: 3, name: "Request a demo", item: "https://www.muscleboxpro.com/office-demo" },
    ],
  };
  return <><OfficeDemo /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} /></>;
}
