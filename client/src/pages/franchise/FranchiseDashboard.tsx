"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  AlertTriangle,
  BadgeCheck,
  ChevronDown,
  Clock,
  CupSoda,
  Cpu,
  FileCheck,
  IndianRupee,
  Info,
  Landmark,
  MapPin,
  Percent,
  RefreshCw,
  ScrollText,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FRANCHISE_PORTAL_QUERY_KEY,
  FranchisePortalRequestError,
  fetchFranchisePortalSnapshot,
} from "@/lib/franchisePortalApi";
import { fetchMachineSummary, fetchSalesStats, fetchViewer } from "@/lib/adminMachineApi";
import {
  FRANCHISE_SESSION_QUERY_KEY,
  fetchFranchiseSession,
  type FranchiseSession,
} from "@/lib/franchiseSession";
import { signOutOfMachineConsole } from "@/lib/machineConsoleSignIn";
import { queryClient } from "@/lib/queryClient";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { istToday } from "../admin/machines/statsRules";
import { formatInr } from "@shared/partnership/summary";
import type { MachineSummary, SalesStats } from "@shared/admin/machinesSchema";
import { formatAgreementDate } from "@shared/onboarding/agreementFields";
import { franchiseTier } from "@shared/franchise/program";
import type { FranchisePortalSnapshot, UnbuiltSection } from "@shared/franchise/portal";
import type {
  EsignSignType,
  FranchiseDocumentType,
  FranchiseOnboardingStatus,
  FranchisePayment,
} from "@shared/franchise/onboarding/types";
import { Card, Row, RowGroup, type CardProps } from "../gym/portalCards";
import { DailySalesChart } from "./DailySalesChart";
import { AdminChecking } from "../admin/AdminShell";
import { MachinesShell, type PortalSection } from "../admin/machines/MachinesShell";
import { MachinesHeader } from "../admin/machines/MachinesUi";
import { consoleHref } from "../admin/machines/consolePaths";
import { forgetVerifiedViewer, rememberVerifiedViewer } from "../admin/machines/viewer";
import { formatIstDate, formatIstDateTime } from "../gym/istDates";

/**
 * What a franchisee sees after signing in.
 *
 * It renders inside the machine console's `MachinesShell`, so the franchise's own pages and its
 * machines share one sidebar and one Sign out. The figures request is `enabled` only once the
 * console guard has a franchise viewer, and every failure renders **inside** the shell so Sign
 * out is always reachable.
 *
 * ## What is on this page, and what is not
 *
 * The program document lists eighteen things a franchisee should see and ten of them wait on a
 * settlement pipeline that does not exist. `shared/franchise/portal.ts` types those as
 * `UnbuiltSection` and this page renders them as one panel that says so, because **absent is
 * not zero**: a card reading ₹0 payouts is a claim about the world, and the wrong one.
 *
 * What is here is the record itself, which is answerable today and is the reason someone signs
 * in: the terms that bind, the territory that was granted, the instalments as claimed and as
 * confirmed, and the executed agreement.
 *
 * ## Two pages, not one
 *
 * Overview and Your record are separate routes in the sidebar. A trading franchise's Overview is
 * its sales and machines; before that, or when the console can't be read, it is the money it has
 * sent us. Everything that stops changing once signed lives on Your record.
 *
 * **The protein share is never presented as a margin.** `program.ts` says of the 100% figure
 * that it "is a capital recovery mechanism, not a margin, and the page must not present it as a
 * permanent share." So it is a row inside the terms card with the after-recovery figure beside
 * it, and not one of the four numerals at the top of the page.
 */

/**
 * Is this failure "sign in again", or "we are broken"?
 *
 * The two get completely different screens, and the code is the only way to tell them apart.
 *
 * **A dead session arrives as `invalid_handle`, which is not the code the server sent.**
 * `requireFranchiseSession` throws `unauthenticated()`, whose code is `invalid_token` — the
 * gym flow's spelling, because it is the shared constructor. That string is not in
 * `franchiseApiRequest`'s allowlist, so the transport falls back to mapping the status, and
 * `franchiseCodeForStatus(401)` is `invalid_handle`. Checking for `invalid_token` here would
 * therefore never match, and the franchisee would sit on the amber panel pressing Try again
 * over an expired cookie.
 *
 * `network` must not be on this list: a dropped connection would then sign someone out of a
 * session that is perfectly alive.
 */
function isSessionGone(error: unknown): boolean {
  if (!(error instanceof FranchisePortalRequestError)) return false;
  return (
    error.code === "invalid_handle" ||
    error.code === "expired_handle" ||
    error.code === "revoked_handle"
  );
}

/**
 * The seventeen rungs in the second person.
 *
 * Not `FRANCHISE_STATUS_LABEL` from `pages/admin/`: that one is written for us reading a queue
 * ("Under review with us", "Instalment claimed"), and it would also pull the admin formatting
 * module into this route's bundle.
 *
 * Only the last three are reachable by anyone who can sign in, since the login is created at
 * the end of the application. The rest are here because the record is exhaustive and a status
 * we did not expect must still render as words rather than as `undefined`.
 */
