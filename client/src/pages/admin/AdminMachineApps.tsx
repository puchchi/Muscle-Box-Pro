"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  approveOffer,
  fetchAudit,
  fetchOffers,
  fetchReleases,
  rejectOffer,
  stopOffer,
} from "@/lib/appsApi";
import { fetchAllMachines, type MachineCall } from "@/lib/adminMachineApi";
import type { AuditRow, Offer, Release } from "@shared/admin/appsSchema";
import type { MachineRow } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { Pill, SuccessPanel } from "./AdminUi";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { ConsoleLink } from "./machines/ConsoleLink";
import { appVersionLabel, gsAppLabel, isStaleReport, seesApp, UPDATE_STATE_LABEL } from "./machines/appRules";
import { approveBlock, auditActionLabel, formatSize } from "./machines/appsRules";
import { OfferDialog } from "./machines/OfferDialog";
import { ReleaseDialog } from "./machines/ReleaseDialog";
import {
  Cell,
  Col,
  ConfirmDialog,
  DataTable,
  formatIstStamp,
  Head,
  LoadMore,
  MachineLabel,
  MachinesHeader,
  NoData,
  ProblemPanel,
  problemOf,
  type Problem,
} from "./machines/MachinesUi";

export default function AdminMachineApps() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Apps session={guard.session} />;
}

const STOP_EXPLANATION =
  "A machine that already installed stays on the new version. Versions cannot go down, so going back means publishing the old build again with a higher version code.";

type Confirming = { kind: "reject" | "stop"; offer: Offer } | null;

function Section({ title, note, children, testId }: { title: string; note?: React.ReactNode; children: React.ReactNode; testId: string }) {
  return (
    <section className="mt-8" data-testid={testId}>
      <h2 className="mb-1 text-lg font-display font-black tracking-tight text-foreground">{title}</h2>
      {note && <p className="mb-3 text-xs text-muted-foreground">{note}</p>}
      {!note && <div className="mb-3" />}
      {children}
    </section>
  );
}

function Counts({ counts }: { counts: Offer["counts"] }) {
  return (
    <>
      <Cell align="right" className="tabular-nums">{counts.onIt}</Cell>
      <Cell align="right" className="tabular-nums">{counts.downloading}</Cell>
      <Cell align="right" className="tabular-nums">{counts.waiting}</Cell>
      <Cell align="right" className={`tabular-nums ${counts.failed > 0 ? "font-semibold text-rose-300" : ""}`}>{counts.failed}</Cell>
    </>
  );
}

