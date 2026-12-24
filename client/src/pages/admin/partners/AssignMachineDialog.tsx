"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { fetchMachines } from "@/lib/adminMachineApi";
import { moveMachine } from "@/lib/adminOwnershipApi";
import { hasOnboarding } from "@shared/admin/partnerTypes";
import type { Partner } from "@shared/admin/partners";
import type { MachineRow } from "@shared/admin/machinesSchema";
import type { OwnerMove } from "@shared/admin/ownership";
import { FormRow, TextInput } from "../machines/formBits";
import { MachineDialog, ProblemPanel, type Problem } from "../machines/MachinesUi";
import { emptyDraft } from "../machines/MoveMachineDialog";
import { PlacementFields } from "../machines/PlacementFields";
import { checkPlacement, ownershipProblem, type PlacementDraft } from "../machines/ownerRules";
import { useLatest } from "../pageState";

export function AssignMachineDialog({
  partner,
  onClose,
  onAssigned,
}: {
  partner: Pick<Partner, "partnerId" | "partnerType" | "name">;
  onClose: () => void;
  onAssigned: (sn: string, goodsUnlisted: number) => void;
}) {
  const withDetails = hasOnboarding(partner.partnerType);
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<MachineRow[] | null>(null);
  const [picked, setPicked] = useState<MachineRow | null>(null);
  const [draft, setDraft] = useState<PlacementDraft>({ ...emptyDraft(""), partnerId: partner.partnerId });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<Problem | null>(null);
  const [saving, setSaving] = useState(false);
  const [total, setTotal] = useState(0);
  const [searchProblem, setSearchProblem] = useState<Problem | null>(null);
  const [attempt, setAttempt] = useState(0);
  const ticket = useLatest();

  useEffect(() => {
    const isCurrent = ticket();
    setRows(null);
    setSearchProblem(null);
    const timer = setTimeout(
      () => {
        fetchMachines({ ownerState: "stock", ...(query.trim() ? { sn: query.trim() } : {}) }, 1, 20).then((result) => {
          if (!isCurrent()) return;
          if (!result.ok) return setSearchProblem({ message: result.error.message, issues: result.issues });
          setRows(result.data.items);
          setTotal(result.data.total);
        });
      },
      query ? 250 : 0,
    );
    return () => clearTimeout(timer);
  }, [query, attempt, ticket]);

  function pick(row: MachineRow) {
    setPicked(row);
    setErrors({});
    setDraft((d) => ({ ...d, model: row.modelName }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!picked) return;
    const checked = checkPlacement({ ...draft, partnerId: partner.partnerId }, withDetails);
    if (!checked.placement) {
      setErrors(checked.errors);
      return;
    }
    setErrors({});
    setSaving(true);
    const result = await moveMachine(picked.sn, { to: "partner", ...checked.placement, expectedVersion: picked.ownerVersion ?? 0 } as OwnerMove);
    setSaving(false);
    if (!result.ok) {
      const found = ownershipProblem(result.error, "sn");
      setErrors(found.fieldErrors);
      setProblem({ message: found.message, issues: result.issues });
      return;
    }
    onAssigned(picked.sn, result.data.goodsUnlisted);
  }

  const set = (patch: Partial<PlacementDraft>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <MachineDialog
      open
      onClose={onClose}
      wide={withDetails}
      title={`Assign a machine to ${partner.name}`}
      description="Machines held by MBP. Past orders keep the owner they were made under."
      testId="assign-machine-dialog"
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <ProblemPanel problem={problem} testId="assign-machine-error" />
        <FormRow label="Find a machine" htmlFor="assign-search" hint="By serial number. Leave empty to list them.">
          <TextInput id="assign-search" value={query} onChange={setQuery} mono />
        </FormRow>
        <ul className="max-h-56 divide-y divide-border/70 overflow-y-auto rounded-xl border border-border" data-testid="assign-machine-list">
          {searchProblem ? (
            <li className="space-y-2 px-3 py-3 text-sm text-muted-foreground" data-testid="assign-machine-search-error">
              <span className="block text-rose-300">{searchProblem.message}</span>
              <Button type="button" variant="outline" size="sm" onClick={() => setAttempt((n) => n + 1)} className="rounded-xl cursor-pointer" data-testid="button-retry-search">
                Try again
              </Button>
            </li>
          ) : rows === null ? (
            <li className="px-3 py-3 text-sm text-muted-foreground">Loading…</li>
          ) : rows.length === 0 ? (
            <li className="px-3 py-3 text-sm text-muted-foreground" data-testid="assign-machine-empty">
              No machine in MBP stock matches.
            </li>
          ) : (
            rows.map((row) => (
              <li key={row.sn}>
                <label className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${picked?.sn === row.sn ? "bg-primary/10" : "hover:bg-secondary/50"}`}>
                  <input type="radio" name="assign-machine" checked={picked?.sn === row.sn} onChange={() => pick(row)} className="h-4 w-4 accent-primary" data-testid={`pick-machine-${row.sn}`} />
                  <span className="min-w-0">
                    <span className="block font-mono text-sm text-foreground">{row.sn}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {[row.name, row.modelName].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                </label>
              </li>
            ))
          )}
        </ul>
        {rows !== null && total > rows.length && (
          <p className="text-xs text-muted-foreground" data-testid="assign-machine-more">
            Showing the first {rows.length} of {total}. Search by serial number to find the others.
          </p>
        )}
        {picked && withDetails && <PlacementFields draft={draft} errors={errors} set={set} />}
        <div className="flex justify-end gap-2 pt-1">
          <Button type="button" variant="outline" onClick={onClose} className="rounded-xl cursor-pointer">
            Cancel
          </Button>
          <Button type="submit" disabled={!picked || saving} className="rounded-xl cursor-pointer" data-testid="button-assign-machine">
            {saving ? "Assigning…" : "Assign machine"}
          </Button>
        </div>
      </form>
    </MachineDialog>
  );
}
