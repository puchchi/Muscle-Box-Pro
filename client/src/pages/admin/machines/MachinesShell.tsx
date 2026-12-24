"use client";

import { currentViewAs } from "@/lib/viewAs";
import { hasOnboarding } from "@shared/admin/partnerTypes";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ContentSkeleton } from "../AdminShell";
import { ConsoleLink } from "./ConsoleLink";
import { AccountAvatar, Crumb, ShellLogo, ShellTopBar } from "../ShellTopBar";
import { consoleHref } from "./consolePaths";
import {
  ArrowLeft,
  BarChart3,
  BellRing,
  Boxes,
  Building2,
  ClipboardList,
  Container,
  CupSoda,
  FileText,
  IndianRupee,
  Inbox,
  LayoutDashboard,
  Menu,
  MessageSquare,
  MonitorPlay,
  Package,
  Percent,
  QrCode,
  RefreshCw,
  ScrollText,
  ShoppingBag,
  Smartphone,
  SlidersHorizontal,
  Sparkles,
  Ticket,
  UserCog,
  Users,
  Volume2,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { apiBaseUrl } from "@/lib/apiClient";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ROLE_LABEL, adminViewer, roleLabelOf, roleTitleOf, type MachineViewer, type Permission, type ViewerRole } from "@shared/admin/viewerSchema";
import { useNewFeedbackCount } from "./newFeedbackCount";
import { ConsoleHostContext, useConsoleHost, type ConsoleHostValue, type HostRegistration } from "./consoleHost";
import { useMachineSignOut, ViewerProvider } from "./viewer";

type NavItem = { href: string; label: string; id: string; icon: LucideIcon; needs?: Permission | Permission[]; shop?: true; ops?: true };

export type PortalSection = "overview" | "record" | "account" | "partners" | "inbox" | "leads" | "documents";

const PORTAL_GROUPS: Partial<Record<ViewerRole, { label: string; items: ReadonlyArray<NavItem & { id: PortalSection }> }>> = {
  admin: {
    label: "Business",
    items: [
      { href: "/admin", label: "Overview", id: "overview", icon: LayoutDashboard },
      { href: "/admin/partners", label: "Partners", id: "partners", icon: Building2 },
      { href: "/admin/inbox", label: "Inbox", id: "inbox", icon: Inbox },
      { href: "/admin/leads", label: "Enquiries", id: "leads", icon: MessageSquare },
      { href: "/admin/documents", label: "Documents", id: "documents", icon: FileText },
    ],
  },
  franchise: {
    label: "Your franchise",
    items: [
      { href: "/franchise/dashboard", label: "Overview", id: "overview", icon: LayoutDashboard },
      { href: "/franchise/dashboard/record", label: "Your record", id: "record", icon: FileText },
    ],
  },
};

export const homeFor = (role: ViewerRole) => PORTAL_GROUPS[role]?.items[0].href ?? consoleHref(role);

