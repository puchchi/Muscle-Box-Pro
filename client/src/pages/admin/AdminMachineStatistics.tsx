"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchAdStats, fetchOrderStats, fetchSalesStats } from "@/lib/adminMachineApi";
import { fetchGameStats, machineOpsConfigured } from "@/lib/adminOpsApi";
import type { StatFilters } from "@shared/admin/machines";
import { STAT_PERIODS, type AdStats, type OrderStats, type SalesStats, type StatPeriod } from "@shared/admin/machinesSchema";
import type { GameStats } from "@shared/admin/opsSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { StatCard } from "./AdminUi";
import {
  Cell,
  Col,
  DataTable,
  FilterBar,
  FilterRange,
  formatIstStamp,
  formatRupees,
  Head,
  MachineLabel,
  MachinesHeader,
  NoData,
  problemOf,
  ProblemPanel,
  SelectFilter,
  TextFilter,
  type Problem,
} from "./machines/MachinesUi";
import { PAY_METHOD_LABEL } from "./machines/orderLabels";
import { saveCsv } from "./machines/csv";
import {
  adStatsCsv,
  csvName,
  defaultRange,
  gameStatsCsv,
  hourLabel,
  istToday,
  shiftDays,
  notReporting,
  orderStatsCsv,
  percent,
  PERIOD_LABEL,
  periodLabel,
  rangeErrors,
  salesStatsCsv,
  seconds1,
  sumByGame,
} from "./machines/statsRules";
import { WarningPanel } from "./machines/WarningPanel";
import { OwnerSelectFilters, useOwnerChoices } from "./machines/ownerBits";
import { GatedLink, machinePath } from "./machines/entityLinks";
import { readUrlParam, writeUrlParams } from "./machines/urlParams";

const REPORTS = [
  { id: "orders", label: "Order totals" },
  { id: "sales", label: "Sales" },
  { id: "ads", label: "Ads" },
  { id: "games", label: "Games" },
] as const;

type ReportId = (typeof REPORTS)[number]["id"];

// The games report lives on the ops API, which a franchise or operator session may not call.
const availableReports = (session: MachineViewer) =>
  REPORTS.filter((r) => r.id !== "games" || (machineOpsConfigured() && (session.role === "admin" || session.role === "partner")));

const QUICK_DAYS = [7, 30, 90] as const;

const reportOf = (raw: string | null, reports: ReadonlyArray<{ id: ReportId }>): ReportId => (reports.some((r) => r.id === raw) ? (raw as ReportId) : "orders");

type Draft = { machine: string; payMethod: string; goodsName: string; ad: string; game: string; from: string; to: string; franchiseId: string; partnerId: string };

const URL_PARAMS: Record<keyof Draft, string> = {
  machine: "machine",
  payMethod: "pay",
  goodsName: "drink",
  ad: "ad",
  game: "game",
  from: "from",
  to: "to",
  franchiseId: "franchiseId",
  partnerId: "partnerId",
};

const periodOf = (raw: string): StatPeriod => ((STAT_PERIODS as readonly string[]).includes(raw) ? (raw as StatPeriod) : "day");

type Result =
  | { report: "orders"; data: OrderStats }
  | { report: "sales"; data: SalesStats }
  | { report: "ads"; data: AdStats }
  | { report: "games"; data: GameStats };

function toFilters(period: StatPeriod, d: Draft): StatFilters {
  return {
    period,
    from: d.from,
    to: d.to,
    machine: d.machine.trim() || undefined,
    payMethod: (d.payMethod || undefined) as StatFilters["payMethod"],
    goodsName: d.goodsName.trim() || undefined,
    ad: d.ad.trim() || undefined,
    game: d.game.trim() || undefined,
    franchiseId: d.franchiseId || undefined,
    partnerId: d.partnerId || undefined,
  };
}

function scopeFilters(report: ReportId, f: StatFilters): StatFilters {
  return {
    ...f,
    payMethod: report === "orders" || report === "sales" ? f.payMethod : undefined,
    goodsName: report === "sales" ? f.goodsName : undefined,
    ad: report === "ads" ? f.ad : undefined,
    game: report === "games" ? f.game : undefined,
  };
}

