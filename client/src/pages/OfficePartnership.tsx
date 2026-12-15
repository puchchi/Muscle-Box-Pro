"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Coffee, Droplets, Fan, Handshake, MapPin, Settings2, Users, Wifi, Wrench } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/footer/index";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SkipLink } from "@/components/marketing/pageChrome";
import { OfficeBreadcrumb, OfficeCta, OfficeMachinePreview } from "@/components/marketing/officeChrome";
import { OFFICE_FAQ, OFFICE_PARTNERSHIP } from "@shared/partnership/office";
import { MACHINE_SPEC, dimensionsSpelled } from "@shared/machine/spec";
import { OFFICE_FACILITY_NOTES } from "@shared/seo/officePages";

const revealProps = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };
const primaryButton = "h-14 cursor-pointer rounded-full border-0 bg-primary-fill px-7 font-bold text-white hover:bg-primary-fill/90";
const textButton = "min-h-12 cursor-pointer rounded-full px-6 font-semibold";
const audienceIcons = [Building2, Users, MapPin];
const facilityIcons = [Droplets, Wrench, Fan, Wifi];
const chipClass = "inline-flex min-h-9 items-center gap-2 rounded-full border border-gray-200 bg-gray-100 px-4 text-sm font-medium text-gray-700";
const cardClass = "rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md";

