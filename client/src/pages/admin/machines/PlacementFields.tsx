"use client";

import { FormRow, TextInput } from "./formBits";
import type { PlacementDraft } from "./ownerRules";

export function PlacementFields({
  draft,
  errors,
  set,
}: {
  draft: PlacementDraft;
  errors: Record<string, string>;
  set: (patch: Partial<PlacementDraft>) => void;
}) {
  return (
    <>
      <p className="text-xs text-muted-foreground">These go on the gym&apos;s machine record and its agreement schedule.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormRow label="Model" htmlFor="move-model" error={errors.model}>
          <TextInput id="move-model" value={draft.model} onChange={(model) => set({ model })} maxLength={120} />
        </FormRow>
        <FormRow label="Serial number" htmlFor="move-serial" error={errors.serialNumber} hint="Optional.">
          <TextInput id="move-serial" value={draft.serialNumber} onChange={(serialNumber) => set({ serialNumber })} mono maxLength={120} />
        </FormRow>
        <FormRow label="Value (₹)" htmlFor="move-value" error={errors.valueInr} hint="Whole rupees.">
          <TextInput id="move-value" value={draft.valueInr} onChange={(valueInr) => set({ valueInr })} inputMode="numeric" />
        </FormRow>
        <FormRow label="Installation date" htmlFor="move-installed" error={errors.installationDate} hint="Optional. A future date books the installation.">
          <TextInput id="move-installed" type="date" value={draft.installationDate} onChange={(installationDate) => set({ installationDate })} />
        </FormRow>
      </div>
      <FormRow label="Accessories" htmlFor="move-accessories" error={errors.accessories} hint="Optional.">
        <TextInput
          id="move-accessories"
          value={draft.accessories}
          onChange={(accessories) => set({ accessories })}
          placeholder="Cup dispenser, water filter, base cabinet"
          maxLength={2000}
        />
      </FormRow>
    </>
  );
}
