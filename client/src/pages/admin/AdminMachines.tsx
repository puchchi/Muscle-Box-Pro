"use client";

import { useCallback, useEffect, useState } from "react";
import { ConsoleLink, useConsoleHref } from "./machines/ConsoleLink";
import { useRouter } from "next/navigation";
import { ChevronRight, CupSoda, KeyRound, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fetchMachines, fetchMachineSummary, fetchModels } from "@/lib/adminMachineApi";
import type { MachineListFilters } from "@shared/admin/machines";
import type { OwnerState } from "@shared/admin/ownership";
import type { AppVersionCount, MachineModel, MachineRow, MachineSummary, UpdateState } from "@shared/admin/machinesSchema";
import type { MachineViewer, Permission } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useCan, useMachineGuard } from "./machines/viewer";
import { MachineGoodsTab } from "./machines/MachineGoodsTab";
import { MachineStockTab } from "./machines/MachineStockTab";
import { FactoryPinBulkDialog } from "./machines/FactoryPinBulkDialog";
import { Pill } from "./AdminUi";
import { OwnerCellText } from "./machines/ownerBits";
import { OWNER_STATE_LABEL } from "./machines/ownerRules";
import { appVersionLabel, UPDATE_FILTER_OPTIONS } from "./machines/appRules";
import {
  Cell,
  Col,
  DataTable,
  formatIstStamp,
  Head,
  MachinesHeader,
  NoData,
  Pager,
  problemOf,
  ProblemPanel,
  type Problem,
} from "./machines/MachinesUi";

export default function AdminMachines() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <MachinesOverview session={guard.session} />;
}

type Health = "all" | "online" | "offline" | "faulty" | "lowStock" | "restartPending";
type SearchField = "name" | "deviceExtNo" | "sn";

const HEALTH_FILTER: Record<Health, MachineListFilters> = {
  all: {},
  online: { network: "online" },
  offline: { network: "offline" },
  faulty: { fault: "faulty" },
  lowStock: { stock: "lack" },
  restartPending: { restartPending: "yes" },
};

const SEARCH_FIELDS: ReadonlyArray<{ value: SearchField; label: string; needs?: "settings.machineNumber.view" }> = [
  { value: "name", label: "Name" },
  { value: "deviceExtNo", label: "Machine number", needs: "settings.machineNumber.view" },
  { value: "sn", label: "Machine ID" },
];

type PayFilter = "" | "yes" | "no";

export type AppFilters = { appVersion?: number | ""; notLatest?: boolean; updateState?: UpdateState | ""; gsEnabled?: boolean };

export function machineFilters(
  health: Health,
  field: SearchField,
  text: string,
  modelId: string,
  freeVend: PayFilter = "",
  noFactoryPin = false,
  ownerState: OwnerState | "" = "",
  app: AppFilters = {},
): MachineListFilters {
  return {
    ...HEALTH_FILTER[health],
    [field]: text.trim() || undefined,
    modelId: modelId || undefined,
    freeVend: freeVend || undefined,
    factoryPin: noFactoryPin ? "none" : undefined,
    ownerState: ownerState || undefined,
    appVersion: app.appVersion || undefined,
    notLatest: app.notLatest ? "yes" : undefined,
    updateState: app.updateState || undefined,
    gsEnabled: app.gsEnabled ? "yes" : undefined,
  };
}

const selectClass = "h-9 rounded-lg border border-border bg-card px-2 text-sm text-foreground cursor-pointer";

