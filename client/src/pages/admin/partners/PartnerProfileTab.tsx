"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { updatePartner } from "@/lib/partnersApi";
import { checkPartnerFields, type Partner, type PartnerFields } from "@shared/admin/partners";
import { PARTNER_NAME_HINT, partnerNameLabel } from "@shared/admin/partnerTypes";
import { Card, ErrorPanel, FormActions, SuccessPanel } from "../AdminUi";
import { FormRow, TextInput } from "../machines/formBits";

export const EMAIL_CHANGE_NOTE = "Changing the email signs them out. A link to set a password goes to the new address.";

export function changedFields(partner: Pick<Partner, "name" | "email" | "phone">, values: PartnerFields): Partial<PartnerFields> {
  const next = { name: values.name.trim(), email: values.email.trim().toLowerCase(), phone: values.phone.trim() };
  return Object.fromEntries((Object.keys(next) as (keyof PartnerFields)[]).filter((key) => next[key] !== partner[key]).map((key) => [key, next[key]]));
}

export function PartnerProfileTab({
  partner,
  onSaved,
  onReload,
  onDirtyChange,
}: {
  partner: Partner;
  onSaved: (partner: Partner) => void;
  onReload: () => void;
  onDirtyChange?: (dirty: boolean) => void;
}) {
  const [values, setValues] = useState<PartnerFields>({ name: partner.name, email: partner.email, phone: partner.phone });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<{ message: string; issues: string[] } | null>(null);
  const [stale, setStale] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValues({ name: partner.name, email: partner.email, phone: partner.phone });
  }, [partner.version, partner.name, partner.email, partner.phone]);

  const changes = changedFields(partner, values);
  const keys = Object.keys(changes) as (keyof PartnerFields)[];
  const dirty = keys.length > 0;

  useEffect(() => {
    onDirtyChange?.(dirty);
    return () => onDirtyChange?.(false);
  }, [dirty, onDirtyChange]);

  const set = (key: keyof PartnerFields) => (value: string) => {
    setSaved(false);
    setValues((v) => ({ ...v, [key]: value }));
  };

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaved(false);
    const checked = checkPartnerFields(values, keys);
    setErrors(checked.errors);
    if (Object.keys(checked.errors).length > 0 || keys.length === 0) return;
    setSaving(true);
    const result = await updatePartner(partner.partnerId, changes, partner.version);
    setSaving(false);
    if (!result.ok) {
      setErrors(result.error.fieldErrors ?? {});
      setStale(Boolean(result.error.fieldErrors?.expectedVersion));
      setProblem({ message: result.error.message, issues: result.issues });
      return;
    }
    setProblem(null);
    setStale(false);
    setSaved(true);
    onSaved(result.data.partner);
  }

  return (
    <form onSubmit={save} noValidate className="max-w-2xl space-y-4" data-testid="partner-profile-form">
      {problem && <ErrorPanel message={problem.message} issues={problem.issues} testId="partner-profile-error" />}
      {stale && (
        <Button type="button" variant="outline" size="sm" onClick={onReload} className="rounded-xl cursor-pointer" data-testid="button-reload-partner">
          Reload
        </Button>
      )}
      {saved && <SuccessPanel testId="partner-profile-saved">Saved.</SuccessPanel>}
      <Card title="Contact" testId="card-partner-profile">
        <div className="space-y-4 p-4 sm:p-5">
          <FormRow label={partnerNameLabel(partner.partnerType)} htmlFor="name" error={errors.name} hint={PARTNER_NAME_HINT}>
            <TextInput id="name" value={values.name} onChange={set("name")} />
          </FormRow>
          <FormRow label="Email" htmlFor="email" error={errors.email} hint="They sign in with this.">
            <TextInput id="email" value={values.email} onChange={set("email")} autoComplete="off" />
          </FormRow>
          {changes.email !== undefined && (
            <p className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200" role="note" data-testid="email-change-note">
              {EMAIL_CHANGE_NOTE}
            </p>
          )}
          <FormRow label="Phone" htmlFor="phone" error={errors.phone}>
            <TextInput id="phone" value={values.phone} onChange={set("phone")} inputMode="numeric" />
          </FormRow>
        </div>
      </Card>
      <FormActions>
        <Button type="submit" disabled={saving || keys.length === 0} className="rounded-xl cursor-pointer" data-testid="button-save-partner">
          {saving ? "Saving…" : "Save"}
        </Button>
      </FormActions>
    </form>
  );
}
