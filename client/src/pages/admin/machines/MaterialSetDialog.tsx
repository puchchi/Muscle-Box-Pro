"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createMaterialSet, renameMaterialSet } from "@/lib/adminMachineApi";
import type { MaterialSet } from "@shared/admin/machinesSchema";
import { FormRow, NativeSelect, TextInput } from "./formBits";
import { MachineDialog, problemOf, ProblemPanel, type Problem } from "./MachinesUi";

export const SET_NAME_MAX = 60;

export function validateSetName(name: string, sets: ReadonlyArray<Pick<MaterialSet, "setId" | "name">>, ignoreId?: string): string | null {
  const trimmed = name.trim();
  if (trimmed.length < 2) return "At least 2 characters.";
  if (trimmed.length > SET_NAME_MAX) return `Up to ${SET_NAME_MAX} characters.`;
  if (trimmed.toLowerCase() === "global") return "That name is taken.";
  if (sets.some((s) => s.setId !== ignoreId && s.name.trim().toLowerCase() === trimmed.toLowerCase())) return "A set with this name already exists.";
  return null;
}

export function MaterialSetDialog({
  modelId,
  sets,
  renaming,
  onClose,
  onSaved,
}: {
  modelId: string;
  sets: MaterialSet[];
  renaming: MaterialSet | null;
  onClose: () => void;
  onSaved: (set: MaterialSet, created: boolean) => void;
}) {
  const [name, setName] = useState(renaming?.name ?? "");
  const [copyFrom, setCopyFrom] = useState(sets.find((s) => s.isGlobal)?.setId ?? "global");
  const [error, setError] = useState<string | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [saving, setSaving] = useState(false);

  async function save() {
    const invalid = validateSetName(name, sets, renaming?.setId);
    setError(invalid);
    if (invalid) return;
    setSaving(true);
    const result = renaming
      ? await renameMaterialSet(renaming.setId, name.trim(), renaming.version)
      : await createMaterialSet(modelId, { name: name.trim(), copyFromSetId: copyFrom });
    setSaving(false);
    if (!result.ok) {
      setError(result.error.fieldErrors?.name ?? null);
      setProblem(problemOf(result));
      return;
    }
    onSaved(result.data.set, !renaming);
  }

  return (
    <MachineDialog
      open
      onClose={onClose}
      title={renaming ? `Rename ${renaming.name}` : "New ingredient set"}
      description={
        renaming
          ? undefined
          : "A set holds its own powder names, jar sizes and calibrations. It can exist before any partner uses it; assign it from the partner's page."
      }
      testId="material-set-dialog"
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose} className="rounded-xl cursor-pointer">
            Cancel
          </Button>
          <Button type="button" onClick={save} disabled={saving} className="rounded-xl cursor-pointer" data-testid="button-save-set">
            {saving ? "Saving…" : renaming ? "Rename" : "Create set"}
          </Button>
        </>
      }
    >
      <ProblemPanel problem={problem} testId="material-set-error" />
      <FormRow label="Name" htmlFor="set-name" error={error ?? undefined}>
        <TextInput id="set-name" value={name} onChange={setName} placeholder="Acme blend" maxLength={SET_NAME_MAX} />
      </FormRow>
      {!renaming && (
        <FormRow label="Start from" htmlFor="set-copy" hint="Every ingredient is copied from this set, then edited on its own.">
          <NativeSelect
            id="set-copy"
            value={copyFrom}
            onChange={setCopyFrom}
            options={sets.map((s) => ({ value: s.setId, label: s.isGlobal ? "Global (shared)" : s.name }))}
          />
        </FormRow>
      )}
    </MachineDialog>
  );
}
