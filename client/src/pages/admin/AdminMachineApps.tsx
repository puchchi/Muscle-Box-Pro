"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  approveOffer,
  deleteRelease,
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
import { appVersionLabel, gsAppLabel, isStaleReport, releaseApps, releaseNames, seesApp, UPDATE_STATE_LABEL, versionByCode } from "./machines/appRules";
import { auditActionLabel, formatSize } from "./machines/appsRules";
import { OfferDialog } from "./machines/OfferDialog";
import { AppNameDialog } from "./machines/AppNameDialog";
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
import { MachineLinks } from "./machines/entityLinks";

export default function AdminMachineApps() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Apps session={guard.session} />;
}

const STOP_EXPLANATION =
  "Stopping only prevents new downloads. A machine that has already installed the version keeps it, because a machine can't go back to an older version. To go back, upload the old build again with a higher version number.";

type Confirming = { kind: "approve" | "reject" | "stop"; offer: Offer } | null;

function AppName({ name }: { name: string | null | undefined }) {
  return name ? <span className="block break-words text-xs font-normal text-muted-foreground" data-testid="app-name">{name}</span> : null;
}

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

function Num({ n, bad = false }: { n: number; bad?: boolean }) {
  const tone = n === 0 ? "text-muted-foreground" : bad ? "font-semibold text-rose-300" : "";
  return (
    <Cell align="right" className={`tabular-nums ${tone}`}>
      {n}
    </Cell>
  );
}

function Counts({ counts }: { counts: Offer["counts"] }) {
  return (
    <>
      <Num n={counts.onIt} />
      <Num n={counts.downloading} />
      <Num n={counts.waiting} />
      <Num n={counts.failed} bad />
    </>
  );
}

