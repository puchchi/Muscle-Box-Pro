"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchMachineSync } from "@/lib/adminOpsApi";
import type { MachineSync } from "@shared/admin/opsSchema";
import { Pill } from "../AdminUi";
import { formatIstStamp, problemOf, ProblemPanel, type Problem } from "./MachinesUi";
import { isOffline, isQuietRefusal, reportedLists, SYNC_LIST_LABEL, SYNC_OFFLINE_NOTE, SYNC_STATE_LABEL, syncHint } from "./syncRules";

export function SyncChips({ machine, testId }: { machine: MachineSync; testId: string }) {
  const offline = isOffline(machine);
  const lists = reportedLists(machine);
  if (lists.length === 0) return <span className="text-xs text-muted-foreground">No list reported yet.</span>;
  return (
    <ul className="flex flex-wrap gap-2" data-testid={testId}>
      {lists.map(({ name, list }) => {
        const state = offline ? SYNC_STATE_LABEL.offline : SYNC_STATE_LABEL[list.status];
        const hint = offline ? SYNC_OFFLINE_NOTE : syncHint(list, formatIstStamp);
        return (
          <li key={name} className={offline ? "opacity-60" : undefined} title={hint ?? undefined} data-testid={`${testId}-${name}`} data-state={offline ? "offline" : list.status}>
            <span className="mr-1.5 text-xs text-muted-foreground">{SYNC_LIST_LABEL[name]}</span>
            <Pill className={state.className}>{state.text}</Pill>
            {!offline && list.missing.length > 0 && (
              <span className="ml-1.5 text-xs text-amber-200">{list.missing.length} not downloaded</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function MachineSyncStrip({ sn }: { sn: string }) {
  const [machine, setMachine] = useState<MachineSync | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [hidden, setHidden] = useState(false);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const result = await fetchMachineSync(sn);
    setLoading(false);
    if (result.ok) {
      setProblem(null);
      setMachine(result.data.machine);
    } else if (isQuietRefusal(result.error.code) || result.error.code === "not_found") setHidden(true);
    else setProblem(problemOf(result));
  }, [sn]);

  useEffect(() => {
    void load();
  }, [load]);

  if (hidden) return null;
  if (problem) return <ProblemPanel problem={problem} testId="sync-error" />;
  if (!machine) return null;
  return (
    <section aria-label="Is it live on the machine" className="mb-5 rounded-2xl border border-border bg-card px-4 py-3" data-testid="machine-sync">
      <div className="mb-2 flex flex-wrap items-baseline gap-x-3">
        <h2 className="text-sm font-semibold text-foreground">Live on the machine</h2>
        <span className="text-xs text-muted-foreground">
          {isOffline(machine) ? SYNC_OFFLINE_NOTE : machine.reportedAt ? `Machine reported ${formatIstStamp(machine.reportedAt)}.` : "The machine has not reported its lists yet."}
        </span>
        <button type="button" onClick={() => void load()} disabled={loading} className="text-xs font-semibold text-primary hover:underline cursor-pointer disabled:opacity-50" data-testid="button-sync-refresh">
          Refresh
        </button>
      </div>
      <SyncChips machine={machine} testId="machine-sync-chips" />
    </section>
  );
}
