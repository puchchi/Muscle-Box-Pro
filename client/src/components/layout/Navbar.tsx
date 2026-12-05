"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

/**
 * The marketing site's nav bar.
 *
 * It does not know whether anyone is signed in and must not try to find out: the session is an
 * `HttpOnly` cookie that script cannot read, and a probe here would cost a request on every
 * marketing page view. So the button always reads "LOGIN", and `/login` forwards an existing
 * session straight to its dashboard, which is what makes that correct. `nofollow` because
 * robots.txt disallows `/login` and this bar is on every indexable page.
 */
export default function Navbar() {
  const location = usePathname();
  const [isOpen, setIsOpen] = useState(false);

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
                  <div className="border-t border-gray-200 pt-6">
                    <Link href="/login" rel="nofollow">
                      <span
                        className="text-lg font-display tracking-wider text-primary transition-colors hover:text-primary/80 cursor-pointer block"
                        onClick={() => setIsOpen(false)}
                      >
                        LOGIN
                      </span>
                    </Link>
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
