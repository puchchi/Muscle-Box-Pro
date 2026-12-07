"use client";

import { Pill } from "../AdminUi";
import { PARTNER_TYPE_LABEL, type PartnerType } from "@shared/admin/partnerTypes";
import { partnerStatusLabel } from "@shared/admin/partners";

const STATUS_TONE: Record<string, string> = {
  active: "bg-emerald-400/15 text-emerald-200",
  invited: "bg-sky-400/15 text-sky-200",
  draft: "bg-secondary text-muted-foreground",
  disabled: "bg-rose-400/15 text-rose-200",
};

export function PartnerStatusPill({ status, testId }: { status: string; testId?: string }) {
  return (
    <Pill className={STATUS_TONE[status] ?? "bg-amber-400/15 text-amber-200"} testId={testId}>
      {partnerStatusLabel(status)}
    </Pill>
  );
}

export function PartnerTypePill({ type, testId }: { type: PartnerType; testId?: string }) {
  return (
    <Pill className="bg-secondary text-foreground" testId={testId}>
      {PARTNER_TYPE_LABEL[type]}
    </Pill>
  );
}
