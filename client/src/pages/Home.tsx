"use client";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import ShakeVariants from "@/components/home/ShakeVariants";
import { Monitor, TrendingUp, Users, Wrench, Heart, Percent, Play, Wifi, Smartphone, ShieldCheck, RefreshCcw, Building2, Dumbbell, Coffee, Handshake } from "lucide-react";
import { OFFICE_PARTNERSHIP } from "@shared/partnership/office";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Footer from "@/components/footer/index";

const revenueFeatures = [
  {
    icon: Wrench,
    title: "Zero maintenance",
    desc: "Our team handles restocking, cleaning, and support. You just collect the revenue.",
  },
  {
    icon: Percent,
    title: "High margins",
    desc: "Premium protein shakes command premium prices. Enjoy industry-leading profit sharing.",
  },
  {
    icon: Heart,
    title: "Member retention",
    desc: "Members who fuel up post-workout stay longer, train harder, and renew sooner.",
  },
];

const adFeatures = [
  { icon: Users, title: "Captive audience", text: "Users spend 45s watching while their shake blends." },
  { icon: Monitor, title: "HD 4K displays", text: "Stunning visual impact in premium gym environments." },
  { icon: TrendingUp, title: "Targeted reach", text: "Connect with fitness enthusiasts at the point of sale." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />

        <Features />

        <ShakeVariants limit={3} />

        {/* ── How It Works ── */}
        <section className="py-24 bg-background relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-sm font-medium text-primary-ink mb-3 block">
                How it works
              </span>
              <h2
                className="font-display font-black text-foreground leading-none uppercase mb-5"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
              >
                From machine to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                  muscle in 60 seconds.
                </span>
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed max-w-2xl mx-auto">
                MuscleBoxPro is a fully automated protein shake vending machine for gyms, offices and other workplaces. People get a freshly blended protein shake in under a minute, with no staff, no mess and no waiting. Every machine stocks 12 high-protein blends, from classic whey chocolate to plant-based vanilla, to suit different dietary preferences and fitness goals.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Smartphone,
                  step: "01",
                  title: "Choose & Pay",
                  desc: "Pick a blend on the touchscreen and pay instantly via UPI, card, or cash. The interface shows macros, ingredients, and allergen info for every shake, so everyone knows exactly what they're fueling with.",
                },
                {
                  icon: RefreshCcw,
                  step: "02",
                  title: "Fresh Blend in 60s",
                  desc: "The machine measures, blends, and serves a fresh, chilled protein shake in under 60 seconds. No pre-mixed powders sitting in scoops. No contamination risk. Every shake is made to order with pre-portioned, sealed ingredient pods for consistent quality every single time.",
                },
                {
                  icon: ShieldCheck,
                  step: "03",
                  title: "We Keep It Running",
                  desc: "Restocking, sanitation, and maintenance are handled on a schedule agreed with you, so you never touch the machine. Gym partners earn a revenue share on every shake sold and can track sales on their dashboard.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-default"
                >
                  <span className="text-[3rem] font-display font-black text-gray-100 leading-none absolute top-6 right-6 select-none">
                    {item.step}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Where it fits ── */}
        <section className="py-24 bg-muted relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <span className="text-sm font-medium text-primary-ink mb-3 block">Where it fits</span>
              <h2
                className="font-display font-black text-foreground leading-none uppercase"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
              >
                Two places,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                  one machine.
                </span>
              </h2>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { icon: Building2, title: "Offices and workplaces", text: "A protein break for your team, funded or part-funded by your organisation.", href: "/office-partnership", demo: "/office-demo", cta: "Request an office demo" },
                { icon: Dumbbell, title: "Gyms and fitness centres", text: "Post-workout nutrition for members, with a revenue share for the gym.", href: "/gym-partnership", demo: "/gym-demo", cta: "Request a gym demo" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-shadow duration-200 hover:shadow-md"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/8 transition-colors group-hover:bg-primary/15">
                    <item.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{item.text}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link href={item.demo}>
                      <Button className="h-12 rounded-full border-0 bg-primary-fill px-6 font-semibold text-white hover:bg-primary-fill/90 cursor-pointer">
                        {item.cta}
                      </Button>
                    </Link>
                    <Link href={item.href} className="inline-flex min-h-11 items-center rounded font-semibold text-primary-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      Learn more
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── For workplaces ── */}
        <section className="py-24 bg-background relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-14"
            >
              <span className="text-sm font-medium text-primary-ink mb-3 block">For offices and workplaces</span>
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <h2
                  className="font-display font-black text-foreground leading-none uppercase"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
                >
                  A protein break
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                    for your team.
                  </span>
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs lg:text-right">
                  For offices, coworking spaces and business parks. Your organisation funds or part-funds the drinks.
                </p>
              </div>
            </motion.div>
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 relative overflow-hidden"
              >
                <div className="absolute -top-8 -right-8 w-48 h-48 bg-gradient-to-br from-accent/5 to-primary/5 rounded-full blur-[60px]" />
                <p className="text-sm font-medium text-gray-500 mb-4">Your workplace programme</p>
                <p
                  className="font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary leading-none mb-2"
                  style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
                >
                  Built around your team
                </p>
                <p className="text-muted-foreground text-sm mb-8">
                  Pricing, funding and service arrangements are set out in a tailored proposal.
                </p>
                <div className="h-px w-full bg-gray-100 mb-6" />
                <Link href="/office-demo">
                  <Button
                    size="lg"
                    className="w-full h-13 rounded-full font-semibold bg-primary-fill text-white hover:bg-primary-fill/90 border-0 cursor-pointer text-base"
                  >
                    Request an office demo
                  </Button>
                </Link>
                <p className="text-muted-foreground text-sm text-center mt-4">
                  Or read about{" "}
                  <Link
                    href="/office-partnership"
                    className="text-primary-ink font-semibold hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    corporate programmes
                  </Link>{" "}
                  first.
                </p>
              </motion.div>
              <div className="space-y-4">
                {OFFICE_PARTNERSHIP.funding.map((item, i) => {
                  const Icon = i === 0 ? Coffee : Handshake;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="flex gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-default group"
                    >
                      <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                        <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{item.body}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── For Gym Owners ── */}
        <section className="py-24 bg-muted relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-14"
            >
              <span className="text-sm font-medium text-primary-ink mb-3 block">
                For gym owners
              </span>
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <h2
                  className="font-display font-black text-foreground leading-none uppercase"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
                >
                  Turn floor space
                  <br />
                  into{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                    gym revenue.
                  </span>
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs lg:text-right">
                  Zero staff required. Passive income from an automated
                  protein shake machine inside your gym.
                </p>
              </div>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-10 items-start">
              {/* Left: Revenue card */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 relative overflow-hidden"
              >
                <div className="absolute -top-8 -right-8 w-48 h-48 bg-gradient-to-br from-accent/5 to-primary/5 rounded-full blur-[60px]" />

                <p className="text-sm font-medium text-gray-500 mb-4">
                  Monthly revenue per machine
                </p>
                <p
                  className="font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary leading-none mb-2"
                  style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
                >
                  Significant passive income
                </p>
                <p className="text-muted-foreground text-sm mb-8">
                  Earn revenue share from every shake sold. No staff, no effort.
                </p>

                <div className="h-px w-full bg-gray-100 mb-6" />

                <Link href="/gym-demo">
                  <Button
                    size="lg"
                    className="w-full h-13 rounded-full font-semibold bg-primary text-white hover:bg-primary/90 border-0 cursor-pointer text-base"
                  >
                    Request a demo machine
                  </Button>
                </Link>

                <p className="text-muted-foreground text-sm text-center mt-4">
                  Or read the{" "}
                  <Link
                    href="/gym-partnership"
                    className="text-primary-ink font-semibold hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    full partnership terms
                  </Link>{" "}
                  first. Every figure is published.
                </p>
              </motion.div>

              {/* Right: Feature rows */}
              <div className="space-y-4">
                {revenueFeatures.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-default group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Advertise ── */}
        <section className="py-24 bg-background relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-14 items-center">

              {/* Left: Text */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <span className="text-sm font-medium text-primary-ink mb-3 block">
                  Advertising opportunities
                </span>
                <h2
                  className="font-display font-black text-foreground leading-none uppercase mb-5"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
                >
                  Your brand on
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                    every screen.
                  </span>
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-sm">
                  MuscleBoxPro machines include high-resolution 4K displays
                  that advertise directly to gym members  a captive, high-intent audience.
                </p>

                <div className="space-y-4 mb-8">
                  {adFeatures.map((item, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="mt-0.5 w-9 h-9 rounded-xl bg-primary/8 flex items-center justify-center flex-shrink-0">
                        <item.icon size={16} className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-0.5">{item.title}</h4>
                        <p className="text-muted-foreground text-sm">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link href="/advertise">
                  <Button
                    className="h-12 px-7 rounded-full font-semibold bg-primary text-white hover:bg-primary/90 border-0 cursor-pointer"
                  >
                    Become a partner
                  </Button>
                </Link>
              </motion.div>

              {/* Right: Screen mockup */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative aspect-video rounded-2xl overflow-hidden shadow-[0_24px_60px_-8px_rgba(0,0,0,0.18),0_8px_20px_-4px_rgba(0,0,0,0.1)] border border-gray-100"
              >
                {/* Screen background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />

                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

                {/* Content area */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center shadow-lg">
                    <Play className="w-7 h-7 text-white fill-white" />
                  </div>
                  <div className="text-center">
                    <p className="font-display font-black text-white text-xl tracking-[0.2em] uppercase mb-1">
                      Your ad here
                    </p>
                    <p className="text-white/60 text-xs">
                      HD display · 45 seconds · Captive audience
                    </p>
                  </div>
                </div>

                {/* Bottom status bar */}
                <div className="absolute bottom-0 left-0 right-0 h-10 bg-black/40 backdrop-blur-sm border-t border-white/10 flex items-center px-4 justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <span className="text-white/60 text-xs font-medium">Live</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/40">
                    <Wifi className="w-3 h-3" />
                    <span className="text-xs">MuscleBoxPro Network</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── CTA Banner  full-bleed gradient, keeps working on light theme ── */}
        <section className="py-24 px-4 bg-gradient-to-r from-accent to-primary relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative z-10 max-w-3xl mx-auto text-center"
          >
            <h2
              className="font-display font-black text-white leading-none uppercase mb-5"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              Ready to fuel
              <br />
              your space?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
              Tell us about your office or gym. We will talk through the fit and
              the next steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/office-demo">
                <Button
                  size="lg"
                  className="h-14 px-10 rounded-full font-semibold bg-white text-gray-900 hover:bg-white/90 border-0 cursor-pointer text-base shadow-xl"
                >
                  Request an office demo
                </Button>
              </Link>
              <Link href="/gym-demo">
                <Button
                  size="lg"
                  className="h-14 px-10 rounded-full font-semibold text-white bg-white/15 border border-white/30 hover:bg-white/25 cursor-pointer text-base"
                >
                  Request a gym demo
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
