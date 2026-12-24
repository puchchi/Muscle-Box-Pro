"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { fetchEquipmentLog, fetchOperationsLog, type MachineCall } from "@/lib/adminMachineApi";
import type { EquipmentLogFilters, OperationsLogFilters } from "@shared/admin/machines";
import type { EquipmentLogRow, OperationsLogRow } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useCan, useMachineGuard } from "./machines/viewer";
import { ConsoleLink } from "./machines/ConsoleLink";
import { useLatest, useUrlState, useUrlDraft } from "./pageState";
import { Notice } from "./AdminUi";
import {
  Cell,
  Col,
  DataTable,
  FilterBar,
  FilterRange,
  formatIstStamp,
  Head,
  LoadMore,
  MachinesHeader,
  NoData,
  problemOf,
  ProblemPanel,
  SelectFilter,
  DateTimeFilter,
  TextFilter,
  type Problem,
} from "./machines/MachinesUi";

type Tab = "equipment" | "operations";

const TABS = [
  { id: "equipment", label: "Equipment Log", needs: "logs.equipment.view" },
  { id: "operations", label: "Operations Log", needs: "logs.operations.view" },
] as const;

const OPERATE_TYPE_LABEL: Record<string, string> = { "1": "Replenishment", "2": "Cleaning", "3": "Repair" };

export default function AdminMachineLogs() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Logs session={guard.session} />;
}

function Logs({ session }: { session: MachineViewer }) {
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const search = useSearchParams();
  const tabs = TABS.filter((t) => session.can.has(t.needs));
  const tab: Tab = (tabs.find((t) => t.id === search?.get("tab")) ?? tabs[0] ?? TABS[0]).id;
  const sn = search?.get("sn")?.trim() || undefined;

  const go = (next: { tab?: Tab; sn?: string | null }) => {
    const params = new URLSearchParams(window.location.search);
    const nextSn = next.sn === undefined ? sn : next.sn;
    if (nextSn) params.set("sn", nextSn);
    else params.delete("sn");
    params.set("tab", next.tab ?? tab);
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <MachinesShell session={session} section="logs">
      <MachinesHeader title="Machine logs" subtitle="What the machines reported. Times are IST." />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex gap-1" role="tablist" aria-label="Log">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => go({ tab: id })}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                tab === id ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              }`}
              data-testid={`tab-${id}`}
            >
              {label}
            </button>
          ))}
        </div>
        {sn && (
          <RemovableChip label={`Machine ID ${sn}`} onRemove={() => go({ sn: null })} testId="chip-sn" />
        )}
      </div>

      {tabs.length === 0 ? null : tab === "equipment" ? <EquipmentLog key={`e-${sn ?? ""}`} sn={sn} /> : <OperationsLog key={`o-${sn ?? ""}`} sn={sn} />}
    </MachinesShell>
  );
}

type CursorFetch<F, R> = (filters: F, cursor: string | null) => Promise<MachineCall<{ items: R[]; nextCursor: string | null }>>;

