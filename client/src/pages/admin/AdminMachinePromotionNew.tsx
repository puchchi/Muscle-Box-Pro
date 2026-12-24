"use client";

import { ConsoleLink } from "./machines/ConsoleLink";
import { useRouter } from "next/navigation";
import { createPromotion } from "@/lib/adminMachineApi";
import type { PromotionKind } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { PromotionForm } from "./machines/PromotionForm";
import { setFlash } from "./machines/flash";
import { useGoodsAndMachines } from "./machines/usePromotionRefs";
import { KIND_COPY, overlapWarning, savedNotice } from "./machines/promotionRules";
import { MachinesHeader, ProblemPanel } from "./machines/MachinesUi";
import { consoleHref } from "./machines/consolePaths";

export default function AdminMachinePromotionNew({ kind }: { kind: PromotionKind }) {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <NewPromotion session={guard.session} kind={kind} />;
}

function NewPromotion({ session, kind }: { session: MachineViewer; kind: PromotionKind }) {
  const copy = KIND_COPY[kind];
  const router = useRouter();
  const { goods, machines, refsProblem, retryRefs } = useGoodsAndMachines();

  return (
    <MachinesShell session={session} section={copy.section} needs={kind === "discount" ? "discounts.edit" : "newProducts.edit"}>
      <MachinesHeader
        title={`Add ${copy.one}`}
        subtitle={
          <ConsoleLink href={copy.href} className="text-primary hover:underline">
            {copy.title}
          </ConsoleLink>
        }
      />
      <ProblemPanel problem={refsProblem} testId="promotion-refs-error" onRetry={retryRefs} />
      {goods ? (
        <PromotionForm
          kind={kind}
          promotion={null}
          goods={goods}
          machines={machines}
          submitLabel={`Add ${copy.one}`}
          onSubmit={(input) => createPromotion(kind, input)}
          onSaved={(saved) => {
            setFlash({ notice: savedNotice(saved.promotion, `${saved.promotion.name} added.`), warning: overlapWarning(saved.overlaps) });
            router.push(consoleHref(session.role, `${copy.href}/${encodeURIComponent(saved.promotion.promoId)}`));
          }}
        />
      ) : (
        !refsProblem && <p className="text-sm text-muted-foreground">Loading…</p>
      )}
    </MachinesShell>
  );
}
