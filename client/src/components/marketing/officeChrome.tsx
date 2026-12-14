import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MACHINE_SPEC, dimensionsSpelled } from "@shared/machine/spec";

export function OfficeBreadcrumb({ demo = false }: { demo?: boolean }) {
  const linkClass = "inline-flex min-h-11 items-center rounded hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className={linkClass}>Home</Link></li>
        <li aria-hidden="true">/</li>
        {demo ? (
          <>
            <li><Link href="/office-partnership" className={linkClass}>Corporate &amp; offices</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Request a demo</li>
          </>
        ) : <li aria-current="page">Corporate &amp; offices</li>}
      </ol>
    </nav>
  );
}

export function OfficeMachinePreview({ priority = false, compact = false }: { priority?: boolean; compact?: boolean }) {
  return (
    <figure className={`mx-auto w-full ${compact ? "max-w-[15rem]" : "max-w-xs"}`}>
      <div className="overflow-hidden rounded-3xl border border-border bg-muted">
        <Image
          src={MACHINE_SPEC.imageSrc}
          alt="Studio view of the MuscleBoxPro protein shake vending machine"
          width={1024}
          height={1535}
          sizes={compact ? "(min-width: 272px) 240px, calc(100vw - 32px)" : "(min-width: 352px) 320px, calc(100vw - 32px)"}
          priority={priority}
          className="aspect-[2/3] w-full object-cover"
        />
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed">
        {dimensionsSpelled()}.
      </figcaption>
    </figure>
  );
}

export function OfficeCta({ demo = false }: { demo?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-accent to-primary px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-black/30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-3xl text-center text-white">
        <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-black uppercase leading-none text-balance">
          Make room for a better break
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">
          Tell us about your workplace. We will discuss the fit and put together a proposal for your team.
        </p>
        <Button asChild className="mt-9 h-14 cursor-pointer rounded-full border-0 bg-white px-8 font-bold text-gray-900 hover:bg-white/90 focus-visible:ring-white">
          <Link href={demo ? "#office-demo-form" : "/office-demo"}>{demo ? "Tell us about your workplace" : "Request an office demo"}</Link>
        </Button>
      </div>
    </section>
  );
}
