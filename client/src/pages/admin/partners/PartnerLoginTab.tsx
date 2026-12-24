"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { resendPartnerInvite, setPartnerDisabled } from "@/lib/partnersApi";
import { hasOnboarding } from "@shared/admin/partnerTypes";
import type { Partner } from "@shared/admin/partners";
import { Card, ErrorPanel, Field, Fields, SuccessPanel } from "../AdminUi";
import { formatIstDateTime } from "../adminFormat";
import { ConfirmDialog } from "../machines/MachinesUi";
import { PartnerStatusPill } from "./partnerUi";

export const canResendInvite = (partner: Pick<Partner, "status" | "partnerType">): boolean =>
  partner.status !== "disabled" && !hasOnboarding(partner.partnerType) && partner.status !== "active";

const emailNotSent = (email: string) => `The invite email to ${email} did not send. Send it again from here.`;

export function PartnerLoginTab({
  partner,
  onChanged,
  inviteFailed = false,
}: {
  partner: Partner;
  onChanged: (partner: Partner) => void;
  inviteFailed?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [problem, setProblem] = useState<{ message: string; issues: string[] } | null>(
    inviteFailed ? { message: emailNotSent(partner.email), issues: [] } : null,
  );
  const disabled = partner.status === "disabled";
  const own = hasOnboarding(partner.partnerType);

  async function resend() {
    setBusy(true);
    setNotice(null);
    const result = await resendPartnerInvite(partner.partnerId);
    setBusy(false);
    if (!result.ok) return setProblem({ message: result.error.message, issues: result.issues });
    if (result.data.inviteSent) {
      setProblem(null);
      setNotice(`Invite sent to ${partner.email}.`);
    } else {
      setProblem({ message: emailNotSent(partner.email), issues: [] });
    }
    onChanged(result.data.partner);
  }

  async function toggle() {
    setBusy(true);
    setNotice(null);
    const result = await setPartnerDisabled(partner.partnerId, !disabled);
    setBusy(false);
    setConfirm(false);
    if (!result.ok) return setProblem({ message: result.error.message, issues: result.issues });
    setProblem(null);
    setNotice(disabled ? "Sign-in is on again." : "Signed out and blocked from signing in.");
    onChanged(result.data.partner);
  }

  return (
    <div className="max-w-2xl space-y-4">
      {problem && <ErrorPanel message={problem.message} issues={problem.issues} testId="partner-login-error" />}
      {notice && <SuccessPanel testId="partner-login-notice">{notice}</SuccessPanel>}
      <Card title="Sign-in" testId="card-partner-login">
        <Fields>
          <Field label="Email" value={partner.email} testId="login-email" />
          <div className="grid items-baseline gap-x-4 px-4 py-2 sm:grid-cols-[14rem_minmax(0,1fr)] sm:px-5">
            <dt className="text-sm text-muted-foreground">Account</dt>
            <dd>
              <PartnerStatusPill status={partner.status} testId="login-status" />
            </dd>
          </div>
          <Field label="Invite" value={partner.invite ? partner.invite.state : "Not sent"} testId="login-invite" />
          {partner.invite?.sentAt && <Field label="Sent" value={formatIstDateTime(partner.invite.sentAt)} />}
          {partner.invite?.expiresAt && <Field label="Link expires" value={formatIstDateTime(partner.invite.expiresAt)} />}
        </Fields>
        <div className="flex flex-wrap items-center gap-2 border-t border-border/70 px-4 py-3 sm:px-5">
          {own ? (
            <p className="text-xs text-muted-foreground" data-testid="login-onboarding-note">
              The invite for a {partner.partnerType} goes out from the Onboarding tab, with its terms.
            </p>
          ) : (
            <Button type="button" variant="outline" size="sm" disabled={busy || !canResendInvite(partner)} onClick={resend} className="rounded-xl cursor-pointer" data-testid="button-resend-invite">
              {partner.invite ? "Send the invite again" : "Send the invite"}
            </Button>
          )}
          <Button
            type="button"
            variant={disabled ? "outline" : "destructive"}
            size="sm"
            disabled={busy}
            onClick={() => (disabled ? void toggle() : setConfirm(true))}
            className="ml-auto rounded-xl cursor-pointer"
            data-testid="button-toggle-disabled"
          >
            {disabled ? "Turn sign-in back on" : "Disable sign-in"}
          </Button>
        </div>
      </Card>
      <ConfirmDialog
        open={confirm}
        title={`Disable ${partner.name}?`}
        message="They are signed out now and cannot sign in until you turn it back on. Their machines keep running."
        confirmLabel="Disable sign-in"
        danger
        busy={busy}
        onConfirm={() => void toggle()}
        onClose={() => setConfirm(false)}
        testId="disable-partner-confirm"
      />
    </div>
  );
}
