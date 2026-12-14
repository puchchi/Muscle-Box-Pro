import Image from "next/image";
import Link from "next/link";
import { Building2, Check, ChevronDown, ClipboardList, Coffee, Droplets, Fan, Handshake, MapPin, Users, Wifi, Wrench } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/footer/index";
import { Button } from "@/components/ui/button";
import { SkipLink } from "./pageChrome";
import { OfficeCta, OfficeMachinePreview } from "./officeChrome";
import { MACHINE_SPEC } from "@shared/machine/spec";
import { OFFICE_PARTNERSHIP } from "@shared/partnership/office";
import { OFFICE_AREAS_NOTE, OFFICE_AVAILABILITY_NOTE, OFFICE_CITY_PAGES, OFFICE_FACILITY_NOTES, OFFICE_FUNDING_OPTIONS, OFFICE_SEO_CHANGED_ON, OFFICE_SEO_HUB_PATH, OFFICE_SPEC_ROWS, type OfficeSeoPage } from "@shared/seo/officePages";
import { officeSeoSchemas } from "@shared/seo/officeMetadata";

const UPDATED_LABEL = new Date(`${OFFICE_SEO_CHANGED_ON}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const workplaceTypes = [
  { label: "Corporate offices", Icon: Building2 },
  { label: "Coworking spaces", Icon: Users },
  { label: "Business parks", Icon: MapPin },
];
const guideIcons = [Building2, Users, ClipboardList, MapPin];
const fundingIcons = [Coffee, Handshake];
const STEP_HINTS = ["Location and attendance", "Machine, menu and site", "Pricing and responsibilities", "Access and installation"];
const facilityIcons = [Droplets, Wrench, Fan, Wifi];
const stats = [
  { value: `${MACHINE_SPEC.cupMl} ml`, label: "Per serving" },
  { value: `${MACHINE_SPEC.displayInches}-inch`, label: "Touchscreen" },
  { value: String(MACHINE_SPEC.canisters), label: "Ingredient canisters" },
  { value: String(MACHINE_SPEC.cupCapacity), label: "Cups in the stack" },
];
const crumbClass = "inline-flex min-h-11 items-center rounded hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const chipClass = "inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const h2Class = "font-display text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-tight tracking-tight text-balance";

function splitLabel(point: string): [string | null, string] {
  const index = point.indexOf(": ");
  return index > 0 && index <= 24 ? [point.slice(0, index), point.slice(index + 2)] : [null, point];
}

function Heading({ eyebrow, title, blurb, dark = false }: { eyebrow: string; title: string; blurb?: string; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className={`mb-3 text-sm font-medium ${dark ? "text-primary" : "text-primary-ink"}`}>{eyebrow}</p>
      <h2 className={`${h2Class} ${dark ? "text-white" : ""}`}>{title}</h2>
      {blurb && <p className={`mt-4 text-base leading-relaxed ${dark ? "text-gray-300" : "text-muted-foreground"}`}>{blurb}</p>}
    </div>
  );
}

export default function OfficeSeoPageView({ page }: { page: OfficeSeoPage }) {
  const hub = page.path === OFFICE_SEO_HUB_PATH;
  const city = !hub && page.slug !== "india";
  const guideTitle = city
    ? `Planning a protein vending machine for your ${page.name} office`
    : hub
      ? "Planning a protein vending machine for your workplace"
      : "Planning an office protein vending machine rollout";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SkipLink />
      <Navbar />
      <main id="main" className="flex-1 pt-16">
        <section className="relative overflow-hidden bg-gray-950 px-4 pb-14 pt-6 text-gray-300 sm:px-6 sm:pb-16 lg:px-8">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 blur-[100px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className={crumbClass}>Home</Link></li>
                <li aria-hidden="true">/</li>
                {!hub && <><li><Link href={OFFICE_SEO_HUB_PATH} className={crumbClass}>Office protein vending</Link></li><li aria-hidden="true">/</li></>}
                <li aria-current="page">{hub ? "Office protein vending" : page.name}</li>
              </ol>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
              <header className="hero-rise">
                <p className="mb-4 text-sm font-medium text-primary">
                  Workplace protein drinks{city ? ` in ${page.name}${page.alias ? ` (${page.alias})` : ""}` : ""}
                </p>
                <h1 className="max-w-3xl font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-black uppercase leading-[1] text-balance text-white">{page.title}</h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">{page.intro}</p>
                <ul aria-label="Workplaces we discuss" className="mt-6 flex flex-wrap gap-2">
                  {workplaceTypes.map(({ label, Icon }) => (
                    <li key={label} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-medium text-white">
                      <Icon className="h-4 w-4 text-primary" aria-hidden="true" />{label}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button asChild className="h-14 cursor-pointer rounded-full border-0 bg-primary-fill px-7 font-bold text-white hover:bg-primary-fill/90"><Link href="/office-demo">Request an office demo</Link></Button>
                  <Button asChild variant="outline" className="h-14 cursor-pointer rounded-full border-white/25 bg-white/5 px-7 font-semibold text-white hover:bg-white/10"><Link href="/office-partnership">Explore office partnerships</Link></Button>
                </div>
                <p className="mt-4 text-sm">{OFFICE_AVAILABILITY_NOTE}</p>
              </header>
              <div className="hero-rise rounded-3xl border border-white/10 bg-white/[0.04] p-6"><OfficeMachinePreview compact priority /></div>
            </div>
          </div>
        </section>

        <section aria-label="Machine at a glance" className="border-b border-border bg-muted/40 px-4 py-10 sm:px-6 lg:px-8">
          <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-2 rounded-2xl border border-border bg-card px-5 py-5 text-center shadow-sm">
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="bg-gradient-to-r from-accent to-primary bg-clip-text font-display text-[clamp(1.25rem,2vw,1.6rem)] font-black leading-none tabular-nums text-transparent">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="short-answer" className="px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 id="short-answer" className={h2Class}>{page.answer.question}</h2>
            <p className="mt-4 text-base leading-relaxed">{page.answer.text}</p>
            <p className="mt-3 text-sm text-muted-foreground">Last updated <time dateTime={OFFICE_SEO_CHANGED_ON}>{UPDATED_LABEL}</time></p>
          </div>
        </section>

        {page.local && (
          <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <Heading eyebrow={`Offices in ${page.name}`} title={page.local.title} />
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
                Choosing a vending machine for an office in {page.name}? Say whether your building is in {page.local.areas[0]?.name} or {page.local.areas[1]?.name}, and who runs it.
              </p>
              <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {page.local.areas.map((area) => (
                  <div key={area.name} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10"><MapPin className="h-5 w-5 text-primary" aria-hidden="true" /></span>
                    <div>
                      <dt className="text-sm font-semibold">{area.name}</dt>
                      <dd className="mt-0.5 text-sm leading-snug text-muted-foreground">{area.note}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-muted-foreground">{OFFICE_AREAS_NOTE}</p>
            </div>
          </section>
        )}

        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Heading eyebrow="Planning guide" title={guideTitle} blurb="A few points to settle before you enquire." />
            <div className={`mt-8 grid items-stretch gap-5 ${page.sections.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
              {page.sections.map((section, index) => {
                const Icon = guideIcons[index % guideIcons.length];
                return (
                  <article key={section.title} className="flex flex-col rounded-2xl border border-border bg-card p-6">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10"><Icon className="h-6 w-6 text-primary" aria-hidden="true" /></span>
                    <h3 className="text-lg font-semibold leading-snug text-balance">{section.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{section.body}</p>
                    {section.points && (
                      <ul className="mt-4 space-y-2.5 border-t border-border pt-4">
                        {section.points.map((point) => {
                          const [label, rest] = splitLabel(point);
                          return (
                            <li key={point} className="flex gap-3 text-[15px] leading-snug">
                              <Check className="mt-1 h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
                              <span>{label && <strong className="font-semibold">{label}: </strong>}{rest}</span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-gray-950 px-4 py-16 text-gray-300 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-white/10">
              <Image
                src={MACHINE_SPEC.explodedImageSrc}
                alt="Labelled cutaway of the machine showing the touchscreen, ingredient containers, cup drop, water bottle and service door"
                width={1122}
                height={1402}
                sizes="(min-width: 1024px) 448px, calc(100vw - 32px)"
                className="h-auto w-full"
              />
            </div>
            <div>
              <Heading dark eyebrow="Inside the machine" title="What your facilities team will ask about" blurb="What is inside, so your team can plan early." />
              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                {OFFICE_FACILITY_NOTES.map((note, index) => {
                  const Icon = facilityIcons[index];
                  return (
                    <div key={note.title} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15"><Icon className="h-5 w-5 text-primary" aria-hidden="true" /></span>
                      <div>
                        <dt className="text-sm font-semibold text-white">{note.title}</dt>
                        <dd className="mt-0.5 text-sm leading-snug">{note.body}</dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
              <Button asChild variant="outline" className="mt-6 min-h-12 cursor-pointer rounded-full border-white/25 bg-white/5 px-6 font-semibold text-white hover:bg-white/10"><Link href="/specs">Machine specifications</Link></Button>
            </div>
          </div>
        </section>

        {!city && (
          <section aria-labelledby="spec-table" className="px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h2 id="spec-table" className={h2Class}>Machine specifications at a glance</h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-border">
                <table className="w-full text-left text-[15px]">
                  <caption className="sr-only">{MACHINE_SPEC.model} specifications</caption>
                  <tbody className="divide-y divide-border">
                    {OFFICE_SPEC_ROWS.map(([label, value]) => (
                      <tr key={label}>
                        <th scope="row" className="w-2/5 bg-muted/40 px-4 py-3 align-top font-semibold">{label}</th>
                        <td className="px-4 py-3 text-muted-foreground">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Heading eyebrow="Getting started" title="From enquiry to installation" />
            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {OFFICE_PARTNERSHIP.steps.map((step, index) => (
                <li key={step.title} className="relative">
                  {index < OFFICE_PARTNERSHIP.steps.length - 1 && <span className="absolute -right-6 left-12 top-5 hidden h-px bg-border lg:block" aria-hidden="true" />}
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary-fill text-sm font-bold text-white ring-4 ring-background" aria-hidden="true">{index + 1}</span>
                  <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{STEP_HINTS[index]}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
              <div className="flex flex-col gap-1 border-b border-border bg-muted/40 px-5 py-3 sm:flex-row sm:items-center sm:gap-3">
                <p className="text-sm font-semibold">Two ways to fund it</p>
                <p className="text-sm text-muted-foreground">The details are agreed in your proposal.</p>
              </div>
              <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
                {OFFICE_FUNDING_OPTIONS.map((item, index) => {
                  const Icon = fundingIcons[index];
                  return (
                    <div key={item.title} className="flex items-center gap-4 p-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10"><Icon className="h-6 w-6 text-primary" aria-hidden="true" /></span>
                      <div>
                        <h3 className="text-base font-semibold">{item.title}</h3>
                        <p className="mt-0.5 text-sm text-muted-foreground">{item.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-muted/40 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className={h2Class}>Questions before you enquire</h2>
              <Button asChild variant="outline" className="min-h-12 cursor-pointer rounded-full px-6 font-semibold"><Link href="/office-demo">Tell us about your workplace</Link></Button>
            </div>
            <div className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {page.faq.map((faq) => (
                <details key={faq.question} className="group px-5">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl py-4 text-left text-[15px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="max-w-2xl pb-4 text-[15px] leading-relaxed text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-lg font-semibold">More office vending guides</h2>
            <p className="mt-1 text-sm text-muted-foreground">Guides for planning an enquiry, not a list of service areas.</p>
            <nav aria-label="More office guides" className="mt-6 flex flex-wrap gap-3">
              {!hub && <Link href={OFFICE_SEO_HUB_PATH} className={chipClass}>Protein vending machines for offices</Link>}
              {page.slug !== "india" && <Link href={`${OFFICE_SEO_HUB_PATH}-india`} className={chipClass}>Office protein vending across India</Link>}
              {OFFICE_CITY_PAGES.filter((item) => item.slug !== page.slug).map((item) => <Link key={item.slug} href={item.path} className={chipClass}>Office protein vending in {item.name}</Link>)}
            </nav>
            {(hub || page.slug === "india") && (
              <p className="mt-6 text-sm text-muted-foreground">
                {hub ? "Planning several sites?" : "Looking at a single office?"}{" "}
                <Link href={hub ? `${OFFICE_SEO_HUB_PATH}-india` : OFFICE_SEO_HUB_PATH} className="font-medium text-primary underline-offset-4 hover:underline">
                  {hub ? "See office protein vending across India" : "Start with the guide to protein vending machines for offices"}
                </Link>
                .
              </p>
            )}
            <p className="mt-6 text-sm text-muted-foreground">
              Running a gym instead?{" "}
              <Link href={hub || page.slug === "india" ? "/protein-vending-machine-india" : `/protein-vending-machine-${page.slug}`} className="font-medium text-primary underline-offset-4 hover:underline">
                See protein vending machines for gyms{hub || page.slug === "india" ? " in India" : ` in ${page.name}`}
              </Link>
              .
            </p>
          </div>
        </section>
        <OfficeCta />
      </main>
      <Footer />
      {officeSeoSchemas(page).map((schema) => <script key={schema["@id"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}
    </div>
  );
}