function useCursorList<F, R>(fetcher: CursorFetch<F, R>, filters: F) {
  const [rows, setRows] = useState<R[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [failedFrom, setFailedFrom] = useState<{ from: string | null } | null>(null);
  const latest = useLatest();

  const page = useCallback(
    async (from: string | null) => {
      const current = latest();
      setLoading(true);
      setFailedFrom(null);
      setProblem(null);
      if (!from) {
        setRows([]);
        setCursor(null);
      }
      const result = await fetcher(filters, from);
      if (!current()) return;
      setLoading(false);
      if (!result.ok) {
        setProblem(problemOf(result));
        setFailedFrom({ from });
        return;
      }
      setProblem(null);
      setRows((r) => (from ? [...r, ...result.data.items] : result.data.items));
      setCursor(result.data.nextCursor);
    },
    [fetcher, filters, latest],
  );

  useEffect(() => {
    void page(null);
  }, [page]);

  return {
    rows,
    cursor,
    loading,
    problem,
    retry: failedFrom ? () => void page(failedFrom.from) : undefined,
    emptyMessage: failedFrom ? "Couldn't load the log. Try again above." : undefined,
    more: () => page(cursor),
  };
}

function EquipmentLog({ sn }: { sn?: string }) {
  const [machineQ, setMachineQ] = useUrlState("machine");
  const [statusQ, setStatusQ] = useUrlState("status");
  const [fromQ, setFromQ] = useUrlState("from");
  const [toQ, setToQ] = useUrlState("to");
  const [code, setCode] = useUrlState("code");
  const [machine, setMachine] = useUrlDraft(machineQ);
  const [status, setStatus] = useUrlDraft(statusQ);
  const [from, setFrom] = useUrlDraft(fromQ);
  const [to, setTo] = useUrlDraft(toQ);
  const [run, setRun] = useState(0);
  const filters = useMemo<EquipmentLogFilters>(
    () => ({
      sn,
      code: code || undefined,
      machine: machineQ || undefined,
      status: (statusQ || undefined) as EquipmentLogFilters["status"],
      from: fromQ || undefined,
      to: toQ || undefined,
    }),
    [sn, code, machineQ, statusQ, fromQ, toQ, run],
  );
  const canOpen = useCan()("machines.list.view");
  const list = useCursorList<EquipmentLogFilters, EquipmentLogRow>(fetchEquipmentLog, filters);

  return (
    <>
      <ProblemPanel problem={list.problem} testId="equipment-error" onRetry={list.retry} />
      <FilterBar
        onSearch={() => {
          setMachineQ(machine.trim());
          setStatusQ(status);
          setFromQ(from);
          setToQ(to);
          setRun((n) => n + 1);
        }}
        onReset={() => {
          setMachine("");
          setStatus("");
          setFrom("");
          setTo("");
          setMachineQ("");
          setStatusQ("");
          setFromQ("");
          setToQ("");
          setCode("");
          setRun((n) => n + 1);
        }}
      >
        <TextFilter label="Machine" value={machine} onChange={setMachine} testId="filter-machine" />
        <SelectFilter
          label="Status"
          value={status}
          onChange={setStatus}
          options={[
            { value: "", label: "All" },
            { value: "normal", label: "Normal" },
            { value: "exception", label: "Exception" },
          ]}
          testId="filter-status"
        />
        <FilterRange>
          <DateTimeFilter label="From" value={from} onChange={setFrom} testId="filter-from" />
          <DateTimeFilter label="To" value={to} onChange={setTo} testId="filter-to" defaultTime="23:59" />
        </FilterRange>
      </FilterBar>

      {code && (
        <div className="mb-3">
          <RemovableChip
            label={`Fault ${code}`}
            onRemove={() => setCode("")}
            testId="chip-code"
          />
        </div>
      )}

      <DataTable testId="equipment-table">
        <Head>
          <Col>Machine Number</Col>
          <Col>Machine Name</Col>
          <Col>Machine ID</Col>
          <Col>Status</Col>
          <Col>Faults</Col>
          <Col>Time</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {list.rows.length === 0 ? (
            <NoData colSpan={6} loading={list.loading} message={list.emptyMessage} />
          ) : (
            list.rows.map((row, i) => (
              <tr key={`${row.sn}-${row.at}-${i}`} data-testid="row-equipment">
                <Cell className="whitespace-nowrap">{row.deviceExtNo || "—"}</Cell>
                <Cell>{row.machineName || "—"}</Cell>
                <Cell className="font-mono text-xs text-muted-foreground">
                  <MachineSn sn={row.sn} link={canOpen} />
                </Cell>
                <Cell>
                  <span className={`font-semibold ${row.status === "exception" ? "text-rose-300" : "text-foreground"}`}>
                    {row.status === "exception" ? "Exception" : "Normal"}
                  </span>
                </Cell>
                <Cell>
                  {row.faults.length === 0 ? (
                    <span className="text-muted-foreground">—</span>
                  ) : (
                    <span className="flex flex-wrap gap-1">
                      {row.faults.map((fault, j) => (
                        <button
                          key={`${fault.code}-${j}`}
                          type="button"
                          onClick={() => setCode(fault.code)}
                          title={`Show only ${fault.code}`}
                          className="rounded-full border border-rose-400/30 bg-rose-400/10 px-2 py-0.5 text-xs text-rose-200 hover:bg-rose-400/20 cursor-pointer"
                          data-testid={`fault-chip-${fault.code}`}
                        >
                          {fault.text ? `${fault.code}: ${fault.text}` : fault.code}
                        </button>
                      ))}
                    </span>
                  )}
                </Cell>
                <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{formatIstStamp(row.at)}</Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
      {list.cursor && <LoadMore onClick={list.more} loading={list.loading} />}
    </>
  );
}

function OperationsLog({ sn }: { sn?: string }) {
  const [machineQ, setMachineQ] = useUrlState("opMachine");
  const [typeQ, setTypeQ] = useUrlState("type");
  const [fromQ, setFromQ] = useUrlState("opFrom");
  const [toQ, setToQ] = useUrlState("opTo");
  const [machine, setMachine] = useUrlDraft(machineQ);
  const [type, setType] = useUrlDraft(typeQ);
  const [from, setFrom] = useUrlDraft(fromQ);
  const [to, setTo] = useUrlDraft(toQ);
  const [run, setRun] = useState(0);
  const filters = useMemo<OperationsLogFilters>(
    () => ({
      sn,
      machine: machineQ || undefined,
      operateType: (typeQ || undefined) as OperationsLogFilters["operateType"],
      from: fromQ || undefined,
      to: toQ || undefined,
    }),
    [sn, machineQ, typeQ, fromQ, toQ, run],
  );
  const canOpen = useCan()("machines.list.view");
  const list = useCursorList<OperationsLogFilters, OperationsLogRow>(fetchOperationsLog, filters);

  return (
    <>
      <div className="mb-4">
        <Notice testId="operations-help">
          What operators did on the machine, as the machine reported it. Entries sent while the machine was offline are
          lost. The machine keeps its own copy for 30 days.
        </Notice>
      </div>
      <ProblemPanel problem={list.problem} testId="operations-error" onRetry={list.retry} />
      <FilterBar
        onSearch={() => {
          setMachineQ(machine.trim());
          setTypeQ(type);
          setFromQ(from);
          setToQ(to);
          setRun((n) => n + 1);
        }}
        onReset={() => {
          setMachine("");
          setType("");
          setFrom("");
          setTo("");
          setMachineQ("");
          setTypeQ("");
          setFromQ("");
          setToQ("");
          setRun((n) => n + 1);
        }}
      >
        <TextFilter label="Machine" value={machine} onChange={setMachine} testId="filter-machine" />
        <SelectFilter
          label="Type"
          value={type}
          onChange={setType}
          options={[{ value: "", label: "All" }, ...Object.entries(OPERATE_TYPE_LABEL).map(([value, label]) => ({ value, label }))]}
          testId="filter-type"
        />
        <FilterRange>
          <DateTimeFilter label="From" value={from} onChange={setFrom} testId="filter-from" />
          <DateTimeFilter label="To" value={to} onChange={setTo} testId="filter-to" defaultTime="23:59" />
        </FilterRange>
      </FilterBar>

      <DataTable testId="operations-table">
        <Head>
          <Col>Machine Number</Col>
          <Col>Machine Name</Col>
          <Col>Machine ID</Col>
          <Col>Time</Col>
          <Col>Type</Col>
          <Col>Content</Col>
          <Col>Network (broadcast)</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {list.rows.length === 0 ? (
            <NoData colSpan={7} loading={list.loading} message={list.emptyMessage} />
          ) : (
            list.rows.map((row, i) => (
              <tr key={`${row.sn}-${row.receivedAt}-${i}`} data-testid="row-operation">
                <Cell className="whitespace-nowrap">{row.deviceExtNo || "—"}</Cell>
                <Cell>{row.machineName || "—"}</Cell>
                <Cell className="font-mono text-xs text-muted-foreground">
                  <MachineSn sn={row.sn} link={canOpen} />
                </Cell>
                <Cell className="whitespace-nowrap text-xs tabular-nums">
                  <span title={`Received ${formatIstStamp(row.receivedAt)}`}>{row.operateTimes || formatIstStamp(row.receivedAt)}</span>
                </Cell>
                <Cell>{OPERATE_TYPE_LABEL[String(row.operateType)] ?? "Other"}</Cell>
                <Cell>{row.content || "—"}</Cell>
                <Cell className="font-mono text-xs text-muted-foreground">{row.broadcastAddress || "—"}</Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
      {list.cursor && <LoadMore onClick={list.more} loading={list.loading} />}
    </>
  );
}

function MachineSn({ sn, link }: { sn: string; link: boolean }) {
  return link ? (
    <ConsoleLink href={`/${encodeURIComponent(sn)}`} className="text-primary hover:underline">
      {sn}
    </ConsoleLink>
  ) : (
    <>{sn}</>
  );
}

function RemovableChip({ label, onRemove, testId }: { label: string; onRemove: () => void; testId: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-2.5 py-1 text-xs text-foreground" data-testid={testId}>
      {label}
      <button type="button" onClick={onRemove} aria-label={`Clear ${label}`} className="rounded-full p-0.5 hover:bg-background cursor-pointer">
        <X className="h-3 w-3" aria-hidden />
      </button>
    </span>
  );
}