const STATUS_LABEL: Record<FranchiseOnboardingStatus, string> = {
  invited: "Invited",
  opened: "Application open",
  details_submitted: "Details submitted",
  territory_submitted: "Territory proposed",
  kyc_submitted: "Documents submitted",
  under_review: "With us for review",
  approved: "Approved",
  on_hold: "On hold",
  declined: "Not proceeding",
  franchise_ack: "Terms acknowledged",
  operations_submitted: "Operations submitted",
  termsheet_viewed: "Agreement viewed",
  esign_requested: "Out for signature",
  signed: "Agreement signed",
  payment_claimed: "Transfer reported",
  payment_verified: "First instalment confirmed",
  active: "Active franchise",
};

/** The dot beside that label. Colour is never the only carrier: the words are next to it. */
const STATUS_TONE: Record<FranchiseOnboardingStatus, string> = {
  invited: "bg-muted-foreground",
  opened: "bg-muted-foreground",
  details_submitted: "bg-muted-foreground",
  territory_submitted: "bg-muted-foreground",
  kyc_submitted: "bg-amber-400",
  under_review: "bg-amber-400",
  approved: "bg-emerald-400",
  on_hold: "bg-amber-400",
  declined: "bg-rose-400",
  franchise_ack: "bg-muted-foreground",
  operations_submitted: "bg-muted-foreground",
  termsheet_viewed: "bg-muted-foreground",
  esign_requested: "bg-amber-400",
  signed: "bg-emerald-400",
  payment_claimed: "bg-amber-400",
  payment_verified: "bg-emerald-400",
  active: "bg-emerald-400",
};

const DOC_LABEL: Record<FranchiseDocumentType, string> = {
  pan_card: "PAN card",
  entity_proof: "Entity proof",
  address_proof: "Address proof",
  signatory_id: "Signatory's photo ID",
  payment_proof: "Transfer proof",
};

/** In a franchisee's words, not the provider's. Nothing here names Leegality or a certificate store. */
const SIGN_TYPE_LABEL: Record<EsignSignType, string> = {
  aadhaar: "Aadhaar, with an OTP",
  electronic: "Electronically",
  dsc: "With a digital signature certificate",
};

const LOGISTICS_LABEL: Record<"own_vehicle" | "contracted" | "undecided", string> = {
  own_vehicle: "Your own vehicle",
  contracted: "A contracted carrier",
  undecided: "Not decided yet",
};

/**
 * The nine sections that wait on the settlement pipeline, in the order the program lists them.
 *
 * Written out against the snapshot rather than as a list of key names, so each entry is typed as
 * the section it names. A list of keys would need a cast at the point of reading, and the cast
 * would keep compiling on the day one of these stops being an `UnbuiltSection`.
 */
function unbuiltSections(
  snapshot: FranchisePortalSnapshot,
): { label: string; section: UnbuiltSection }[] {
  return [
    { label: "Sales across your territory", section: snapshot.sales },
    { label: "Protein and cup consumption", section: snapshot.consumption },
    { label: "Operating costs", section: snapshot.costs },
    { label: "Advertising income", section: snapshot.advertising },
    { label: "Distributable profit", section: snapshot.profit },
    { label: "Payouts to you", section: snapshot.payouts },
    { label: "Capital recovered so far", section: snapshot.capitalRecoveryProgress },
    { label: "Monthly statements", section: snapshot.statements },
    { label: "Alerts", section: snapshot.alerts },
  ];
}

export default function FranchiseDashboard({ view = "overview" }: { view?: PortalSection }) {
  const router = useRouter();

  const { data: session, isPending: isCheckingSession } = useQuery({
    queryKey: FRANCHISE_SESSION_QUERY_KEY,
    queryFn: fetchFranchiseSession,
  });
  const signedOut = !isCheckingSession && !session;

  // The portal does not need the console: production has no /me yet, and /me refuses a
  // franchise that is not active, which the portal still lets in.
  const { data: consoleViewer } = useQuery({
    queryKey: FRANCHISE_CONSOLE_VIEWER_QUERY_KEY,
    queryFn: fetchConsoleViewer,
    enabled: session != null,
    retry: false,
  });

  const {
    data: snapshot,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: FRANCHISE_PORTAL_QUERY_KEY,
    queryFn: fetchFranchisePortalSnapshot,
    enabled: session != null,
    // A rejected session is not transient, so retrying it only delays the redirect below by a
    // few seconds of backoff while a franchisee reads the wrong explanation.
    retry: (attempt, err) => !isSessionGone(err) && attempt < 2,
  });

  useEffect(() => {
    if (consoleViewer) rememberVerifiedViewer(consoleViewer);
  }, [consoleViewer]);

  const sessionGone = isError && isSessionGone(error);
  useEffect(() => {
    if (signedOut || sessionGone) router.replace("/login");
  }, [signedOut, sessionGone, router]);

  async function handleSignOut() {
    await signOutOfMachineConsole("franchise");
    forgetVerifiedViewer();
    queryClient.removeQueries();
    router.replace("/login");
  }

  if (!session || sessionGone) return <AdminChecking />;

  const viewer = consoleViewer ?? portalOnlyViewer(session);

  return (
    <MachinesShell session={viewer} section={view} onSignOut={handleSignOut}>
      {isPending ? (
        <PortalLoading />
      ) : isError || !snapshot ? (
        <PortalError error={error} onRetry={() => refetch()} isRetrying={isFetching} />
      ) : (
        <PortalContent snapshot={snapshot} view={view} />
      )}
    </MachinesShell>
  );
}

