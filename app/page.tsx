import type { Metadata } from "next";
import Home from "@/pages/Home";
import { PAGE_CHANGED_ON } from "@shared/seo/pages";

const HOME_URL = "https://www.muscleboxpro.com";
const HOME_TITLE = "Protein Shake Vending Machine for Gyms & Offices";
const HOME_DESCRIPTION =
  "Protein shake vending machine for gyms and offices. Fresh blends in 60 seconds, with revenue share for gyms and employer-funded programmes for workplaces.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: HOME_URL },
  openGraph: {
    type: "website",
    url: HOME_URL,
    title: `${HOME_TITLE} | MuscleBoxPro`,
    description:
      "Discover MuscleBoxPro, the protein shake vending machine for gyms and offices, with fresh blends in 60 seconds and a separate partnership offer for each.",
    images: [
      {
        url: "/og-image.jpg",
        alt: "MuscleBoxPro smart protein shake vending machine in a gym",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${HOME_TITLE} | MuscleBoxPro`,
    description:
      "Fresh protein shakes on demand, at work and at the gym, with MuscleBoxPro.",
    images: ["/og-image.jpg"],
  },
};

const homeWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.muscleboxpro.com/#webpage",
  name: HOME_TITLE,
  url: HOME_URL,
  description:
    "Automated protein shake vending machines for gyms, offices and other workplaces.",
  inLanguage: "en-IN",
  dateModified: PAGE_CHANGED_ON["/"],
  isPartOf: { "@id": "https://www.muscleboxpro.com/#website" },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: "https://www.muscleboxpro.com/og-image.jpg",
    width: 1200,
    height: 800,
  },
};

const homeServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Protein Shake Vending Machine for Gyms & Offices",
  provider: { "@id": "https://www.muscleboxpro.com/#organization" },
  serviceType: "Automated protein vending machine solution for gyms and workplaces",
  areaServed: { "@type": "Country", name: "India" },
  description:
    "Smart protein shake vending machines with automated blending and cashless payments, for gyms and for offices, coworking spaces and business parks. Availability is confirmed for each site.",
};

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a protein shake vending machine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A protein shake vending machine automatically blends whey protein, fruits, and liquids to prepare fresh post-workout shakes in seconds.",
      },
    },
    {
      "@type": "Question",
      name: "Why should gyms install a protein vending machine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Gyms install protein vending machines to provide instant post-workout nutrition, improve member convenience, and create an additional revenue stream.",
      },
    },
    {
      "@type": "Question",
      name: "Can offices and coworking spaces have a protein vending machine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Offices, coworking spaces and business parks can enquire about an employer-sponsored or employer-subsidised programme. Pricing, funding and service arrangements are set out in a tailored proposal.",
      },
    },
    {
      "@type": "Question",
      name: "How does MuscleBoxPro support gym owners?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MuscleBoxPro provides an automated protein vending solution with hygienic blending, cashless payments, and support for operations and servicing.",
      },
    },
    {
      "@type": "Question",
      name: "Can protein vending machines be installed across India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Gym deployments are supported across major Indian cities including Delhi, Mumbai, Bangalore, Hyderabad, Pune, Chennai, Ahmedabad, Kolkata, Chandigarh, Gurgaon, and Noida. For offices, availability is confirmed for each workplace.",
      },
    },
  ],
};

export default function Page() {
  return (
    <>
      <Home />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
    </>
  );
}