function MachinesOverview({ session }: { session: MachineViewer }) {
  const can = (p: Permission) => session.can.has(p);
  const searchFields = SEARCH_FIELDS.filter((f) => !f.needs || can(f.needs));
  const [summary, setSummary] = useState<MachineSummary | null>(null);
  const [models, setModels] = useState<MachineModel[]>([]);
  const [rows, setRows] = useState<MachineRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [health, setHealth] = useState<Health>("all");
  const [field, setField] = useState<SearchField>("name");
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [modelId, setModelId] = useState("");
  const [freeVend, setFreeVend] = useState<PayFilter>("");
  const [noFactoryPin, setNoFactoryPin] = useState(false);
  const [ownerState, setOwnerState] = useState<OwnerState | "">("");
  const [appVersion, setAppVersion] = useState<number | "">("");
  const [notLatest, setNotLatest] = useState(false);
  const [updateState, setUpdateState] = useState<UpdateState | "">("");
  const [gsEnabled, setGsEnabled] = useState(false);
  const [appVersions, setAppVersions] = useState<AppVersionCount[] | undefined>(undefined);
  const [appFlags, setAppFlags] = useState<{ gs: number; failed: number }>({ gs: 0, failed: 0 });
  const [bulkOpen, setBulkOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);

  useEffect(() => {
    fetchMachineSummary().then((result) => {
      if (result.ok) setSummary(result.data);
      else setProblem(problemOf(result));
    });
    fetchModels().then((result) => {
      if (result.ok) setModels(result.data.items);
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(text);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [text]);

  const load = useCallback(async () => {
    setLoading(true);
    const result = await fetchMachines(
      machineFilters(health, field, query, modelId, freeVend, noFactoryPin, ownerState, { appVersion, notLatest, updateState, gsEnabled }),
      page,
      pageSize,
    );
    setLoading(false);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setRows(result.data.items);
    setTotal(result.data.total);
    setAppVersions(result.data.appVersions);
  }, [health, field, query, modelId, freeVend, noFactoryPin, ownerState, appVersion, notLatest, updateState, gsEnabled, page, pageSize]);

  useEffect(() => {
    void load();
  }, [load]);

  const showApp = appVersions !== undefined;

  useEffect(() => {
    if (!showApp) return;
    Promise.all([fetchMachines({ gsEnabled: "yes" }, 1, 1), fetchMachines({ updateState: "failed" }, 1, 1)]).then(([gs, failed]) => {
      setAppFlags({ gs: gs.ok ? gs.data.total : 0, failed: failed.ok ? failed.data.total : 0 });
    });
  }, [showApp]);

  const appFiltered = appVersion !== "" || notLatest || updateState !== "" || gsEnabled;
  const filtered =
    health !== "all" || query.trim() !== "" || modelId !== "" || freeVend !== "" || noFactoryPin || ownerState !== "" || appFiltered;
  const fleetEmpty = summary?.machines === 0 && !filtered;

  function pickHealth(next: Health) {
    setHealth((current) => (current === next ? "all" : next));
    setPage(1);
  }

  function clearFilters() {
    setHealth("all");
    setText("");
    setQuery("");
    setModelId("");
    setFreeVend("");
    setNoFactoryPin(false);
    setOwnerState("");
    setAppVersion("");
    setNotLatest(false);
    setUpdateState("");
    setGsEnabled(false);
    setPage(1);
  }

  const addButton = can("machines.add.edit") ? (
    <Button asChild className="rounded-xl" data-testid="button-add-machine">
      <ConsoleLink href="/new">
        <Plus className="h-4 w-4" aria-hidden />
        Add machine
      </ConsoleLink>
    </Button>
  ) : null;
  const showSales = can("machines.salesToday.view");
  const solo = session.role !== "admin" && !filtered && summary?.machines === 1;
  const pending = session.role !== "admin" && !filtered && !problem && (summary === null || (solo && !rows[0]));

  if (pending) {
    return (
      <MachinesShell session={session} section="machines">
        <MachinesSkeleton />
      </MachinesShell>
    );
  }

  return (
    <MachinesShell session={session} section="machines">
      <MachinesHeader
        title={solo ? "Your machine" : "Machines"}
        subtitle="Online means the machine checked in within the last 3 minutes."
        action={
          <span className="flex flex-wrap gap-2">
            {!fleetEmpty && can("machines.factoryPinBulk.edit") && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setBulkOpen(true)}
                className="rounded-xl cursor-pointer"
                data-testid="button-bulk-factory-pin"
              >
                <KeyRound className="h-4 w-4" aria-hidden />
                Set factory PIN
              </Button>
            )}
            {addButton}
          </span>
        }
      />
      {can("machines.factoryPinBulk.edit") && (
        <FactoryPinBulkDialog open={bulkOpen} onClose={() => setBulkOpen(false)} onDone={() => void load()} />
      )}

      <ProblemPanel problem={problem} testId="machines-error" />

      {solo && rows[0] ? (
        <MachineHero row={rows[0]} summary={summary} showSales={showSales} can={can} />
      ) : fleetEmpty ? (
        <EmptyFleet action={addButton} admin={session.role === "admin"} />
      ) : (
        <>
          <section className={`mb-5 grid gap-3 ${showSales ? "lg:grid-cols-[minmax(0,1fr)_auto]" : ""}`} aria-label="Fleet health">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
              <HealthTile id="all" label="All machines" value={summary?.machines} active={health} onPick={pickHealth} />
              <HealthTile id="online" label="Online" value={summary?.online} tone="good" active={health} onPick={pickHealth} />
              <HealthTile id="offline" label="Offline" value={summary?.offline} tone="warn" active={health} onPick={pickHealth} />
              <HealthTile id="faulty" label="Faulty" value={summary?.faulty} tone="bad" active={health} onPick={pickHealth} />
              <HealthTile id="lowStock" label="Low stock" value={summary?.lowStock} tone="warn" active={health} onPick={pickHealth} />
              <HealthTile
                id="restartPending"
                label="Restart pending"
                value={summary?.restartPending}
                tone="warn"
                active={health}
                onPick={pickHealth}
              />
            </div>
            {showSales && (
              <ConsoleLink
                href="/orders"
                className="flex items-center gap-6 rounded-2xl border border-border bg-card px-4 py-3 transition-colors hover:border-muted-foreground/40"
                data-testid="tile-today"
              >
                <span>
                  <span className="block text-xs text-muted-foreground">Orders today</span>
                  <span className="block text-xl font-display font-black tabular-nums" data-testid="tile-orders-today">
                    {summary?.ordersToday ?? "—"}
                  </span>
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">Sales today</span>
                  <span className="block text-xl font-display font-black tabular-nums" data-testid="tile-sales-today">
                    {summary?.salesTodayInr !== undefined ? wholeRupees(summary.salesTodayInr) : "—"}
                  </span>
                </span>
                <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" aria-hidden />
              </ConsoleLink>
            )}
          </section>

          {showApp && (
            <AppStrip
              versions={appVersions ?? []}
              active={appVersion}
              flags={appFlags}
              gsOn={gsEnabled}
              failedOn={updateState === "failed"}
              onVersion={(code) => {
                setAppVersion((current) => (current === code ? "" : code));
                setPage(1);
              }}
              onGs={() => {
                setGsEnabled((on) => !on);
                setPage(1);
              }}
              onFailed={() => {
                setUpdateState((current) => (current === "failed" ? "" : "failed"));
                setPage(1);
              }}
            />
          )}

          <div className="mb-3 flex flex-wrap items-center gap-2" data-testid="machine-filters">
            <div className="flex min-w-0 flex-1 basis-72 items-center rounded-lg border border-border bg-card focus-within:ring-2 focus-within:ring-ring">
              <Search className="ml-3 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              <Input
                type="search"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder={`Search by ${searchFields.find((f) => f.value === field)?.label.toLowerCase()}`}
                aria-label="Search machines"
                className="h-9 min-w-0 flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0"
                data-testid="filter-search"
              />
              <select
                value={field}
                onChange={(event) => setField(event.target.value as SearchField)}
                aria-label="Search in"
                className="h-9 shrink-0 border-l border-border bg-transparent px-2 text-sm text-muted-foreground cursor-pointer"
                data-testid="filter-search-field"
              >
                {searchFields.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            {models.length > 1 && (
              <select
                value={modelId}
                onChange={(event) => {
                  setModelId(event.target.value);
                  setPage(1);
                }}
                aria-label="Model"
                className={selectClass}
                data-testid="filter-model"
              >
                <option value="">All models</option>
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            )}
            {can("owner.view") && (
              <select
                value={ownerState}
                onChange={(event) => {
                  setOwnerState(event.target.value as OwnerState | "");
                  setPage(1);
                }}
                aria-label="Owner"
                className={selectClass}
                data-testid="filter-owner"
              >
                <option value="">All owners</option>
                {(Object.keys(OWNER_STATE_LABEL) as OwnerState[]).map((state) => (
                  <option key={state} value={state}>
                    {OWNER_STATE_LABEL[state]}
                  </option>
                ))}
              </select>
            )}
            {can("settings.freeVend.view") && (
              <select
                value={freeVend}
                onChange={(event) => {
                  setFreeVend(event.target.value as PayFilter);
                  setPage(1);
                }}
                aria-label="Free vend"
                className={selectClass}
                data-testid="filter-free-vend"
              >
                <option value="">Free vend: Any</option>
                <option value="yes">Free vend: Yes</option>
                <option value="no">Free vend: No</option>
              </select>
            )}
            {can("pins.factory.view") && (
              <label className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={noFactoryPin}
                  onChange={(event) => {
                    setNoFactoryPin(event.target.checked);
                    setPage(1);
                  }}
                  className="h-4 w-4 accent-primary"
                  data-testid="filter-no-factory-pin"
                />
                No factory PIN
              </label>
            )}
            {showApp && (
              <>
                <select
                  value={appVersion}
                  onChange={(event) => {
                    setAppVersion(event.target.value === "" ? "" : Number(event.target.value));
                    setPage(1);
                  }}
                  aria-label="App version"
                  className={selectClass}
                  data-testid="filter-app-version"
                >
                  <option value="">All app versions</option>
                  {(appVersions ?? []).map((v) => (
                    <option key={v.versionCode} value={v.versionCode}>
                      {appVersionLabel(v.versionName, v.versionCode)}
                    </option>
                  ))}
                </select>
                <select
                  value={updateState}
                  onChange={(event) => {
                    setUpdateState(event.target.value as UpdateState | "");
                    setPage(1);
                  }}
                  aria-label="Update state"
                  className={selectClass}
                  data-testid="filter-update-state"
                >
                  <option value="">Update: Any</option>
                  {UPDATE_FILTER_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      Update: {o.label}
                    </option>
                  ))}
                </select>
                <label className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notLatest}
                    onChange={(event) => {
                      setNotLatest(event.target.checked);
                      setPage(1);
                    }}
                    className="h-4 w-4 accent-primary"
                    data-testid="filter-not-latest"
                  />
                  Not on the latest
                </label>
                <label className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={gsEnabled}
                    onChange={(event) => {
                      setGsEnabled(event.target.checked);
                      setPage(1);
                    }}
                    className="h-4 w-4 accent-primary"
                    data-testid="filter-gs-enabled"
                  />
                  GS enabled
                </label>
              </>
            )}
            {filtered && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="rounded-lg cursor-pointer"
                data-testid="button-reset"
              >
                Clear filters
              </Button>
            )}
          </div>

          <DataTable testId="machines-table">
            <Head>
              <Col>Machine</Col>
              <Col>Status</Col>
              <Col>Stock</Col>
              {can("owner.view") && <Col className="hidden sm:table-cell">Owner</Col>}
              <Col className="hidden md:table-cell">Last seen</Col>
              {models.length > 1 && <Col className="hidden lg:table-cell">Model</Col>}
              {showApp && <Col className="hidden md:table-cell">App</Col>}
              {showApp && <Col className="hidden md:table-cell">GS</Col>}
              <Col>
                <span className="sr-only">Open</span>
              </Col>
            </Head>
            <tbody className="divide-y divide-border/70">
              {rows.length === 0 ? (
                loading || !filtered ? (
                  <NoData colSpan={7 + (showApp ? 2 : 0)} loading={loading} />
                ) : (
                  <tr>
                    <td colSpan={7 + (showApp ? 2 : 0)} className="px-4 py-10 text-center text-sm text-muted-foreground" data-testid="no-data">
                      No machines match these filters.{" "}
                      <button type="button" onClick={clearFilters} className="text-primary hover:underline cursor-pointer">
                        Clear filters
                      </button>
                    </td>
                  </tr>
                )
              ) : (
                rows.map((row) => <MachineTableRow key={row.sn} row={row} showOwner={can("owner.view")} showApp={showApp} showModel={models.length > 1} />)
              )}
            </tbody>
          </DataTable>

          {total > 0 && (
            <Pager
              total={total}
              page={page}
              pageSize={pageSize}
              onPage={setPage}
              onPageSize={(size) => {
                setPageSize(size);
                setPage(1);
              }}
            />
          )}
        </>
      )}
    </MachinesShell>
  );
}

