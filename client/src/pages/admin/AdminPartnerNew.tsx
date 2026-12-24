"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { createPartner } from "@/lib/partnersApi";
import { PARTNER_NAME_EXAMPLE, PARTNER_NAME_HINT, PARTNER_TYPES, PARTNER_TYPE_LABEL, hasOnboarding, partnerNameLabel, type PartnerType } from "@shared/admin/partnerTypes";
import { checkPartnerFields } from "@shared/admin/partners";
import { useAdminGuard } from "./useAdminGuard";
import { AdminChecking, AdminShell } from "./AdminShell";
import { Card, ErrorPanel, FormActions } from "./AdminUi";
import { FormRow, TextInput } from "./machines/formBits";
import { useUnsavedGuard } from "./pageState";

const isType = (value: string | null): value is PartnerType => PARTNER_TYPES.some((t) => t === value);

const TYPE_HINT: Record<PartnerType, string> = {
  gym: "Takes one machine, with an agreement, a deposit and a payout share.",
  wellness_center: "Holds machines and runs them itself.",
  office: "Holds machines and runs them itself.",
  mall: "Holds machines and runs them itself.",
  franchise: "Holds machines and places them at partners, with an agreement.",
};

export default function AdminPartnerNew() {
  const guard = useAdminGuard();
  const router = useRouter();
  const search = useSearchParams();
  const initial = search?.get("type") ?? null;
  const [type, setType] = useState<PartnerType>(isType(initial) ? initial : "office");
  const fromOfficeEnquiry = search?.get("source") === "office-demo";
  const [initialValues] = useState(() => ({
    name: fromOfficeEnquiry ? search?.get("name")?.trim() ?? "" : "",
    email: fromOfficeEnquiry ? search?.get("email")?.trim() ?? "" : "",
    phone: fromOfficeEnquiry ? search?.get("phone")?.trim() ?? "" : "",
  }));
  const [values, setValues] = useState(initialValues);
  const [sendInvite, setSendInvite] = useState(!fromOfficeEnquiry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<{ message: string; issues: string[] } | null>(null);
  const [saving, setSaving] = useState(false);
  useUnsavedGuard(
    type !== (isType(initial) ? initial : "office") || sendInvite === fromOfficeEnquiry || JSON.stringify(values) !== JSON.stringify(initialValues),
  );

  if (guard.state !== "ready") return <AdminChecking />;

  const set = (key: keyof typeof values) => (value: string) => setValues((v) => ({ ...v, [key]: value }));
  const inviteNow = !hasOnboarding(type);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const checked = checkPartnerFields(values);
    setErrors(checked.errors);
    if (!checked.fields) return;
    setSaving(true);
    const result = await createPartner({ partnerType: type, ...checked.fields, ...(inviteNow ? { sendInvite } : {}) });
    setSaving(false);
    if (!result.ok) {
      setErrors(result.error.fieldErrors ?? {});
      setProblem({ message: result.error.message, issues: result.issues });
      return;
    }
    const id = encodeURIComponent(result.data.partner.partnerId);
    const unsent = inviteNow && sendInvite && !result.data.inviteSent;
    router.push(`/admin/partners/${id}${!inviteNow ? "?tab=onboarding" : unsent ? "?tab=login&invite=failed" : ""}`);
  }

  return (
    <AdminShell session={guard.session}>
      <div className="mb-5">
        <p className="mb-1 text-sm">
          <Link href="/admin/partners" className="text-muted-foreground hover:underline" data-testid="link-back">
            Back to partners
          </Link>
        </p>
        <h1 className="font-display text-2xl font-black tracking-tight text-foreground" data-testid="admin-partner-new-heading">
          Add a partner
        </h1>
      </div>

      <form onSubmit={submit} noValidate className="max-w-2xl space-y-5" data-testid="partner-form">
        {problem && <ErrorPanel message={problem.message} issues={problem.issues} testId="partner-form-error" />}
        <Card title="Who" testId="card-partner-who">
          <div className="space-y-4 p-4 sm:p-5">
            <fieldset className="space-y-2">
              <legend className="mb-1.5 text-sm font-semibold text-muted-foreground">Type</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {PARTNER_TYPES.map((value) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ${
                      type === value ? "border-primary bg-primary/10" : "border-border hover:bg-secondary/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="partner-type"
                      value={value}
                      checked={type === value}
                      onChange={() => setType(value)}
                      className="mt-0.5 h-4 w-4 accent-primary"
                      data-testid={`type-${value}`}
                    />
                    <span>
                      <span className="block text-sm font-semibold text-foreground">{PARTNER_TYPE_LABEL[value]}</span>
                      <span className="block text-xs text-muted-foreground">{TYPE_HINT[value]}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <FormRow label={partnerNameLabel(type)} htmlFor="name" error={errors.name} hint={PARTNER_NAME_HINT}>
              <TextInput id="name" value={values.name} onChange={set("name")} placeholder={PARTNER_NAME_EXAMPLE[type]} />
            </FormRow>
            <FormRow label="Email" htmlFor="email" error={errors.email} hint="They sign in with this.">
              <TextInput id="email" value={values.email} onChange={set("email")} autoComplete="off" />
            </FormRow>
            <FormRow label="Phone" htmlFor="phone" error={errors.phone}>
              <TextInput id="phone" value={values.phone} onChange={set("phone")} inputMode="numeric" />
            </FormRow>
            {inviteNow ? (
              <label className="flex items-center gap-3 text-sm text-foreground">
                <Switch checked={sendInvite} onCheckedChange={setSendInvite} data-testid="input-send-invite" />
                <span>
                  Send the sign-in invite now
                  <span className="block text-xs text-muted-foreground">An email with a link to set a password. You can send it later from the Login tab.</span>
                </span>
              </label>
            ) : (
              <p className="text-xs text-muted-foreground" data-testid="onboarding-note">
                A {PARTNER_TYPE_LABEL[type].toLowerCase()} goes through onboarding: terms, machine and agreement. It is saved as a draft and the invite goes out from the Onboarding tab.
              </p>
            )}
          </div>
        </Card>
        <FormActions>
          <Button type="submit" disabled={saving} className="rounded-xl cursor-pointer" data-testid="button-create-partner">
            {saving ? "Adding…" : "Add partner"}
          </Button>
          <Button asChild variant="outline" className="rounded-xl cursor-pointer">
            <Link href="/admin/partners">Cancel</Link>
          </Button>
        </FormActions>
      </form>
    </AdminShell>
  );
}
