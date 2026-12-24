"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { fetchSettings, fetchSettingsDiff, fetchSnapshots } from "@/lib/adminOpsApi";
import { machineIotConfigured, sendCommand } from "@/lib/machineIotApi";
import type { MachineSettings, SettingEntry, SettingsDiff, SnapshotRow } from "@shared/admin/opsSchema";
import { Card, Pill } from "../AdminUi";
import { Cell, Col, DataTable, formatIstStamp, Head, problemOf, ProblemPanel, type Problem } from "./MachinesUi";
import { WarningPanel } from "./WarningPanel";
import { VendorServiceCard } from "./VendorServiceCard";
import { deviceRows, groupLabel, orderedGroups, showValue } from "./deviceSettingsRules";
import { useCan } from "./viewer";

const entryText = (entry: SettingEntry | null) => (entry ? `${showValue(entry.value)}${entry.source === "local" ? " (set on the machine)" : ""}` : "not set");

export function MachineDeviceSettingsTab({ sn }: { sn: string }) {
  const canFetch = useCan()("remote.uploadLog.edit") && machineIotConfigured();
  const [data, setData] = useState<MachineSettings | null>(null);
  const [snapshots, setSnapshots] = useState<SnapshotRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [asking, setAsking] = useState(false);
  const [asked, setAsked] = useState(false);
  const [snapshotsProblem, setSnapshotsProblem] = useState<Problem | null>(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [diff, setDiff] = useState<SettingsDiff | null>(null);
  const [diffProblem, setDiffProblem] = useState<Problem | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const [settings, list] = await Promise.all([fetchSettings(sn), fetchSnapshots(sn)]);
    setLoading(false);
    setSnapshotsProblem(list.ok ? null : { message: "Couldn't load the list of snapshots.", issues: [] });
    if (list.ok) setSnapshots(list.data.items);
    if (!settings.ok) {
      setProblem(problemOf(settings));
      return;
    }
    setProblem(null);
    setData(settings.data);
  }, [sn]);

  useEffect(() => {
    void load();
  }, [load]);

  async function ask() {
    setAsking(true);
    setProblem(null);
    const result = await sendCommand(sn, "uploadSettings");
    setAsking(false);
    if (!result.ok) {
      setProblem({ message: result.error.message, issues: [...Object.entries(result.error.fieldErrors ?? {}).map(([k, v]) => `${k}: ${v}`), ...result.issues] });
      return;
    }
    setAsked(true);
  }

  async function compare(ids?: { from: number; to: number }) {
    setDiff(null);
    setDiffProblem(null);
    const result = await fetchSettingsDiff(sn, ids?.from, ids?.to);
    if (!result.ok) {
      setDiffProblem(problemOf(result));
      return;
    }
    setDiff(result.data);
  }

  const fetchButton = canFetch && (
    <Button type="button" size="sm" onClick={() => void ask()} disabled={asking} className="rounded-lg cursor-pointer" data-testid="button-fetch-settings">
      {asking ? "Asking…" : "Fetch settings"}
    </Button>
  );
  const snapshot = data?.snapshot ?? null;

  return (
    <div className="space-y-5" data-testid="machine-device-settings">
      <p className="text-sm text-muted-foreground">
        What the machine reported about itself. These are changed on the machine, not here. Fetch settings asks the machine to send them again.
      </p>
      <ProblemPanel problem={problem} testId="device-settings-error" onRetry={() => void load()} />
      <ProblemPanel problem={snapshotsProblem} testId="device-snapshots-error" onRetry={() => void load()} />
      {asked && (
        <WarningPanel testId="device-settings-asked">
          Asked the machine for its settings. It answers when it is idle and online. Press Refresh in a minute.
        </WarningPanel>
      )}

      {!loading && data && !snapshot && (
        <div className="rounded-xl border border-border bg-card px-5 py-8 text-center" data-testid="device-settings-empty">
          <p className="font-semibold text-foreground">This machine has not sent its settings yet.</p>
          <p className="mt-1 text-sm text-muted-foreground">{canFetch ? "Ask it to send them now." : "Someone who can send commands to the machine needs to fetch them."}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {fetchButton}
            <Button type="button" size="sm" variant="outline" onClick={() => void load()} disabled={loading} className="rounded-lg cursor-pointer">
              Refresh
            </Button>
          </div>
        </div>
      )}

      {snapshot && data && (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-foreground" data-testid="device-settings-taken">
              Taken {formatIstStamp(snapshot.takenAt)}. App {snapshot.appVersion}.
            </p>
            {data.changedSinceSnapshot === true && (
              <Pill className="bg-amber-400/15 text-amber-200" testId="device-settings-changed">
                Settings changed since this snapshot
              </Pill>
            )}
            {fetchButton}
            <Button type="button" size="sm" variant="outline" onClick={() => void load()} disabled={loading} className="rounded-lg cursor-pointer">
              Refresh
            </Button>
          </div>

          {orderedGroups(snapshot.groups).map(([id, entries]) => (
            <Card key={id} title={groupLabel(id)} testId={`settings-group-${id}`}>
              <dl className="grid grid-cols-1 gap-x-6 gap-y-2 px-4 py-3 sm:grid-cols-2 sm:px-5">
                {Object.entries(entries)
                  .sort(([a], [b]) => a.localeCompare(b))
                  .map(([key, entry]) => (
                    <div key={key} className="flex items-baseline justify-between gap-3 border-b border-border/50 pb-1.5 text-sm">
                      <dt className="min-w-0 break-all text-muted-foreground">{key}</dt>
                      <dd className="text-right font-medium text-foreground">
                        {showValue(entry.value)}
                        {entry.source === "local" && (
                          <span className="ml-2 inline-block align-middle">
                            <Pill className="bg-violet-400/15 text-violet-200">Changed on the machine</Pill>
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
              </dl>
            </Card>
          ))}

          {deviceRows(snapshot.device).length > 0 && (
            <Card title="Device" testId="settings-device">
              <dl className="grid grid-cols-1 gap-x-6 gap-y-2 px-4 py-3 sm:grid-cols-2 sm:px-5">
                {deviceRows(snapshot.device).map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-3 border-b border-border/50 pb-1.5 text-sm">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="break-all text-right font-medium text-foreground">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          )}

          <VendorServiceCard device={snapshot.device} takenAt={snapshot.takenAt} />

          {snapshot.packages.length > 0 && (
            <Card title="Installed apps" testId="settings-packages">
              <DataTable testId="packages-table">
                <Head>
                  <Col>Package</Col>
                  <Col align="right">Version code</Col>
                  <Col>Enabled</Col>
                </Head>
                <tbody className="divide-y divide-border/70">
                  {snapshot.packages.map((p) => (
                    <tr key={p.name}>
                      <Cell className="font-mono text-xs">{p.name}</Cell>
                      <Cell align="right" className="tabular-nums">{p.versionCode ?? "—"}</Cell>
                      <Cell>{p.enabled === undefined ? "—" : p.enabled ? "Yes" : "No"}</Cell>
                    </tr>
                  ))}
                </tbody>
              </DataTable>
            </Card>
          )}

          {snapshot.logFiles.length > 0 && (
            <Card title="Log files on the machine" note="So you know which days Fetch logs can send." testId="settings-logfiles">
              <ul className="divide-y divide-border/70 text-sm">
                {snapshot.logFiles.map((f) => (
                  <li key={f.name} className="flex justify-between gap-4 px-4 py-2 sm:px-5">
                    <span className="font-mono text-xs">{f.name}</span>
                    <span className="text-xs text-muted-foreground">{[f.kind, f.date, f.bytes === undefined ? null : `${f.bytes} bytes`].filter(Boolean).join(" · ")}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card title="Compare snapshots" note="The machine keeps its last 30." testId="settings-compare">
            <div className="space-y-3 px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-end gap-3">
                {(
                  [
                    ["From", from, setFrom],
                    ["To", to, setTo],
                  ] as const
                ).map(([label, value, set]) => (
                  <label key={label} className="text-sm text-muted-foreground">
                    <span className="mb-1 block">{label}</span>
                    <select
                      value={value}
                      onChange={(e) => set(e.target.value)}
                      className="h-9 rounded-lg border border-border bg-secondary/50 px-2 text-foreground cursor-pointer"
                      data-testid={`select-snapshot-${label.toLowerCase()}`}
                    >
                      <option value="">Choose</option>
                      {snapshots.map((s) => (
                        <option key={s.takenAtMs} value={s.takenAtMs}>
                          {formatIstStamp(s.takenAt)}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
                <Button type="button" size="sm" disabled={!from || !to} onClick={() => void compare({ from: Number(from), to: Number(to) })} className="rounded-lg cursor-pointer" data-testid="button-compare-chosen">
                  Compare
                </Button>
                <Button type="button" size="sm" variant="outline" onClick={() => void compare()} className="rounded-lg cursor-pointer" data-testid="button-compare-latest">
                  Latest against previous
                </Button>
              </div>
              <ProblemPanel problem={diffProblem} testId="settings-diff-error" />
              {diff && (
                <div data-testid="settings-diff">
                  <p className="mb-2 text-xs text-muted-foreground">
                    {formatIstStamp(diff.from.takenAt)} to {formatIstStamp(diff.to.takenAt)}
                  </p>
                  {diff.changes.length === 0 ? (
                    <p className="text-sm text-foreground" data-testid="settings-diff-none">
                      No settings differ between these two snapshots.
                    </p>
                  ) : (
                    <DataTable testId="settings-diff-table">
                      <Head>
                        <Col>Setting</Col>
                        <Col>Before</Col>
                        <Col>After</Col>
                      </Head>
                      <tbody className="divide-y divide-border/70">
                        {diff.changes.map((change) => (
                          <tr key={change.key}>
                            <Cell className="break-all font-mono text-xs">{change.key}</Cell>
                            <Cell className="break-all text-muted-foreground">{entryText(change.before)}</Cell>
                            <Cell className="break-all font-semibold text-foreground">{entryText(change.after)}</Cell>
                          </tr>
                        ))}
                      </tbody>
                    </DataTable>
                  )}
                </div>
              )}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