function AppStrip({
  versions,
  active,
  flags,
  gsOn,
  failedOn,
  onVersion,
  onGs,
  onFailed,
}: {
  versions: AppVersionCount[];
  active: number | "";
  flags: { gs: number; failed: number };
  gsOn: boolean;
  failedOn: boolean;
  onVersion: (code: number) => void;
  onGs: () => void;
  onFailed: () => void;
}) {
  if (versions.length === 0 && flags.gs === 0 && flags.failed === 0) return null;
  const chip = "rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <section className="mb-4 flex flex-wrap items-center gap-2" aria-label="App versions" data-testid="app-strip">
      <span className="text-xs text-muted-foreground">App</span>
      {versions.map((v) => (
        <button
          key={v.versionCode}
          type="button"
          onClick={() => onVersion(v.versionCode)}
          aria-pressed={active === v.versionCode}
          className={`${chip} ${active === v.versionCode ? "border-primary bg-primary/10 text-foreground" : "border-border bg-card text-muted-foreground hover:border-muted-foreground/40"}`}
          data-testid={`app-version-${v.versionCode}`}
        >
          {v.versionName ?? v.versionCode} · {v.machines} {v.machines === 1 ? "machine" : "machines"}
        </button>
      ))}
      {flags.gs > 0 && (
        <button
          type="button"
          onClick={onGs}
          aria-pressed={gsOn}
          className={`${chip} border-rose-400/40 text-rose-200 ${gsOn ? "bg-rose-400/20" : "bg-rose-400/10 hover:bg-rose-400/15"}`}
          data-testid="flag-gs"
        >
          GS enabled on {flags.gs}
        </button>
      )}
      {flags.failed > 0 && (
        <button
          type="button"
          onClick={onFailed}
          aria-pressed={failedOn}
          className={`${chip} border-rose-400/40 text-rose-200 ${failedOn ? "bg-rose-400/20" : "bg-rose-400/10 hover:bg-rose-400/15"}`}
          data-testid="flag-update-failed"
        >
          Update failed on {flags.failed}
        </button>
      )}
    </section>
  );
}

