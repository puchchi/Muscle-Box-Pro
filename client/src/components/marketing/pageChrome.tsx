"use client";

/**
 * Layout chrome for the site's two long reference pages, /gym-partnership and
 * /franchise.
 *
 * Both are documents rather than landing pages: someone scans them, jumps around in
 * them and comes back. That shape brings four pieces with it, and the reasons each is
 * built the way it is are the reasons not to "simplify" them later.
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

/**
 * First thing in the tab order, invisible until focused.
 *
 * The footer carries roughly forty links, so without this a keyboard user arriving from
 * another page tabs through the whole nav before reaching the content. `z-[60]` rather
 * than the site's `z-50` scale on purpose: it has to sit over the fixed navbar, which is
 * the one thing it would otherwise appear behind.
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-primary-fill focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
    >
      Skip to content
    </a>
  );
}

/**
 * Jump nav for a page that is many sections of reference material.
 *
 * Desktop only. The mobile equivalent of "let me get to the bit I care about" is a
 * horizontally scrolling strip, which is the one thing a phone layout should not
 * introduce; phones get the sticky CTA instead. The rootMargin top matches the two
 * stacked sticky bars, so a section counts as current once its heading clears them.
 */
export type PageWidth = "reading" | "wide";
const WIDTH: Record<PageWidth, string> = { reading: "max-w-5xl", wide: "max-w-7xl" };

export function SectionNav({ sections, width = "reading" }: { sections: readonly { id: string; label: string }[]; width?: PageWidth }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const idKey = sections.map((s) => s.id).join(",");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setActiveId(id);
          else setActiveId((current) => (current === id ? null : current));
        }
      },
      { rootMargin: "-128px 0px -60% 0px" },
    );
    for (const id of idKey.split(",")) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [idKey]);

  return (
    <nav
      aria-label="On this page"
      className="hidden lg:block sticky top-16 z-40 border-b border-border bg-white"
    >
      <ul className={`${WIDTH[width]} mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 h-12`}>
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={activeId === s.id ? "location" : undefined}
              className={`block px-3 py-2 rounded-lg text-[13px] font-semibold hover:text-primary hover:bg-primary/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                activeId === s.id ? "text-primary-ink bg-primary/[0.06]" : "text-muted-foreground"
              }`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * The mobile CTA.
 *
 * Fixed rather than revealed on scroll: a scroll listener to hide it over the hero buys
 * one visual nicety and costs a listener on every phone visit, and the bar is the only
 * CTA in reach while someone is four sections deep in the terms.
 *
 * The page that renders this owes it `pb-24 lg:pb-0` on its own root. The bar is fixed
 * and would otherwise sit on top of the last rows of the footer. 24 rather than 20: at
 * 320px the label wraps and the bar grows to 90px, which overran an 80px reserve.
 */
export function StickyCta({
  title,
  subtitle,
  href,
  label,
  testId,
}: {
  title: string;
  subtitle: string;
  href: string;
  label: string;
  testId?: string;
}) {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border bg-white/95 backdrop-blur-md px-4 py-3 flex items-center gap-3 [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="min-w-0">
        <p className="text-[13px] font-bold leading-tight">{title}</p>
        <p className="text-muted-foreground text-xs leading-tight mt-0.5">{subtitle}</p>
      </div>
      <Button
        asChild
        className="ml-auto min-h-11 rounded-full px-5 font-bold bg-primary-fill text-white hover:bg-primary-fill/90 border-0 cursor-pointer transition-colors flex-shrink-0"
      >
        {href.startsWith("#") ? (
          <a href={href} data-testid={testId}>
            {label}
          </a>
        ) : (
          <Link href={href} data-testid={testId}>
            {label}
          </Link>
        )}
      </Button>
    </div>
  );
}

/**
 * One section wrapper so padding, container width and the `scroll-mt` that keeps an
 * anchored heading clear of the two stacked sticky bars are defined once. Get
 * `scroll-mt` wrong and every jump-nav link lands with its heading under the nav.
 */
export function Section({
  id,
  tone,
  width = "reading",
  ref,
  children,
}: {
  id: string;
  /** `wide` matches the navbar and footer (`max-w-7xl`); `reading` is the narrower default. */
  width?: PageWidth;
  /** `dark` inverts the section; anything inside it must set its own light text colours. */
  tone?: "tinted" | "dark";
  ref?: React.Ref<HTMLElement>;
  children: React.ReactNode;
}) {
  const surface =
    tone === "dark"
      ? "bg-gray-950 border-y border-gray-900"
      : tone === "tinted"
        ? "bg-muted/40 border-y border-border"
        : "";
  return (
    <section
      id={id}
      ref={ref}
      // `scroll-mt` clears the navbar alone on mobile and the navbar plus the jump nav
      // on desktop, where both are pinned.
      className={`scroll-mt-20 lg:scroll-mt-32 px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 ${surface}`}
    >
      <div className={`${WIDTH[width]} mx-auto`}>{children}</div>
    </section>
  );
}

/**
 * A section's eyebrow, title and standfirst.
 *
 * The standfirst sits under the title, not beside it. Beside it, the pattern repeated
 * down a page of eight sections reads as a second column of body copy the reader has to
 * decide whether to read, and it invites a standfirst long enough to fill the column.
 * Under the title it is capped at a 2xl measure and stays a caption to the heading.
 */
export function SectionHeading({
  eyebrow,
  title,
  blurb,
  tone,
}: {
  eyebrow: string;
  title: string;
  blurb?: string;
  tone?: "dark";
}) {
  const dark = tone === "dark";
  const heading = (
    <div>
      {/*
        `--primary-ink` on light, `--primary` on dark. The eyebrow is 12px bold, so 4.5:1
        applies to it, and `--primary` is 3.25:1 on white, which is why index.css keeps a
        second step of the hue for brand-coloured text. On gray-950 it is 5.9:1 and the
        darker step is the one that fails.
      */}
      <span
        className={`block text-xs font-medium mb-3 ${
 dark ?"text-primary-ink" :"text-primary-ink"
 }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-display font-black uppercase text-[clamp(2rem,4.5vw,3.5rem)] leading-none text-balance ${
          dark ? "text-white" : ""
        } tracking-tight`}
      >
        {title}
      </h2>
    </div>
  );
  const standfirst = blurb && (
    <p className={`text-base leading-relaxed ${dark ? "text-gray-300" : "text-muted-foreground"}`}>
      {blurb}
    </p>
  );

  return (
    <div className="max-w-2xl space-y-4">
      {heading}
      {standfirst}
    </div>
  );
}
