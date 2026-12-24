"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchMachineOwner, moveMachine } from "@/lib/adminOwnershipApi";
import { fetchPartnerMachines } from "@/lib/partnersApi";
import type { Partner, PartnerMachine } from "@shared/admin/partners";
import { Card, ErrorPanel, SuccessPanel } from "../AdminUi";
import { formatIstDateTime } from "../adminFormat";
import { consoleHref } from "../machines/consolePaths";
import { ConfirmDialog } from "../machines/MachinesUi";
import { AssignMachineDialog } from "./AssignMachineDialog";

export const holdsOne = (partner: Pick<Partner, "partnerType">): boolean => partner.partnerType === "gym";

export function PartnerMachinesTab({ partner, onChanged }: { partner: Partner; onChanged: () => void }) {
  const [machines, setMachines] = useState<PartnerMachine[] | null>(null);
  const [problem, setProblem] = useState<{ message: string; issues: string[] } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [assigning, setAssigning] = useState(false);
  const [removing, setRemoving] = useState<PartnerMachine | null>(null);
  const [busy, setBusy] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const load = useCallback(async () => {
    const result = await fetchPartnerMachines(partner.partnerId);
    setLoadFailed(!result.ok);
    if (!result.ok) {
      setProblem({ message: result.error.message, issues: result.issues });
      return;
    }
    setProblem(null);
    setMachines(result.data.items);
  }, [partner.partnerId]);

  useEffect(() => {
    void load();
  }, [load]);

  async function remove() {
    if (!removing) return;
    setBusy(true);
    const owner = await fetchMachineOwner(removing.sn);
    if (!owner.ok) {
      setBusy(false);
      setRemoving(null);
      return setProblem({ message: owner.error.message, issues: owner.issues });
    }
    const result = await moveMachine(removing.sn, { to: "stock", expectedVersion: owner.data.owner.version });
    setBusy(false);
    const sn = removing.sn;
    setRemoving(null);
    if (!result.ok) return setProblem({ message: result.error.message, issues: result.issues });
    setProblem(null);
    setNotice(`${sn} is back in MBP stock.`);
    await load();
    onChanged();
  }

  const full = holdsOne(partner) && (machines?.length ?? 0) >= 1;

  return (
    <div className="space-y-4">
      {problem && <ErrorPanel message={problem.message} issues={problem.issues} testId="partner-machines-error" onRetry={loadFailed ? () => void load() : undefined} />}
      {notice && <SuccessPanel testId="partner-machines-notice">{notice}</SuccessPanel>}
      <Card
        title="Machines"
        note={holdsOne(partner) ? "A gym holds one machine." : undefined}
        testId="card-partner-machines"
        action={
          <Button type="button" size="sm" onClick={() => setAssigning(true)} disabled={machines === null || full || partner.status === "disabled"} className="rounded-xl cursor-pointer" data-testid="button-assign">
            <Plus className="h-4 w-4" aria-hidden />
            Assign a machine
          </Button>
        }
      >
        {machines === null ? (
          problem ? null : <p className="px-4 py-4 text-sm text-muted-foreground sm:px-5">Loading…</p>
        ) : machines.length === 0 ? (
          <p className="px-4 py-4 text-sm text-muted-foreground sm:px-5" data-testid="partner-machines-empty">
            No machine yet. Assign one from MBP stock.
          </p>
        ) : (
          <table className="w-full text-sm" data-testid="partner-machines-table">
            <thead className="border-b border-border bg-secondary/30 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-2">Machine</th>
                <th className="hidden px-4 py-2 sm:table-cell">Model</th>
                <th className="hidden px-4 py-2 md:table-cell">Since</th>
                <th className="px-4 py-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {machines.map((m) => (
                <tr key={m.sn} data-testid={`row-machine-${m.sn}`}>
                  <td className="px-4 py-2.5">
                    <Link href={consoleHref("admin", `/${encodeURIComponent(m.sn)}`)} className="font-mono text-foreground hover:underline" data-testid={`open-machine-${m.sn}`}>
                      {m.sn}
                    </Link>
                    {m.name && <span className="block text-xs text-muted-foreground">{m.name}</span>}
                  </td>
                  <td className="hidden px-4 py-2.5 text-muted-foreground sm:table-cell">{m.model || "—"}</td>
                  <td className="hidden whitespace-nowrap px-4 py-2.5 text-muted-foreground md:table-cell">{formatIstDateTime(m.since)}</td>
                  <td className="px-4 py-2.5 text-right">
                    <button type="button" onClick={() => setRemoving(m)} className="text-xs font-semibold text-rose-300 hover:underline cursor-pointer" data-testid={`remove-machine-${m.sn}`}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {assigning && (
        <AssignMachineDialog
          partner={partner}
          onClose={() => setAssigning(false)}
          onAssigned={async (sn, unlisted) => {
            setAssigning(false);
            setNotice(`${sn} assigned.${unlisted > 0 ? ` ${unlisted} recipe${unlisted === 1 ? " was" : "s were"} unlisted because they use another ingredient set.` : ""}`);
            await load();
            onChanged();
          }}
        />
      )}
      <ConfirmDialog
        open={removing !== null}
        title={`Take ${removing?.sn ?? "this machine"} off ${partner.name}?`}
        message="It goes back to MBP stock. Past orders keep the owner they were made under."
        confirmLabel="Move to MBP stock"
        busy={busy}
        onConfirm={() => void remove()}
        onClose={() => setRemoving(null)}
        testId="remove-machine-confirm"
      />
    </div>
  );
}