export default function OfficePartnership() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SkipLink />
      <Navbar />
      <main id="main" className="flex-1 pt-16">
        <section className="relative overflow-hidden bg-background px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
          <div className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-accent/10 to-primary/10 blur-[90px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl">
            <OfficeBreadcrumb />
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div className="hero-rise">
                <span className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/[0.08] px-4 py-2 text-sm font-semibold text-primary-ink">Corporate &amp; office partnerships</span>
                <h1 className="max-w-3xl font-display text-[clamp(2.25rem,4.8vw,3.75rem)] font-black uppercase leading-[0.9] text-foreground text-balance">
                  Protein shakes,
                  <span className="block bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">part of the working day</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Bring on-demand protein drinks to the place your team comes together. Explore an employer-sponsored or subsidised programme, built around your workplace.
                </p>
                <ul aria-label="Workplaces we discuss" className="mt-6 flex flex-wrap gap-2">
                  {OFFICE_PARTNERSHIP.audiences.map((item, index) => {
                    const Icon = audienceIcons[index];
                    return <li key={item.title} className={chipClass}><Icon className="h-4 w-4 text-primary" aria-hidden="true" />{item.title}</li>;
                  })}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild className={`${primaryButton} shadow-lg shadow-primary/20`}>
                    <Link href="/office-demo">Request an office demo</Link>
                  </Button>
                  <Button asChild variant="outline" className="h-14 cursor-pointer rounded-full border-gray-300 px-7 font-semibold text-gray-800 hover:bg-gray-100">
                    <a href="#workplace-programme">Explore the programme</a>
                  </Button>
                </div>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">{OFFICE_PARTNERSHIP.proposalNote}</p>
              </div>
              <figure className="hero-rise relative mx-auto w-full max-w-sm">
                <Image
                  src={MACHINE_SPEC.imageSrc}
                  alt="Studio view of the MuscleBoxPro protein shake vending machine"
                  width={1024}
                  height={1535}
                  priority
                  sizes="(min-width: 1024px) 384px, calc(100vw - 32px)"
                  className="aspect-[2/3] w-full rounded-3xl object-cover shadow-2xl shadow-gray-300/60"
                />
                <div className="absolute left-3 top-8 rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-xl lg:-left-12 lg:top-14 lg:px-5 lg:py-4">
                  <p className="mb-1 text-xs text-gray-500">Per serving</p>
                  <p className="bg-gradient-to-r from-accent to-primary bg-clip-text font-display text-2xl font-black leading-none text-transparent lg:text-3xl">{MACHINE_SPEC.cupMl} ml</p>
                </div>
                <div className="absolute bottom-16 right-3 rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-xl lg:-right-10 lg:bottom-20 lg:px-5 lg:py-4">
                  <p className="mb-1 text-xs text-gray-500">Touchscreen</p>
                  <p className="bg-gradient-to-r from-accent to-primary bg-clip-text font-display text-2xl font-black leading-none text-transparent lg:text-3xl">{MACHINE_SPEC.displayInches}-inch</p>
                </div>
                <figcaption className="mt-4 text-center text-sm text-muted-foreground">{dimensionsSpelled()}.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <motion.div {...revealProps} className="scroll-reveal mx-auto max-w-7xl">
            <Heading eyebrow="A workplace amenity" title="Different spaces." accent="A shared idea." blurb="Make protein drinks available where people already spend their day. Start with the needs of your own community." />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {OFFICE_PARTNERSHIP.audiences.map((item, index) => {
                const Icon = audienceIcons[index];
                return (
                  <article key={item.title} className={`${cardClass} group p-7`}>
                    <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/[0.08] transition-colors group-hover:bg-primary/15"><Icon className="h-6 w-6 text-primary" aria-hidden="true" /></span>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.body}</p>
                  </article>
                );
              })}
            </div>
          </motion.div>
        </section>

        <section id="workplace-programme" className="scroll-mt-20 bg-muted px-4 py-20 sm:px-6 lg:px-8">
          <motion.div {...revealProps} className="scroll-reveal mx-auto max-w-7xl">
            <Heading eyebrow="Your workplace programme" title="A benefit," accent="on your terms." />
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
              <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-md">
                <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-gradient-to-br from-accent/5 to-primary/5 blur-[60px]" aria-hidden="true" />
                <p className="text-sm font-medium text-gray-500">Not sure which is right?</p>
                <p className="mt-3 bg-gradient-to-r from-accent to-primary bg-clip-text font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-black leading-none text-transparent">Start with a conversation</p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">Eligibility, employee contributions, billing and how drinks are accessed are agreed in the proposal before a programme starts.</p>
                <div className="my-6 h-px w-full bg-gray-100" />
                <Button asChild className={`${primaryButton} w-full`}>
                  <Link href="/office-demo">Request an office demo</Link>
                </Button>
              </div>
              <div className="space-y-4">
                {OFFICE_PARTNERSHIP.funding.map((item, index) => (
                  <article key={item.title} className={`${cardClass} group flex gap-4 p-5`}>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/[0.08] transition-colors group-hover:bg-primary/15">
                      {index === 0 ? <Coffee className="h-5 w-5 text-primary" aria-hidden="true" /> : <Handshake className="h-5 w-5 text-primary" aria-hidden="true" />}
                    </span>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <motion.div {...revealProps} className="scroll-reveal mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-gray-100 shadow-[0_24px_60px_-8px_rgba(0,0,0,0.18),0_8px_20px_-4px_rgba(0,0,0,0.1)]">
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
              <Heading eyebrow="Meet the machine" title="An on-demand break," accent="without a drinks counter." blurb="It prepares protein drinks from sealed ingredients. Explore the menu with your team and review the hardware with your facilities lead." />
              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {OFFICE_FACILITY_NOTES.map((note, index) => {
                  const Icon = facilityIcons[index];
                  return (
                    <div key={note.title} className={`${cardClass} flex items-start gap-3 p-4`}>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/[0.08]"><Icon className="h-5 w-5 text-primary" aria-hidden="true" /></span>
                      <div>
                        <dt className="text-sm font-semibold">{note.title}</dt>
                        <dd className="mt-0.5 text-sm leading-snug text-muted-foreground">{note.body}</dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="outline" className={textButton}><Link href="/menu">Explore the menu</Link></Button>
                <Button asChild variant="outline" className={textButton}><Link href="/specs">Machine specifications</Link></Button>
                <Button asChild variant="outline" className={textButton}><Link href="/protein-vending-machine-for-offices">Office vending guide</Link></Button>
              </div>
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

function Heading({ eyebrow, title, accent, blurb, dark = false, compact = false }: { eyebrow: string; title: string; accent?: string; blurb?: string; dark?: boolean; compact?: boolean }) {
  return (
    <div className="max-w-2xl">
      <span className={`mb-3 block text-sm font-medium ${dark ? "text-primary" : "text-primary-ink"}`}>{eyebrow}</span>
      <h2 className={`font-display ${compact ? "text-[clamp(1.8rem,3.5vw,2.8rem)]" : "text-[clamp(2rem,4.5vw,3.5rem)]"} font-black uppercase leading-none text-balance ${dark ? "text-white" : ""}`}>
        {title}
        {accent && <>{" "}<span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">{accent}</span></>}
      </h2>
      {blurb && <p className={`mt-4 text-base leading-relaxed ${dark ? "text-gray-300" : "text-muted-foreground"}`}>{blurb}</p>}
    </div>
  );
}