const FRANCHISE_CONSOLE_VIEWER_QUERY_KEY = ["franchise", "console-viewer"] as const;

async function fetchConsoleViewer(): Promise<MachineViewer | null> {
  const me = await fetchViewer();
  return me.ok && me.data.role === "franchise" ? me.data : null;
}

function portalOnlyViewer(session: FranchiseSession): MachineViewer {
  return {
    role: "franchise",
    name: session.franchiseDisplayName || session.email,
    email: session.email,
    operatorId: null,
    franchiseId: session.franchiseId,
    partnerId: null,
    partnerType: null,
    partnerName: null,
    can: new Set(),
  };
}

const FRANCHISE_FLEET_QUERY_KEY = ["franchise", "fleet-summary"] as const;
const FRANCHISE_SALES_QUERY_KEY = ["franchise", "sales-this-month"] as const;

const SALES_LABEL = "Sales across your territory";

async function fetchSalesThisMonth(): Promise<SalesStats | null> {
  const today = istToday(Date.now());
  const result = await fetchSalesStats({ period: "day", from: `${today.slice(0, 8)}01`, to: today });
  if (!result.ok) throw new Error(result.error.message);
  return result.data;
}

function LoadFailed({ what, onRetry, testId }: { what: string; onRetry: () => void; testId: string }) {
  return (
    <div className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] p-5" role="alert" data-testid={testId}>
      <p className="flex items-center gap-2.5 text-sm font-bold text-amber-100">
        <AlertTriangle className="h-4 w-4 flex-shrink-0 text-amber-400" aria-hidden="true" />
        We couldn&apos;t load your {what}
      </p>
      <Button
        type="button"
        variant="ghost"
        onClick={onRetry}
        className="mt-4 h-10 cursor-pointer rounded-xl border-amber-400/30 bg-amber-400/10 px-5 text-sm font-semibold text-amber-100 hover:bg-amber-400/20"
        data-testid={`${testId}-retry`}
      >
        Try again
      </Button>
    </div>
  );
}

export function SalesPanel({ sales, machines }: { sales: SalesStats; machines?: ReactNode }) {
  const todays = sales.rows.filter((row) => row.period === sales.to);
  const byDrink = new Map<string, number>();
  for (const row of sales.rows) byDrink.set(row.goodsName, (byDrink.get(row.goodsName) ?? 0) + row.drinks);
  const [bestName, bestDrinks] = [...byDrink].sort((a, b) => b[1] - a[1])[0] ?? [null, 0];
  const since = formatIstDate(`${sales.from}T00:00:00+05:30`);
  return (
    <section data-testid="sales-panel" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={IndianRupee}
          label="Sales this month"
          testId="metric-sales-month"
          href={consoleHref("franchise", "/statistics")}
          accent
        >
          <Figure
            value={formatInr(sales.totals.amountInr)}
            caption={`${drinks(sales.totals.drinks)} since ${since}, across your machines`}
          />
        </MetricCard>
        <MetricCard icon={Clock} label="Sales today" testId="metric-sales-today">
          <Figure
            value={formatInr(todays.reduce((sum, row) => sum + row.amountInr, 0))}
            caption={drinks(todays.reduce((sum, row) => sum + row.drinks, 0))}
          />
        </MetricCard>
        {machines}
        <MetricCard icon={CupSoda} label="Best seller this month" testId="metric-best-seller">
          <Figure
            value={bestName ?? "No sales yet"}
            caption={bestName ? drinks(bestDrinks) : "The first drink sold shows here"}
            muted={!bestName}
            words
          />
        </MetricCard>
    </section>
  );
}

function drinks(n: number): string {
  return `${count(n)} ${n === 1 ? "drink" : "drinks"} sold`;
}

