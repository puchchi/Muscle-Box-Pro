"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { requestOffer } from "@/lib/appsApi";
import type { Release } from "@shared/admin/appsSchema";
import type { MachineRow } from "@shared/admin/machinesSchema";
import { appVersionLabel } from "./appRules";
import { hasReported, matchesMachine, MAX_OFFER_MACHINES, offerProblem, offerSummary } from "./appsRules";
import { MachineDialog, MachineLabel, ProblemPanel, type Problem } from "./MachinesUi";

export function OfferDialog({
  release,
  fleet,
  onClose,
  onRequested,
}: {
  release: Release;
  fleet: MachineRow[];
  onClose: () => void;
  onRequested: () => void;
}) {
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set());
  const [search, setSearch] = useState("");
  const [note, setNote] = useState("");
  const [checkError, setCheckError] = useState<string | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [saving, setSaving] = useState(false);

  const reported = useMemo(() => fleet.filter(hasReported), [fleet]);
  const shown = useMemo(() => reported.filter((row) => matchesMachine(row, search)), [reported, search]);
  const silent = useMemo(() => fleet.filter((row) => !hasReported(row) && matchesMachine(row, search)), [fleet, search]);
  const serials = [...picked];

  const toggle = (sn: string) =>
    setPicked((current) => {
      const next = new Set(current);
      if (!next.delete(sn)) next.add(sn);
      return next;
    });

  async function request() {
    const refused = offerProblem(serials);
    setCheckError(refused);
    if (refused) return;
    setSaving(true);
    setProblem(null);
    const result = await requestOffer({ versionCode: release.versionCode, serials, note: note.trim() });
    setSaving(false);
    if (!result.ok) {
      setProblem({ message: result.error.fieldErrors?.serials ?? result.error.message, issues: result.issues });
      return;
    }
    onRequested();
  }

  return (
    <MachineDialog
      open
      onClose={onClose}
      wide
      title={`Send ${release.versionName} to machines`}
      description="Choose the machines that should get this version. Nothing is sent until a second admin approves."
      testId="offer-dialog"
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose} className="rounded-xl cursor-pointer">
            Cancel
          </Button>
          <Button type="button" onClick={request} disabled={saving} className="rounded-xl cursor-pointer" data-testid="button-request-offer">
            {saving ? "Saving…" : "Ask for approval"}
          </Button>
        </>
      }
    >
      <ProblemPanel problem={problem} testId="offer-error" />
      <Input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search by number, name or serial"
        aria-label="Search machines"
        className="h-9 rounded-lg bg-secondary/50 border-border"
        data-testid="offer-search"
      />
      <div className="max-h-64 overflow-y-auto rounded-xl border border-border" data-testid="offer-machines">
        {shown.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-muted-foreground" data-testid="offer-no-machines">
            {reported.length === 0 ? "No machine is ready for an update yet." : "No machine matches."}
          </p>
        ) : (
          <ul className="divide-y divide-border/70">
            {shown.map((row) => (
              <li key={row.sn}>
                <label className="flex cursor-pointer items-center gap-3 px-3 py-2 text-sm hover:bg-secondary/40">
                  <input
                    type="checkbox"
                    checked={picked.has(row.sn)}
                    onChange={() => toggle(row.sn)}
                    className="h-4 w-4 accent-primary"
                    data-testid={`offer-pick-${row.sn}`}
                  />
                  <span className="min-w-0 flex-1">
                    <MachineLabel deviceExtNo={row.deviceExtNo ?? ""} sn={row.sn} />
                  </span>
                  <span className="text-xs text-muted-foreground">{appVersionLabel(row.appVersionName, row.appVersionCode)}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>
      {silent.length > 0 && (
        <div className="rounded-xl border border-dashed border-border px-3 py-2" data-testid="offer-silent">
          <p className="text-xs font-semibold text-muted-foreground">
            Can&apos;t be sent to yet ({silent.length}). These machines still run app 0.3.0 or the vendor&apos;s app, which don&apos;t
            report a version. Install the new app on one of them by hand first; it then shows up in the list above.
          </p>
          <p className="mt-1 break-words text-xs text-muted-foreground" data-testid="offer-silent-list">
            {silent.map((row) => row.deviceExtNo || row.sn).join(", ")}
          </p>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        You can&apos;t pick “all machines”. One request covers up to {MAX_OFFER_MACHINES}. Until one machine has run this version for 10 minutes
        without making a drink, you can send it to at most 3 machines, so try it on a few first.
      </p>
      <label className="block space-y-1.5">
        <span className="block text-sm font-semibold text-muted-foreground">Note</span>
        <Input
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Optional, for example: first test machines"
          className="h-10 rounded-xl bg-secondary/50 border-border"
          data-testid="offer-note"
        />
      </label>
      {checkError && (
        <p role="alert" className="text-xs text-rose-300" data-testid="offer-check-error">
          {checkError}
        </p>
      )}
      <p className="text-sm font-semibold text-foreground" data-testid="offer-summary">
        {offerSummary(release.versionName, serials.length)}
      </p>
    </MachineDialog>
  );
}