function MachinesSkeleton() {
  const bar = "rounded-lg bg-secondary motion-safe:animate-pulse";
  return (
    <div role="status" aria-label="Loading machines" data-testid="machines-skeleton">
      <div className={`${bar} h-8 w-48`} />
      <div className={`${bar} mt-3 h-4 w-80 max-w-full bg-secondary/60`} />
      <div className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <div className={`${bar} h-6 w-56`} />
            <div className={`${bar} h-3 w-40 bg-secondary/60`} />
            <div className="flex gap-2">
              <div className={`${bar} h-5 w-16 rounded-full`} />
              <div className={`${bar} h-5 w-24 rounded-full`} />
            </div>
          </div>
          <div className={`${bar} h-9 w-32 rounded-xl`} />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl border border-border bg-secondary/30 px-4 py-3">
              <div className={`${bar} h-3 w-16 bg-secondary/60`} />
              <div className={`${bar} mt-2 h-6 w-20`} />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-secondary/30 px-4 py-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-lg font-display font-black tabular-nums text-foreground">{children}</dd>
    </div>
  );
}

function MachineHero({ row, summary, showSales, can }: { row: MachineRow; summary: MachineSummary | null; showSales: boolean; can: (p: Permission) => boolean }) {
  const href = `/${encodeURIComponent(row.sn)}`;
  const low = row.stockStatus === "lack";
  return (
    <section aria-label="Your machine" className="rounded-2xl border border-border bg-card p-5 sm:p-6" data-testid="machine-hero">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-xl font-black tracking-tight text-foreground">{row.name || row.deviceExtNo || row.sn}</h2>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {row.sn}
            {row.modelName ? ` · ${row.modelName}` : ""}
          </p>
          <div className="mt-3">
            <StatusPills row={row} />
          </div>
        </div>
        <Button asChild className="rounded-xl">
          <ConsoleLink href={href} data-testid="button-open-machine">
            Open machine
            <ChevronRight className="h-4 w-4" aria-hidden />
          </ConsoleLink>
        </Button>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Fact label="Last seen">
          <span className="text-base" title={formatIstStamp(row.lastSeenAt)}>
            {timeAgo(row.lastSeenAt)}
          </span>
        </Fact>
        <Fact label="Stock">
          <span className={low ? "text-amber-300" : "text-emerald-300"} data-testid="hero-stock">
            {low ? "Low" : "OK"}
          </span>
          {low && row.stockRemark && <span className="mt-0.5 block truncate text-xs font-normal text-muted-foreground">{row.stockRemark}</span>}
        </Fact>
        {showSales && (
          <>
            <Fact label="Orders today">
              <span data-testid="hero-orders">{summary?.ordersToday ?? "—"}</span>
            </Fact>
            <Fact label="Sales today">
              <span data-testid="hero-sales">{summary?.salesTodayInr !== undefined ? wholeRupees(summary.salesTodayInr) : "—"}</span>
            </Fact>
          </>
        )}
      </dl>
      <MachineWorkspace sn={row.sn} can={can} />
    </section>
  );
}

