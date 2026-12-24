"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  fetchActiveFranchises,
  fetchFranchiseNetwork,
  fetchPlacementTargets,
  moveMachine,
  type FranchiseTarget,
  type PartnerTarget,
} from "@/lib/adminOwnershipApi";
import { hasOnboarding } from "@shared/admin/partnerTypes";
import type { MachineMove, OwnerMove, OwnerView } from "@shared/admin/ownership";
import { WarningPanel } from "./WarningPanel";
import { FormRow, NativeSelect, TextInput } from "./formBits";
import { MachineDialog, ProblemPanel, type Problem, DialogCancel } from "./MachinesUi";
import { PlacementFields } from "./PlacementFields";
import { allocationNote, checkPlacement, franchiseChangeNote, ownerLine, ownershipProblem, type PlacementDraft } from "./ownerRules";

type Destination = "stock" | "franchise" | "partner";

const DESTINATIONS: { value: Destination; label: string; hint: string }[] = [
  { value: "partner", label: "A partner", hint: "Place it with a gym, wellness center, office or mall." },
  { value: "franchise", label: "A franchise", hint: "The franchise holds it until it is placed with one of its partners." },
  { value: "stock", label: "MBP stock", hint: "Back with MBP, not held by any partner or franchise." },
];

export function MoveMachineDialog({
  open,
  sn,
  owner,
  defaultModel,
  onClose,
  onMoved,
  onStale,
}: {
  open: boolean;
  sn: string;
  owner: OwnerView;
  defaultModel: string;
  onClose: () => void;
  onMoved: (result: MachineMove) => void;
  onStale: () => void;
}) {
  const [destination, setDestination] = useState<Destination>("partner");
  const [franchises, setFranchises] = useState<FranchiseTarget[] | null>(null);
  const [partners, setPartners] = useState<PartnerTarget[] | null>(null);
  const [franchiseId, setFranchiseId] = useState("");
  const [draft, setDraft] = useState<PlacementDraft>(emptyDraft(defaultModel));
  const [allocation, setAllocation] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<Problem | null>(null);
  const [stale, setStale] = useState(false);
  const [franchisesFailed, setFranchisesFailed] = useState(false);
  const [partnersFailed, setPartnersFailed] = useState(false);
  const [listsAttempt, setListsAttempt] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setDestination(owner.ownerState === "placed" ? "stock" : "partner");
    setFranchiseId("");
    setDraft(emptyDraft(defaultModel));
    setErrors({});
    setProblem(null);
    setStale(false);
    setAllocation(null);
  }, [open, owner.ownerState, defaultModel]);

  useEffect(() => {
    if (!open) return;
    setFranchisesFailed(false);
    setPartnersFailed(false);
    fetchActiveFranchises().then((result) => {
      if (result.ok) return setFranchises(result.data);
      setFranchisesFailed(true);
      setProblem({ message: result.error.message, issues: result.issues });
    });
    fetchPlacementTargets().then((result) => {
      if (result.ok) return setPartners(result.data);
      setPartnersFailed(true);
      setProblem({ message: result.error.message, issues: result.issues });
    });
  }, [open, listsAttempt]);

  const partner = partners?.find((p) => p.partnerId === draft.partnerId) ?? null;
  const withDetails = partner ? hasOnboarding(partner.partnerType) : true;
  const receivingFranchise = destination === "franchise" ? franchiseId : destination === "partner" ? (partner?.franchiseId ?? "") : "";
  const alreadyHeld = receivingFranchise !== "" && receivingFranchise === owner.franchiseId;

  useEffect(() => {
    setAllocation(null);
    if (!receivingFranchise || alreadyHeld) return;
    let current = true;
    fetchFranchiseNetwork(receivingFranchise).then((result) => {
      if (current && result.ok) setAllocation(allocationNote(result.data, 1));
    });
    return () => {
      current = false;
    };
  }, [receivingFranchise, alreadyHeld]);

  const unchanged =
    (destination === "stock" && owner.ownerState === "stock") ||
    (destination === "franchise" && owner.ownerState === "franchise_unplaced" && franchiseId === owner.franchiseId);
  const franchiseNote = destination === "partner" && partner ? franchiseChangeNote(owner, partner) : null;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    let move: OwnerMove;
    if (destination === "stock") move = { to: "stock", expectedVersion: owner.version };
    else if (destination === "franchise") {
      if (!franchiseId) {
        setErrors({ franchiseId: "Choose a franchise." });
        return;
      }
      move = { to: "franchise", franchiseId, expectedVersion: owner.version };
    } else {
      const checked = checkPlacement(draft, withDetails);
      if (!checked.placement) {
        setErrors(checked.errors);
        return;
      }
      move = { to: "partner", ...checked.placement, expectedVersion: owner.version };
    }
    setErrors({});
    setSaving(true);
    const result = await moveMachine(sn, move);
    setSaving(false);
    if (!result.ok) {
      const found = ownershipProblem(result.error, "sn");
      setErrors(found.fieldErrors);
      setProblem({ message: found.message, issues: result.issues });
      setStale(found.kind === "stale");
      return;
    }
    onMoved(result.data);
  }

  const set = (patch: Partial<PlacementDraft>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <MachineDialog
      open={open}
      onClose={onClose}
      dirty={franchiseId !== "" || destination !== (owner.ownerState === "placed" ? "stock" : "partner") || JSON.stringify(draft) !== JSON.stringify(emptyDraft(defaultModel))}
      title="Move machine"
      description={`Now: ${ownerLine(owner)}. Past orders keep the owner they were made under.`}
      wide={destination === "partner" && withDetails}
      testId="dialog-move-machine"
    >
      <form onSubmit={submit} noValidate className="space-y-4" data-testid="move-machine-form">
        <ProblemPanel
          problem={problem}
          testId="move-machine-error"
          onRetry={
            franchisesFailed || partnersFailed
              ? () => {
                  setProblem(null);
                  setListsAttempt((n) => n + 1);
                }
              : undefined
          }
        />
        {stale && (
          <Button type="button" variant="outline" onClick={onStale} className="rounded-xl cursor-pointer" data-testid="button-move-reload">
            Reload
          </Button>
        )}

        <fieldset className="space-y-2">
          <legend className="mb-1.5 text-sm font-semibold text-muted-foreground">Move to</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {DESTINATIONS.map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ${
                  destination === option.value ? "border-primary bg-primary/10" : "border-border hover:bg-secondary/50"
                }`}
              >
                <input
                  type="radio"
                  name="move-destination"
                  value={option.value}
                  checked={destination === option.value}
                  onChange={() => {
                    setDestination(option.value);
                    setErrors({});
                  }}
                  className="mt-0.5 h-4 w-4 accent-primary"
                  data-testid={`move-to-${option.value}`}
                />
                <span>
                  <span className="block text-sm font-semibold text-foreground">{option.label}</span>
                  <span className="block text-xs text-muted-foreground">{option.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {destination === "franchise" && (
          <FormRow label="Franchise" htmlFor="move-franchise" error={errors.franchiseId} hint="Only active franchises can hold machines.">
            <NativeSelect
              id="move-franchise"
              value={franchiseId}
              onChange={setFranchiseId}
              disabled={!franchises}
              options={[
                { value: "", label: franchises ? (franchises.length ? "Choose a franchise" : "No active franchises") : franchisesFailed ? "Couldn't load" : "Loading…" },
                ...(franchises ?? []).map((f) => ({ value: f.franchiseId, label: f.name })),
              ]}
            />
          </FormRow>
        )}

        {destination === "partner" && (
          <>
            <FormRow label="Partner" htmlFor="move-partner" error={errors.partnerId} hint="A gym can hold one machine. Offboarded partners aren't listed.">
              <NativeSelect
                id="move-partner"
                value={draft.partnerId}
                onChange={(partnerId) => set({ partnerId })}
                disabled={!partners}
                options={[
                  { value: "", label: partners ? (partners.length ? "Choose a partner" : "No partner can take a machine") : partnersFailed ? "Couldn't load" : "Loading…" },
                  ...(partners ?? []).map((p) => ({ value: p.partnerId, label: p.franchiseName ? `${p.name} (${p.franchiseName})` : p.name })),
                ]}
              />
            </FormRow>
            {franchiseNote && <WarningPanel testId="move-franchise-note">{franchiseNote}</WarningPanel>}
            {withDetails && <PlacementFields draft={draft} errors={errors} set={set} />}
          </>
        )}

        {destination === "stock" && owner.ownerState === "placed" && (
          <WarningPanel testId="move-stock-note">
            {owner.partnerName ?? "The partner"} will no longer have this machine.
          </WarningPanel>
        )}
        {allocation && <WarningPanel testId="move-allocation-note">{allocation}</WarningPanel>}
        {unchanged && <p className="text-xs text-muted-foreground" data-testid="move-unchanged">The machine is already there.</p>}

        <div className="flex justify-end gap-2 pt-1">
          <DialogCancel />
          <Button type="submit" disabled={saving || unchanged} className="rounded-xl cursor-pointer" data-testid="button-move-machine">
            {saving ? "Moving…" : "Move machine"}
          </Button>
        </div>
      </form>
    </MachineDialog>
  );
}

export function emptyDraft(model: string): PlacementDraft {
  return { partnerId: "", model, serialNumber: "", valueInr: "", accessories: "", installationDate: "" };
}
