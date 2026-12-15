"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, ChevronDown, ClipboardCheck, FileText, LoaderCircle, MessagesSquare, Plus } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/footer/index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { OfficeBreadcrumb, OfficeMachinePreview } from "@/components/marketing/officeChrome";
import { SkipLink } from "@/components/marketing/pageChrome";
import { submitOfficeEnquiry } from "@/lib/officeEnquiryApi";
import { COMPANY } from "@shared/company";
import { MACHINE_SPEC } from "@shared/machine/spec";
import { OFFICE_PARTNERSHIP } from "@shared/partnership/office";
import {
  FUNDING_LABELS, FUNDING_PREFERENCES, WORKPLACE_LABELS, WORKPLACE_TYPES,
  officeEnquirySchema, type FundingPreference, type OfficeEnquiryInput, type OfficeEnquiryReceipt,
} from "@shared/validation/officeEnquiry";

const NEXT_STEPS = [
  "Share your location and typical daily attendance.",
  "Explore the machine, menu and proposed funding.",
  "Review a tailored proposal before agreeing a setup.",
];
const RECEIPT_STEPS = [
  { Icon: ClipboardCheck, text: "We review your workplace details" },
  { Icon: MessagesSquare, text: "We talk through the machine, menu and funding with you" },
  { Icon: FileText, text: "You review a tailored proposal before agreeing anything" },
];
const inputClass = "h-12 rounded-xl border border-border bg-background text-base";
const fields = [
  { name: "name", label: "Contact name", autoComplete: "name", type: "text", maxLength: 120 },
  { name: "organisation", label: "Organisation name", autoComplete: "organization", type: "text", maxLength: 200 },
  { name: "email", label: "Work email", autoComplete: "email", type: "email", maxLength: 254 },
  { name: "phone", label: "Phone number", autoComplete: "tel", type: "tel", maxLength: 30 },
] as const;
const fundingDescriptions: Record<FundingPreference, string> = {
  sponsored: "Your organisation pays for the drinks.",
  subsidised: "Your organisation and employees share the cost.",
  undecided: "Not sure yet? We will work through the options with you.",
};