const WORKSPACE_TABS = [
  { id: "stock", label: "Stock", needs: "stock.view" },
  { id: "goods", label: "Goods and prices", needs: "machineGoods.view" },
] as const satisfies ReadonlyArray<{ id: string; label: string; needs: Permission }>;

function MachineWorkspace({ sn, can }: { sn: string; can: (p: Permission) => boolean }) {
  const tabs = WORKSPACE_TABS.filter((t) => can(t.needs));
  const [picked, setPicked] = useState<string | null>(null);
  const tab = tabs.find((t) => t.id === picked) ?? tabs[0];
  if (!tab) return null;
  return (
    <div className="mt-6 border-t border-border pt-5" data-testid="machine-workspace">
      {tabs.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-1" role="tablist" aria-label="Machine stock and goods">
          {tabs.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={entry.id === tab.id}
              onClick={() => setPicked(entry.id)}
              className={`min-h-9 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                entry.id === tab.id ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              }`}
              data-testid={`workspace-tab-${entry.id}`}
            >
              {entry.label}
            </button>
          ))}
        </div>
      )}
      {tab.id === "stock" ? <MachineStockTab sn={sn} /> : <MachineGoodsTab sn={sn} />}
    </div>
  );
}

function wholeRupees(rupees: number): string {
  return `₹${Math.round(rupees).toLocaleString("en-IN")}`;
}

