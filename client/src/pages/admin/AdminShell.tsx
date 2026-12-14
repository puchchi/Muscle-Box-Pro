"use client";

import { createContext, useContext, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Building2, CupSoda, FileText, Inbox, LayoutDashboard, Menu, MessageSquare, type LucideIcon } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { queryClient } from "@/lib/queryClient";
import { ADMIN_SESSION_QUERY_KEY, signOutAsAdmin, type AdminSession } from "@/lib/adminSession";
import { forgetVerifiedSession } from "./useAdminGuard";
import { BEARER_SESSION_ALLOWED, MBP_API_BASE_URL } from "@/lib/apiClient";
import { formatIstDateTime } from "./adminFormat";
import { CONSOLE_BASE } from "./machines/consolePaths";
import { Crumb, ShellLogo, ShellTopBar } from "./ShellTopBar";
import { useConsoleHost } from "./machines/consoleHost";

/**
 * The chrome every signed-in admin page sits in: who you are, where you can go, how to leave.
 *
 * One component rather than a copy per page, because sign-out has an ordering requirement that
 * is invisible if you get it wrong — see `handleSignOut` — and because the API host in the
 * footer is the first thing to check when the panel is mysteriously empty.
 *
 * `dark theme-console` is unconditional and belongs on this element specifically: nothing under
 * `admin/` renders in a portal, so every page, card and pill inherits from here. It is not a
 * preference and there is no light variant to fall back to — the whole tree was converted off
 * `bg-white` and `text-gray-700` onto the semantic tokens to make this work, so removing the
 * class leaves near-white cards under near-white text rather than the old light panel.
 */
type AdminHostValue = { register: (session: AdminSession) => void; hasChrome: boolean };

const AdminHostContext = createContext<AdminHostValue | null>(null);

export function AdminShell({ session, children }: { session: AdminSession; children: React.ReactNode }) {
  const host = useContext(AdminHostContext);
  if (host) return <InAdminHost register={host.register} session={session}>{children}</InAdminHost>;
  return <AdminFrame session={session}>{children}</AdminFrame>;
}

// Inside the layout that owns the chrome, a page only says who is signed in and renders its content.
function InAdminHost({ register, session, children }: { register: AdminHostValue["register"]; session: AdminSession; children: React.ReactNode }) {
  useLayoutEffect(() => register(session), [register, session]);
  return <>{children}</>;
}

