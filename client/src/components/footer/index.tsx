import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { COMPANY } from "@shared/company";
import { OFFICE_MARKET_PAGES, OFFICE_SEO_HUB_PATH } from "@shared/seo/officePages";

type FooterLink = { label: string; href: string };

const linkClass =
  "inline-flex min-h-9 items-center rounded text-sm text-gray-500 md:min-h-7 transition-colors hover:text-primary-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
const pillClass =
  "inline-flex min-h-9 items-center rounded-full border border-gray-200 bg-white px-3.5 text-sm text-gray-600 transition-colors hover:text-primary-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:rounded sm:border-transparent sm:bg-transparent sm:px-0 sm:text-gray-500";
const headingClass = "mb-1 text-sm font-semibold text-gray-900";

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "For workplaces",
    links: [
      { label: "Office Partnerships", href: "/office-partnership" },
      { label: "Request an Office Demo", href: "/office-demo" },
      { label: "Protein Vending for Offices", href: OFFICE_SEO_HUB_PATH },
    ],
  },
  {
    title: "For gyms",
    links: [
      { label: "Gym Partnership Terms", href: "/gym-partnership" },
      { label: "Request a Gym Demo", href: "/gym-demo" },
      { label: "Franchise Program", href: "/franchise" },
      { label: "Vending Machine Business", href: "/protein-shake-vending-machine" },
      { label: "Gym Shake Machine", href: "/gym-protein-shake-machine" },
      { label: "Vending Machine in India", href: "/protein-vending-machine-india" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Invest in Us", href: "/invest" },
      { label: "Our Machine", href: "/specs" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Buy a Shake", href: "/drinks" },
      { label: "Every 10th Shake Free", href: "/join" },
      { label: "Help Center", href: "/help" },
      { label: "Contact Us", href: "/contact" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Refund & Cancellation", href: "/refund-cancellation" },
    ],
  },
];

const ARTICLES: FooterLink[] = [
  { label: "Why Gyms Need This", href: "/blog/why-gyms-need-vending-machines" },
  { label: "Best Post-Workout Shake", href: "/blog/best-protein-shake-after-workout" },
  { label: "Protein & Diabetes", href: "/blog/protein-for-diabetes" },
  { label: "How I Fixed My HbA1C", href: "/blog/how-i-fixed-my-hba1c" },
];

const GYM_CITIES = ["India", "Delhi", "Mumbai", "Bangalore", "Hyderabad", "Pune", "Chennai", "Ahmedabad", "Kolkata", "Chandigarh", "Gurgaon", "Noida"];

function DirectoryRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-2 sm:grid-cols-[8rem_1fr] sm:items-center">
      <p className="text-sm font-semibold text-gray-700">{label}</p>
      <ul className="flex flex-wrap gap-2 sm:gap-x-5 sm:gap-y-0">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-10 text-gray-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_2.4fr] lg:gap-16">
          <div>
            <span className="mb-5 flex items-center gap-2">
              <img src="/assets/logo_mini.png" alt="MuscleBoxPro" width={61} height={32} className="h-8 w-auto flex-shrink-0" />
              <span className="font-display text-lg font-bold tracking-wider text-brand-gradient">MUSCLEBOXPRO</span>
            </span>
            <p className="max-w-xs text-sm leading-relaxed">
              On-demand protein drinks for workplaces and fitness centres. Explore a programme for your office or a partnership for your gym.
            </p>
            <ul aria-label="Follow MuscleBoxPro" className="mt-4 flex gap-2">
              {[
                { label: "MuscleBoxPro on Instagram", href: COMPANY.social.instagram, Icon: Instagram },
                { label: "MuscleBoxPro on LinkedIn", href: COMPANY.social.linkedin, Icon: Linkedin },
              ].map(({ label, href, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition-colors hover:text-primary-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-x-8 md:gap-y-6">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className={headingClass}>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} className={linkClass}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-5 border-t border-gray-200 pt-6 sm:space-y-1 sm:pt-5">
          <h3 className="text-sm font-semibold text-gray-900">Locations</h3>
          <nav aria-label="Office vending guides">
            <DirectoryRow label="Offices">
              {OFFICE_MARKET_PAGES.map((page) => (
                <li key={page.path}>
                  <Link href={page.path} aria-label={`Office protein vending in ${page.name}`} className={pillClass}>{page.name}</Link>
                </li>
              ))}
            </DirectoryRow>
          </nav>
          <nav aria-label="Gym machine locations">
            <DirectoryRow label="Gyms">
              {GYM_CITIES.map((city) => (
                <li key={city}>
                  <Link href={`/protein-vending-machine-${city.toLowerCase()}`} className={pillClass}>{city}</Link>
                </li>
              ))}
            </DirectoryRow>
          </nav>
          <nav aria-label="Featured articles" className="border-t border-gray-200 pt-5 sm:pt-1">
            <DirectoryRow label="From the blog">
              {ARTICLES.map((article) => (
                <li key={article.href}>
                  <Link href={article.href} className={pillClass}>{article.label}</Link>
                </li>
              ))}
            </DirectoryRow>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-gray-200 pt-4 md:flex-row">
          <p className="text-center text-xs uppercase tracking-widest text-gray-500 sm:tracking-[0.2em] md:text-left">© 2026 MUSCLE BOX PRO. ALL RIGHTS RESERVED.</p>
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center rounded text-sm font-semibold text-gray-600 underline underline-offset-2 transition-colors hover:text-primary-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Partner sign in
          </Link>
        </div>
      </div>
    </footer>
  );
}