export function MachinesMetric({ allocation, fleet }: { allocation: number; fleet: MachineSummary | null }) {
  if (!fleet) {
    return (
      <MetricCard icon={Cpu} label="Machines allocated" testId="metric-machines">
        <Figure value={count(allocation)} caption="Under your terms. Deployment is planned with you." />
      </MetricCard>
    );
  }
  const attention = [
    fleet.offline > 0 && `${count(fleet.offline)} offline`,
    fleet.faulty > 0 && `${count(fleet.faulty)} faulty`,
    fleet.lowStock > 0 && `${count(fleet.lowStock)} low on stock`,
  ].filter(Boolean);
  const status = attention.length > 0 ? attention.join(" · ") : fleet.machines === 0 ? "None placed yet" : `All ${count(fleet.machines)} online`;
  const caption = fleet.machines < allocation ? `${status} · agreement has ${count(allocation)}` : status;
  return (
    <MetricCard icon={Cpu} label="Your machines" testId="metric-machines" href={consoleHref("franchise")}>
      <Figure value={count(fleet.machines)} caption={caption} warn={attention.length > 0} />
    </MetricCard>
  );
}

/** The loaded dashboard. Its own component so every derivation below runs against a real snapshot. */
function PortalContent({ snapshot, view }: { snapshot: FranchisePortalSnapshot; view: PortalSection }) {
  const { terms, payments, territory, agreement, operations, documents } = snapshot;
  const fleetQuery = useQuery({
    queryKey: FRANCHISE_FLEET_QUERY_KEY,
    queryFn: async () => {
      const result = await fetchMachineSummary();
      if (!result.ok) throw new Error(result.error.message);
      return result.data;
    },
  });
  const fleet = fleetQuery.data;
  const active = snapshot.onboardingStatus === "active";
  const salesQuery = useQuery({
    queryKey: FRANCHISE_SALES_QUERY_KEY,
    queryFn: fetchSalesThisMonth,
    enabled: active,
  });
  const { data: sales, isPending: salesPending } = salesQuery;
  const salesFailed = active && !sales && salesQuery.isError;

  const confirmed = payments.filter((payment) => payment.verifiedAt !== null);
  const confirmedPaise = confirmed.reduce(
    (total, payment) => total + (payment.receivedPaise ?? 0),
    0,
  );

  const unbuilt = unbuiltSections(snapshot).filter(
    (entry) => !entry.section.available && !((sales || salesFailed) && entry.label === SALES_LABEL),
  );
  const subtitle = `${franchiseTier(terms.tier).name}${territory ? ` · ${territory.territory}` : ""}`;

  if (view === "record") {
    return (
      <>
        <MachinesHeader title="Your record" subtitle={subtitle} action={<LastUpdated asOf={snapshot.asOf} />} />
        {/* Packed into three columns by hand: the cards are 190px to 470px tall, so a plain grid
            leaves a hole under the shorter one in each row. */}
        <div className="grid items-start gap-4 lg:grid-cols-3">
          <div className="flex flex-col gap-4">
            <TermsCard terms={terms} />
            <PaymentsCard payments={payments} />
          </div>
          <div className="flex flex-col gap-4">
            {agreement && <AgreementCard agreement={agreement} />}
            {territory && <TerritoryCard territory={territory} />}
          </div>
          <div className="flex flex-col gap-4">
            <DocumentsCard documents={documents} />
            {operations && <OperationsCard operations={operations} />}
          </div>
        </div>
      </>
    );
  }

  if (active && salesPending) return <PortalLoading />;

  const machines =
    active && !fleet && fleetQuery.isError ? (
      <LoadFailed what="machines" onRetry={() => void fleetQuery.refetch()} testId="fleet-load-error" />
    ) : (
      <MachinesMetric allocation={terms.machineAllocation} fleet={fleet ?? null} />
    );

  return (
    <>
      <MachinesHeader
        title={snapshot.franchiseDisplayName}
        subtitle={subtitle}
        action={
          <div className="flex flex-wrap items-center gap-3">
            <LastUpdated asOf={snapshot.asOf} />
            <StatusPill status={snapshot.onboardingStatus} />
          </div>
        }
      />

      {!active && <NotLiveBanner status={snapshot.onboardingStatus} />}

      {active && sales ? (
        <>
          <SalesPanel sales={sales} machines={machines} />
          <DailySalesChart sales={sales} />
        </>
      ) : salesFailed ? (
        <div className="grid gap-4 md:grid-cols-2">
          <LoadFailed what="sales" onRetry={() => void salesQuery.refetch()} testId="sales-load-error" />
          {machines}
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard icon={IndianRupee} label="Investment agreed" testId="metric-investment">
              <Figure
                value={inr(terms.investmentPaise)}
                caption={`Your ${franchiseTier(terms.tier).shortName}, as signed`}
              />
            </MetricCard>

            {/* Accented, because it is the one figure a franchisee who has just transferred money
                signs in to check. A total of confirmed receipts is not a settlement figure: these
                are rows an admin read off a bank statement, so zero here is true rather than
                missing, and the caption says which of the instalments it covers. */}
            <MetricCard icon={BadgeCheck} label="Confirmed by us" testId="metric-confirmed" accent>
              <Figure
                value={inr(confirmedPaise)}
                caption={
                  payments.length === 0
                    ? "No instalment is due yet"
                    : `${count(confirmed.length)} of ${count(payments.length)} ${
                        payments.length === 1 ? "instalment" : "instalments"
                      } confirmed against our bank`
                }
              />
            </MetricCard>

            {machines}
          </div>

          <div className="mt-4 grid items-start gap-4 lg:grid-cols-3">
            <PaymentsCard payments={payments} className="lg:col-span-2" />
            <TermsCard terms={terms} />
          </div>
        </>
      )}

      {active && unbuilt.length > 0 && (
        <div className="mt-6">
          <ComingSoon sections={unbuilt} salesShown={sales != null || salesFailed} />
        </div>
      )}
    </>
  );
}