function EmptyFleet({ action, admin }: { action: React.ReactNode; admin: boolean }) {
  return (
    <div
      className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center"
      data-testid="machines-empty"
    >
      <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
        <CupSoda className="h-6 w-6" aria-hidden />
      </span>
      <h2 className="text-lg font-semibold text-foreground">No machines yet</h2>
      <p className="mt-1 mb-5 max-w-sm text-sm text-muted-foreground">
        {admin
          ? "Add the SN shown on the machine's operator screen. It shows up here once it checks in."
          : "Your machines show up here once MBP links them to you."}
      </p>
      {action}
    </div>
  );
}

const TONE = {
  plain: "text-foreground",
  good: "text-emerald-300",
  warn: "text-amber-300",
  bad: "text-rose-300",
} as const;

function HealthTile({
  id,
  label,
  value,
  tone = "plain",
  active,
  onPick,
}: {
  id: Health;
  label: string;
  value: number | undefined;
  tone?: keyof typeof TONE;
  active: Health;
  onPick: (id: Health) => void;
}) {
  const pressed = active === id;
  const ink = value ? TONE[tone] : "text-muted-foreground";
  return (
    <button
      type="button"
      onClick={() => onPick(id)}
      aria-pressed={pressed}
      className={`rounded-2xl border px-3.5 py-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        pressed ? "border-primary bg-primary/10" : "border-border bg-card hover:border-muted-foreground/40"
      }`}
      data-testid={`tile-${id}`}
    >
      <span className="block text-xs text-muted-foreground">{label}</span>
      <span className={`block text-xl font-display font-black tabular-nums ${ink}`}>{value ?? "—"}</span>
    </button>
  );
}

