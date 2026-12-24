"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { acknowledgeAlert, fetchAlerts, resolveAlert } from "@/lib/adminOpsApi";
import { ALERT_STATES, type Alert, type AlertState } from "@shared/admin/opsSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { ConsoleLink } from "./machines/ConsoleLink";
import { MachinesShell } from "./machines/MachinesShell";
import { useCan, useMachineGuard } from "./machines/viewer";
import { Pill } from "./AdminUi";
import { useLatest, useUrlState, useUrlDraft } from "./pageState";
import { Cell, Col, ConfirmDialog, DataTable, FilterBar, formatIstStamp, Head, LoadMore, MachinesHeader, NoData, problemOf, ProblemPanel, TextFilter, type Problem } from "./machines/MachinesUi";
import { ALERT_LEVEL_LABEL, ALERT_STATE_LABEL } from "./machines/alertRules";

export default function AdminMachineAlerts() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Alerts session={guard.session} />;
}

function Alerts({ session }: { session: MachineViewer }) {
  const [stateParam, setState] = useUrlState("state", "open");
  const state = (ALERT_STATES as readonly string[]).includes(stateParam) ? (stateParam as AlertState) : "open";
  const [applied, setApplied] = useUrlState("sn");
  const [sn, setSn] = useUrlDraft(applied);
  const [rows, setRows] = useState<Alert[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [resolving, setResolving] = useState<Alert | null>(null);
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
      const result = await fetchAlerts(state, applied, from);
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
    [state, applied, latest],
  );

  useEffect(() => {
    void page(null);
  }, [page]);

  const onAct = (alert: Alert, action: "acknowledge" | "resolve") => (action === "resolve" ? setResolving(alert) : void act(alert, action));

  async function act(alert: Alert, action: "acknowledge" | "resolve") {
    const id = `${alert.sn}|${alert.key}`;
    setBusy(id);
    const result = await (action === "acknowledge" ? acknowledgeAlert : resolveAlert)(alert.sn, alert.key);
    setBusy(null);
    if (result.ok) {
      setProblem(null);
      setRows((r) => r.map((row) => (row.sn === alert.sn && row.key === alert.key ? result.data.alert : row)));
      return;
    }
    if (result.error.code === "not_found") {
      await page(null);
      return;
    }
    setProblem(problemOf(result));
  }

  return (
    <MachinesShell session={session} section="alerts">
      <MachinesHeader
        title="Alerts"
        subtitle="Problems the machines have reported that are still open. Support gets one email digest for an offline machine, a fault open 15 minutes, a power gap, a crash or a failed drink."
      />
      <ProblemPanel problem={problem} testId="alerts-error" onRetry={failedFrom ? () => void page(failedFrom.from) : undefined} />

      <div className="mb-4 flex flex-wrap gap-1" role="tablist" aria-label="Alert state">
        {ALERT_STATES.map((entry) => (
          <button
            key={entry}
            type="button"
            role="tab"
            aria-selected={entry === state}
            onClick={() => setState(entry)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
              entry === state ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
            }`}
            data-testid={`tab-alerts-${entry}`}
          >
            {ALERT_STATE_LABEL[entry].text}
          </button>
        ))}
      </div>

      <FilterBar
        onSearch={() => setApplied(sn.trim())}
        onReset={() => {
          setSn("");
          setApplied("");
        }}
      >
        <TextFilter label="Machine serial" value={sn} onChange={setSn} testId="filter-alert-sn" />
      </FilterBar>

      <DataTable testId="alerts-table">
        <Head>
          <Col>Machine</Col>
          <Col>Alert</Col>
          <Col align="right">Count</Col>
          <Col>Opened</Col>
          <Col>Last event</Col>
          <Col>State</Col>
          <Col>
            <span className="sr-only">Actions</span>
          </Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {rows.length === 0 ? (
            <NoData colSpan={7} loading={loading} message={failedFrom ? "Couldn't load the alerts. Try again above." : undefined} />
          ) : (
            rows.map((alert) => <AlertRow key={`${alert.sn}|${alert.key}`} alert={alert} busy={busy === `${alert.sn}|${alert.key}`} onAct={onAct} />)
          )}
        </tbody>
      </DataTable>
      {cursor && <LoadMore onClick={() => page(cursor)} loading={loading} />}
      <ConfirmDialog
        open={resolving !== null}
        title="Resolve this alert?"
        message={resolving ? `${resolving.machineName || resolving.sn}: ${resolving.text}. A resolved alert can't be reopened.` : ""}
        confirmLabel="Resolve"
        onConfirm={() => {
          if (resolving) void act(resolving, "resolve");
          setResolving(null);
        }}
        onClose={() => setResolving(null)}
        testId="confirm-resolve-alert"
      />
    </MachinesShell>
  );
}

function AlertRow({ alert, busy, onAct }: { alert: Alert; busy: boolean; onAct: (alert: Alert, action: "acknowledge" | "resolve") => void }) {
  const canEdit = useCan()("alerts.edit");
  const level = ALERT_LEVEL_LABEL[alert.level];
  const state = ALERT_STATE_LABEL[alert.state];
  const id = `${alert.sn}-${alert.key}`;
  return (
    <tr className="hover:bg-secondary/40 transition-colors" data-testid={`row-alert-${id}`}>
      <Cell className="whitespace-nowrap">
        <ConsoleLink href={`/${encodeURIComponent(alert.sn)}`} className="font-semibold text-foreground hover:underline">
          {alert.machineName || alert.sn}
        </ConsoleLink>
        {alert.machineName && <span className="block font-mono text-xs text-muted-foreground">{alert.sn}</span>}
      </Cell>
      <Cell className="min-w-[14rem] max-w-[24rem]">
        <span className="flex flex-wrap items-center gap-2">
          <Pill className={level.className}>{level.text}</Pill>
          <span className="break-words text-foreground">{alert.text}</span>
        </span>
        <span className="mt-1 block font-mono text-xs text-muted-foreground">{alert.key}</span>
        {alert.notifiedAt && <span className="block text-xs text-muted-foreground">Named in the email digest {formatIstStamp(alert.notifiedAt)}</span>}
      </Cell>
      <Cell align="right" className="tabular-nums">{alert.count}</Cell>
      <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{formatIstStamp(alert.openedAt)}</Cell>
      <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{formatIstStamp(alert.lastAt)}</Cell>
      <Cell>
        <Pill className={state.className} testId={`alert-state-${id}`}>
          {state.text}
        </Pill>
        {alert.state === "acknowledged" && alert.acknowledgedBy && <span className="mt-1 block text-xs text-muted-foreground">by {alert.acknowledgedBy}</span>}
        {alert.state === "resolved" && alert.resolvedBy && <span className="mt-1 block text-xs text-muted-foreground">by {alert.resolvedBy}</span>}
      </Cell>
      <Cell>
        {canEdit && alert.state !== "resolved" && (
          <span className="flex gap-2">
            {alert.state === "open" && (
              <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => onAct(alert, "acknowledge")} className="rounded-lg cursor-pointer" data-testid={`button-ack-${id}`}>
                Acknowledge
              </Button>
            )}
            <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => onAct(alert, "resolve")} className="rounded-lg cursor-pointer" data-testid={`button-resolve-${id}`}>
              Resolve
            </Button>
          </span>
        )}
      </Cell>
    </tr>
  );
}