const GROUPS = [
  {
    label: "Fleet",
    items: [
      { href: "/", label: "Machines", id: "machines", icon: CupSoda, needs: "machines.list.view" },
      { href: "/statistics", label: "Reports", id: "statistics", icon: BarChart3, needs: "stats.view" },
      { href: "/logs", label: "Machine logs", id: "logs", icon: ScrollText, needs: ["logs.equipment.view", "logs.operations.view"] },
      { href: "/alerts", label: "Alerts", id: "alerts", icon: BellRing, needs: "alerts.view", ops: true },
      { href: "/sync", label: "Live on machines", id: "sync", icon: RefreshCw, needs: "dataSync.view", ops: true },
      { href: "/device-settings", label: "Machine settings", id: "deviceSettings", icon: SlidersHorizontal, needs: "deviceSettings.view", ops: true },
      { href: "/operators", label: "Operators", id: "operators", icon: UserCog, needs: "operators.view" },
      { href: "/apps", label: "App updates", id: "apps", icon: Smartphone, needs: "apps.view" },
    ],
  },
  {
    label: "Sales",
    items: [
      { href: "/orders", label: "Machine orders", id: "orders", icon: ClipboardList, needs: "orders.view" },
      { href: "/shop-orders", label: "Website orders", id: "shopOrders", icon: ShoppingBag, needs: "shopOrders.view", shop: true },
      { href: "/customers", label: "Website customers", id: "customers", icon: Users, needs: "customers.view", shop: true },
      { href: "/redeem-codes", label: "Redeem codes", id: "redeemCodes", icon: Ticket, needs: "redeemCodes.view" },
      { href: "/feedback", label: "Customer feedback", id: "feedback", icon: MessageSquare, needs: "feedback.view" },
    ],
  },
  {
    label: "Inventory",
    items: [
      { href: "/inventory", label: "Stock", id: "inventory", icon: Warehouse, needs: "inventory.view" },
      { href: "/inventory/costs", label: "Drink costs", id: "costs", icon: IndianRupee, needs: "inventory.view" },
      { href: "/assets", label: "Machine assets", id: "assets", icon: Container, needs: "assets.view" },
    ],
  },
  {
    label: "Menu",
    items: [
      { href: "/goods", label: "Drinks", id: "goods", icon: Package, needs: "goodsLibrary.view" },
      { href: "/materials", label: "Ingredients", id: "materials", icon: Boxes, needs: "materials.view" },
      { href: "/discounts", label: "Discounts", id: "discounts", icon: Percent, needs: "discounts.view" },
      { href: "/new-products", label: "New badges", id: "newProducts", icon: Sparkles, needs: "newProducts.view" },
    ],
  },
  {
    label: "On screen",
    items: [
      { href: "/ads", label: "Ads", id: "ads", icon: MonitorPlay, needs: "ads.view" },
      { href: "/voices", label: "Voice prompts", id: "voices", icon: Volume2, needs: "voiceDefaults.view" },
      { href: "/qr", label: "QR and logo", id: "qr", icon: QrCode, needs: "qr.view" },
    ],
  },
] as const satisfies ReadonlyArray<{ label: string; items: ReadonlyArray<NavItem> }>;

function ShellBrand({ role }: { role: ViewerRole }) {
  const label = role === "admin" ? null : ROLE_LABEL[role];
  return (
    <>
      <ShellLogo />
      {label && (
        <>
          <span aria-hidden="true" className="h-5 w-px bg-border" />
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground" data-testid="shell-brand-role">
            {label}
          </span>
        </>
      )}
    </>
  );
}

const shopConfigured = apiBaseUrl("shopAdmin") !== null;
const opsConfigured = apiBaseUrl("machineOps") !== null;

const allows = (viewer: MachineViewer, needs: NavItem["needs"]) =>
  needs === undefined || (Array.isArray(needs) ? needs : [needs]).some((p) => viewer.can.has(p));

// Those pages sit outside the console, so a view-as session leaves them out rather than send the admin to a sign-in.
const visibleGroups = (viewer: MachineViewer) => [
  ...(PORTAL_GROUPS[viewer.role] && !currentViewAs() ? [PORTAL_GROUPS[viewer.role]!] : []),
  ...GROUPS.map((g) => ({
    label: g.label,
    items: (g.items as ReadonlyArray<NavItem>)
      .filter((s) => (!s.shop || shopConfigured) && (!s.ops || opsConfigured) && allows(viewer, s.needs))
      .map((s) => ({ ...s, href: consoleHref(viewer.role, s.href) })),
  })).filter((g) => g.items.length > 0),
];

const ALL_ITEMS: ReadonlyArray<NavItem> = GROUPS.flatMap((g) => g.items as ReadonlyArray<NavItem>);

const BACK_LINK: Record<ViewerRole, { href: string; label: string } | null> = {
  admin: null,
  franchise: null,
  partner: { href: "/partner/dashboard", label: "Back to your dashboard" },
  operator: null,
};

export type MachineSection = (typeof GROUPS)[number]["items"][number]["id"];

export function NoAccess() {
  return (
    <div className="rounded-xl border border-border bg-card px-5 py-8 text-center" data-testid="machines-no-access">
      <p className="font-semibold text-foreground">You don&apos;t have access to this page.</p>
      <p className="mt-1 text-sm text-muted-foreground">
        <ConsoleLink href="/" className="text-primary hover:underline">
          Go to your machines
        </ConsoleLink>
      </p>
    </div>
  );
}

type ShellProps = {
  session: MachineViewer;
  section: MachineSection | PortalSection;
  needs?: NavItem["needs"];
  onSignOut?: () => void;
  sessionNote?: string;
  children: React.ReactNode;
};

type ShellFrameProps = ShellProps & { bare?: boolean; gate?: boolean };

