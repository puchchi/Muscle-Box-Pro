"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Coffee, Handshake, MapPin, Settings2, Users } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/footer/index";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SkipLink } from "@/components/marketing/pageChrome";
import { OfficeBreadcrumb, OfficeCta, OfficeMachinePreview } from "@/components/marketing/officeChrome";
import { OFFICE_FAQ, OFFICE_PARTNERSHIP } from "@shared/partnership/office";
import { MACHINE_SPEC } from "@shared/machine/spec";

const revealProps = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };
const primaryButton = "h-14 cursor-pointer rounded-full border-0 bg-primary-fill px-7 font-bold text-white hover:bg-primary-fill/90";
const textButton = "min-h-12 cursor-pointer rounded-full px-6 font-semibold";
const audienceIcons = [Building2, Users, MapPin];

export default function OfficePartnership() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SkipLink />
      <Navbar />
      <main id="main" className="flex-1 pt-16">
        <section className="relative overflow-hidden bg-gray-950 px-4 pb-16 pt-6 text-gray-300 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 blur-[100px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <OfficeBreadcrumb />
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
              <div className="hero-rise">
                <span className="mb-4 block text-sm font-medium text-primary">Corporate &amp; office partnerships</span>
                <h1 className="max-w-3xl font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-black uppercase leading-[0.9] text-white text-balance">
                  Protein shakes,
                  <span className="block bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">part of the working day</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">
                  Bring on-demand protein drinks to the place your team comes together. Explore an employer-sponsored or subsidised programme, built around your workplace.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button asChild className={primaryButton}>
                    <Link href="/office-demo">Request an office demo</Link>
                  </Button>
                  <Button asChild variant="outline" className="h-14 cursor-pointer rounded-full border-white/25 bg-white/5 px-7 font-bold text-white hover:bg-white/10">
                    <a href="#workplace-programme">Explore the programme</a>
                  </Button>
                </div>
                <p className="mt-5 max-w-xl text-sm leading-relaxed">{OFFICE_PARTNERSHIP.proposalNote}</p>
              </div>
              <div className="hero-rise rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                <OfficeMachinePreview priority />
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <motion.div {...revealProps} className="scroll-reveal mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Heading compact eyebrow="A workplace amenity" title="Different spaces. A shared idea." blurb="Make protein drinks available where people already spend their day. Start with the needs of your own community." />
            <div className="divide-y divide-border border-y border-border">
              {OFFICE_PARTNERSHIP.audiences.map((item, index) => {
                const Icon = audienceIcons[index];
                return (
                  <article key={item.title} className="flex gap-5 py-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10"><Icon className="h-6 w-6 text-primary" aria-hidden="true" /></span>
                    <div>
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">{item.body}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </motion.div>
        </section>

        <section id="workplace-programme" className="scroll-mt-20 border-y border-border bg-muted/40 px-4 py-20 sm:px-6 lg:px-8">
          <motion.div {...revealProps} className="scroll-reveal mx-auto max-w-7xl">
            <Heading eyebrow="Your workplace programme" title="A benefit, on your terms" blurb="Choose the direction that fits your team. We will work through the funding and day-to-day arrangements together." />
            <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2">
              {OFFICE_PARTNERSHIP.funding.map((item, index) => (
                <article key={item.title} className={`rounded-2xl border p-6 sm:p-8 ${index === 0 ? "border-primary/25 bg-primary/[0.04]" : "border-border bg-card"}`}>
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    {index === 0 ? <Coffee className="h-6 w-6 text-primary" aria-hidden="true" /> : <Handshake className="h-6 w-6 text-primary" aria-hidden="true" />}
                  </span>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{item.body}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                <strong className="font-semibold text-foreground">Not sure which is right?</strong> Eligibility, employee contributions, billing and how drinks are accessed are agreed in the proposal before a programme starts.
              </p>
              <Button asChild variant="outline" className={`${textButton} shrink-0`}>
                <Link href="/office-demo">Talk it through</Link>
              </Button>
            </div>
          </motion.div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <motion.div {...revealProps} className="scroll-reveal mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Heading compact eyebrow="Meet the machine" title="An on-demand break, without a drinks counter" blurb="The MuscleBoxPro machine prepares protein drinks from sealed ingredients. Explore the menu with your team and review the hardware with your facilities lead." />
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="outline" className={textButton}><Link href="/menu">Explore the menu</Link></Button>
                <Button asChild variant="outline" className={textButton}><Link href="/specs">Machine specifications</Link></Button>
                <Button asChild variant="outline" className={textButton}><Link href="/protein-vending-machine-for-offices">Office vending guide</Link></Button>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
              <h3 className="font-display text-2xl font-black">The machine at a glance</h3>
              <dl className="mt-7 grid grid-cols-2 gap-8 border-t border-border pt-7">
                {[
                  ["Per serving", `${MACHINE_SPEC.cupMl} ml`],
                  ["Touchscreen", `${MACHINE_SPEC.displayInches}-inch`],
                  ["Ingredient canisters", String(MACHINE_SPEC.canisters)],
                  ["Connectivity", MACHINE_SPEC.connectivity],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col-reverse gap-2">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-display text-2xl font-black leading-none tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </section>

        <section className="bg-gray-950 px-4 py-20 text-gray-300 sm:px-6 lg:px-8">
          <motion.div {...revealProps} className="scroll-reveal mx-auto max-w-7xl">
            <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Heading dark compact eyebrow="A practical setup" title="Work through the details before it arrives" blurb="A good workplace amenity needs a clear operating plan. We agree the responsibilities for your location as part of the proposal." />
            <div className="grid items-start gap-5">
              {[
                { icon: Settings2, title: "Plan the service together", body: "Discuss stocking, cleaning, maintenance, support and the service schedule for your location. Confirm who handles each part before installation." },
                { icon: Building2, title: "Bring your workplace requirements", body: "Identify the proposed space, power supply and site contact. Share access hours, facilities requirements and any internal approval process." },
              ].map(({ icon: Icon, title, body }) => (
                <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                  <Icon className="mb-5 h-6 w-6 text-primary" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed">{body}</p>
                </article>
              ))}
            </div>
            </div>
          </motion.div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <motion.div {...revealProps} className="scroll-reveal mx-auto max-w-7xl">
            <Heading compact eyebrow="Getting started" title="From first conversation to your workplace" />
            <ol className="mt-12 grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {OFFICE_PARTNERSHIP.steps.map((item, index) => (
                <li key={item.title} className="border-t border-border pt-6">
                  <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 font-bold text-primary-ink" aria-hidden="true">{index + 1}</span>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ol>
          </motion.div>
        </section>

        <section className="border-y border-border bg-muted/40 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Heading compact eyebrow="Before you enquire" title="Your workplace questions" />
              <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">A few things worth knowing before we start the conversation.</p>
              <Button asChild variant="outline" className={`${textButton} mt-6`}><Link href="/office-demo">Talk about your workplace</Link></Button>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {OFFICE_FAQ.map((faq, index) => (
                <AccordionItem key={faq.question} value={`office-faq-${index}`} className="rounded-2xl border border-border bg-card px-5">
                  <AccordionTrigger className="min-h-14 cursor-pointer rounded-xl text-left text-[15px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{faq.question}</AccordionTrigger>
                  <AccordionContent className="max-w-[32rem] text-[15px] leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
        <OfficeCta />
      </main>
      <Footer />
    </div>
  );
}

function Heading({ eyebrow, title, blurb, dark = false, compact = false }: { eyebrow: string; title: string; blurb?: string; dark?: boolean; compact?: boolean }) {
  return (
    <div className="max-w-2xl">
      <span className={`mb-3 block text-sm font-medium ${dark ? "text-primary" : "text-primary-ink"}`}>{eyebrow}</span>
      <h2 className={`font-display ${compact ? "text-[clamp(1.8rem,3.5vw,2.8rem)]" : "text-[clamp(2rem,4.5vw,3.5rem)]"} font-black uppercase leading-none text-balance ${dark ? "text-white" : ""}`}>{title}</h2>
      {blurb && <p className={`mt-4 text-base leading-relaxed ${dark ? "text-gray-300" : "text-muted-foreground"}`}>{blurb}</p>}
    </div>
  );
}