function Apps({ session }: { session: MachineViewer }) {
  const canEdit = session.can.has("apps.edit");
  const canApprove = session.can.has("apps.approve.edit");
  const [releases, setReleases] = useState<Release[]>([]);
  const [pending, setPending] = useState<Offer[]>([]);
  const [active, setActive] = useState<Offer[]>([]);
  const [fleet, setFleet] = useState<MachineRow[]>([]);
  const [audit, setAudit] = useState<AuditRow[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [offering, setOffering] = useState<Release | null>(null);
  const [confirming, setConfirming] = useState<Confirming>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const [r, p, a, f, log] = await Promise.all([
      fetchReleases(),
      fetchOffers("pending"),
      fetchOffers("active"),
      fetchAllMachines(),
      fetchAudit(null),
    ]);
    setLoading(false);
    const failed = [r, p, a, f, log].find((result): result is Extract<MachineCall<unknown>, { ok: false }> => !result.ok);
    if (failed) setProblem(problemOf(failed));
    else setProblem(null);
    if (r.ok) setReleases(r.data.items);
    if (p.ok) setPending(p.data.items);
    if (a.ok) setActive(a.data.items);
    if (f.ok) setFleet(f.data);
    if (log.ok) {
      setAudit(log.data.items);
      setCursor(log.data.nextCursor);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function more() {
    setLoadingMore(true);
    const result = await fetchAudit(cursor);
    setLoadingMore(false);
    if (!result.ok) return setProblem(problemOf(result));
    setAudit((rows) => [...rows, ...result.data.items]);
    setCursor(result.data.nextCursor);
  }

  async function decide(kind: "approve" | "reject" | "stop", offer: Offer) {
    setBusy(offer.id);
    setNotice(null);
    const run = kind === "approve" ? approveOffer : kind === "reject" ? rejectOffer : stopOffer;
    const result = await run(offer.id);
    setBusy(null);
    setConfirming(null);
    if (!result.ok) return setProblem(problemOf(result));
    const done = { approve: "approved and sent", reject: "rejected", stop: "stopped" }[kind];
    setNotice(`Offer of ${offer.versionName ?? offer.versionCode} ${done}.`);
    await load();
  }

  return (
    <MachinesShell session={session} section="apps">
      <MachinesHeader
        title="App versions"
        subtitle="Publish a version of the machine app and offer it to machines, a few at a time."
        action={
          canEdit && (
            <Button type="button" onClick={() => setCreating(true)} className="rounded-xl cursor-pointer" data-testid="button-new-release">
              <Plus className="h-4 w-4" aria-hidden />
              New release
            </Button>
          )
        }
      />

      <ProblemPanel problem={problem} testId="apps-error" />
      {notice && (
        <div className="mb-4">
          <SuccessPanel testId="apps-notice">{notice}</SuccessPanel>
        </div>
      )}

      <Section title="Releases" testId="apps-releases">
        <DataTable testId="releases-table">
          <Head>
            <Col>Version</Col>
            <Col align="right">Size</Col>
            <Col>Uploaded</Col>
            <Col>Signature</Col>
            <Col align="right">On it</Col>
            <Col align="right">Offered</Col>
            <Col align="right">Downloading</Col>
            <Col align="right">Waiting</Col>
            <Col align="right">Failed</Col>
            {canEdit && <Col>Operate</Col>}
          </Head>
          <tbody className="divide-y divide-border/70">
            {releases.length === 0 ? (
              <NoData colSpan={canEdit ? 10 : 9} loading={loading} />
            ) : (
              releases.map((release) => (
                <tr key={release.versionCode} className="hover:bg-secondary/40 transition-colors" data-testid={`row-release-${release.versionCode}`}>
                  <Cell>
                    <span className="font-semibold">{release.versionName}</span>
                    <span className="ml-1 text-xs text-muted-foreground">({release.versionCode})</span>
                  </Cell>
                  <Cell align="right" className="tabular-nums">{formatSize(release.size)}</Cell>
                  <Cell className="whitespace-nowrap text-xs text-muted-foreground">
                    {formatIstStamp(release.uploadedAt)}
                    {release.uploadedBy && <span className="block">{release.uploadedBy}</span>}
                  </Cell>
                  <Cell>
                    {release.signedBy ? (
                      <Pill className="bg-emerald-400/15 text-emerald-200">Signed by {release.signedBy}</Pill>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </Cell>
                  <Cell align="right" className="tabular-nums">{release.counts.onIt}</Cell>
                  <Cell align="right" className="tabular-nums">{release.counts.offered}</Cell>
                  <Cell align="right" className="tabular-nums">{release.counts.downloading}</Cell>
                  <Cell align="right" className="tabular-nums">{release.counts.waiting}</Cell>
                  <Cell align="right" className={`tabular-nums ${release.counts.failed > 0 ? "font-semibold text-rose-300" : ""}`}>{release.counts.failed}</Cell>
                  {canEdit && (
                    <Cell>
                      <button
                        type="button"
                        onClick={() => setOffering(release)}
                        className="whitespace-nowrap text-xs font-semibold text-primary hover:underline cursor-pointer"
                        data-testid={`offer-release-${release.versionCode}`}
                      >
                        Offer to machines
                      </button>
                    </Cell>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </DataTable>
      </Section>

      <Section title="Waiting for approval" testId="apps-pending">
        <DataTable testId="pending-table">
          <Head>
            <Col>Release</Col>
            <Col>Machines</Col>
            <Col>Note</Col>
            <Col>Requested</Col>
            {(canApprove || canEdit) && <Col>Operate</Col>}
          </Head>
          <tbody className="divide-y divide-border/70">
            {pending.length === 0 ? (
              <NoData colSpan={5} loading={loading} />
            ) : (
              pending.map((offer) => {
                const blocked = approveBlock(offer, session);
                return (
                  <tr key={offer.id} data-testid={`row-pending-${offer.id}`}>
                    <Cell className="font-semibold">{offer.versionName ?? offer.versionCode}</Cell>
                    <Cell className="text-xs" >{offer.serials.join(", ")}</Cell>
                    <Cell className="text-muted-foreground">{offer.note || "—"}</Cell>
                    <Cell className="whitespace-nowrap text-xs text-muted-foreground">
                      {formatIstStamp(offer.requestedAt)}
                      {offer.requestedBy && <span className="block">{offer.requestedBy}</span>}
                    </Cell>
                    <Cell>
                      <div className="flex items-center gap-3">
                        {canApprove && (
                          <Button
                            type="button"
                            size="sm"
                            disabled={blocked !== null || busy === offer.id}
                            onClick={() => decide("approve", offer)}
                            className="rounded-lg cursor-pointer"
                            data-testid={`approve-${offer.id}`}
                          >
                            Approve and send
                          </Button>
                        )}
                        {canApprove && blocked && (
                          <span className="text-xs text-muted-foreground" data-testid={`approve-block-${offer.id}`}>
                            {blocked}
                          </span>
                        )}
                        {canEdit && (
                          <button
                            type="button"
                            onClick={() => setConfirming({ kind: "reject", offer })}
                            className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                            data-testid={`reject-${offer.id}`}
                          >
                            Reject
                          </button>
                        )}
                      </div>
                    </Cell>
                  </tr>
                );
              })
            )}
          </tbody>
        </DataTable>
      </Section>

      <Section title="Active offers" note={STOP_EXPLANATION} testId="apps-active">
        <DataTable testId="active-table">
          <Head>
            <Col>Release</Col>
            <Col>Machines</Col>
            <Col align="right">On it</Col>
            <Col align="right">Downloading</Col>
            <Col align="right">Waiting</Col>
            <Col align="right">Failed</Col>
            {canEdit && <Col>Operate</Col>}
          </Head>
          <tbody className="divide-y divide-border/70">
            {active.length === 0 ? (
              <NoData colSpan={canEdit ? 7 : 6} loading={loading} />
            ) : (
              active.map((offer) => (
                <tr key={offer.id} data-testid={`row-active-${offer.id}`}>
                  <Cell className="font-semibold">{offer.versionName ?? offer.versionCode}</Cell>
                  <Cell className="text-xs">{offer.serials.join(", ")}</Cell>
                  <Counts counts={offer.counts} />
                  {canEdit && (
                    <Cell>
                      <button
                        type="button"
                        onClick={() => setConfirming({ kind: "stop", offer })}
                        className="whitespace-nowrap text-xs font-semibold text-rose-300 hover:underline cursor-pointer"
                        data-testid={`stop-${offer.id}`}
                      >
                        Stop offer
                      </button>
                    </Cell>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </DataTable>
      </Section>

      <Section title="Machines" testId="apps-fleet">
        <DataTable testId="fleet-table">
          <Head>
            <Col>Machine</Col>
            <Col>App</Col>
            <Col>Offered</Col>
            <Col>Update</Col>
            <Col>Last seen</Col>
            <Col>Vendor apps</Col>
          </Head>
          <tbody className="divide-y divide-border/70">
            {fleet.length === 0 ? (
              <NoData colSpan={6} loading={loading} />
            ) : (
              fleet.map((row) => <FleetRow key={row.sn} row={row} />)
            )}
          </tbody>
        </DataTable>
      </Section>

      <Section title="Audit" testId="apps-audit">
        <DataTable testId="audit-table">
          <Head>
            <Col>When</Col>
            <Col>Who</Col>
            <Col>What</Col>
            <Col>Version</Col>
            <Col>Machines</Col>
            <Col>Note</Col>
          </Head>
          <tbody className="divide-y divide-border/70">
            {audit.length === 0 ? (
              <NoData colSpan={6} loading={loading} />
            ) : (
              audit.map((row, i) => (
                <tr key={`${row.at}-${i}`} data-testid="row-audit">
                  <Cell className="whitespace-nowrap text-xs text-muted-foreground">{formatIstStamp(row.at)}</Cell>
                  <Cell>{row.by ?? "—"}</Cell>
                  <Cell className="font-semibold">{auditActionLabel(row.action)}</Cell>
                  <Cell className="tabular-nums">{row.versionCode ?? "—"}</Cell>
                  <Cell className="text-xs">{row.serials.length > 0 ? row.serials.join(", ") : "—"}</Cell>
                  <Cell className="text-muted-foreground">{row.note || "—"}</Cell>
                </tr>
              ))
            )}
          </tbody>
        </DataTable>
        {cursor && <LoadMore onClick={more} loading={loadingMore} />}
      </Section>

      {creating && (
        <ReleaseDialog
          onClose={() => setCreating(false)}
          onCreated={() => {
            setNotice(null);
            void load();
          }}
        />
      )}
      {offering && (
        <OfferDialog
          release={offering}
          fleet={fleet}
          onClose={() => setOffering(null)}
          onRequested={() => {
            setNotice(`Offer of ${offering.versionName} requested. A second admin has to approve it before anything is sent.`);
            setOffering(null);
            void load();
          }}
        />
      )}
      <ConfirmDialog
        open={confirming !== null}
        title={confirming?.kind === "stop" ? "Stop this offer?" : "Reject this offer?"}
        message={confirming?.kind === "stop" ? STOP_EXPLANATION : "Nothing is sent to the machines."}
        confirmLabel={confirming?.kind === "stop" ? "Stop offer" : "Reject"}
        danger
        busy={busy !== null}
        onConfirm={() => confirming && decide(confirming.kind, confirming.offer)}
        onClose={() => setConfirming(null)}
        testId="apps-confirm"
      />
    </MachinesShell>
  );
}

function FleetRow({ row }: { row: MachineRow }) {
  const reported = seesApp(row) && row.appVersionCode !== null;
  const state = row.updateState ? UPDATE_STATE_LABEL[row.updateState] : null;
  const stale = !row.online && isStaleReport(row.appReportedAt);
  const gsEnabled = Object.entries(row.gsApps ?? {}).filter(([, s]) => s === "enabled");
  return (
    <tr className="hover:bg-secondary/40 transition-colors" data-testid={`row-fleet-${row.sn}`}>
      <Cell>
        <ConsoleLink href={`/${encodeURIComponent(row.sn)}`} className="hover:underline">
          <MachineLabel deviceExtNo={row.deviceExtNo ?? ""} sn={row.sn} />
        </ConsoleLink>
      </Cell>
      <Cell>{reported ? appVersionLabel(row.appVersionName, row.appVersionCode) : "—"}</Cell>
      <Cell>{row.offeredVersionCode != null ? row.offeredVersionCode : "—"}</Cell>
      <Cell>
        {reported && state ? (
          <Pill className={stale ? "bg-secondary text-muted-foreground" : state.className}>{state.text}</Pill>
        ) : (
          "—"
        )}
      </Cell>
      <Cell className="whitespace-nowrap text-xs text-muted-foreground">{formatIstStamp(row.lastSeenAt)}</Cell>
      <Cell>
        {row.gsEnabled ? (
          <Pill className="bg-rose-400/15 text-rose-200">
            {gsEnabled.map(([name]) => gsAppLabel(name)).join(", ") || "Enabled"}
          </Pill>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </Cell>
    </tr>
  );
}
