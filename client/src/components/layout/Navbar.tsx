"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, LogOut, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { fetchFranchiseSession } from "@/lib/franchiseSession";
import { fetchGymSession } from "@/lib/gymSession";
import { signOutOfMachineConsole } from "@/lib/machineConsoleSignIn";
import { forgetPartner, partnerHint, type PartnerRole } from "@/lib/partnerHint";
import { signedInHome } from "@/pages/admin/machines/consolePaths";

/**
 * The marketing site's nav bar.
 *
 * The session is an `HttpOnly` cookie that script cannot read, and a probe on every marketing
 * page view would cost a request per visitor. So the bar reads a local hint left at sign-in
 * (`partnerHint`): with none it says "LOGIN"; with one it says "DASHBOARD" and checks the
 * session once in the background, dropping the hint if the server no longer knows it. `/login`
 * still forwards a live session to its dashboard. `nofollow` because robots.txt disallows `/login`
 * and this bar is on every indexable page.
 */
function usePartner(): [PartnerRole | null, () => void] {
  const [role, setRole] = useState<PartnerRole | null>(null);

  useEffect(() => {
    const hint = partnerHint();
    setRole(hint);
    if (!hint) return;
    let cancelled = false;
    (hint === "gym" ? fetchGymSession : fetchFranchiseSession)().then((session) => {
      if (cancelled || session) return;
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
  }

  return [role, signOut];
}

function PartnerButton({ role, onSignOut }: { role: PartnerRole; onSignOut: () => void }) {
  return (
    <div className="inline-flex items-stretch rounded-md bg-primary-fill text-primary-foreground" data-testid="partner-menu">
      <Button asChild variant="default" className="rounded-r-none bg-primary-fill font-bold text-primary-foreground hover:bg-primary-fill/90 cursor-pointer" data-testid="button-dashboard">
        <Link href={signedInHome(role)} rel="nofollow">
          DASHBOARD
        </Link>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="default"
            aria-label="Account menu"
            className="rounded-l-none border-l border-primary-foreground/25 bg-primary-fill px-2 text-primary-foreground hover:bg-primary-fill/90 cursor-pointer"
            data-testid="button-account-menu"
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40 p-1.5">
          <DropdownMenuItem onSelect={onSignOut} className="min-h-10 gap-2 cursor-pointer" data-testid="button-signout">
            <LogOut className="h-4 w-4" aria-hidden="true" />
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
  const [partner, signOut] = usePartner();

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
              <PartnerButton role={partner} onSignOut={() => void signOut()} />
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
                <Button variant="ghost" size="icon" className="text-gray-700">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-white border-l border-gray-200 w-[300px]">
                <div className="flex flex-col gap-6 mt-10">
                  {navLinks.map((link) => (
                    <Link key={link.path} href={link.path}>
                      <span
                        className={`text-lg font-display tracking-wider transition-colors hover:text-primary cursor-pointer block ${
                          location === link.path ? "text-primary" : "text-muted-foreground"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name.toUpperCase()}
                      </span>
                    </Link>
                  ))}
                  <div className="flex flex-col gap-4 border-t border-gray-200 pt-6">
                    <Link href={partner ? signedInHome(partner) : "/login"} rel="nofollow">
                      <span
                        className="text-lg font-display tracking-wider text-primary transition-colors hover:text-primary/80 cursor-pointer block"
                        onClick={() => setIsOpen(false)}
                      >
                        {partner ? "DASHBOARD" : "LOGIN"}
                      </span>
                    </Link>
                    {partner && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          void signOut();
                        }}
                        className="text-left text-lg font-display tracking-wider text-muted-foreground transition-colors hover:text-primary cursor-pointer"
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
