"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Building2, ChevronDown, CupSoda, Dumbbell, FileText, LayoutDashboard, LogOut, Menu, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { fetchFranchiseSession } from "@/lib/franchiseSession";
import { fetchGymSession } from "@/lib/gymSession";
import { signOutOfMachineConsole } from "@/lib/machineConsoleSignIn";
import { forgetPartner, partnerHint, type PartnerRole } from "@/lib/partnerHint";
import { consoleHref, signedInHome } from "@/pages/admin/machines/consolePaths";
import { PARTNER_TYPE_LABEL, type PartnerType } from "@shared/admin/partnerTypes";

/**
 * The marketing site's nav bar.
 *
 * The session is an `HttpOnly` cookie that script cannot read, and a probe on every marketing
 * page view would cost a request per visitor. So the bar reads a local hint left at sign-in
 * (`partnerHint`): with none it says "LOGIN"; with one it says "MY GYM" or "MY FRANCHISE" and checks the
 * session once in the background, dropping the hint if the server no longer knows it. `/login`
 * still forwards a live session to its dashboard. The links into the dashboards are `nofollow`
 * because robots.txt disallows those paths and this bar is on every indexable page; `/login` is
 * crawlable and followed.
 */
const ROLE_NAME = (role: PartnerRole, type: PartnerType | null): string =>
  role === "franchise" ? "Franchise" : type ? PARTNER_TYPE_LABEL[type] : "Partner";

const NAV_LABEL = (role: PartnerRole, type: PartnerType | null): string =>
  role === "franchise" ? "MY FRANCHISE" : type ? `MY ${PARTNER_TYPE_LABEL[type].toUpperCase()}` : "MY ACCOUNT";

type Account = { email: string | null; name: string | null };

const MENU_LINKS: Record<PartnerRole, { label: string; href: string; icon: LucideIcon; testId: string }[]> = {
  partner: [{ label: "Dashboard", href: signedInHome("partner"), icon: LayoutDashboard, testId: "menu-dashboard" }],
  franchise: [
    { label: "Dashboard", href: signedInHome("franchise"), icon: LayoutDashboard, testId: "menu-dashboard" },
    { label: "Machines", href: consoleHref("franchise"), icon: CupSoda, testId: "menu-machines" },
    { label: "Your record", href: "/franchise/dashboard/record", icon: FileText, testId: "menu-record" },
  ],
};

