"use client";

import { useCallback, useEffect, useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fetchAd, fetchAllMachines, setAdSchedules, updateAd } from "@/lib/adminMachineApi";
import type { Ad, MachineRow } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { ActivityLinks } from "./machines/ActivityLinks";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard, useViewer } from "./machines/viewer";
import { Card, Pill, SuccessPanel } from "./AdminUi";
import { AdForm, AdPreview, mediaOfAd } from "./machines/AdForm";
import { MachineLinks } from "./machines/entityLinks";
import { DISCARD_MESSAGE, useUnsavedGuard, useListHref } from "./pageState";
import { inputClass } from "./machines/formBits";
import { appStartNotice } from "./machines/mediaBits";
import { EndField, FieldError, MachinePicker, TimeField } from "./machines/scopeBits";
import {
  blankRow,
  MAX_SCHEDULE_ROWS,
  rowsOf,
  scheduleState,
  validateSchedules,
  type ScheduleRow,
  type ScheduleState,
} from "./machines/adRules";
import { ConfirmDialog, formatIstStamp, MachinesHeader, problemOf, ProblemPanel, type Problem } from "./machines/MachinesUi";

export default function AdminMachineAdDetail({ adId }: { adId: string }) {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <AdDetail session={guard.session} adId={adId} />;
}

function AdDetail({ session, adId }: { session: MachineViewer; adId: string }) {
  const [ad, setAd] = useState<Ad | null>(null);
  const [machines, setMachines] = useState<MachineRow[]>([]);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loadCount, setLoadCount] = useState(0);
  const [machinesProblem, setMachinesProblem] = useState<Problem | null>(null);
  const [formDirty, setFormDirty] = useState(false);
  const [schedulesDirty, setSchedulesDirty] = useState(false);
  const canEdit = session.can.has("ads.edit");
  const listHref = useListHref("/ads");
  useUnsavedGuard(formDirty || schedulesDirty);

  const load = useCallback(async () => {
    const result = await fetchAd(adId);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setAd(result.data.ad);
    setLoadCount((n) => n + 1);
  }, [adId]);

  const loadMachines = useCallback(async () => {
    const result = await fetchAllMachines();
    setMachinesProblem(problemOf(result));
    if (result.ok) setMachines(result.data);
  }, []);

  useEffect(() => {
    void load();
    void loadMachines();
  }, [load, loadMachines]);

  // Reloading remounts both cards, so the other card's edits need consent.
  const reload = (otherDirty: boolean) => {
    if (otherDirty && !window.confirm(DISCARD_MESSAGE)) return;
    void load();
  };

  useEffect(() => {
    if (loadCount === 1 && window.location.hash === "#where-shown") {
      document.getElementById("where-shown")?.scrollIntoView({ block: "start" });
    }
  }, [loadCount]);

  return (
    <MachinesShell session={session} section="ads">
      <MachinesHeader
        title={ad ? ad.name : "Ad"}
        action={<ActivityLinks report={{ report: "ads", ad: adId }} />}
        subtitle={
          <span className="flex flex-wrap items-center gap-2">
            <ConsoleLink href={listHref} className="text-primary hover:underline">
              Ads
            </ConsoleLink>
            <span aria-hidden>/</span>
            <span className="font-mono text-xs">{adId}</span>
            {ad && (
              <span className="text-xs">
                Last edited {formatIstStamp(ad.updatedAt)}
                {ad.updatedBy ? ` by ${ad.updatedBy}` : ""}.
              </span>
            )}
          </span>
        }
      />

      <ProblemPanel problem={problem} testId="ad-error" onRetry={ad ? undefined : () => void load()} />
      <ProblemPanel problem={machinesProblem} testId="ad-machines-error" onRetry={() => void loadMachines()} />
      {notice && (
        <div className="mb-4">
          <SuccessPanel testId="ad-notice">{notice}</SuccessPanel>
        </div>
      )}

      {ad && !canEdit && <AdReadOnly ad={ad} />}

      {ad && canEdit && (
        <div className="space-y-5">
          <Card title="Ad details" testId="card-ad">
            <div className="p-4 sm:p-5">
              <AdForm
                key={`form-${loadCount}`}
                ad={ad}
                submitLabel="Save ad"
                onSubmit={(input) => updateAd(ad.adId, input, ad.version)}
                onReload={() => reload(schedulesDirty)}
                onDirtyChange={setFormDirty}
                onSaved={(saved, restartPending) => {
                  setAd(saved);
                  setNotice(saved.schedules.length > 0 ? appStartNotice(restartPending) : "Saved.");
                }}
              />
            </div>
          </Card>

          <ScheduleCard
            key={`schedules-${loadCount}`}
            ad={ad}
            machines={machines}
            onReload={() => reload(formDirty)}
            onDirtyChange={setSchedulesDirty}
            onSaved={(saved, restartPending) => {
              setAd(saved);
              setNotice(appStartNotice(restartPending));
            }}
          />
        </div>
      )}
    </MachinesShell>
  );
}

