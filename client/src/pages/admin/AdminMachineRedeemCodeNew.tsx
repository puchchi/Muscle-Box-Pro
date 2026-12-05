"use client";

import { useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { useRouter } from "next/navigation";
import { createRedeemCode } from "@/lib/adminMachineApi";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { CodeForm } from "./machines/CodeForm";
import { setFlash } from "./machines/flash";
import { codeSavedNotice } from "./machines/codeRules";
import { useGoodsAndMachines } from "./machines/usePromotionRefs";
import { MachinesHeader, ProblemPanel, type Problem } from "./machines/MachinesUi";
import { consoleHref } from "./machines/consolePaths";

export default function AdminMachineRedeemCodeNew() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <NewCode session={guard.session} />;
}

function NewCode({ session }: { session: MachineViewer }) {
  const router = useRouter();
  const [problem, setProblem] = useState<Problem | null>(null);
  const { goods, machines } = useGoodsAndMachines(setProblem);

  return (
    <MachinesShell session={session} section="redeemCodes" needs="redeemCodes.edit">
      <MachinesHeader
        title="Add redeem code"
        subtitle={
          <ConsoleLink href="/redeem-codes" className="text-primary hover:underline">
            Redeem codes
          </ConsoleLink>
        }
      />
      <ProblemPanel problem={problem} testId="code-refs-error" />
      {goods ? (
        <CodeForm
          code={null}
          goods={goods}
          machines={machines}
          submitLabel="Add code"
          onSubmit={createRedeemCode}
          onSaved={(saved) => {
            setFlash({ notice: codeSavedNotice(saved, `${saved.code} added.`) });
            router.push(consoleHref(session.role, `/redeem-codes/${encodeURIComponent(saved.code)}`));
          }}
        />
      ) : (
        !problem && <p className="text-sm text-muted-foreground">Loading…</p>
      )}
    </MachinesShell>
  );
}
