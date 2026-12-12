"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchOwnerChoices, type OwnerChoices } from "@/lib/adminOwnershipApi";
import type { OwnerState } from "@shared/admin/ownership";
import { Pill } from "../AdminUi";
import { SelectFilter } from "./MachinesUi";
import { OWNER_STATE_LABEL } from "./ownerRules";
import { useViewer } from "./viewer";

const OWNER_STATE_TONE: Record<OwnerState, string> = {
  stock: "bg-secondary text-muted-foreground",
  franchise_unplaced: "bg-amber-400/15 text-amber-200",
  placed: "bg-emerald-400/15 text-emerald-200",
};

export function OwnerPill({ state, testId }: { state: OwnerState; testId?: string }) {
  return (
    <Pill className={OWNER_STATE_TONE[state]} testId={testId}>
      {OWNER_STATE_LABEL[state]}
    </Pill>
  );
}

type OwnerNames = { partnerId: string | null; partnerName: string | null; franchiseId: string | null; franchiseName: string | null };

export function OwnerCellText({ owner, empty = "MBP stock" }: { owner: OwnerNames | null; empty?: string }) {
  if (!owner || (!owner.partnerId && !owner.franchiseId)) return <span className="text-muted-foreground">{empty}</span>;
  return (
    <span className="block min-w-0">
      {owner.partnerId ? (
        <PartnerLink partnerId={owner.partnerId} name={owner.partnerName} className="font-medium text-foreground" />
      ) : (
        <span className="text-muted-foreground">Not placed</span>
      )}
      {owner.franchiseId && (
        <span className="block text-xs text-muted-foreground">
          <FranchiseLink franchiseId={owner.franchiseId} name={owner.franchiseName} />
        </span>
      )}
    </span>
  );
}

export function PartnerLink({ partnerId, name, className = "" }: { partnerId: string; name: string | null; className?: string }) {
  if (useViewer().role !== "admin") return <span className={className}>{name ?? "A partner"}</span>;
  return (
    <Link href={`/admin/partners/${encodeURIComponent(partnerId)}`} className={`hover:text-primary hover:underline ${className}`}>
      {name ?? <span className="font-mono text-xs">{partnerId}</span>}
    </Link>
  );
}

export function FranchiseLink({ franchiseId, name, className = "" }: { franchiseId: string; name: string | null; className?: string }) {
  if (useViewer().role !== "admin") return <span className={className}>{name ?? "A franchise"}</span>;
  return (
    <Link href={`/admin/franchises/${encodeURIComponent(franchiseId)}`} className={`hover:text-primary hover:underline ${className}`}>
      {name ?? <span className="font-mono text-xs">{franchiseId}</span>}
    </Link>
  );
}

const EMPTY_CHOICES: OwnerChoices = { franchises: [], partners: [] };

export function useOwnerChoices(): OwnerChoices | null {
  const role = useViewer()?.role ?? "admin";
  const [choices, setChoices] = useState<OwnerChoices | null>(role === "admin" ? null : EMPTY_CHOICES);
  useEffect(() => {
    if (role !== "admin") return;
    let current = true;
    fetchOwnerChoices().then((result) => {
      if (current) setChoices(result.ok ? result.data : { franchises: [], partners: [] });
    });
    return () => {
      current = false;
    };
  }, [role]);
  return choices;
}

export function OwnerSelectFilters({
  choices,
  franchiseId,
  partnerId,
  onFranchise,
  onPartner,
}: {
  choices: OwnerChoices | null;
  franchiseId: string;
  partnerId: string;
  onFranchise: (franchiseId: string) => void;
  onPartner: (partnerId: string) => void;
}) {
  const role = useViewer()?.role ?? "admin";
  if (role !== "admin") return null;
  const all = choices ? "All" : "Loading…";
  const withMissing = (options: { value: string; label: string }[], value: string) =>
    value && !options.some((o) => o.value === value) ? [...options, { value, label: value }] : options;
  return (
    <>
      <SelectFilter
        label="Franchise"
        value={franchiseId}
        onChange={onFranchise}
        options={[{ value: "", label: all }, ...withMissing((choices?.franchises ?? []).map((f) => ({ value: f.franchiseId, label: f.name })), franchiseId)]}
        testId="filter-franchise"
      />
      <SelectFilter
        label="Partner"
        value={partnerId}
        onChange={onPartner}
        options={[{ value: "", label: all }, ...withMissing((choices?.partners ?? []).map((p) => ({ value: p.partnerId, label: p.name })), partnerId)]}
        testId="filter-partner"
      />
    </>
  );
}