const STATE_LABEL: Record<ScheduleState, { text: string; className: string }> = {
  live: { text: "Showing now", className: "bg-emerald-400/15 text-emerald-200" },
  upcoming: { text: "Upcoming", className: "bg-sky-400/15 text-sky-200" },
  ended: { text: "Ended", className: "bg-secondary text-muted-foreground" },
};

function AdReadOnly({ ad }: { ad: Ad }) {
  const now = Date.now();
  return (
    <div className="space-y-5" data-testid="ad-readonly">
      <p className="text-sm text-muted-foreground">You can view ads but not change them.</p>
      <Card title="Ad details" testId="card-ad">
        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:p-5">
          <AdPreview media={mediaOfAd(ad)} width={144} />
          <div className="min-w-0 text-sm">
            <p className="font-semibold text-foreground">{ad.name}</p>
            <p className="mt-1 text-muted-foreground">{ad.description || "No description."}</p>
          </div>
        </div>
      </Card>
      <Card id="where-shown" title="Where shown" note="Times are India time (IST)." testId="card-where-shown">
        {ad.schedules.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground sm:p-5">Not shown on any machine.</p>
        ) : (
          <ul className="divide-y divide-border/70">
            {ad.schedules.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center gap-3 p-4 text-sm sm:px-5">
                <Pill className={STATE_LABEL[scheduleState(s, now)].className}>{STATE_LABEL[scheduleState(s, now)].text}</Pill>
                <span className="text-foreground">{s.allMachines ? "All machines" : <MachineLinks sns={s.sns} />}</span>
                <span className="text-muted-foreground">
                  {formatIstStamp(s.startAt)} to {formatIstStamp(s.endAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

const comparable = (rows: ScheduleRow[]) => JSON.stringify(rows.map(({ key: _key, ...row }) => row));

const asIst = (value: string) => (value ? `${value}:00+05:30` : null);

function ScheduleCard({
  ad,
  machines,
  onSaved,
  onReload,
  onDirtyChange,
}: {
  ad: Ad;
  machines: MachineRow[];
  onDirtyChange: (dirty: boolean) => void;
  onSaved: (ad: Ad, restartPending: number) => void;
  onReload: () => void;
}) {
  const [baseline, setBaseline] = useState<ScheduleRow[]>(() => rowsOf(ad.schedules));
  const [rows, setRows] = useState<ScheduleRow[]>(baseline);
  const [confirmEmpty, setConfirmEmpty] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<Problem | null>(null);
  const [stale, setStale] = useState(false);
  const [saving, setSaving] = useState(false);
  const now = Date.now();
  const isAdmin = useViewer().role === "admin";

  const update = (key: string, patch: Partial<ScheduleRow>) =>
    setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)));

  const dirty = comparable(rows) !== comparable(baseline);
  useEffect(() => onDirtyChange(dirty), [dirty, onDirtyChange]);

  async function save(confirmed = false) {
    setStatus(null);
    const checked = validateSchedules(rows);
    setErrors(checked.errors);
    if (!checked.input) {
      setProblem({ message: "Some rows need fixing.", issues: [] });
      return;
    }
    if (!confirmed && checked.input.length === 0 && ad.schedules.length > 0) {
      setConfirmEmpty(true);
      return;
    }
    setConfirmEmpty(false);
    setSaving(true);
    const result = await setAdSchedules(ad.adId, checked.input, ad.version);
    setSaving(false);
    if (!result.ok) {
      setErrors(result.error.fieldErrors ?? {});
      setProblem(problemOf(result));
      setStale(result.error.code === "stale_write");
      return;
    }
    setProblem(null);
    setStale(false);
    const next = rowsOf(result.data.ad.schedules);
    setBaseline(next);
    setRows(next);
    setStatus("Saved.");
    onSaved(result.data.ad, result.data.restartPending ?? 0);
  }

  const nextSort = rows.reduce((max, r) => Math.max(max, Number(r.sort) || 0), 0) + (rows.length ? 1 : 0);

  return (
    <Card
      id="where-shown"
      title="Where shown"
      note="Each row picks the machines that play this ad and the dates it plays. A machine can be in only one row. Times are India time (IST)."
      testId="card-where-shown"
    >
      <div className="space-y-4 p-4 sm:p-5">
        <ProblemPanel problem={problem} testId="schedules-error" />
        {stale && (
          <Button type="button" variant="outline" size="sm" onClick={onReload} className="rounded-xl cursor-pointer" data-testid="button-reload-schedules">
            Reload
          </Button>
        )}
        {errors.schedules && (
          <p className="text-xs text-rose-300" role="alert">
            {errors.schedules}
          </p>
        )}

        {rows.length === 0 && (
          <p className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground" data-testid="no-schedules">
            Not shown on any machine yet. Add a row to choose machines and a time window.
          </p>
        )}

        {rows.map((row, i) => {
          const at = `schedules.${i}`;
          const state = row.start && row.end && row.start < row.end ? scheduleState({ startAt: asIst(row.start), endAt: asIst(row.end) }, now) : null;
          return (
            <fieldset key={row.key} className="rounded-xl border border-border bg-secondary/20 p-4" data-testid={`schedule-row-${i}`}>
              <legend className="sr-only">Row {i + 1}</legend>
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  Row {i + 1}
                  {state && <Pill className={STATE_LABEL[state].className}>{STATE_LABEL[state].text}</Pill>}
                </span>
                <button
                  type="button"
                  onClick={() => setRows((rs) => rs.filter((r) => r.key !== row.key))}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-rose-300 hover:bg-rose-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer pointer-coarse:min-h-11"
                  data-testid={`remove-row-${i}`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden />
                  Remove
                </button>
              </div>

              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-muted-foreground">Machines</p>
                  <div className="flex flex-wrap gap-4 text-sm text-foreground">
                    {isAdmin && (
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name={`machines-${row.key}`}
                          checked={row.allMachines}
                          onChange={() => update(row.key, { allMachines: true })}
                          className="h-4 w-4 accent-primary"
                          data-testid={`all-machines-${i}`}
                        />
                        All machines
                      </label>
                    )}
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name={`machines-${row.key}`}
                        checked={!row.allMachines}
                        onChange={() => update(row.key, { allMachines: false })}
                        className="h-4 w-4 accent-primary"
                        data-testid={`chosen-machines-${i}`}
                      />
                      Chosen machines{row.sns.length > 0 ? ` (${row.sns.length})` : ""}
                    </label>
                  </div>
                  {!row.allMachines && (
                    <MachinePicker machines={machines} chosen={row.sns} onChange={(sns) => update(row.key, { sns })} testId={`picker-${i}`} />
                  )}
                  <FieldError error={errors[`${at}.sns`]} testId={`error-${at}.sns`} />
                </div>

                <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_6rem] lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_6rem]">
                  <TimeField label="Start" value={row.start} onChange={(start) => update(row.key, { start })} error={errors[`${at}.start`]} testId={`start-${i}`} />
                  <EndField start={row.start} value={row.end} onChange={(end) => update(row.key, { end })} error={errors[`${at}.end`]} testId={`end-${i}`} />
                  <label className="space-y-1.5">
                    <span className="block text-sm font-semibold text-muted-foreground">Play order</span>
                    <Input
                      value={row.sort}
                      onChange={(event) => update(row.key, { sort: event.target.value })}
                      inputMode="numeric"
                      className={inputClass}
                      data-testid={`sort-${i}`}
                    />
                    <FieldError error={errors[`${at}.sort`]} testId={`error-${at}.sort`} />
                  </label>
                </div>
              </div>
            </fieldset>
          );
        })}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setRows((rs) => [...rs, blankRow(nextSort, isAdmin)])}
            disabled={rows.length >= MAX_SCHEDULE_ROWS}
            className="rounded-xl cursor-pointer"
            data-testid="button-add-row"
          >
            <Plus className="h-4 w-4" aria-hidden />
            Add row
          </Button>
          <div className="flex items-center gap-3">
            <p className="hidden text-xs text-muted-foreground sm:block">Lower play order plays first.</p>
            {(status || problem) && (
              <p className={`text-sm ${problem ? "text-rose-300" : "text-emerald-200"}`} role="status" data-testid="schedules-status">
                {problem ? problem.message : status}
              </p>
            )}
            <Button type="button" onClick={() => void save()} disabled={saving} className="rounded-xl cursor-pointer" data-testid="button-save-schedules">
              {saving ? "Saving…" : "Save where shown"}
            </Button>
          </div>
        </div>
      </div>
      <ConfirmDialog
        open={confirmEmpty}
        title="Stop showing this ad?"
        message="There are no rows left, so saving takes the ad off every machine."
        confirmLabel="Stop showing"
        danger
        busy={saving}
        onConfirm={() => void save(true)}
        onClose={() => setConfirmEmpty(false)}
        testId="empty-schedules"
      />
    </Card>
  );
}