// The sidebar and top bar live in the layout, so moving between admin pages swaps only the content beside them.
export function AdminHost({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [register] = useState(() => setSession);
  return (
    <AdminHostContext.Provider value={{ register, hasChrome: session !== null }}>
      <AdminFrame session={session}>{children}</AdminFrame>
    </AdminHostContext.Provider>
  );
}

function AdminFrame({ session, children }: { session: AdminSession | null; children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const handleSignOut = useAdminSignOut();
  const [menuOpen, setMenuOpen] = useState(false);
  const current = SECTIONS.find((section) => isActive(section, pathname));

  const links = (onNavigate?: () => void) => (
    <>
      {SECTIONS.map(({ href, label, testId, icon, exact, also }) => (
        <NavLink key={href} href={href} pathname={pathname} testId={testId} icon={icon} exact={exact} also={also} onNavigate={onNavigate}>
          {label}
        </NavLink>
      ))}
      <div className="my-2 border-t border-border" aria-hidden />
      <NavLink href={CONSOLE_BASE.admin} pathname={pathname} testId="link-machines" icon={CupSoda} onNavigate={onNavigate}>
        Machine console
      </NavLink>
    </>
  );

  const menuButton = (
    <>
      <button
        type="button"
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="grid h-11 w-11 flex-shrink-0 cursor-pointer place-items-center rounded-xl text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        data-testid="button-open-menu"
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>
      <Link href="/" className="inline-flex min-h-11 items-center" data-testid="link-site-home-mobile">
        <ShellLogo />
      </Link>
    </>
  );

  return (
    <div className={session ? "dark theme-console min-h-screen bg-background text-foreground lg:flex" : "contents"}>
      {session && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary-fill focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>
      )}
      {session && (
        <aside className="hidden border-r border-border bg-card lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col">
          <div className="flex h-16 flex-shrink-0 items-center border-b border-border px-5">
            <Link
              href="/"
              className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-testid="link-site-home"
            >
              <ShellLogo />
            </Link>
          </div>

          <nav aria-label="Admin" className="flex flex-1 flex-col gap-1 px-3 py-4">
            {links()}
          </nav>

          <div className="hidden border-t border-border px-5 py-4 lg:block" data-testid="shell-session">
            <p className="truncate text-sm font-semibold text-foreground" data-testid="shell-admin">
              {session.displayName}
            </p>
            <p className="truncate text-xs text-muted-foreground" data-testid="admin-email">
              {session.email}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              <span className="capitalize" data-testid="admin-role">
                {session.role}
              </span>
              {" · Session ends "}
              <span className="tabular-nums" data-testid="admin-expires">
                {session.expiresAt ? formatIstDateTime(session.expiresAt) : "Unknown"}
              </span>
            </p>
          </div>
        </aside>
      )}

      <div className={session ? "min-w-0 flex-1" : "contents"}>
        {session && (
          <ShellTopBar
            onSignOut={handleSignOut}
            leading={menuButton}
            crumb={current && <Crumb group="Admin" label={current.label} href="/admin" />}
          />
        )}
        <main
          id="main-content"
          tabIndex={-1}
          className={session ? "mx-auto max-w-7xl px-4 py-6 focus:outline-none sm:px-6 lg:px-8 lg:py-8" : "contents"}
        >
          {children}
        </main>
        {session && (
          <footer className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
            {/*
              Not a leak — the origin is in the JS bundle either way. It is here because pointing a
              build at the wrong stage is the most common way for all of this to be mysteriously
              broken, and the two candidate sandbox gateways in `mbp-backend` differ by six
              characters.
            */}
            <p className="text-xs text-muted-foreground" data-testid="admin-api-host">
              API: {MBP_API_BASE_URL}
              {BEARER_SESSION_ALLOWED && " · non-production host, bearer session in use"}
            </p>
          </footer>
        )}
      </div>

      {session && (
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetContent side="left" className="dark theme-console flex w-4/5 max-w-xs flex-col gap-0 border-border bg-card p-0 text-foreground">
            <SheetHeader className="px-5 py-5 pr-16 text-left">
              <SheetTitle className="font-display text-sm font-black uppercase tracking-tight text-foreground">MBP admin</SheetTitle>
              <SheetDescription className="truncate text-xs text-muted-foreground">{session.email}</SheetDescription>
              <p className="truncate pt-1 text-sm font-medium text-foreground">{session.displayName}</p>
            </SheetHeader>
            <nav aria-label="Admin menu" className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 pb-3">
              {links(() => setMenuOpen(false))}
            </nav>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}

type Section = { href: string; label: string; testId: string; icon: LucideIcon; exact?: boolean; also?: readonly string[] };

const isActive = ({ href, exact, also }: Pick<Section, "href" | "exact" | "also">, pathname: string) =>
  (exact ? pathname === href : pathname.startsWith(href)) || (also ?? []).some((prefix) => pathname.startsWith(prefix));

const SECTIONS: ReadonlyArray<Section> = [
  { href: "/admin", label: "Overview", testId: "link-overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/partners", label: "Partners", testId: "link-partners", icon: Building2, also: ["/admin/gyms", "/admin/franchises"] },
  { href: "/admin/inbox", label: "Inbox", testId: "link-inbox", icon: Inbox },
  { href: "/admin/leads", label: "Enquiries", testId: "link-leads", icon: MessageSquare },
  { href: "/admin/documents", label: "Documents", testId: "link-documents", icon: FileText },
];

export function useAdminSignOut() {
  const router = useRouter();

  return async function handleSignOut() {
    // The result is not checked, for the same reason the gym portal does not check its own:
    // only the server can expire an `HttpOnly` cookie, and an admin who has pressed this must
    // leave the screen whether or not the call landed.
    await signOutAsAdmin();
    forgetVerifiedSession();
    // `removeQueries` rather than `invalidateQueries`, and **all** admin queries rather than
    // just the session. Invalidating leaves one admin's gym list in the cache for whoever
    // signs in next while the refetch is in flight; scoping it to the session key alone would
    // leave the gym data behind entirely, which is the same leak with an extra step.
    queryClient.removeQueries({ queryKey: ADMIN_SESSION_QUERY_KEY });
    queryClient.removeQueries({ queryKey: ["admin"] });
    router.replace("/admin/login");
  };
}

/**
 * A nav link that knows whether it is the page you are on.
 *
 * `exact` exists because `/admin` is a prefix of every other admin route, so the prefix match that
 * keeps `Gyms` lit on a gym's detail page would keep `Overview` lit everywhere. `aria-current`
 * rather than colour alone: the highlight is the only thing distinguishing two links that otherwise
 * read identically, and colour is not an indicator a screen reader has.
 */
function NavLink({
  href,
  pathname,
  testId,
  icon: Icon,
  exact = false,
  also,
  onNavigate,
  children,
}: {
  href: string;
  pathname: string;
  testId: string;
  icon: LucideIcon;
  exact?: boolean;
  also?: readonly string[];
  onNavigate?: () => void;
  children: React.ReactNode;
}) {
  const active = isActive({ href, exact, also }, pathname);
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`relative flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11 ${
        active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
      }`}
      data-testid={testId}
    >
      {active && <span aria-hidden className="absolute inset-y-2 left-0 hidden w-0.5 rounded-full bg-primary lg:block" />}
      <Icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} aria-hidden />
      {children}
    </Link>
  );
}

function ContentSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8" aria-hidden>
      <div className="h-8 w-64 animate-pulse rounded-lg bg-secondary" />
      <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-secondary/60" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl border border-border bg-card" />
        ))}
      </div>
    </div>
  );
}

/** The shell's shape in skeleton, for every page while its guard is still asking. Inside a console layout the sidebar is already on screen, so only the content is drawn. */
export function AdminChecking() {
  const consoleHost = useConsoleHost();
  const adminHost = useContext(AdminHostContext);
  if (consoleHost?.hasChrome || adminHost?.hasChrome) {
    return (
      <div role="status" aria-busy="true">
        <span className="sr-only">Loading</span>
        <ContentSkeleton />
      </div>
    );
  }
  return (
    <div className="dark theme-console min-h-screen bg-background text-foreground lg:flex" role="status" aria-busy="true">
      <span className="sr-only">Loading</span>
      <aside className="hidden w-60 shrink-0 border-r border-border bg-card p-5 lg:block" aria-hidden>
        <div className="h-4 w-24 animate-pulse rounded bg-secondary" />
        <div className="mt-8 space-y-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-8 animate-pulse rounded-lg bg-secondary/60" />
          ))}
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="h-14 border-b border-border" aria-hidden />
        <ContentSkeleton />
      </div>
    </div>
  );
}
