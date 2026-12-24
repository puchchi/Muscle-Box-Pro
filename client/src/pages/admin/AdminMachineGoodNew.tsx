"use client";

import { useCallback, useEffect, useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { useRouter } from "next/navigation";
import { createGood, fetchModels } from "@/lib/adminMachineApi";
import type { MachineModel } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { setFlash } from "./machines/flash";
import { useMachineGuard } from "./machines/viewer";
import { GoodEditor } from "./machines/GoodEditor";
import { MachinesHeader, problemOf, ProblemPanel, type Problem } from "./machines/MachinesUi";
import { consoleHref } from "./machines/consolePaths";

export default function AdminMachineGoodNew() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <NewGood session={guard.session} />;
}

function NewGood({ session }: { session: MachineViewer }) {
  const router = useRouter();
  const [models, setModels] = useState<MachineModel[] | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);

  const load = useCallback(async () => {
    const result = await fetchModels();
    setProblem(problemOf(result));
    if (result.ok) setModels(result.data.items);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <MachinesShell session={session} section="goods" needs="goodsLibrary.edit">
      <MachinesHeader
        title="New drink"
        subtitle={
          <ConsoleLink href="/goods" className="text-primary hover:underline">
            Back to drinks
          </ConsoleLink>
        }
      />
      <ProblemPanel problem={problem} testId="new-good-error" onRetry={() => void load()} />
      {models && (
        <GoodEditor
          good={null}
          models={models}
          onSubmit={async (input) => {
            const result = await createGood(input);
            if (result.ok) {
              setFlash({ notice: `${input.name} created.` });
              router.push(consoleHref(session.role, "/goods"));
            }
            return result;
          }}
        />
      )}
    </MachinesShell>
  );
}
