"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Partner } from "@shared/admin/partners";
import { Card } from "../AdminUi";
import { inviteHrefForPartner as franchiseHref } from "../franchiseInviteLink";
import { inviteHrefForPartner as gymHref } from "../gymInviteLink";

const WHAT: Record<"gym" | "franchise", string> = {
  gym: "terms, security deposit, machine model and value, then the agreement and e-sign",
  franchise: "the tier and investment, then the agreement, KYC, territory and payment",
};

export const onboardingRecordHref = (partner: Pick<Partner, "partnerId" | "partnerType" | "name" | "email" | "phone" | "status">): string | null => {
  if (partner.partnerType === "gym") return partner.status === "draft" ? gymHref(partner) : `/admin/gyms/${encodeURIComponent(partner.partnerId)}`;
  if (partner.partnerType === "franchise") return partner.status === "draft" ? franchiseHref(partner) : `/admin/franchises/${encodeURIComponent(partner.partnerId)}`;
  return null;
};

export function PartnerOnboardingTab({ partner }: { partner: Partner }) {
  const href = onboardingRecordHref(partner);
  const draft = partner.status === "draft";
  if (!href || (partner.partnerType !== "gym" && partner.partnerType !== "franchise")) return null;
  return (
    <div className="max-w-2xl space-y-4">
      <Card title="Onboarding" testId="card-partner-onboarding">
        <div className="space-y-3 p-4 sm:p-5">
          <p className="text-sm text-foreground">
            A {partner.partnerType} goes through {WHAT[partner.partnerType]}.
          </p>
          {draft ? (
            <p className="text-xs text-muted-foreground" data-testid="onboarding-draft-note">
              {partner.name} is saved as a draft. The form opens with the name, email and phone you entered. Sending it invites them to sign in and continue.
            </p>
          ) : (
            <p className="text-xs text-muted-foreground" data-testid="onboarding-record-note">
              The terms, deposit, agreement and offboarding for {partner.name} are on its onboarding record.
            </p>
          )}
          <Button asChild className="rounded-xl cursor-pointer" data-testid="button-onboarding">
            <Link href={href}>{draft ? "Start onboarding" : "Open the onboarding record"}</Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