export default function OfficeDemo() {
  const [receipt, setReceipt] = useState<OfficeEnquiryReceipt | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const sending = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  const form = useForm<OfficeEnquiryInput>({
    resolver: zodResolver(officeEnquirySchema),
    defaultValues: { name: "", organisation: "", email: "", phone: "", location: "", fundingPreference: "undecided", message: "" },
  });

  useEffect(() => {
    if (receipt || problem) feedback.current?.focus();
  }, [receipt, problem]);

  useEffect(() => {
    if (form.formState.errors.message) setNoteOpen(true);
  }, [form.formState.errors.message]);

  async function submit(values: OfficeEnquiryInput) {
    if (sending.current) return;
    sending.current = true;
    setProblem(null);
    try {
      const result = await submitOfficeEnquiry(values);
      if (!result.ok) {
        setProblem(result.error.message);
        for (const field of Object.keys(officeEnquirySchema.shape)) {
          if (isFormField(field)) {
            const message = result.error.fieldErrors?.[field];
            if (message) form.setError(field, { type: "server", message });
          }
        }
        return;
      }
      setReceipt(result.data);
      form.reset();
    } finally {
      sending.current = false;
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SkipLink />
      <Navbar />
      <main id="main" className="flex-1 pt-16">
        {receipt ? (
          <>
            <section className="relative overflow-hidden bg-background px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
              <div className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-accent/10 to-primary/10 blur-[90px]" aria-hidden="true" />
              <div className="relative mx-auto max-w-7xl">
                <OfficeBreadcrumb demo />
                <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                  <div ref={feedback} role="status" tabIndex={-1} className="hero-rise outline-none">
                    <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
                      <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                      Request received
                    </span>
                    <h1 className="max-w-3xl font-display text-[clamp(2.25rem,4.8vw,3.75rem)] font-black uppercase leading-[0.9] text-balance">
                      Your request is{" "}
                      <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">received</span>
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Our team will contact you to discuss your workplace and the next steps.</p>
                    <div className="relative mt-8 max-w-md overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
                      <p className="text-sm font-medium text-gray-500">Your reference</p>
                      <p className="mt-2 break-all font-display text-[clamp(1.5rem,3.5vw,2rem)] font-black leading-none tabular-nums text-foreground">{receipt.reference}</p>
                      {receipt.emailed === true && <p className="mt-4 border-t border-gray-100 pt-4 text-sm text-muted-foreground">We have also sent an acknowledgement to your email.</p>}
                      {receipt.emailed === false && <p className="mt-4 border-t border-gray-100 pt-4 text-sm text-muted-foreground">Your request is saved, but we could not send the acknowledgement email. Keep your reference; there is no need to submit again.</p>}
                    </div>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Button asChild className="h-14 cursor-pointer rounded-full border-0 bg-primary-fill px-7 font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-fill/90">
                        <Link href="/office-partnership">Back to office partnerships</Link>
                      </Button>
                      <Button asChild variant="outline" className="h-14 cursor-pointer rounded-full border-gray-300 px-7 font-semibold text-gray-800 hover:bg-gray-100">
                        <Link href="/specs">Machine specifications</Link>
                      </Button>
                    </div>
                  </div>
                  <figure className="hero-rise relative mx-auto w-full max-w-xs">
                    <Image
                      src={MACHINE_SPEC.imageSrc}
                      alt="Studio view of the MuscleBoxPro protein shake vending machine"
                      width={1024}
                      height={1535}
                      priority
                      sizes="(min-width: 1024px) 320px, calc(100vw - 32px)"
                      className="aspect-[2/3] w-full rounded-3xl object-cover shadow-2xl shadow-gray-300/60"
                    />
                    <div className="absolute left-3 top-8 rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-xl lg:-left-12 lg:top-14 lg:px-5 lg:py-4">
                      <p className="mb-1 text-xs text-gray-500">Per serving</p>
                      <p className="font-display text-2xl font-black leading-none text-foreground lg:text-3xl">{MACHINE_SPEC.cupMl} ml</p>
                    </div>
                  </figure>
                </div>
              </div>
            </section>
            <section className="bg-muted px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
              <div className="mx-auto max-w-7xl">
                <span className="mb-3 block text-sm font-medium text-gray-500">What to expect</span>
                <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-black uppercase leading-none text-balance">
                  What happens next
                </h2>
                <ol className="mt-10 grid gap-5 md:grid-cols-3">
                  {RECEIPT_STEPS.map(({ Icon, text }, index) => (
                    <li key={text} className="group flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 transition-colors group-hover:bg-gray-200"><Icon className="h-5 w-5 text-gray-700" aria-hidden="true" /></span>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Step {index + 1}</p>
                        <p className="mt-1 font-semibold leading-snug">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">{OFFICE_PARTNERSHIP.proposalNote}</p>
              </div>
            </section>
          </>
        ) : (
        <section className="border-b border-border bg-muted/40 px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <OfficeBreadcrumb demo />
            <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-10 xl:gap-x-16">
              <header className="hero-rise lg:col-start-1 lg:row-start-1 lg:pt-4">
                <span className="mb-4 block text-sm font-medium text-primary-ink">Corporate &amp; office demos</span>
                <h1 className="max-w-xl font-display text-[clamp(2.25rem,4vw,3rem)] font-black uppercase leading-[0.95] text-balance">
                  A protein break{" "}
                  <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">for your team</span>
                </h1>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
                  Explore a protein-drinks programme for your office, coworking space or business park.
                </p>
                <p className="mt-5 flex items-center gap-2 text-sm font-medium">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  A conversation, not a commitment.
                </p>
              </header>
            <div id="office-demo-form" className="min-w-0 scroll-mt-24 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 xl:p-10">
              {!receipt && (
                <>
                  <h2 className="font-display text-2xl font-black uppercase leading-tight sm:text-3xl">Tell us about your workplace</h2>
                  <p className="mb-8 mt-3 text-sm leading-relaxed text-muted-foreground">It takes about two minutes. All fields are required unless marked optional.</p>
                  <Form {...form}>
                    <form noValidate aria-busy={form.formState.isSubmitting} onSubmit={form.handleSubmit(submit)} className="space-y-5">
                      {problem && (
                        <div ref={feedback} role="alert" tabIndex={-1} className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800 outline-none">
                          <AlertCircle className="mb-2 h-5 w-5" aria-hidden="true" />
                          <p>{problem}</p>
                          <p className="mt-2">You can also contact <a className="inline-flex min-h-11 items-center rounded font-semibold underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
                        </div>
                      )}
                      <fieldset disabled={form.formState.isSubmitting} className="min-w-0 space-y-8">
                        <legend className="sr-only">Your workplace and contact details</legend>
                        <fieldset className="min-w-0">
                          <legend className="mb-5 flex items-center gap-3 text-base font-bold">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground" aria-hidden="true">1</span>
                            Contact details
                          </legend>
                          <div className="grid gap-5 sm:grid-cols-2">
                            {fields.map((item) => (
                              <FormField key={item.name} control={form.control} name={item.name} render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-sm">{item.label}</FormLabel>
                                  <FormControl><Input {...field} required type={item.type} autoComplete={item.autoComplete} maxLength={item.maxLength} className={inputClass} /></FormControl>
                                  <FormMessage className="text-sm" />
                                </FormItem>
                              )} />
                            ))}
                          </div>
                        </fieldset>
                        <fieldset className="min-w-0 border-t border-border pt-7">
                          <legend className="flex items-center gap-3 pr-3 text-base font-bold">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground" aria-hidden="true">2</span>
                            Workplace details
                          </legend>
                          <div className="grid gap-5 sm:grid-cols-2">
                            <FormField control={form.control} name="location" render={({ field }) => (
                              <FormItem className="sm:col-span-2">
                                <FormLabel className="text-sm">City or location</FormLabel>
                                <FormControl><Input {...field} required autoComplete="address-level2" maxLength={200} className={inputClass} /></FormControl>
                                <FormMessage className="text-sm" />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="workplaceType" render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-sm">Workplace type</FormLabel>
                                <div className="relative">
                                  <FormControl>
                                    <select {...field} value={field.value ?? ""} required className={`${inputClass} w-full cursor-pointer appearance-none px-3 pr-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60`}>
                                      <option value="" disabled>Choose your workplace</option>
                                      {WORKPLACE_TYPES.map((value) => <option key={value} value={value}>{WORKPLACE_LABELS[value]}</option>)}
                                    </select>
                                  </FormControl>
                                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                                </div>
                                <FormMessage className="text-sm" />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="dailyAttendance" render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-sm">Approximate daily attendance</FormLabel>
                                <FormControl><Input {...field} value={field.value ?? ""} onChange={(event) => field.onChange(event.currentTarget.value === "" ? undefined : event.currentTarget.valueAsNumber)} required type="number" inputMode="numeric" min={1} max={1_000_000} step={1} className={inputClass} /></FormControl>
                                <FormDescription className="text-sm">People on site on a typical day, not total headcount.</FormDescription>
                                <FormMessage className="text-sm" />
                              </FormItem>
                            )} />
                          </div>
                        </fieldset>
                        <FormField control={form.control} name="fundingPreference" render={({ field }) => (
                          <FormItem className="border-t border-border pt-7">
                            <FormLabel className="flex items-center gap-3 text-base font-bold">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground" aria-hidden="true">3</span>
                              How would you like to fund the drinks?
                            </FormLabel>
                            <FormDescription className="pb-2 text-sm">An initial preference is enough. We will work out the details together.</FormDescription>
                            <FormControl>
                              <RadioGroup
                                name={field.name}
                                value={field.value}
                                onValueChange={field.onChange}
                                onBlur={field.onBlur}
                                disabled={form.formState.isSubmitting}
                                aria-label="How would you like to fund the drinks?"
                                className="grid gap-3"
                              >
                                {FUNDING_PREFERENCES.map((value, index) => (
                                  <label
                                    key={value}
                                    htmlFor={`office-funding-${value}`}
                                    className={`flex min-h-16 cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ${field.value === value ? "border-primary-ink bg-primary/[0.04]" : "border-border bg-background hover:bg-muted/40"} ${form.formState.isSubmitting ? "cursor-wait opacity-60" : ""}`}
                                  >
                                    <RadioGroupItem
                                      ref={index === 0 ? field.ref : undefined}
                                      id={`office-funding-${value}`}
                                      value={value}
                                      aria-labelledby={`office-funding-${value}-label`}
                                      aria-describedby={`office-funding-${value}-description`}
                                      className="mt-0.5 shrink-0 cursor-pointer"
                                    />
                                    <span className="min-w-0">
                                      <span id={`office-funding-${value}-label`} className="block text-sm font-semibold leading-snug">{FUNDING_LABELS[value]}</span>
                                      <span id={`office-funding-${value}-description`} className="mt-1 block text-sm leading-relaxed text-muted-foreground">{fundingDescriptions[value]}</span>
                                    </span>
                                  </label>
                                ))}
                              </RadioGroup>
                            </FormControl>
                            <FormMessage className="text-sm" />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="message" render={({ field }) => (
                          <FormItem>
                            <details open={noteOpen} onToggle={(event) => setNoteOpen(event.currentTarget.open)} className="group rounded-xl border border-border">
                              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-xl px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                                <Plus className="h-4 w-4 text-primary-ink transition-transform group-open:rotate-45" aria-hidden="true" />
                                Add a note <span className="font-normal text-muted-foreground">(optional)</span>
                              </summary>
                              <div className="px-4 pb-4">
                                <FormLabel className="sr-only">Anything else? (optional)</FormLabel>
                                <FormControl><Textarea {...field} maxLength={2000} rows={3} placeholder="Locations, hybrid attendance, facilities requirements or questions for our team." className="rounded-xl border-border bg-background text-base" /></FormControl>
                                <FormMessage className="mt-2 text-sm" />
                              </div>
                            </details>
                          </FormItem>
                        )} />
                        <div className="space-y-3">
                          <Button type="submit" disabled={form.formState.isSubmitting} className="h-14 w-full cursor-pointer rounded-full border-0 bg-primary-fill px-7 font-bold text-white hover:bg-primary-fill/90">
                            {form.formState.isSubmitting ? "Sending your request..." : "Request an office demo"}
                            {form.formState.isSubmitting && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
                          </Button>
                          <p className="text-sm leading-relaxed text-muted-foreground">We use these details to respond to your enquiry. Read our <Link href="/privacy" className="inline-flex min-h-11 items-center rounded font-semibold text-primary-ink underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">privacy policy</Link>.</p>
                        </div>
                      </fieldset>
                    </form>
                  </Form>
                </>
              )}
            </div>
            <aside className="space-y-8 lg:col-start-1 lg:row-start-2">
              <div className="rounded-2xl bg-gray-950 p-6 text-gray-300 sm:p-8">
                <h2 className="mb-6 text-xl font-bold text-white">Meet the machine</h2>
                <OfficeMachinePreview compact priority />
                <Button asChild variant="outline" className="mt-6 min-h-12 w-full cursor-pointer rounded-full border-white/25 bg-white/5 px-5 font-semibold text-white hover:bg-white/10">
                  <Link href="/specs">View machine specifications</Link>
                </Button>
              </div>
              <div className="px-1">
                <h2 className="text-xl font-bold">What happens next</h2>
                <ol className="mt-5 space-y-5 text-base leading-relaxed text-muted-foreground">
                  {NEXT_STEPS.map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary-ink" aria-hidden="true">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">{OFFICE_PARTNERSHIP.proposalNote}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">Looking for a machine for a gym instead? <Link href="/gym-demo" className="inline-flex min-h-11 items-center rounded font-semibold text-primary-ink underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Request a gym demo</Link>.</p>
            </aside>
            </div>
          </div>
        </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

function isFormField(value: string): value is keyof OfficeEnquiryInput {
  return Object.prototype.hasOwnProperty.call(officeEnquirySchema.shape, value);
}