/** Placeholders in the shape of what is coming, rather than a spinner over a page this tall. */
function PortalLoading() {
  return (
    <div data-testid="portal-loading" aria-busy="true">
      <div className="mb-6">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-secondary" />
        <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-secondary/60" />
      </div>
      <p className="sr-only">Loading your franchise record</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-2xl border border-border bg-card p-5"
            aria-hidden="true"
          >
            <div className="mb-6 h-3 w-24 rounded bg-secondary/70" />
            <div className="mb-3 h-8 w-32 rounded bg-secondary" />
            <div className="h-3 w-full rounded bg-secondary/60" />
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3" aria-hidden="true">
        <div className="animate-pulse rounded-2xl border border-border bg-card p-5 lg:col-span-2">
          <div className="mb-6 h-3 w-32 rounded bg-secondary/70" />
          <div className="mb-3 h-20 rounded-xl bg-secondary" />
          <div className="h-3 w-4/5 rounded bg-secondary/60" />
        </div>
        <div className="animate-pulse rounded-2xl border border-border bg-card p-5">
          <div className="mb-6 h-3 w-28 rounded bg-secondary/70" />
          <div className="mb-3 h-7 w-24 rounded bg-secondary" />
          <div className="h-3 w-4/5 rounded bg-secondary/60" />
        </div>
      </div>
    </div>
  );
}

/**
 * What a franchisee sees when the record cannot be read.
 *
 * No field names and no exception text on screen; those go to the console for us. What they get
 * is the fact, a retry, and the one reassurance that does not depend on this page: the signed
 * agreement and every confirmed transfer are in our records rather than on this screen, so
 * nothing they hold is affected by a page that will not load.
 */
function PortalError({
  error,
  onRetry,
  isRetrying,
}: {
  error: unknown;
  onRetry: () => void;
  isRetrying: boolean;
}) {
  useEffect(() => {
    if (error) console.error("[FranchisePortal] snapshot unavailable:", error);
  }, [error]);

  return (
    <div
      className="max-w-2xl rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] p-5 sm:p-6"
      data-testid="portal-error"
      role="alert"
    >
      <p className="flex items-center gap-2.5 text-sm font-bold text-amber-100">
        <AlertTriangle className="h-4 w-4 flex-shrink-0 text-amber-400" aria-hidden="true" />
        We can&apos;t show your franchise record right now
      </p>
      <p className="mt-2 text-sm leading-relaxed text-amber-100">
        This is a problem at our end, not with your franchise or your account. Your signed
        agreement, your territory and every payment we have confirmed are held in our records and
        are unaffected by this page.
      </p>
      <Button
        type="button"
        variant="ghost"
        onClick={onRetry}
        disabled={isRetrying}
        className="mt-5 h-10 cursor-pointer rounded-xl border-amber-400/30 bg-amber-400/10 px-5 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-400/20"
        data-testid="button-retry-snapshot"
      >
        {isRetrying ? "Trying again..." : "Try again"}
      </Button>
    </div>
  );
}

