"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { fetchFleetSync } from "@/lib/adminOpsApi";
import type { MachineSync } from "@shared/admin/opsSchema";
import { Pill } from "../AdminUi";
import { ConsoleLink } from "./ConsoleLink";
import { formatIstStamp, problemOf, ProblemPanel, type Problem } from "./MachinesUi";
import { isQuietRefusal, SYNC_OFFLINE_NOTE, SYNC_STATE_LABEL } from "./syncRules";

const names = (ids: string[], adNames: ReadonlyMap<string, string>) => ids.map((id) => adNames.get(id) ?? id).join(", ");

export function AdsLivePanel({ adNames, auto }: { adNames: ReadonlyMap<string, string>; auto: boolean }) {
  const [machines, setMachines] = useState<MachineSync[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [synced, setSynced] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    const result = await fetchFleetSync("");
    setLoading(false);
    if (!result.ok) {
      if (isQuietRefusal(result.error.code)) setHidden(true);
      else setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setMachines(result.data.items);
    setSynced(result.data.adNames ?? {});
  }, []);

  useEffect(() => {
    if (auto) void load();
  }, [auto, load]);

  if (hidden) return null;

  const known = new Map([...Array.from(adNames), ...Object.entries(synced)]);

  return (
    <section aria-label="Are the ads live on the machines" className="mb-6 rounded-2xl border border-border bg-card" data-testid="ads-live">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Live on the machines</h2>
          <p className="text-xs text-muted-foreground">Whether each machine holds the ads the server would send it now.</p>
        </div>
        <Button type="button" size="sm" variant="outline" onClick={() => void load()} disabled={loading} className="rounded-lg cursor-pointer" data-testid="button-ads-live-refresh">
          {loading ? "Checking…" : machines ? "Refresh" : "Check machines"}
        </Button>
      </div>
      <div className="px-4 py-3">
        <ProblemPanel problem={problem} testId="ads-live-error" />
        {machines && machines.length === 0 && <p className="text-sm text-muted-foreground">No machines to show.</p>}
        {machines && machines.length > 0 && (
          <ul className="divide-y divide-border/70">
            {machines.map((m) => {
              const ads = m.lists.ads;
              const offline = m.overall === "offline" || ads?.status === "offline";
              const state = offline ? SYNC_STATE_LABEL.offline : ads ? SYNC_STATE_LABEL[ads.status] : SYNC_STATE_LABEL.unknown;
              return (
                <li key={m.sn} className={`py-3 ${offline ? "opacity-60" : ""}`} data-testid={`ads-live-${m.sn}`} data-state={offline ? "offline" : (ads?.status ?? "unknown")}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <ConsoleLink href={`/${encodeURIComponent(m.sn)}`} className="font-semibold text-foreground hover:underline">
                      {m.machineName || m.sn}
                    </ConsoleLink>
                    <Pill className={state.className} testId={`ads-live-state-${m.sn}`}>
                      {state.text}
                    </Pill>
                    {!offline && ads?.loadedAt && <span className="text-xs text-muted-foreground">Last loaded {formatIstStamp(ads.loadedAt)}</span>}
                  </div>
                  {offline && <p className="mt-1 text-xs text-muted-foreground">{SYNC_OFFLINE_NOTE}</p>}
                  {!offline && ads?.status === "waiting" && (
                    <p className="mt-1 text-xs text-amber-200" data-testid={`ads-live-waiting-${m.sn}`}>
                      The machine still has the older version of the ads.
                    </p>
                  )}
                  {!offline && ads && ads.missing.length > 0 && (
                    <p className="mt-1 text-xs text-amber-200" data-testid={`ads-live-missing-${m.sn}`}>
                      Not on screen yet, the file has not downloaded: {names(ads.missing, known)}
                    </p>
                  )}
                  {!offline && ads && ads.playing.length > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground" data-testid={`ads-live-playing-${m.sn}`}>
                      Showing now: {names(ads.playing, known)}
                    </p>
                  )}
                  {!offline && ads?.detail && <p className="mt-1 text-xs text-rose-300">{ads.detail}</p>}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
