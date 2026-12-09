"use client";

import { useEffect, useState } from "react";
import type { Machine } from "@shared/admin/machinesSchema";
import { fetchReleases } from "@/lib/appsApi";
import { Card, Field, Fields, Pill } from "../AdminUi";
import { formatIstStamp } from "./MachinesUi";
import {
  appVersionLabel,
  gsAppLabel,
  GS_STATE_LABEL,
  isStaleReport,
  releaseNames,
  seesApp,
  UPDATE_STATE_LABEL,
  versionByCode,
} from "./appRules";

function useReleaseNames(wanted: boolean): ReadonlyMap<number, string> {
  const [names, setNames] = useState<ReadonlyMap<number, string>>(new Map());
  useEffect(() => {
    if (!wanted) return;
    fetchReleases().then((result) => {
      if (result.ok) setNames(releaseNames(result.data.items));
    });
  }, [wanted]);
  return names;
}

function Row({ label, children, testId }: { label: string; children: React.ReactNode; testId?: string }) {
  return (
    <div className="grid items-baseline gap-x-4 px-4 py-2 sm:grid-cols-[14rem_minmax(0,1fr)] sm:px-5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-sm text-foreground" data-testid={testId}>
        {children}
      </dd>
    </div>
  );
}

export function AppPanel({ machine, online }: { machine: Machine; online: boolean }) {
  const names = useReleaseNames(seesApp(machine) && (machine.offeredVersionCode != null || Boolean(machine.updateTarget)));
  if (!seesApp(machine)) return null;

  if (machine.appVersionCode === null) {
    return (
      <Card title="App" testId="card-machine-app">
        <Fields>
          <Field label="Version" value="Not reported yet" testId="app-version" />
        </Fields>
        <p className="border-t border-border/70 px-4 py-3 text-sm text-muted-foreground sm:px-5" data-testid="app-not-reported">
          This machine still runs an older app or the vendor app, which don&apos;t report a version.
        </p>
      </Card>
    );
  }

  const stale = !online && isStaleReport(machine.appReportedAt);
  const state = machine.updateState ? UPDATE_STATE_LABEL[machine.updateState] : null;
  const gsApps = Object.entries(machine.gsApps ?? {});

  return (
    <Card title="App" testId="card-machine-app">
      <Fields>
        <Field label="Version" value={appVersionLabel(machine.appVersionName, machine.appVersionCode)} testId="app-version" />
        <Field label="Build" value={machine.appBuild ?? null} mono testId="app-build" />
        <Field
          label="Reported"
          value={machine.appReportedAt ? formatIstStamp(machine.appReportedAt) : null}
          testId="app-reported"
        />
        <Row label="Update" testId="app-update">
          {state ? (
            <>
              <Pill className={stale ? "bg-secondary text-muted-foreground" : state.className} testId="app-update-state">
                {state.text}
              </Pill>
              {machine.updateState !== "idle" && machine.updateTarget ? (
                <span className="ml-2 text-xs text-muted-foreground">to {versionByCode(machine.updateTarget, names)}</span>
              ) : null}
              {stale && machine.appReportedAt && (
                <span className="ml-2 text-xs text-muted-foreground" data-testid="app-update-stale">
                  as of {formatIstStamp(machine.appReportedAt)}
                </span>
              )}
              {machine.updateState === "failed" && machine.updateError && (
                <span className="mt-1 block text-xs text-rose-200/80" data-testid="app-update-error">
                  {machine.updateError}
                </span>
              )}
            </>
          ) : (
            "—"
          )}
        </Row>
        <Field
          label="Offered version"
          value={machine.offeredVersionCode != null ? versionByCode(machine.offeredVersionCode, names) : null}
          testId="app-offered"
        />
      </Fields>
      <div className="border-t border-border/70 px-4 py-3 sm:px-5" data-testid="app-gs">
        <p className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
          Vendor apps
          {machine.gsEnabled && (
            <Pill className="bg-rose-400/15 text-rose-200" testId="app-gs-enabled">
              GS enabled
            </Pill>
          )}
        </p>
        {gsApps.length === 0 ? (
          <p className="text-sm text-muted-foreground">Not reported.</p>
        ) : (
          <table className="w-full text-sm">
            <tbody>
              {gsApps.map(([packageName, gs]) => (
                <tr key={packageName} data-testid={`gs-${packageName}`}>
                  <td className="py-0.5 pr-4 text-foreground">{gsAppLabel(packageName)}</td>
                  <td className={`py-0.5 ${GS_STATE_LABEL[gs].className}`}>{GS_STATE_LABEL[gs].text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  );
}