async function load(report: ReportId, filters: StatFilters) {
  if (report === "orders") {
    const r = await fetchOrderStats(filters);
    return r.ok ? { ok: true as const, result: { report, data: r.data } as Result } : { ok: false as const, problem: problemOf(r) };
  }
  if (report === "sales") {
    const r = await fetchSalesStats(filters);
    return r.ok ? { ok: true as const, result: { report, data: r.data } as Result } : { ok: false as const, problem: problemOf(r) };
  }
  if (report === "games") {
    const r = await fetchGameStats(filters);
    return r.ok ? { ok: true as const, result: { report, data: r.data } as Result } : { ok: false as const, problem: problemOf(r) };
  }
  const r = await fetchAdStats(filters);
  return r.ok ? { ok: true as const, result: { report, data: r.data } as Result } : { ok: false as const, problem: problemOf(r) };
}

export default function AdminMachineStatistics() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Statistics session={guard.session} />;
}

function Statistics({ session }: { session: MachineViewer }) {
  const search = useSearchParams();
  const reports = availableReports(session);
  const [report, setReport] = useState<ReportId>(() => reportOf(readUrlParam("report", search) || null, reports));
  const [period, setPeriod] = useState<StatPeriod>(() => periodOf(readUrlParam("period", search)));
  const blank = (p: StatPeriod): Draft => ({
    machine: "",
    payMethod: "",
    goodsName: "",
    ad: "",
    game: "",
    franchiseId: "",
    partnerId: "",
    ...defaultRange(p, istToday(Date.now())),
  });
  const [initial] = useState(() => {
    const start = periodOf(readUrlParam("period", search));
    const next = blank(start);
    for (const [key, param] of Object.entries(URL_PARAMS) as [keyof Draft, string][]) {
      next[key] = readUrlParam(param, search) || next[key];
    }
    if (Object.keys(rangeErrors(start, next.from, next.to)).length > 0) Object.assign(next, defaultRange(start, istToday(Date.now())));
    return { period: start, draft: next };
  });
  const [draft, setDraft] = useState<Draft>(initial.draft);
  const [filters, setFilters] = useState<StatFilters>(() => toFilters(initial.period, initial.draft));
  const [attempt, setAttempt] = useState(0);
  const choices = useOwnerChoices();
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);

  useEffect(() => {
    let live = true;
    setLoading(true);
    setProblem(null);
    load(report, scopeFilters(report, filters))
      .catch(() => ({ ok: false as const, problem: { message: "Couldn't load this report.", issues: [] } }))
      .then((r) => {
        if (!live) return;
        setLoading(false);
        if (!r.ok) {
          setProblem(r.problem);
          setResult(null);
          return;
        }
        setProblem(null);
        setResult(r.result);
      });
    return () => {
      live = false;
    };
  }, [report, filters, attempt]);

  useEffect(() => {
    const range = defaultRange(filters.period, istToday(Date.now()));
    writeUrlParams({
      report: report === "orders" ? "" : report,
      period: filters.period === "day" ? "" : filters.period,
      machine: filters.machine ?? "",
      pay: filters.payMethod ?? "",
      drink: filters.goodsName ?? "",
      ad: filters.ad ?? "",
      game: filters.game ?? "",
      franchiseId: filters.franchiseId ?? "",
      partnerId: filters.partnerId ?? "",
      from: filters.from === range.from ? "" : (filters.from ?? ""),
      to: filters.to === range.to ? "" : (filters.to ?? ""),
    });
  }, [report, filters]);

  function apply(nextPeriod: StatPeriod, nextDraft: Draft) {
    const errors = rangeErrors(nextPeriod, nextDraft.from, nextDraft.to);
    if (Object.keys(errors).length > 0) {
      setProblem({ message: "Check the dates.", issues: Object.values(errors) });
      return;
    }
    setFilters(toFilters(nextPeriod, nextDraft));
  }

  function switchPeriod(next: StatPeriod) {
    const nextDraft = { ...draft, ...defaultRange(next, istToday(Date.now())) };
    setPeriod(next);
    setDraft(nextDraft);
    apply(next, nextDraft);
  }

  function quickRange(days: number) {
    const today = istToday(Date.now());
    const next = { ...draft, from: shiftDays(today, -(days - 1)), to: today };
    setDraft(next);
    apply(period, next);
  }

  function exportCsv() {
    if (!result) return;
    const { from, to } = result.data;
    const csv =
      result.report === "orders"
        ? orderStatsCsv(result.data)
        : result.report === "sales"
          ? salesStatsCsv(result.data)
          : result.report === "games"
            ? gameStatsCsv(result.data)
            : adStatsCsv(result.data);
    saveCsv(csvName(`${result.report}-${result.data.period}`, from, to), csv);
  }

  const set = (key: keyof Draft) => (value: string) => setDraft((d) => ({ ...d, [key]: value }));
  const shown = result?.report === report ? result : null;

  return (
    <MachinesShell session={session} section="statistics">
      <MachinesHeader
        title="Reports"
        subtitle="Completed orders, drinks sold, ad plays and game plays, added up by day, month or year. Dates are IST."
        action={
          <span title={!shown || shown.data.rows.length === 0 ? "Nothing to export yet" : undefined}>
            <Button
              type="button"
              variant="outline"
              onClick={exportCsv}
              disabled={!shown || shown.data.rows.length === 0}
              className="rounded-xl cursor-pointer"
              data-testid="button-export-stats"
            >
              <Download className="h-4 w-4" aria-hidden />
              Export CSV
            </Button>
          </span>
        }
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="Report">
          {reports.map((entry) => {
            const active = entry.id === report;
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setReport(entry.id)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
                data-testid={`tab-${entry.id}`}
              >
                {entry.label}
              </button>
            );
          })}
        </div>
        <div className="inline-flex rounded-lg border border-border bg-card p-0.5" role="group" aria-label="Group by">
          {STAT_PERIODS.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={p === period}
              onClick={() => switchPeriod(p)}
              className={`rounded-md px-3 py-1 text-sm font-medium transition-colors cursor-pointer ${
                p === period ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid={`period-${p}`}
            >
              {PERIOD_LABEL[p]}
            </button>
          ))}
        </div>
      </div>

      <FilterBar
        onSearch={() => apply(period, draft)}
        onReset={() => {
          const next = blank(period);
          setDraft(next);
          apply(period, next);
        }}
      >
        <TextFilter
          label="Machine"
          value={draft.machine}
          onChange={set("machine")}
          testId="filter-machine"
          placeholder={report === "games" ? "Serial, number or name" : "Machine serial"}
        />
        {(report === "orders" || report === "sales") && (
          <SelectFilter
            label="Payment Method"
            value={draft.payMethod}
            onChange={set("payMethod")}
            options={[{ value: "", label: "All" }, ...Object.entries(PAY_METHOD_LABEL).map(([value, label]) => ({ value, label }))]}
            testId="filter-pay"
          />
        )}
        <OwnerSelectFilters
          choices={choices}
          franchiseId={draft.franchiseId}
          partnerId={draft.partnerId}
          onFranchise={set("franchiseId")}
          onPartner={set("partnerId")}
        />
        {report === "sales" && <TextFilter label="Drink" value={draft.goodsName} onChange={set("goodsName")} testId="filter-goods" />}
        {report === "ads" && <TextFilter label="Program" value={draft.ad} onChange={set("ad")} testId="filter-ad" />}
        {report === "games" && <TextFilter label="Game" value={draft.game} onChange={set("game")} testId="filter-game" />}
        <FilterRange>
          <TextFilter label="From" type="date" value={draft.from} onChange={set("from")} testId="filter-from" />
          <TextFilter label="To" type="date" value={draft.to} onChange={set("to")} testId="filter-to" />
          {period === "day" && (
            <div className="flex gap-1" role="group" aria-label="Quick ranges">
              {QUICK_DAYS.map((days) => (
                <Button key={days} type="button" size="sm" variant="ghost" onClick={() => quickRange(days)} className="h-9 rounded-lg px-2 text-xs cursor-pointer" data-testid={`range-${days}`}>
                  Last {days} days
                </Button>
              ))}
            </div>
          )}
        </FilterRange>
      </FilterBar>

      <ProblemPanel problem={problem} testId="stats-error" onRetry={() => setAttempt((n) => n + 1)} />

      {report === "orders" && <OrderReport failed={Boolean(problem) && !shown} stats={shown?.report === "orders" ? shown.data : null} loading={loading} />}
      {report === "sales" && <SalesReport failed={Boolean(problem) && !shown} stats={shown?.report === "sales" ? shown.data : null} loading={loading} />}
      {report === "ads" && <AdReport failed={Boolean(problem) && !shown} stats={shown?.report === "ads" ? shown.data : null} loading={loading} />}
      {report === "games" && <GameReport failed={Boolean(problem) && !shown} stats={shown?.report === "games" ? shown.data : null} loading={loading} />}
    </MachinesShell>
  );
}

function Totals({ children }: { children: React.ReactNode }) {
  return <div className="mb-4 grid grid-cols-2 gap-3">{children}</div>;
}

const countText = (n: number | undefined) => (n === undefined ? "—" : n.toLocaleString("en-IN"));

function OrderReport({ stats, loading, failed }: { failed: boolean; stats: OrderStats | null; loading: boolean }) {
  return (
    <>
      <Totals>
        <StatCard label="Completed orders" value={countText(stats?.totals.orders)} testId="total-orders" />
        <StatCard label="Amount" value={stats ? formatRupees(stats.totals.amountInr) : "—"} testId="total-amount" />
      </Totals>
      <DataTable testId="stats-table">
        <Head>
          <Col>Period</Col>
          <Col>Machine</Col>
          <Col>Machine Name</Col>
          <Col align="right">Completed orders</Col>
          <Col align="right">Amount</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {!stats || stats.rows.length === 0 ? (
            <NoData colSpan={5} loading={loading} message={failed ? "Couldn't load this report." : "No completed orders in this period. They appear here as your machines sell."} />
          ) : (
            stats.rows.map((r) => (
              <tr key={`${r.period}-${r.sn}`} className="hover:bg-secondary/40 transition-colors">
                <Cell className="whitespace-nowrap">{periodLabel(r.period)}</Cell>
                <Cell>
                  <GatedLink need="machines.list.view" href={machinePath(r.sn)} className="hover:underline">
                    <MachineLabel deviceExtNo={r.deviceExtNo} sn={r.sn} />
                  </GatedLink>
                </Cell>
                <Cell>{r.machineName || "—"}</Cell>
                <Cell align="right" className="tabular-nums">{countText(r.orders)}</Cell>
                <Cell align="right" className="tabular-nums">{formatRupees(r.amountInr)}</Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
    </>
  );
}

function SalesReport({ stats, loading, failed }: { failed: boolean; stats: SalesStats | null; loading: boolean }) {
  return (
    <>
      <Totals>
        <StatCard label="Drinks made" value={countText(stats?.totals.drinks)} testId="total-drinks" />
        <StatCard label="Amount" value={stats ? formatRupees(stats.totals.amountInr) : "—"} testId="total-amount" />
      </Totals>
      <DataTable testId="stats-table">
        <Head>
          <Col>Period</Col>
          <Col>Drink</Col>
          <Col>Machine</Col>
          <Col>Machine Name</Col>
          <Col align="right">Drinks made</Col>
          <Col align="right">Amount</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {!stats || stats.rows.length === 0 ? (
            <NoData colSpan={6} loading={loading} message={failed ? "Couldn't load this report." : "No drinks made in this period. Sales appear here as your machines sell."} />
          ) : (
            stats.rows.map((r) => (
              <tr key={`${r.period}-${r.sn}-${r.goodsId}`} className="hover:bg-secondary/40 transition-colors">
                <Cell className="whitespace-nowrap">{periodLabel(r.period)}</Cell>
                <Cell>
                  <GatedLink need="goodsLibrary.view" href={`/goods/${encodeURIComponent(r.goodsId)}`} testId={`stats-drink-${r.goodsId}`}>
                    {r.goodsName}
                  </GatedLink>
                  <span className="block font-mono text-xs text-muted-foreground">{r.goodsId}</span>
                </Cell>
                <Cell>
                  <GatedLink need="machines.list.view" href={machinePath(r.sn)} className="hover:underline">
                    <MachineLabel deviceExtNo={r.deviceExtNo} sn={r.sn} />
                  </GatedLink>
                </Cell>
                <Cell>{r.machineName || "—"}</Cell>
                <Cell align="right" className="tabular-nums">{countText(r.drinks)}</Cell>
                <Cell align="right" className="tabular-nums">{formatRupees(r.amountInr)}</Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
    </>
  );
}

function AdReport({ stats, loading, failed }: { failed: boolean; stats: AdStats | null; loading: boolean }) {
  const off = stats ? notReporting(stats.machines) : [];
  const unknown = stats ? stats.machines.filter((m) => m.adStats === "unknown") : [];
  return (
    <>
      <p className="mb-4 text-sm text-muted-foreground" data-testid="ads-note">
        Machines send plays and clicks only when ad statistics is turned on in their settings. A machine with it off shows as Not reporting.
      </p>
      {off.length > 0 && (
        <div className="mb-4">
          <WarningPanel testId="ads-not-reporting">
            Not reporting: {off.map((m) => m.deviceExtNo || m.sn).join(", ")}. Ad statistics is off in their latest settings backup.
          </WarningPanel>
        </div>
      )}
      <Totals>
        <StatCard label="Plays" value={countText(stats?.totals.plays)} testId="total-plays" />
        <StatCard label="Clicks" value={countText(stats?.totals.clicks)} testId="total-clicks" />
      </Totals>
      <DataTable testId="stats-table">
        <Head>
          <Col>Period</Col>
          <Col>Ad</Col>
          <Col>Machine</Col>
          <Col>Machine Name</Col>
          <Col align="right">Plays</Col>
          <Col align="right">Clicks</Col>
          <Col>Scheduled</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {!stats || stats.rows.length === 0 ? (
            <NoData colSpan={7} loading={loading} message={failed ? "Couldn't load this report." : "No ad plays in this period."} />
          ) : (
            stats.rows.map((r) => (
              <tr key={`${r.period}-${r.sn}-${r.adId}`} className="hover:bg-secondary/40 transition-colors">
                <Cell className="whitespace-nowrap">{periodLabel(r.period)}</Cell>
                <Cell>
                  {r.adName ? (
                    <GatedLink need="ads.view" href={`/ads/${encodeURIComponent(r.adId)}`} testId={`stats-ad-${r.adId}`}>
                      {r.adName}
                    </GatedLink>
                  ) : (
                    <span className="text-muted-foreground">Deleted ad</span>
                  )}
                  <span className="block font-mono text-xs text-muted-foreground">{r.adId}</span>
                </Cell>
                <Cell>
                  <GatedLink need="machines.list.view" href={machinePath(r.sn)} className="hover:underline">
                    <MachineLabel deviceExtNo={r.deviceExtNo} sn={r.sn} />
                  </GatedLink>
                </Cell>
                <Cell>{r.machineName || "—"}</Cell>
                <Cell align="right" className="tabular-nums">{countText(r.plays)}</Cell>
                <Cell align="right" className="tabular-nums">{countText(r.clicks)}</Cell>
                <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">
                  {r.window ? `${formatIstStamp(r.window.startAt)} to ${formatIstStamp(r.window.endAt)}` : "—"}
                </Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
      {stats && stats.machines.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Ad statistics by machine</h2>
          <DataTable testId="ads-machines">
            <Head>
              <Col>Machine</Col>
              <Col>Machine Name</Col>
              <Col>Ad statistics</Col>
              <Col>Settings backed up</Col>
            </Head>
            <tbody className="divide-y divide-border/70">
              {stats.machines.map((m) => (
                <tr key={m.sn} data-testid={`ads-machine-${m.sn}`}>
                  <Cell>
                    <MachineLabel deviceExtNo={m.deviceExtNo} sn={m.sn} />
                  </Cell>
                  <Cell>{m.machineName || "—"}</Cell>
                  <Cell>
                    <span
                      className={`font-semibold ${m.adStats === "on" ? "text-emerald-200" : m.adStats === "off" ? "text-amber-300" : "text-muted-foreground"}`}
                    >
                      {m.adStats === "on" ? "Reporting" : m.adStats === "off" ? "Not reporting" : "No backup yet"}
                    </span>
                  </Cell>
                  <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{formatIstStamp(m.backedUpAt)}</Cell>
                </tr>
              ))}
            </tbody>
          </DataTable>
          {unknown.length > 0 && (
            <p className="mt-2 text-xs text-muted-foreground">
              No backup yet means the machine has not sent its settings, so we cannot tell whether it reports ads.
            </p>
          )}
        </div>
      )}
    </>
  );
}

function GameReport({ stats, loading, failed }: { failed: boolean; stats: GameStats | null; loading: boolean }) {
  const byGame = stats ? sumByGame(stats.rows) : [];
  return (
    <>
      <p className="mb-4 text-sm text-muted-foreground" data-testid="games-note">
        Plays of the games a machine shows while a drink is being made. A machine&apos;s first report only starts the counting, so its earlier plays are not here. Figures lag by about a minute.
      </p>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Shown" value={countText(stats?.totals.shown)} testId="total-shown" />
        <StatCard label="Touched" value={stats ? `${countText(stats.totals.touched)} (${percent(stats.totals.touchRate)})` : "—"} testId="total-touched" />
        <StatCard label="Hidden" value={stats ? `${countText(stats.totals.hidden)} (${percent(stats.totals.hideRate)})` : "—"} testId="total-hidden" />
        <StatCard label="Average open" value={stats ? seconds1(stats.totals.avgSeconds) : "—"} testId="total-avg" />
      </div>
      <DataTable testId="stats-table">
        <Head>
          <Col>Period</Col>
          <Col>Game</Col>
          <Col>Machine</Col>
          <Col>Machine Name</Col>
          <Col align="right">Shown</Col>
          <Col align="right">Touched</Col>
          <Col align="right">Hidden</Col>
          <Col align="right">Avg open</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {!stats || stats.rows.length === 0 ? (
            <NoData colSpan={8} loading={loading} message={failed ? "Couldn't load this report." : "No game plays yet."} />
          ) : (
            stats.rows.map((r) => (
              <tr key={`${r.period}-${r.sn}-${r.game}`} className="hover:bg-secondary/40 transition-colors" data-testid={`game-row-${r.period}-${r.sn}-${r.game}`}>
                <Cell className="whitespace-nowrap">{periodLabel(r.period)}</Cell>
                <Cell className="font-mono text-xs">{r.game}</Cell>
                <Cell>
                  <GatedLink need="machines.list.view" href={machinePath(r.sn)} className="hover:underline">
                    <MachineLabel deviceExtNo={r.deviceExtNo} sn={r.sn} />
                  </GatedLink>
                </Cell>
                <Cell>{r.machineName || "—"}</Cell>
                <Cell align="right" className="tabular-nums">{countText(r.shown)}</Cell>
                <Cell align="right" className="tabular-nums">
                  {countText(r.touched)} <span className="text-muted-foreground">({percent(r.touchRate)})</span>
                </Cell>
                <Cell align="right" className="tabular-nums">
                  {countText(r.hidden)} <span className="text-muted-foreground">({percent(r.hideRate)})</span>
                </Cell>
                <Cell align="right" className="tabular-nums">{seconds1(r.avgSeconds)}</Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>

      {stats && byGame.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">By game, all machines</h2>
          <DataTable testId="games-by-game">
            <Head>
              <Col>Game</Col>
              <Col align="right">Shown</Col>
              <Col align="right">Touch rate</Col>
              <Col align="right">Hide rate</Col>
              <Col align="right">Avg open</Col>
            </Head>
            <tbody className="divide-y divide-border/70">
              {byGame.map((g) => (
                <tr key={g.game} data-testid={`game-total-${g.game}`}>
                  <Cell className="font-mono text-xs">{g.game}</Cell>
                  <Cell align="right" className="tabular-nums">{countText(g.shown)}</Cell>
                  <Cell align="right" className="tabular-nums">{percent(g.touchRate)}</Cell>
                  <Cell align="right" className="tabular-nums">{percent(g.hideRate)}</Cell>
                  <Cell align="right" className="tabular-nums">{seconds1(g.avgSeconds)}</Cell>
                </tr>
              ))}
            </tbody>
          </DataTable>
        </div>
      )}

      {stats && stats.byHour.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">When games are played</h2>
          <p className="mb-2 text-xs text-muted-foreground">Hour of day in IST, over the whole range and every machine in it. Most shown first within an hour.</p>
          <DataTable testId="games-by-hour">
            <Head>
              <Col>Hour</Col>
              <Col>Game</Col>
              <Col align="right">Shown</Col>
              <Col align="right">Touched</Col>
              <Col align="right">Hidden</Col>
            </Head>
            <tbody className="divide-y divide-border/70">
              {stats.byHour.map((h) => (
                <tr key={`${h.hour}-${h.game}`} data-testid={`game-hour-${h.hour}-${h.game}`}>
                  <Cell className="whitespace-nowrap tabular-nums">{hourLabel(h.hour)}</Cell>
                  <Cell className="font-mono text-xs">{h.game}</Cell>
                  <Cell align="right" className="tabular-nums">{countText(h.shown)}</Cell>
                  <Cell align="right" className="tabular-nums">{countText(h.touched)}</Cell>
                  <Cell align="right" className="tabular-nums">{countText(h.hidden)}</Cell>
                </tr>
              ))}
            </tbody>
          </DataTable>
        </div>
      )}
    </>
  );
}
