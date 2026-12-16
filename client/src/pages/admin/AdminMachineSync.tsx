"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchFleetSync } from "@/lib/adminOpsApi";
import { SYNC_STATES, type MachineSync } from "@shared/admin/opsSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { ConsoleLink } from "./machines/ConsoleLink";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { Pill } from "./AdminUi";
import { Cell, Col, DataTable, FilterBar, formatIstStamp, Head, MachinesHeader, NoData, problemOf, ProblemPanel, TextFilter, type Problem } from "./machines/MachinesUi";
import { SyncChips } from "./machines/syncBits";
import { SYNC_STATE_LABEL } from "./machines/syncRules";

export default function AdminMachineSync() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Sync session={guard.session} />;
}

function Sync({ session }: { session: MachineViewer }) {
  const [text, setText] = useState("");
  const [applied, setApplied] = useState("");
  const [rows, setRows] = useState<MachineSync[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const result = await fetchFleetSync(applied);
    setLoading(false);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setRows(result.data.items);
    setCounts(result.data.counts);
  }, [applied]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <MachinesShell session={session} section="sync">
      <MachinesHeader
        title="Live on machines"
        subtitle="Whether each machine holds the menu, ads, voice prompts, payment methods and QR the server would send it now. It can take a moment to build."
      />
      <ProblemPanel problem={problem} testId="sync-fleet-error" />

      <ul className="mb-4 flex flex-wrap gap-2" aria-label="Machines by state" data-testid="sync-counts">
        {SYNC_STATES.map((state) => (
          <li key={state}>
            <Pill className={SYNC_STATE_LABEL[state].className} testId={`sync-count-${state}`}>
              {SYNC_STATE_LABEL[state].text}: {counts[state] ?? 0}
            </Pill>
          </li>
        ))}
      </ul>

      <FilterBar
        onSearch={() => setApplied(text.trim())}
        onReset={() => {
          setText("");
          setApplied("");
        }}
      >
        <TextFilter label="Machine" value={text} onChange={setText} testId="filter-sync-machine" />
      </FilterBar>

      <DataTable testId="sync-table">
        <Head>
          <Col>Machine</Col>
          <Col>Overall</Col>
          <Col>Lists</Col>
          <Col>Last seen</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {rows.length === 0 ? (
            <NoData colSpan={4} loading={loading} />
          ) : (
            rows.map((m) => (
              <tr key={m.sn} className="hover:bg-secondary/40 transition-colors" data-testid={`row-sync-${m.sn}`}>
                <Cell className="whitespace-nowrap">
                  <ConsoleLink href={`/${encodeURIComponent(m.sn)}`} className="font-semibold text-foreground hover:underline">
                    {m.machineName || m.sn}
                  </ConsoleLink>
                  {m.machineName && <span className="block font-mono text-xs text-muted-foreground">{m.sn}</span>}
                </Cell>
                <Cell>
                  <Pill className={SYNC_STATE_LABEL[m.overall].className} testId={`sync-overall-${m.sn}`}>
                    {SYNC_STATE_LABEL[m.overall].text}
                  </Pill>
                </Cell>
                <Cell>
                  <SyncChips machine={m} testId={`sync-chips-${m.sn}`} />
                </Cell>
                <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{formatIstStamp(m.lastSeen)}</Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
    </MachinesShell>
  );
}