const canOpen = (session: MachineViewer, section: ShellProps["section"], needs: NavItem["needs"]) => {
  const current = ALL_ITEMS.find((item) => item.id === section);
  return (!current || allows(session, current.needs)) && (!needs || allows(session, needs));
};

export function MachinesShell(props: ShellProps) {
  const host = useConsoleHost();
  if (host) return <InHost register={host.register} {...props} />;
  return (
    <ViewerProvider value={props.session}>
      <Shell {...props} />
    </ViewerProvider>
  );
}

// Inside a layout that owns the chrome, a page only says which section it is and renders its content.
function InHost({ register, session, section, needs, onSignOut, sessionNote, children }: ShellProps & { register: ConsoleHostValue["register"] }) {
  useLayoutEffect(() => register({ session, section, onSignOut, sessionNote }), [register, session, section, onSignOut, sessionNote]);
  return <ViewerProvider value={session}>{canOpen(session, section, needs) ? children : <NoAccess />}</ViewerProvider>;
}

const BARE_VIEWER = adminViewer("", "");

// The sidebar and top bar live in the layout, so moving between console pages swaps only the content beside them.
export function ConsoleHost({ children }: { children: React.ReactNode }) {
  const [registration, setRegistration] = useState<HostRegistration | null>(null);
  const [host] = useState<Pick<ConsoleHostValue, "register">>({ register: setRegistration });
  const value = { register: host.register, hasChrome: registration !== null };
  return (
    <ConsoleHostContext.Provider value={value}>
      <ViewerProvider value={registration?.session ?? BARE_VIEWER}>
        <Shell
          session={registration?.session ?? BARE_VIEWER}
          section={(registration?.section ?? "machines") as ShellProps["section"]}
          onSignOut={registration?.onSignOut}
          sessionNote={registration?.sessionNote}
          bare={registration === null}
          gate={false}
        >
          {children}
        </Shell>
      </ViewerProvider>
    </ConsoleHostContext.Provider>
  );
}

type VisibleGroup = ReturnType<typeof visibleGroups>[number];

