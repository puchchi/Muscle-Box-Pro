"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { dismissUnregisteredMachine, fetchUnregisteredMachines } from "@/lib/adminMachineApi";
import type { UnregisteredMachine } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { Pill } from "./AdminUi";
import { ConsoleLink } from "./machines/ConsoleLink";
import { MachinesShell, NoAccess } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import {
  Cell,
  Col,
  ConfirmDialog,
  DataTable,
  formatIstStamp,
  Head,
  MachinesHeader,
  NoData,
  problemOf,
  ProblemPanel,
  type Problem,
} from "./machines/MachinesUi";

const CALLING_NOW_MS = 3 * 60 * 1000;

export default function AdminMachinesUnregistered() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Unregistered session={guard.session} />;
}

const callingNow = (m: UnregisteredMachine) => m.lastSeenAt !== null && Date.now() - new Date(m.lastSeenAt).getTime() <= CALLING_NOW_MS;

const dash = (value: string) => value || "—";

function Unregistered({ session }: { session: MachineViewer }) {
  const admin = session.role === "admin";
  const canDismiss = session.can.has("machines.add.edit");
  const [items, setItems] = useState<UnregisteredMachine[]>([]);
  const [loading, setLoading] = useState(admin);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [dismissing, setDismissing] = useState<UnregisteredMachine | null>(null);
  const [busy, setBusy] = useState(false);
  const [loadProblem, setLoadProblem] = useState<Problem | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const result = await fetchUnregisteredMachines();
    setLoading(false);
    setLoadProblem(problemOf(result));
    setItems(result.ok ? result.data.items : []);
  }, []);

  useEffect(() => {
    if (admin) void load();
  }, [admin, load]);

  async function dismiss() {
    if (!dismissing) return;
    setBusy(true);
    const result = await dismissUnregisteredMachine(dismissing.sn);
    setBusy(false);
    setDismissing(null);
    if (!result.ok) return setProblem(problemOf(result));
    void load();
  }

  if (!admin) {
    return (
      <MachinesShell session={session} section="machines">
        <NoAccess />
      </MachinesShell>
    );
  }

  return (
    <MachinesShell session={session} section="machines">
      <MachinesHeader
        title="Unregistered machines"
        back={{ href: "/", label: "Machines" }}
        subtitle="Machines that called in with an ID we don't have. They're refused until you register them."
      />

      <p className="mb-4 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
        Anyone who knows an ID can make it appear here. Match it against the label on the machine before you register it.
      </p>

      <ProblemPanel problem={loadProblem ?? problem} testId="unregistered-error" onRetry={loadProblem ? () => void load() : undefined} />

      <DataTable testId="unregistered-table">
        <Head>
          <Col>Machine ID</Col>
          <Col>First seen</Col>
          <Col>Last seen</Col>
          <Col className="hidden md:table-cell">Last call</Col>
          <Col className="hidden md:table-cell">Source IP</Col>
          <Col align="right">
            <span className="sr-only">Actions</span>
          </Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {items.length === 0 ? (
            <NoData colSpan={6} loading={loading} message={loadProblem ? "Couldn't load the list. Try again above." : "No unknown machines have contacted us."} />
          ) : (
            items.map((m) => (
              <tr key={m.sn} data-testid={`row-unregistered-${m.sn}`}>
                <Cell className="min-w-[11rem]">
                  <span className="font-mono text-sm font-semibold text-foreground">{m.sn}</span>
                  {callingNow(m) && (
                    <Pill className="ml-2 bg-emerald-400/15 text-emerald-200" testId={`calling-${m.sn}`}>
                      Calling now
                    </Pill>
                  )}
                </Cell>
                <Cell className="whitespace-nowrap text-xs text-muted-foreground">{formatIstStamp(m.firstSeenAt)}</Cell>
                <Cell className="whitespace-nowrap text-xs text-muted-foreground">
                  <span title={`Recorded on ${m.sightings} separate minutes`}>{formatIstStamp(m.lastSeenAt)}</span>
                </Cell>
                <Cell className="hidden text-xs text-muted-foreground md:table-cell">{dash(m.lastRoute)}</Cell>
                <Cell className="hidden text-xs text-muted-foreground md:table-cell">
                  <span title={m.userAgent || undefined}>{dash(m.sourceIp)}</span>
                </Cell>
                <Cell align="right" className="whitespace-nowrap">
                  <Button asChild size="sm" className="rounded-lg">
                    <ConsoleLink href={`/new?sn=${encodeURIComponent(m.sn)}`} data-testid={`button-register-${m.sn}`}>
                      Register
                    </ConsoleLink>
                  </Button>
                  {canDismiss && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setDismissing(m)}
                      className="ml-1 rounded-lg cursor-pointer"
                      data-testid={`button-dismiss-${m.sn}`}
                    >
                      Dismiss
                    </Button>
                  )}
                </Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>

      <ConfirmDialog
        open={dismissing !== null}
        title="Dismiss this machine?"
        message={
          <>
            <span className="font-mono">{dismissing?.sn}</span> will be removed from this list. It comes back if it calls us again.
          </>
        }
        confirmLabel="Dismiss"
        busy={busy}
        onConfirm={() => void dismiss()}
        onClose={() => setDismissing(null)}
        testId="dialog-dismiss-unregistered"
      />
    </MachinesShell>
  );
}