function StatusPill({ status }: { status: FranchiseOnboardingStatus }) {
  return (
    <span
      className="inline-flex flex-shrink-0 items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground"
      data-testid="franchise-status"
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${STATUS_TONE[status]}`} />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function notLiveMessage(status: FranchiseOnboardingStatus): string {
  switch (status) {
    case "signed":
      return "Once your first instalment reaches us and we confirm it, we'll switch you on and email you.";
    case "payment_claimed":
      return "We're checking your transfer against our bank statement. Once it's confirmed, we'll switch you on and email you.";
    case "payment_verified":
      return "Your first instalment is confirmed. We'll switch you on shortly and email you when it's done.";
    default:
      return "We'll email you as soon as your franchise is switched on.";
  }
}

function NotLiveBanner({ status }: { status: FranchiseOnboardingStatus }) {
  return (
    <div
      className="mb-6 flex items-start gap-3 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3"
      role="status"
      data-testid="franchise-not-live"
    >
      <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-300" aria-hidden="true" />
      <p className="text-sm leading-relaxed text-amber-100">
        <span className="font-semibold">You're not live yet.</span> {notLiveMessage(status)}
      </p>
    </div>
  );
}

/**
 * When the record was read.
 *
 * "Updated" rather than the gym's "synced": nothing on this page comes from a feed, so the only
 * honest claim is when the response was composed. It is shown at all because a stale dashboard
 * about somebody's ₹12,50,000 lies.
 */
function LastUpdated({ asOf }: { asOf: string }) {
  return (
    <p
      className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground"
      data-testid="as-of"
    >
      <RefreshCw className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground/80" aria-hidden="true" />
      <span className="text-muted-foreground">Updated</span>{" "}
      <span className="font-semibold tabular-nums text-foreground">
        {formatIstDateTime(asOf)} IST
      </span>
    </p>
  );
}

/** Label above, icon out to the right, numeral on its own line. `accent` is for the one that matters. */
function MetricCard({
  icon: Icon,
  label,
  testId,
  accent = false,
  href,
  children,
}: CardProps & { accent?: boolean; href?: string }) {
  const className = `relative flex flex-col overflow-hidden rounded-2xl border bg-card p-5 ${
    accent ? "border-primary/25" : "border-border"
  } ${
    href
      ? "cursor-pointer transition-colors hover:border-primary/50 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      : ""
  }`;
  const body = (
    <>
      {accent && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent to-primary"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/20 blur-3xl"
          />
        </>
      )}
      <div className="relative flex items-start justify-between gap-3">
        <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
          {label}
        </h2>
        <span
          className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg ring-1 ring-inset ${
            accent
              ? "bg-primary/10 text-primary ring-primary/25"
              : "bg-secondary/50 text-muted-foreground ring-border"
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <div className="relative mt-4 flex flex-1 flex-col gap-3">{children}</div>
    </>
  );
  return href ? (
    <Link href={href} className={className} data-testid={testId}>
      {body}
    </Link>
  ) : (
    <div className={className} data-testid={testId}>
      {body}
    </div>
  );
}

function Figure({
  value,
  caption,
  muted = false,
  words = false,
  warn = false,
}: {
  value: string;
  caption: string;
  muted?: boolean;
  warn?: boolean;
  /** Set where the slot holds a phrase rather than a numeral: at display size it wraps to three
   *  lines and pushes the card taller than the three beside it. */
  words?: boolean;
}) {
  return (
    <div>
      <p
        className={`font-display font-black leading-none tracking-tight tabular-nums ${
          words ? "text-[17px] leading-snug" : "text-[26px]"
        } ${muted ? "text-muted-foreground/70" : "text-foreground"}`}
      >
        {value}
      </p>
      <p className={`mt-2 text-sm leading-relaxed ${warn ? "text-amber-200" : "text-muted-foreground"}`}>{caption}</p>
    </div>
  );
}

/**
 * Every instalment, as claimed and as confirmed.
 *
 * The widest card on the page because it is the one with a state per row, and the only one a
 * franchisee may need to act on: a refused claim reopens the wizard's claim form.
 */
function PaymentsCard({
  payments,
  className,
}: {
  payments: FranchisePayment[];
  className?: string;
}) {
  return (
    <Card icon={Landmark} label="Your instalments" testId="card-payments" className={className}>
      {payments.length === 0 ? (
        <p className="text-sm leading-relaxed text-muted-foreground">
          Nothing is due yet. Your instalments appear here as they fall due.
        </p>
      ) : (
        <div className="@container">
          <div className="grid gap-3 @lg:grid-cols-2">
            {payments.map((payment) => (
              <PaymentRow key={payment.instalment} payment={payment} />
            ))}
          </div>
        </div>
      )}
      <p className="mt-auto text-sm leading-relaxed text-muted-foreground">
        We confirm a transfer against our bank statement, so the amount we record can differ from
        the amount you reported. Both are shown.
      </p>
    </Card>
  );
}

/**
 * One instalment.
 *
 * The precedence is confirmed, then refused, then reported, then not due, and it is
 * `StepInstalment`'s order rather than a new one: a refusal reopens the claim form, so a record
 * can hold both a claim and a refusal at once, and showing "we are checking" over a refusal
 * would hide the only thing on this card that needs doing.
 */
function PaymentRow({ payment }: { payment: FranchisePayment }) {
  const verifiedAt = payment.verifiedAt;

  return (
    <div
      className={`rounded-xl border p-3.5 ${
        verifiedAt
          ? "border-emerald-400/25 bg-emerald-400/[0.06]"
          : payment.refusal
            ? "border-amber-400/25 bg-amber-400/[0.06]"
            : "border-border bg-secondary/30"
      }`}
      data-testid={`payment-${payment.instalment}`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-foreground">
          Instalment {payment.instalment}
        </p>
        <p className="text-sm font-semibold tabular-nums text-muted-foreground">
          {inr(payment.expectedPaise)} expected
        </p>
      </div>

      {verifiedAt ? (
        <p className="mt-2 flex items-start gap-2 text-sm font-semibold leading-relaxed text-emerald-200">
          <BadgeCheck className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-emerald-400" aria-hidden="true" />
          {inr(payment.receivedPaise ?? 0)} received, confirmed on {formatIstDate(verifiedAt)}
        </p>
      ) : payment.refusal ? (
        <>
          <p className="mt-2 flex items-start gap-2 text-sm font-semibold leading-relaxed text-amber-100">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-amber-400" aria-hidden="true" />
            We couldn&apos;t confirm this transfer
          </p>
          {/* Set apart under a label, and never run on from our sentence: this is typed by an
              admin in a hurry, and unlabelled it reads as product copy about somebody's
              ₹12,50,000. `StepInstalment`'s `RefusalPanel` does the same. */}
          <div className="mt-2 rounded-lg border border-amber-400/20 bg-background/40 px-3 py-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-200">
              What we found
            </p>
            <p className="mt-1 text-sm leading-relaxed text-amber-100/90">{payment.refusal}</p>
          </div>
        </>
      ) : payment.claim ? (
        <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
          <Clock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-muted-foreground/80" aria-hidden="true" />
          You reported {inr(payment.claim.amountPaise)} on{" "}
          {formatAgreementDate(payment.claim.paidOn)}. We are checking it.
        </p>
      ) : (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Not transferred yet.
        </p>
      )}

      {payment.claim && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Your bank reference {payment.claim.utr}
        </p>
      )}
    </div>
  );
}

/**
 * The terms that bind, from that franchise's own record.
 *
 * The protein share is two rows rather than one figure, and the during-recovery row says what it
 * is for. 100% is how the investment comes back, and a portal that printed it alone would be
 * describing a permanent margin that does not exist.
 */
function TermsCard({ terms }: { terms: FranchisePortalSnapshot["terms"] }) {
  const tier = franchiseTier(terms.tier);

  return (
    <Card icon={Percent} label="Your terms" testId="card-terms">
      <p className="text-sm font-semibold text-foreground">{tier.shortName}</p>
      <RowGroup>
        <Row label="Investment" value={inr(terms.investmentPaise)} />
        <Row
          label="Capital to recover"
          value={terms.capitalRecoveryPaise === null ? "Set in your agreement" : inr(terms.capitalRecoveryPaise)}
        />
        <Row label="Market rights" value={tier.marketRights} />
        <Row
          label="Protein share while recovering"
          value={`${terms.proteinSharePctDuringRecovery}%`}
        />
        <Row
          label="Protein share after recovery"
          value={`${terms.proteinSharePctAfterRecovery}%`}
        />
        <Row
          label="Advertising split"
          value={`${terms.advertisingFranchiseeSharePct}% you, ${terms.advertisingMbpSharePct}% us`}
        />
        <Row
          label="Instalments"
          value={
            terms.paymentSchedule === null
              ? "As agreed in writing"
              : terms.paymentSchedule.map((stage) => `${stage.pct}%`).join(" + ")
          }
        />
      </RowGroup>
      <p className="mt-auto text-sm leading-relaxed text-muted-foreground">
        Capital to recover is what comes back to you first. The higher protein share is how it
        comes back, and it moves to{" "}
        {terms.proteinSharePctAfterRecovery}% once it has. Advertising income is separate and
        never counts towards recovery.
      </p>
    </Card>
  );
}

/**
 * The signed agreement, read as an accomplishment rather than as a file record.
 *
 * A franchisee opening this has executed a binding instrument and transferred a large sum, and
 * the first line should say that plainly. The lapse date is still on it: the term sheet expires
 * if the definitive agreement is not executed, and a card that only congratulated would be
 * hiding the one date on it that has a deadline attached.
 *
 * "Agreement", never "Term Sheet", although the PDF is titled the latter. The reference is
 * twelve characters with the whole value in `title`, and it is never called a hash.
 */
function AgreementCard({ agreement }: { agreement: NonNullable<FranchisePortalSnapshot["agreement"]> }) {
  return (
    <Card icon={FileCheck} label="Your agreement" testId="card-agreement">
      <p className="flex items-start gap-2 text-sm font-semibold leading-relaxed text-emerald-200">
        <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" aria-hidden="true" />
        Signed and on the record
      </p>
      <RowGroup>
        <Row label="Signed by" value={agreement.signerName} />
        <Row label="Signed on" value={formatIstDate(agreement.signedAt)} />
        <Row label="How" value={SIGN_TYPE_LABEL[agreement.signType]} />
        <Row label="In effect from" value={formatAgreementDate(agreement.effectiveDate)} />
        <Row label="Valid until" value={formatAgreementDate(agreement.validUntil)} />
        <Row label="Version" value={agreement.version} />
      </RowGroup>
      <p className="mt-auto text-sm leading-relaxed text-muted-foreground">
        Reference{" "}
        <span className="font-semibold tracking-wide text-foreground" title={agreement.contentHash}>
          {agreement.contentHash.slice(0, 12)}
        </span>
        . Quote it if you write to us about your agreement.
      </p>
    </Card>
  );
}

function TerritoryCard({
  territory,
}: {
  territory: NonNullable<FranchisePortalSnapshot["territory"]>;
}) {
  return (
    <Card icon={MapPin} label="Your territory" testId="card-territory">
      <p className="text-sm font-semibold text-foreground">{territory.territory}</p>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {territory.territoryBoundary}
      </p>
      <RowGroup className="mt-auto">
        <Row label="Granted on" value={formatIstDate(territory.decidedAt)} />
      </RowGroup>
    </Card>
  );
}

/** Step 6 as it was submitted: what we hold, so a franchisee can see it is what they said. */
function OperationsCard({
  operations,
}: {
  operations: NonNullable<FranchisePortalSnapshot["operations"]>;
}) {
  const temperature =
    operations.temperatureControl === "yes"
      ? "Yes"
      : operations.temperatureControl === "no"
        ? "No"
        : "Not asked yet";

  return (
    <Card icon={operations.warehouseNotIdentified ? Truck : Landmark} label="Your operations" testId="card-operations">
      <RowGroup>
        <Row
          label="Warehouse"
          value={
            operations.warehouseNotIdentified
              ? "Not identified yet"
              : operations.warehouseAddress || "Not recorded"
          }
        />
        {operations.warehouseAreaSqft !== null && (
          <Row label="Area" value={`${count(operations.warehouseAreaSqft)} sq ft`} />
        )}
        <Row label="Temperature controlled" value={temperature} />
        <Row
          label="Operations contact"
          value={operations.operationsContactName || "Not recorded"}
        />
        <Row label="Phone" value={operations.operationsContactPhone || "Not recorded"} />
        <Row label="Deliveries" value={LOGISTICS_LABEL[operations.logisticsArrangement]} />
      </RowGroup>
      <p className="mt-auto text-sm leading-relaxed text-muted-foreground">
        Anything here that has changed: write to us and we will update the record.
      </p>
    </Card>
  );
}

/**
 * That a file arrived, and nothing else.
 *
 * **No links, and there must not be any.** `UploadedDocument` carries no URL by design, and a
 * portal that offered to re-download somebody's identity documents would be a wider blast
 * radius than the one thing this card exists to answer: did you get it?
 */
function DocumentsCard({ documents }: { documents: FranchisePortalSnapshot["documents"] }) {
  return (
    <Card icon={ScrollText} label="Documents you sent us" testId="card-documents">
      {documents.length === 0 ? (
        <p className="text-sm leading-relaxed text-muted-foreground">
          Nothing on file yet.
        </p>
      ) : (
        <RowGroup>
          {documents.map((document) => (
            <Row
              key={document.docId}
              label={DOC_LABEL[document.docType]}
              value={formatIstDate(document.uploadedAt)}
            />
          ))}
        </RowGroup>
      )}
      <p className="mt-auto text-sm leading-relaxed text-muted-foreground">
        Received and held with your record. Files aren&apos;t downloadable from here.
      </p>
    </Card>
  );
}

/**
 * The sections that have no answer yet, in one panel at the foot of a trading Overview.
 *
 * **Not ten cards.** `GymDashboard` renders an `UnavailableCard` per absent section, and that is
 * right there because it is three or four cards among nine that carry figures, so the empty one
 * teaches that the figure exists and is coming. Ten empty cards and six full ones is a different
 * page: it reads as a broken dashboard, and every one of the ten would be the identical
 * placeholder, since `UnbuiltSection` is `PortalSection<never>` and none of them can carry data
 * until someone changes the type.
 *
 * The reason is read per section rather than assumed, because `no_data_yet` and
 * `not_implemented` are opposite claims: one says the pipeline works and there is nothing to
 * report, the other says we have not built it.
 */
function ComingSoon({
  sections,
  salesShown,
}: {
  sections: { label: string; section: UnbuiltSection }[];
  salesShown: boolean;
}) {
  return (
    <details
      open={!salesShown}
      className="group rounded-2xl border border-border bg-secondary/30"
      data-testid="coming-soon"
    >
      <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-2xl px-5 py-4 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <Info className="h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
        {salesShown ? "Still to come" : "Nothing to show here yet"}
        <span className="ml-auto text-sm font-normal text-muted-foreground">{sections.length} items</span>
        <ChevronDown className="h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="px-5 pb-5">
        <p className="max-w-[80ch] text-sm leading-relaxed text-muted-foreground">
          {salesShown
            ? "These need our monthly settlement, which is still being built. Rather than show you a zero, we show you nothing. None of them changes what your agreement entitles you to."
            : "The trading side of your portal is still being built. Rather than show you a zero, we show you nothing: none of these is a figure we can state today, and none of them affects what your agreement entitles you to."}
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((entry) => (
            <li
              key={entry.label}
              className="flex items-baseline justify-between gap-3 rounded-xl border border-border/70 bg-card/50 px-3.5 py-2.5 text-sm"
            >
              <span className="text-muted-foreground">{entry.label}</span>
              <span className="flex-shrink-0 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {!entry.section.available && entry.section.reason === "no_data_yet" ? "None yet" : "Coming"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

/** Paise in, rupees out. `formatInr` takes rupees, and every amount on the record is paise. */
function inr(paise: number): string {
  return formatInr(paise / 100);
}

/** 15000 → "15,000". Indian grouping, matching `formatInr`. */
function count(value: number): string {
  return value.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