function usePartner(): [PartnerRole | null, Account | null, () => void, PartnerType | null] {
  const [role, setRole] = useState<PartnerRole | null>(null);
  const [type, setType] = useState<PartnerType | null>(null);
  const [account, setAccount] = useState<Account | null>(null);

  useEffect(() => {
    const hint = partnerHint();
    setRole(hint);
    if (!hint) return;
    let cancelled = false;
    (hint === "partner" ? fetchGymSession : fetchFranchiseSession)().then((session) => {
      if (cancelled) return;
      if (session) {
        const name = "franchiseDisplayName" in session ? session.franchiseDisplayName : null;
        if ("partnerType" in session) setType(session.partnerType);
        return setAccount({ email: session.email ?? null, name: name || null });
      }
      forgetPartner();
      setRole(null);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  async function signOut() {
    if (!role) return;
    await signOutOfMachineConsole(role);
    forgetPartner();
    setRole(null);
    setAccount(null);
  }

  return [role, account, signOut, type];
}

function PartnerButton({ role, type, account, onSignOut }: { role: PartnerRole; type: PartnerType | null; account: Account | null; onSignOut: () => void }) {
  const initial = (account?.name || account?.email || ROLE_NAME(role, type)).trim().charAt(0).toUpperCase();
  const itemClass =
    "min-h-10 cursor-pointer gap-2.5 rounded-lg px-3 text-sm font-medium text-foreground focus:bg-secondary focus:text-foreground pointer-coarse:min-h-11";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="default"
          className="h-11 bg-primary-fill font-bold text-primary-foreground shadow-sm hover:bg-primary-fill/90 data-[state=open]:bg-primary-fill/90 cursor-pointer"
          data-testid="button-account-menu"
        >
          {NAV_LABEL(role, type)}
        </Button>
      </DropdownMenuTrigger>
        <DropdownMenuContent align="end" sideOffset={8} className="w-72 rounded-xl border-border bg-card p-1.5 shadow-lg">
          <DropdownMenuLabel className="flex items-center gap-3 px-3 py-2.5 font-normal" data-testid="account-identity">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-brand-gradient text-base font-bold text-white"
            >
              {initial}
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{ROLE_NAME(role, type)}</span>
              {account?.name && (
                <span className="block truncate text-sm font-semibold text-foreground" title={account.name}>
                  {account.name}
                </span>
              )}
              {account?.email && (
                <span className="block truncate text-sm text-muted-foreground" title={account.email}>
                  {account.email}
                </span>
              )}
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="mx-0 my-1 bg-border" />
          {MENU_LINKS[role].map(({ label, href, icon: Icon, testId }) => (
            <DropdownMenuItem key={testId} asChild className={itemClass}>
              <Link href={href} rel="nofollow" data-testid={testId}>
                <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                {label}
              </Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator className="mx-0 my-1 bg-border" />
          <DropdownMenuItem onSelect={onSignOut} className={itemClass} data-testid="button-signout">
            <LogOut className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Navbar() {
  const location = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [partner, account, signOut, partnerType] = usePartner();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Partnership", items: [
      { name: "Corporate & offices", path: "/office-partnership", description: "Workplaces and shared spaces", icon: Building2 },
      { name: "Gyms & fitness centres", path: "/gym-partnership", description: "Gym owners and operators", icon: Dumbbell },
    ] },
    { name: "Request a demo", items: [
      { name: "Corporate & offices", path: "/office-demo", description: "Explore a workplace programme", icon: Building2 },
      { name: "Gyms & fitness centres", path: "/gym-demo", description: "Find the fit for your gym", icon: Dumbbell },
    ] },
    { name: "Franchise", path: "/franchise" },
    { name: "Specs", path: "/specs" },
    { name: "Advertise", path: "/advertise" },
  ];
  const navClass = (active: boolean) =>
    `inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1.5 text-sm font-medium uppercase outline-none transition-colors hover:text-primary-ink focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring xl:px-2.5 ${active ? "text-primary-ink" : "text-muted-foreground"}`;

  return (
    <nav aria-label="Main navigation" className="fixed top-0 w-full z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
            <span className="flex items-center gap-2 group cursor-pointer">
              <Image
                src="/assets/logo.png"
                alt="MuscleBoxPro"
                width={160}
                height={40}
                className="h-10 w-auto flex-shrink-0 group-hover:opacity-90 transition-opacity"
                priority
              />
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center lg:flex xl:gap-1">
            {navLinks.map((link) => link.items ? (
              <DropdownMenu key={link.name}>
                <DropdownMenuTrigger asChild>
                  <button type="button" className={`${navClass(link.items.some((item) => location === item.path))} group cursor-pointer data-[state=open]:bg-muted`}>
                    {link.name.toUpperCase()} <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden="true" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" sideOffset={10} className="w-80 rounded-2xl border-border bg-card p-2 text-foreground shadow-lg">
                  {link.items.map((item) => {
                    const active = location === item.path;
                    const Icon = item.icon;
                    return (
                      <DropdownMenuItem key={item.path} asChild className={`min-h-20 cursor-pointer gap-3 rounded-xl px-3 py-3 text-foreground focus:bg-secondary focus:text-foreground ${active ? "bg-muted" : ""}`}>
                        <Link href={item.path} aria-current={active ? "page" : undefined}>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10"><Icon className="h-5 w-5 text-primary" aria-hidden="true" /></span>
                          <span className="min-w-0 flex-1">
                            <span className={`block text-sm font-semibold ${active ? "text-primary-ink" : "text-foreground"}`}>{item.name}</span>
                            <span className="mt-1 block text-sm leading-snug text-muted-foreground">{item.description}</span>
                          </span>
                        </Link>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link key={link.path} href={link.path} aria-current={location === link.path ? "page" : undefined} className={navClass(location === link.path)}>
                {link.name.toUpperCase()}
              </Link>
            ))}
            {partner ? (
              <PartnerButton role={partner} type={partnerType} account={account} onSignOut={() => void signOut()} />
            ) : (
              <Button
                asChild
                variant="default"
                className="h-11 bg-primary-fill text-primary-foreground hover:bg-primary-fill/90 font-bold cursor-pointer"
                data-testid="button-login"
              >
                <Link href="/login">
                  LOGIN
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Nav */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu" className="h-11 w-11 text-foreground">
                  <Menu className="h-6 w-6" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" aria-label="Site menu" className="bg-background border-l border-border w-[300px] overflow-y-auto">
                <SheetTitle className="sr-only">Site menu</SheetTitle>
                <SheetDescription className="sr-only">Choose a partnership, request a demo or open your account.</SheetDescription>
                <div className="flex flex-col gap-1 mt-10">
                  {navLinks.map((link) => link.items ? (
                    <div key={link.name} className="border-y border-border py-3">
                      <p className="mb-1 text-sm font-semibold text-muted-foreground">{link.name}</p>
                      {link.items.map((item) => (
                        <Link key={item.path} href={item.path} onClick={() => setIsOpen(false)} aria-current={location === item.path ? "page" : undefined} className={`flex min-h-12 items-center rounded-lg px-2 text-base font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${location === item.path ? "text-primary-ink" : "text-foreground"}`}>
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link key={link.path} href={link.path} onClick={() => setIsOpen(false)} aria-current={location === link.path ? "page" : undefined} className={`${navClass(location === link.path)} text-base`}>
                      {link.name.toUpperCase()}
                    </Link>
                  ))}
                  <div className="mt-4 flex flex-col gap-1 border-t border-border pt-6">
                    {partner && (
                      <p className="mb-2 text-sm text-muted-foreground" data-testid="mobile-account">
                        <span className="font-semibold uppercase tracking-wide">{ROLE_NAME(partner, partnerType)}</span>
                        {account?.name && <span className="mt-0.5 block truncate font-semibold text-foreground">{account.name}</span>}
                        {account?.email && <span className="block truncate">{account.email}</span>}
                      </p>
                    )}
                    <Link href={partner ? signedInHome(partner) : "/login"} rel={partner ? "nofollow" : undefined}>
                      <span
                        className="text-lg font-display tracking-wider text-primary transition-colors hover:text-primary/80 cursor-pointer block py-2.5"
                        onClick={() => setIsOpen(false)}
                      >
                        {partner ? NAV_LABEL(partner, partnerType) : "LOGIN"}
                      </span>
                    </Link>
                    {partner && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          void signOut();
                        }}
                        className="py-2.5 text-left text-lg font-display tracking-wider text-muted-foreground transition-colors hover:text-primary cursor-pointer"
                        data-testid="button-signout-mobile"
                      >
                        SIGN OUT
                      </button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