function NavGroups({
  groups,
  section,
  newFeedback,
  onNavigate,
  onLeave,
  roomy = false,
}: {
  groups: VisibleGroup[];
  section: MachineSection | PortalSection;
  newFeedback: number;
  onNavigate?: () => void;
  onLeave: (href: string) => void;
  roomy?: boolean;
}) {
  return (
    <>
      {groups.map((group, i) => (
        <div key={group.label} role="group" aria-label={group.label} className="flex flex-col gap-0.5" data-testid={`machines-nav-group-${i}`}>
          <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground" aria-hidden>
            {group.label}
          </p>
          {group.items.map(({ href, label, id, icon: Icon }) => {
            const active = id === section;
            return (
              <Link
                key={id}
                href={href}
                onClick={onNavigate}
                onNavigate={() => onLeave(href)}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  roomy ? "min-h-11" : "py-1.5 pointer-coarse:min-h-11"
                } ${active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"}`}
                data-testid={`machines-tab-${id}`}
              >
                {active && <span aria-hidden className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary" />}
                <Icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} aria-hidden />
                {label}
                {id === "feedback" && newFeedback > 0 && (
                  <span
                    className="relative ml-auto rounded-full bg-primary px-1.5 text-xs font-semibold leading-5 tabular-nums text-primary-foreground"
                    data-testid="badge-new-feedback"
                  >
                    {newFeedback}
                    <span className="sr-only"> new</span>
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      ))}
    </>
  );
}

function BackLink({ back, className = "" }: { back: { href: string; label: string }; className?: string }) {
  return (
    <Link
      href={back.href}
      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary/50 hover:text-foreground pointer-coarse:min-h-11 ${className}`}
      data-testid="link-back-to-admin"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
      {back.label}
    </Link>
  );
}

function Shell({ session, section, needs, onSignOut, sessionNote, bare = false, gate = true, children }: ShellFrameProps) {
  const consoleSignOut = useMachineSignOut();
  const handleSignOut = onSignOut ?? consoleSignOut;
  const newFeedback = useNewFeedbackCount(!bare && session.can.has("feedback.view"));
  const groups = visibleGroups(session);
  const allowed = !gate || canOpen(session, section, needs);
  const viewing = currentViewAs();
  const hasPortal = session.role === "partner" && (session.partnerType === null || session.partnerType === "gym");
  const back = viewing
    ? hasPortal
      ? { href: `/admin/partners/${encodeURIComponent(viewing.partnerId)}/view/portal`, label: "Back to the portal" }
      : null
    : session.role === "partner" && session.partnerType && !hasOnboarding(session.partnerType)
      ? null
      : BACK_LINK[session.role];
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  // Shows the skeleton from the click itself; the route's loading.tsx only appears once the server answers.
  const [leaving, setLeaving] = useState<string | null>(null);
  if (leaving !== null && leaving !== pathname) setLeaving(null);
  const leave = (href: string) => {
    if (href !== pathname) setLeaving(pathname);
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const crumbGroup = groups.find((g) => g.items.some((item) => item.id === section));
  const crumbItem = crumbGroup?.items.find((item) => item.id === section);
  const roleLabel = session.role === "admin" ? null : roleTitleOf(session);
  const consoleLabel = session.role === "admin" ? "Admin dashboard" : `${roleLabelOf(session)} console`;

  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active || nav.scrollHeight <= nav.clientHeight) return;
    nav.scrollTop = active.offsetTop - (nav.clientHeight - active.offsetHeight) / 2;
  }, [section]);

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
      <Link href="/" className="inline-flex min-h-11 items-center gap-3" data-testid="link-site-home">
        <ShellBrand role={session.role} />
      </Link>
    </>
  );

  return (
    <div className={bare ? "contents" : "dark theme-console min-h-screen bg-background text-foreground lg:flex"}>
      {!bare && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary-fill focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>
      )}
      {!bare && (
        <aside className="hidden border-r border-border bg-card lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col">
          <div className="flex h-16 flex-shrink-0 items-center border-b border-border px-5">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              data-testid="link-site-home"
            >
              <ShellBrand role={session.role} />
            </Link>
          </div>

          <nav ref={navRef} aria-label="Machine console" className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 py-4">
            <NavGroups groups={groups} section={section} newFeedback={newFeedback} onLeave={leave} />
          </nav>

          {back && (
            <div className="border-t border-border px-3 py-4">
              <BackLink back={back} />
            </div>
          )}
        </aside>
      )}

      <div className={bare ? "contents" : "min-w-0 flex-1"}>
        {!bare && (
          <ShellTopBar
            onSignOut={handleSignOut}
            name={session.name}
            role={roleLabel}
            nameTestId="shell-admin"
            leading={menuButton}
            current={session.role === "partner" || session.role === "franchise" ? session.role : undefined}
            accountMenu={{ email: session.email, note: sessionNote, accountHref: session.role === "partner" && !viewing ? consoleHref("partner", "/account") : undefined }}
            crumb={
              section === "account" ? (
                <Crumb group="Your account" label="Details" />
              ) : (
                crumbGroup && crumbItem && <Crumb group={crumbGroup.label} label={crumbItem.label} href={crumbGroup.items[0]?.href} />
              )
            }
          />
        )}
        <main
          id="main-content"
          tabIndex={-1}
          className={bare ? "contents" : "focus:outline-none mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8"}
        >
          {leaving !== null && (
            <div role="status" aria-busy="true" data-testid="page-loading">
              <span className="sr-only">Loading</span>
              <ContentSkeleton />
            </div>
          )}
          <div className={leaving !== null ? "hidden" : "contents"}>{allowed ? children : <NoAccess />}</div>
        </main>
      </div>

      {!bare && (
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetContent side="left" className="dark theme-console flex w-4/5 max-w-xs flex-col gap-0 border-border bg-card p-0 text-foreground">
            <SheetHeader className="px-5 py-5 pr-16 text-left">
              <SheetTitle className="font-display text-sm font-black uppercase tracking-tight text-foreground">{session.role === "admin" ? "MBP admin" : "MBP machines"}</SheetTitle>
              <SheetDescription className="text-xs text-muted-foreground">{consoleLabel}</SheetDescription>
              <p className="flex items-center gap-2 pt-2 text-sm font-medium text-foreground" data-testid="drawer-account">
                <AccountAvatar name={session.name} />
                <span className="min-w-0 truncate">{session.name}</span>
              </p>
            </SheetHeader>
            <nav aria-label="Machine console menu" className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 pb-3">
              <NavGroups groups={groups} section={section} newFeedback={newFeedback} onLeave={leave} roomy onNavigate={() => setMenuOpen(false)} />
            </nav>
            {back && (
              <div className="border-t border-border px-3 py-3">
                <BackLink back={back} />
              </div>
            )}
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}