function MachineTableRow({ row, showOwner, showApp, showModel }: { row: MachineRow; showOwner: boolean; showApp: boolean; showModel: boolean }) {
  const router = useRouter();
  const toConsole = useConsoleHref();
  const href = `/${encodeURIComponent(row.sn)}`;
  return (
    <tr
      onClick={() => router.push(toConsole(href))}
      className="cursor-pointer transition-colors hover:bg-secondary/40"
      data-testid={`row-machine-${row.sn}`}
    >
      <Cell className="min-w-[11rem]">
        <ConsoleLink
          href={href}
          onClick={(event) => event.stopPropagation()}
          className="font-semibold text-foreground hover:underline"
        >
          {row.deviceExtNo || row.name || row.sn}
        </ConsoleLink>
        {row.deviceExtNo && row.name && <span className="block text-sm text-foreground/80">{row.name}</span>}
        <span className="block font-mono text-xs text-muted-foreground">{row.sn}</span>
      </Cell>
      <Cell className="min-w-[10rem]">
        <StatusPills row={row} />
      </Cell>
      <Cell className="max-w-[14rem]">
        {row.stockStatus === "lack" ? (
          <>
            <span className="font-semibold text-amber-300" data-testid={`stock-${row.sn}`}>
              Low
            </span>
            {row.stockRemark && (
              <span className="block truncate text-xs text-muted-foreground" title={row.stockRemark}>
                {row.stockRemark}
              </span>
            )}
          </>
        ) : (
          <span className="text-muted-foreground" data-testid={`stock-${row.sn}`}>
            OK
          </span>
        )}
      </Cell>
      {showOwner && (
        <Cell className="hidden max-w-[14rem] sm:table-cell">
          <span onClick={(event) => event.stopPropagation()} data-testid={`owner-${row.sn}`}>
            <OwnerCellText owner={row.owner ?? null} />
          </span>
        </Cell>
      )}
      <Cell className="hidden whitespace-nowrap text-xs text-muted-foreground md:table-cell">
        <span title={formatIstStamp(row.lastSeenAt)}>{timeAgo(row.lastSeenAt)}</span>
      </Cell>
      {showModel && <Cell className="hidden text-xs text-muted-foreground lg:table-cell">{row.modelName}</Cell>}
      {showApp && (
        <Cell className="hidden whitespace-nowrap text-xs md:table-cell">
          {row.appVersionCode == null ? (
            <span className="text-muted-foreground" data-testid={`app-${row.sn}`}>
              —
            </span>
          ) : (
            <span title={row.appBuild ?? undefined} data-testid={`app-${row.sn}`}>
              <span className="text-foreground">{row.appVersionName ?? row.appVersionCode}</span>
              <span className="ml-1 text-muted-foreground">({row.appVersionCode})</span>
            </span>
          )}
        </Cell>
      )}
      {showApp && (
        <Cell className="hidden md:table-cell">
          {row.gsEnabled && (
            <Pill className="bg-rose-400/15 text-rose-200" testId={`gs-${row.sn}`}>
              Enabled
            </Pill>
          )}
        </Cell>
      )}
      <Cell className="w-8 text-muted-foreground">
        <ChevronRight className="h-4 w-4" aria-hidden />
      </Cell>
    </tr>
  );
}

function StatusPills({ row }: { row: MachineRow }) {
  const can = useCan();
  const reason = row.faultStatus === "exception" ? row.faultRemark : "";
  return (
    <div className="max-w-[18rem]">
      <span className="flex flex-wrap gap-1">
        {!row.enabled && (
          <Pill className="bg-rose-400/15 text-rose-200" testId={`disabled-${row.sn}`}>
            Disabled
          </Pill>
        )}
        <Pill
          className={row.online ? "bg-emerald-400/15 text-emerald-200" : "bg-secondary text-muted-foreground"}
          testId={`network-${row.sn}`}
        >
          {row.online ? "Online" : "Offline"}
        </Pill>
        {row.runStatus === 2 ? (
          <Pill className="bg-rose-400/15 text-rose-200" testId={`fault-${row.sn}`}>
            Faulty
          </Pill>
        ) : (
          row.faultStatus === "exception" && (
            <Pill className="bg-rose-400/15 text-rose-200" testId={`fault-${row.sn}`}>
              Error
            </Pill>
          )
        )}
        {row.restartPending && (
          <Pill className="bg-amber-400/15 text-amber-200" testId={`restart-${row.sn}`}>
            Restart pending
          </Pill>
        )}
        {row.freeVend && (
          <Pill className="bg-sky-400/10 text-sky-200" testId={`free-vend-${row.sn}`}>
            Free vend
          </Pill>
        )}
        {can("pins.factory.view") && !row.hasFactoryPin && (
          <Pill className="bg-secondary text-muted-foreground" testId={`no-factory-pin-${row.sn}`}>
            No factory PIN
          </Pill>
        )}
      </span>
      {reason && (
        <span className="mt-1 block truncate text-xs text-rose-200/80" title={reason}>
          {reason}
        </span>
      )}
    </div>
  );
}

function timeAgo(iso: string | null): string {
  if (!iso) return "Never";
  const seconds = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (Number.isNaN(seconds)) return iso;
  if (seconds < 60) return "Just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return formatIstStamp(iso).slice(0, 10);
}
