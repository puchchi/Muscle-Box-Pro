"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, CupSoda, FileText, LayoutDashboard, LogOut, Menu, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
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

/**
 * The marketing site's nav bar.
 *
 * The session is an `HttpOnly` cookie that script cannot read, and a probe on every marketing
 * page view would cost a request per visitor. So the bar reads a local hint left at sign-in
 * (`partnerHint`): with none it says "LOGIN"; with one it says "MY GYM" or "MY FRANCHISE" and checks the
 * session once in the background, dropping the hint if the server no longer knows it. `/login`
 * still forwards a live session to its dashboard. `nofollow` because robots.txt disallows `/login`
 * and this bar is on every indexable page.
 */
const ROLE_NAME: Record<PartnerRole, string> = { gym: "Gym partner", franchise: "Franchise" };

const NAV_LABEL: Record<PartnerRole, string> = { gym: "MY GYM", franchise: "MY FRANCHISE" };

type Account = { email: string | null; name: string | null };

const MENU_LINKS: Record<PartnerRole, { label: string; href: string; icon: LucideIcon; testId: string }[]> = {
  gym: [{ label: "Dashboard", href: signedInHome("gym"), icon: LayoutDashboard, testId: "menu-dashboard" }],
  franchise: [
    { label: "Dashboard", href: signedInHome("franchise"), icon: LayoutDashboard, testId: "menu-dashboard" },
    { label: "Machines", href: consoleHref("franchise"), icon: CupSoda, testId: "menu-machines" },
    { label: "Your record", href: "/franchise/dashboard/record", icon: FileText, testId: "menu-record" },
  ],
};

function usePartner(): [PartnerRole | null, Account | null, () => void] {
  const [role, setRole] = useState<PartnerRole | null>(null);
  const [account, setAccount] = useState<Account | null>(null);

  useEffect(() => {
    const hint = partnerHint();
    setRole(hint);
    if (!hint) return;
    let cancelled = false;
    (hint === "gym" ? fetchGymSession : fetchFranchiseSession)().then((session) => {
      if (cancelled) return;
      if (session) {
        const name = "franchiseDisplayName" in session ? session.franchiseDisplayName : null;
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

  return [role, account, signOut];
}

function PartnerButton({ role, account, onSignOut }: { role: PartnerRole; account: Account | null; onSignOut: () => void }) {
  const initial = (account?.name || account?.email || ROLE_NAME[role]).trim().charAt(0).toUpperCase();
  const itemClass =
    "min-h-10 cursor-pointer gap-2.5 rounded-lg px-3 text-sm font-medium text-foreground focus:bg-secondary focus:text-foreground pointer-coarse:min-h-11";
  return (
    <div className="inline-flex items-stretch rounded-md bg-primary-fill text-primary-foreground shadow-sm" data-testid="partner-menu">
      <Button
        asChild
        variant="default"
        className="h-10 rounded-r-none bg-primary-fill font-bold text-primary-foreground hover:bg-primary-fill/90 cursor-pointer pointer-coarse:h-11"
        data-testid="button-dashboard"
      >
        <Link href={signedInHome(role)} rel="nofollow">
          {NAV_LABEL[role]}
        </Link>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="default"
            aria-label="Account menu"
            className="group h-10 w-9 rounded-l-none border-l border-primary-foreground/25 bg-primary-fill px-0 text-primary-foreground hover:bg-primary-fill/90 data-[state=open]:bg-primary-fill/90 cursor-pointer pointer-coarse:h-11 pointer-coarse:w-11"
            data-testid="button-account-menu"
          >
            <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden="true" />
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
              <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{ROLE_NAME[role]}</span>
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
    </div>
  );
}

export default function Navbar() {
  const location = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [partner, account, signOut] = usePartner();

  /**
   * Six labels plus the login button overflow a 768px bar, which is why the desktop strip
   * below is `lg:` and tablets get the sheet. Adding a seventh needs the same arithmetic done
   * again, not just another array entry.
   */
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Gym Demo", path: "/gym-demo" },
    { name: "Partnership", path: "/gym-partnership" },
    { name: "Franchise", path: "/franchise" },
    { name: "Specs", path: "/specs" },
    { name: "Advertise", path: "/advertise" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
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
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <span
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-primary cursor-pointer ${
                    location === link.path ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.name.toUpperCase()}
                </span>
              </Link>
            ))}
            {partner ? (
              <PartnerButton role={partner} account={account} onSignOut={() => void signOut()} />
            ) : (
              <Button
                asChild
                variant="default"
                className="bg-primary-fill text-primary-foreground hover:bg-primary-fill/90 font-bold cursor-pointer"
                data-testid="button-login"
              >
                <Link href="/login" rel="nofollow">
                  LOGIN
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Nav */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu" className="text-gray-700 pointer-coarse:h-11 pointer-coarse:w-11">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-white border-l border-gray-200 w-[300px]">
                <div className="flex flex-col gap-1 mt-10">
                  {navLinks.map((link) => (
                    <Link key={link.path} href={link.path}>
                      <span
                        className={`text-lg font-display tracking-wider transition-colors hover:text-primary cursor-pointer block py-2.5 ${
                          location === link.path ? "text-primary" : "text-muted-foreground"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name.toUpperCase()}
                      </span>
                    </Link>
                  ))}
                  <div className="mt-4 flex flex-col gap-1 border-t border-gray-200 pt-6">
                    {partner && (
                      <p className="mb-2 text-sm text-muted-foreground" data-testid="mobile-account">
                        <span className="font-semibold uppercase tracking-wide">{ROLE_NAME[partner]}</span>
                        {account?.name && <span className="mt-0.5 block truncate font-semibold text-foreground">{account.name}</span>}
                        {account?.email && <span className="block truncate">{account.email}</span>}
                      </p>
                    )}
                    <Link href={partner ? signedInHome(partner) : "/login"} rel="nofollow">
                      <span
                        className="text-lg font-display tracking-wider text-primary transition-colors hover:text-primary/80 cursor-pointer block py-2.5"
                        onClick={() => setIsOpen(false)}
                      >
                        {partner ? NAV_LABEL[partner] : "LOGIN"}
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