const ACTION = "rounded text-xs font-semibold cursor-pointer whitespace-nowrap hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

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
  const [renaming, setRenaming] = useState<Release | null>(null);
  const [deleting, setDeleting] = useState<Release | null>(null);
  const [confirming, setConfirming] = useState<Confirming>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const names = useMemo(() => releaseNames(releases), [releases]);
  const apps = useMemo(() => releaseApps(releases), [releases]);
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
    if (!result.ok) return setProblem({ message: result.error.fieldErrors?.approver ?? result.error.message, issues: result.issues });
    const version = appVersionLabel(offer.versionName, offer.versionCode);
    const done = {
      approve: `Approved. ${version} is now being sent to the machines.`,
      reject: `Rejected. ${version} was not sent.`,
      stop: `Stopped. ${version} is no longer being sent.`,
    }[kind];
    setNotice(done);
    await load();
  }

  async function removeRelease() {
    if (!deleting) return;
    setBusy(String(deleting.versionCode));
    setNotice(null);
    const result = await deleteRelease(deleting.versionCode);
    setBusy(null);
    const label = appVersionLabel(deleting.versionName, deleting.versionCode);
    setDeleting(null);
    if (!result.ok) return setProblem({ message: result.error.fieldErrors?.release ?? result.error.message, issues: result.issues });
    setNotice(`${label} deleted.`);
    await load();
  }

  return (
    <MachinesShell session={session} section="apps">
      <MachinesHeader
        title="App updates"
        subtitle="Send a new version of the machine app to your machines. Upload it, send it to a few machines first, then approve it."
        action={
          canEdit && (
            <Button type="button" onClick={() => setCreating(true)} className="rounded-xl cursor-pointer" data-testid="button-new-release">
              <Plus className="h-4 w-4" aria-hidden />
              New release
            </Button>
          )
        }
      />

      <ProblemPanel problem={problem} testId="apps-error" onRetry={() => void load()} />
      {notice && (
        <div className="mb-4">
          <SuccessPanel testId="apps-notice">{notice}</SuccessPanel>
        </div>
      )}

      <Section
        title="Versions"
        note="Each row is a version of the machine app you have uploaded. The numbers show how many machines run it, have been offered it, are downloading it, are waiting to install it, or failed."
        testId="apps-releases"
      >
        <DataTable testId="releases-table">
          <Head>
            <Col>Version</Col>
            <Col align="right">Size</Col>
            <Col>Uploaded</Col>
            <Col>Signature</Col>
            <Col align="right">Running it</Col>
            <Col align="right">Offered</Col>
            <Col align="right">Downloading</Col>
            <Col align="right">Waiting to install</Col>
            <Col align="right">Failed</Col>
            {canEdit && <Col>Operate</Col>}
          </Head>
          <tbody className="divide-y divide-border/70">
            {releases.length === 0 ? (
              <NoData colSpan={canEdit ? 10 : 9} loading={loading} message={problem ? "Couldn't load this." : undefined} />
            ) : (
              releases.map((release) => (
                <tr key={release.versionCode} className="hover:bg-secondary/40 transition-colors" data-testid={`row-release-${release.versionCode}`}>
                  <Cell className="min-w-[11rem]">
                    <span className="font-semibold">{appVersionLabel(release.versionName, release.versionCode)}</span>
                    <AppName name={release.appName} />
                  </Cell>
                  <Cell align="right" className="whitespace-nowrap tabular-nums">{formatSize(release.size)}</Cell>
                  <Cell className="whitespace-nowrap text-xs text-muted-foreground">
                    {formatIstStamp(release.uploadedAt)}
                    {release.uploadedBy && <span className="block">{release.uploadedBy}</span>}
                  </Cell>
                  <Cell>
                    {release.signedBy ? (
                      <span title={`Signed by ${release.signedBy}`}>
                        <Pill className="bg-emerald-400/15 text-emerald-200">
                          Signed<span className="sr-only"> by {release.signedBy}</span>
                        </Pill>
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </Cell>
                  <Num n={release.counts.onIt} />
                  <Num n={release.counts.offered} />
                  <Num n={release.counts.downloading} />
                  <Num n={release.counts.waiting} />
                  <Num n={release.counts.failed} bad />
                  {canEdit && (
                    <Cell>
                      <div className="flex flex-col items-start gap-1.5">
                        <button
                          type="button"
                          onClick={() => setOffering(release)}
                          className={`${ACTION} text-primary`}
                          data-testid={`offer-release-${release.versionCode}`}
                        >
                          Send to machines
                        </button>
                        <button
                          type="button"
                          onClick={() => setRenaming(release)}
                          className={`${ACTION} text-muted-foreground hover:text-foreground`}
                          data-testid={`rename-release-${release.versionCode}`}
                        >
                          App name
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(release)}
                          className={`${ACTION} text-rose-300`}
                          data-testid={`delete-release-${release.versionCode}`}
                        >
                          Delete
                        </button>
                      </div>
                    </Cell>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </DataTable>
      </Section>

      <Section
        title="Waiting for approval"
        note="Nothing is sent to a machine until its request is approved."
        testId="apps-pending"
      >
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
              <NoData colSpan={5} loading={loading} message={problem ? "Couldn't load this." : undefined} />
            ) : (
              pending.map((offer) => {
                return (
                  <tr key={offer.id} data-testid={`row-pending-${offer.id}`}>
                    <Cell className="font-semibold">
                      {appVersionLabel(offer.versionName, offer.versionCode)}
                      <AppName name={apps.get(offer.versionCode)} />
                    </Cell>
                    <Cell className="text-xs">
                      <MachineLinks sns={offer.serials} />
                    </Cell>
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
                            disabled={busy === offer.id}
                            onClick={() => setConfirming({ kind: "approve", offer })}
                            className="rounded-lg cursor-pointer"
                            data-testid={`approve-${offer.id}`}
                          >
                            Approve and send
                          </Button>
                        )}
                        {(canApprove || canEdit) && (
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

      <Section title="Being sent now" note={STOP_EXPLANATION} testId="apps-active">
        <DataTable testId="active-table">
          <Head>
            <Col>Release</Col>
            <Col>Machines</Col>
            <Col align="right">Running it</Col>
            <Col align="right">Downloading</Col>
            <Col align="right">Waiting to install</Col>
            <Col align="right">Failed</Col>
            {canEdit && <Col>Operate</Col>}
          </Head>
          <tbody className="divide-y divide-border/70">
            {active.length === 0 ? (
              <NoData colSpan={canEdit ? 7 : 6} loading={loading} message={problem ? "Couldn't load this." : undefined} />
            ) : (
              active.map((offer) => (
                <tr key={offer.id} data-testid={`row-active-${offer.id}`}>
                  <Cell className="font-semibold">
                    {appVersionLabel(offer.versionName, offer.versionCode)}
                    <AppName name={apps.get(offer.versionCode)} />
                  </Cell>
                  <Cell className="text-xs">
                    <MachineLinks sns={offer.serials} />
                  </Cell>
                  <Counts counts={offer.counts} />
                  {canEdit && (
                    <Cell>
                      <button
                        type="button"
                        onClick={() => setConfirming({ kind: "stop", offer })}
                        className="whitespace-nowrap text-xs font-semibold text-rose-300 hover:underline cursor-pointer"
                        data-testid={`stop-${offer.id}`}
                      >
                        Stop sending
                      </button>
                    </Cell>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </DataTable>
      </Section>

      <Section
        title="Machines"
        note="What each machine runs right now. A dash means it hasn't reported its app version yet, so it can't be sent an update. Vendor apps are the maker's own apps that are switched on."
        testId="apps-fleet"
      >
        <DataTable testId="fleet-table">
          <Head>
            <Col>Machine</Col>
            <Col>App version</Col>
            <Col>Offered version</Col>
            <Col>Update status</Col>
            <Col>Last seen</Col>
            <Col>Vendor apps</Col>
          </Head>
          <tbody className="divide-y divide-border/70">
            {fleet.length === 0 ? (
              <NoData colSpan={6} loading={loading} message={problem ? "Couldn't load this." : undefined} />
            ) : (
              fleet.map((row) => <FleetRow key={row.sn} row={row} names={names} apps={apps} />)
            )}
          </tbody>
        </DataTable>
      </Section>

      <Section title="History" note="Who did what, newest first." testId="apps-audit">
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
              <NoData colSpan={6} loading={loading} message={problem ? "Couldn't load this." : undefined} />
            ) : (
              audit.map((row, i) => (
                <tr key={`${row.at}-${i}`} data-testid="row-audit">
                  <Cell className="whitespace-nowrap text-xs text-muted-foreground">{formatIstStamp(row.at)}</Cell>
                  <Cell>{row.by ?? "—"}</Cell>
                  <Cell className="font-semibold">{auditActionLabel(row.action)}</Cell>
                  <Cell>{row.versionCode != null ? versionByCode(row.versionCode, names) : "—"}</Cell>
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
      <ConfirmDialog
        open={deleting !== null}
        title={`Delete ${deleting ? appVersionLabel(deleting.versionName, deleting.versionCode) : ""}?`}
        message="The file is removed and can't be restored. Machines that already run it are not affected."
        confirmLabel="Delete"
        danger
        busy={busy !== null}
        onConfirm={() => void removeRelease()}
        onClose={() => setDeleting(null)}
        testId="delete-confirm"
      />
      {renaming && (
        <AppNameDialog
          release={renaming}
          onClose={() => setRenaming(null)}
          onSaved={(release) => {
            setNotice(`App name for ${appVersionLabel(release.versionName, release.versionCode)} saved.`);
            setRenaming(null);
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
            setNotice(`Request to send ${appVersionLabel(offering.versionName, offering.versionCode)} saved. It goes out once it is approved.`);
            setOffering(null);
            void load();
          }}
        />
      )}
      <ConfirmDialog
        open={confirming !== null}
        title={
          confirming?.kind === "approve" ? "Approve and send this update?" : confirming?.kind === "stop" ? "Stop sending this version?" : "Reject this request?"
        }
        message={
          confirming?.kind === "approve"
            ? approveMessage(confirming.offer, apps.get(confirming.offer.versionCode))
            : confirming?.kind === "stop"
              ? STOP_EXPLANATION
              : "Nothing will be sent. You can ask again later."
        }
        confirmLabel={confirming?.kind === "approve" ? "Approve and send" : confirming?.kind === "stop" ? "Stop sending" : "Reject"}
        danger={confirming?.kind !== "approve"}
        busy={busy !== null}
        onConfirm={() => confirming && decide(confirming.kind, confirming.offer)}
        onClose={() => setConfirming(null)}
        testId="apps-confirm"
      />
    </MachinesShell>
  );
}

function approveMessage(offer: Offer, appName: string | undefined): string {
  const version = [appName, appVersionLabel(offer.versionName, offer.versionCode)].filter(Boolean).join(" ");
  const n = offer.serials.length;
  return `${version} will be sent to ${n} machine${n === 1 ? "" : "s"}: ${offer.serials.join(", ")}. A machine that installs it can't go back to an older version.`;
}

function FleetRow({ row, names, apps }: { row: MachineRow; names: ReadonlyMap<number, string>; apps: ReadonlyMap<number, string> }) {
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
      <Cell>
        {reported ? appVersionLabel(row.appVersionName, row.appVersionCode) : "—"}
        {reported && row.appVersionCode != null && <AppName name={apps.get(row.appVersionCode)} />}
      </Cell>
      <Cell>
        {row.offeredVersionCode != null ? versionByCode(row.offeredVersionCode, names) : "—"}
        {row.offeredVersionCode != null && <AppName name={apps.get(row.offeredVersionCode)} />}
      </Cell>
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
