"use client";

import { useCallback, useEffect, useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { useRouter, useSearchParams } from "next/navigation";
import { createMachine, fetchModels } from "@/lib/adminMachineApi";
import type { MachineCreateInput } from "@shared/admin/machines";
import type { MachineModel } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { Card } from "./AdminUi";
import { MachineForm } from "./machines/MachineForm";
import {
  MachinesHeader,
  problemOf,
  ProblemPanel,
  type Problem,
} from "./machines/MachinesUi";
import { consoleHref } from "./machines/consolePaths";
import { useUnsavedGuard } from "./pageState";

export default function AdminMachineNew() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <NewMachine session={guard.session} />;
}

function NewMachine({ session }: { session: MachineViewer }) {
  const router = useRouter();
  const fixedSn = useSearchParams()?.get("sn")?.trim() || undefined;
  const [models, setModels] = useState<MachineModel[] | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);

  const [dirty, setDirty] = useState(false);
  const confirmLeave = useUnsavedGuard(dirty);

  const loadModels = useCallback(async () => {
    setProblem(null);
    const result = await fetchModels();
    if (result.ok) setModels(result.data.items);
    else setProblem(problemOf(result));
  }, []);

  useEffect(() => {
    void loadModels();
  }, [loadModels]);

  return (
    <MachinesShell session={session} section="machines" needs="machines.add.edit">
      <MachinesHeader
        title="Add machine"
        subtitle={
          <>
            Register a machine before it first calls in.{" "}
            <ConsoleLink
              href="/"
              className="text-primary hover:underline"
            >
              Back to machines
            </ConsoleLink>
          </>
        }
      />
      <ProblemPanel problem={problem} testId="new-machine-error" onRetry={() => void loadModels()} />
      {!models && !problem && (
        <p className="text-sm text-muted-foreground" data-testid="new-machine-loading">
          Loading…
        </p>
      )}
      {models && (
        <Card title="Machine" testId="card-new-machine">
          <div className="p-4 sm:p-5">
            <MachineForm
              machine={null}
              models={models}
              submitLabel="Add machine"
              fixedSn={fixedSn}
              onDirtyChange={setDirty}
              onCancel={() => confirmLeave() && router.push(consoleHref(session.role))}
              onSubmit={async (input) => {
                const result = await createMachine(input as MachineCreateInput);
                if (result.ok)
                  router.push(
                    consoleHref(session.role, `/${encodeURIComponent(result.data.machine.sn)}?tab=settings`),
                  );
                return result;
              }}
            />
          </div>
        </Card>
      )}
    </MachinesShell>
  );
}
