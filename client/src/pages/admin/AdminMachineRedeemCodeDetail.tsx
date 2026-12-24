"use client";

import { useCallback, useEffect, useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { deleteRedeemCode, fetchRedeemCode, fetchRedeemUses, setRedeemCodeDisabled, updateRedeemCode } from "@/lib/adminMachineApi";
import type { RedeemCode, RedeemUse } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { ADMIN_ONLY_SCOPE_NOTE, adminOnlyScope } from "./machines/scopeBits";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { Card, Field, Fields, Pill, SuccessPanel } from "./AdminUi";
import { CodeForm } from "./machines/CodeForm";
import { setFlash, takeFlash } from "./machines/flash";
import { useGoodsAndMachines } from "./machines/usePromotionRefs";
import { CODE_SOURCE_LABEL, CODE_STATUS_LABEL, codeSavedNotice, isShopCode, validWindow } from "./machines/codeRules";
import {
  Cell,
  Col,
  ConfirmDialog,
  DataTable,
  formatIstStamp,
  Head,
  MachineLabel,
  MachinesHeader,
  NoData,
  problemOf,
  ProblemPanel,
  type Problem,
} from "./machines/MachinesUi";
import { consoleHref } from "./machines/consolePaths";
import { GatedLink, MachineLinks, machinePath } from "./machines/entityLinks";

export default function AdminMachineRedeemCodeDetail({ code }: { code: string }) {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <CodeDetail session={guard.session} codeId={code} />;
}

function CodeDetail({ session, codeId }: { session: MachineViewer; codeId: string }) {
  const mayEdit = session.can.has("redeemCodes.edit");
  const router = useRouter();
  const [code, setCode] = useState<RedeemCode | null>(null);
  const [uses, setUses] = useState<RedeemUse[] | null>(null);
  const [loadCount, setLoadCount] = useState(0);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [confirmingDisable, setConfirmingDisable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [usesProblem, setUsesProblem] = useState<Problem | null>(null);
  const { goods, machines, refsProblem, retryRefs } = useGoodsAndMachines();
  const canEdit = mayEdit && !(code !== null && adminOnlyScope(session.role, code));

  const load = useCallback(async () => {
    const [codeResult, usesResult] = await Promise.all([fetchRedeemCode(codeId), fetchRedeemUses(codeId)]);
    if (!codeResult.ok) {
      setProblem(problemOf(codeResult));
      return;
    }
    setProblem(null);
    setCode(codeResult.data.code);
    setUsesProblem(problemOf(usesResult));
    if (usesResult.ok) setUses(usesResult.data.items);
    setLoadCount((n) => n + 1);
  }, [codeId]);

  async function loadUses() {
    setUsesProblem(null);
    const result = await fetchRedeemUses(codeId);
    setUsesProblem(problemOf(result));
    if (result.ok) setUses(result.data.items);
  }

  useEffect(() => {
    const flash = takeFlash();
    if (flash) setNotice(flash.notice);
    void load();
  }, [load]);

  useEffect(() => {
    if (loadCount === 1 && window.location.hash === "#usage") {
      document.getElementById("usage")?.scrollIntoView({ block: "start" });
    }
  }, [loadCount]);

  async function toggleDisabled() {
    if (!code) return;
    setNotice(null);
    setBusy(true);
    const result = await setRedeemCodeDisabled(code.code, !code.disabled, code.version);
    setBusy(false);
    setConfirmingDisable(false);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setNotice(code.disabled ? codeSavedNotice(result.data.code, "Enabled.") : "Disabled. Machines refuse it from now on.");
    setCode(result.data.code);
  }

  async function confirmDelete() {
    if (!code) return;
    setBusy(true);
    const result = await deleteRedeemCode(code.code);
    setBusy(false);
    setConfirming(false);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setFlash({ notice: `${code.code} deleted.` });
    router.push(consoleHref(session.role, "/redeem-codes"));
  }

  const status = code ? CODE_STATUS_LABEL[code.status] : null;
  const shop = code !== null && isShopCode(code);

  return (
    <MachinesShell session={session} section="redeemCodes">
      <MachinesHeader
        title={code ? code.code : "Redeem code"}
        subtitle={
          <span className="flex flex-wrap items-center gap-2">
            <ConsoleLink href="/redeem-codes" className="text-primary hover:underline">
              Redeem codes
            </ConsoleLink>
            {code && (
              <>
                <span aria-hidden>·</span>
                <span className="font-mono text-xs">{code.serialNo}</span>
                {status && (
                  <Pill className={status.className} testId="code-status">
                    {status.text}
                  </Pill>
                )}
                <span aria-hidden>·</span>
                <span className="tabular-nums">
                  {code.usedCount} of {code.usesAllowed} used
                </span>
              </>
            )}
          </span>
        }
        action={
          code &&
          !shop &&
          canEdit && (
            <span className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => (code.disabled ? void toggleDisabled() : setConfirmingDisable(true))} disabled={busy} className="rounded-xl cursor-pointer" data-testid="button-disable-code">
                {code.disabled ? "Enable" : "Disable"}
              </Button>
              {code.canDelete && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConfirming(true)}
                  disabled={busy}
                  className="rounded-xl border-rose-400/40 text-rose-300 hover:bg-rose-400/10 cursor-pointer"
                  data-testid="button-delete-code"
                >
                  Delete
                </Button>
              )}
            </span>
          )
        }
      />

      <ProblemPanel problem={problem} testId="code-error" onRetry={code ? undefined : () => void load()} />
      {canEdit && !shop && <ProblemPanel problem={refsProblem} testId="code-refs-error" onRetry={retryRefs} />}
      {notice && (
        <div className="mb-4">
          <SuccessPanel testId="code-notice">{notice}</SuccessPanel>
        </div>
      )}

      {code && shop ? (
        <div className="space-y-5">
          <ShopCodeCard code={code} />
          <UsageCard uses={uses} problem={usesProblem} onRetry={() => void loadUses()} />
        </div>
      ) : code && !canEdit ? (
        <div className="space-y-5">
          {mayEdit && adminOnlyScope(session.role, code) && (
            <p className="text-sm text-muted-foreground" data-testid="code-admin-only">
              {ADMIN_ONLY_SCOPE_NOTE}
            </p>
          )}
          <CodeSummaryCard code={code} />
          <UsageCard uses={uses} problem={usesProblem} onRetry={() => void loadUses()} />
        </div>
      ) : code && goods ? (
        <div className="space-y-5">
          <CodeForm
            key={loadCount}
            code={code}
            goods={goods}
            machines={machines}
            submitLabel="Save changes"
            onSubmit={(_, input) => {
              setNotice(null);
              return updateRedeemCode(code.code, input, code.version);
            }}
            onSaved={(saved) => {
              setNotice(codeSavedNotice(saved, "Saved."));
              setCode(saved);
            }}
            onReload={() => void load()}
          />
          <UsageCard uses={uses} problem={usesProblem} onRetry={() => void loadUses()} />
        </div>
      ) : (
        !problem && !refsProblem && <p className="text-sm text-muted-foreground">Loading…</p>
      )}

      <ConfirmDialog
        open={confirmingDisable}
        title={code ? `Disable ${code.code}?` : "Disable code"}
        message="Machines refuse it until you enable it again."
        confirmLabel="Disable"
        danger
        busy={busy}
        onConfirm={() => void toggleDisabled()}
        onClose={() => setConfirmingDisable(false)}
        testId="disable-code"
      />
      <ConfirmDialog
        open={confirming}
        title={code ? `Delete ${code.code}?` : "Delete code"}
        message="It has never been used. Deleting it can't be undone."
        confirmLabel="Delete"
        danger
        busy={busy}
        onConfirm={() => void confirmDelete()}
        onClose={() => setConfirming(false)}
        testId="delete-code"
      />
    </MachinesShell>
  );
}

function ShopCodeCard({ code }: { code: RedeemCode }) {
  return (
    <Card title="From the website shop" note="Only the shop changes this code, when it refunds or reissues the order." testId="card-shop-code">
      <Fields>
        <Field label="Source" value={CODE_SOURCE_LABEL[code.source].text} testId="shop-code-source" />
        <Field
          label="Shop order"
          value={
            code.shopOrderId ? (
              <GatedLink need="shopOrders.view" href={`/shop-orders/${encodeURIComponent(code.shopOrderId)}`}>
                {code.shopOrderId}
              </GatedLink>
            ) : (
              code.shopOrderId
            )
          }
          mono
          testId="shop-code-order"
        />
        <Field label="Drinks" value={code.goods.map((g) => g.name).join(", ")} />
        <Field label="Machines" value={code.allMachines ? "All machines" : <MachineLinks sns={code.sns} />} mono={!code.allMachines} />
        <Field label="Valid" value={validWindow(code, formatIstStamp)} />
      </Fields>
    </Card>
  );
}

function CodeSummaryCard({ code }: { code: RedeemCode }) {
  return (
    <Card title="Code" testId="card-code-summary">
      <Fields>
        <Field label="Theme" value={code.theme || "None"} />
        <Field label="Drinks" value={code.goods.map((g) => g.name).join(", ")} />
        <Field label="Machines" value={code.allMachines ? "All machines" : <MachineLinks sns={code.sns} />} mono={!code.allMachines} />
        <Field label="Valid" value={validWindow(code, formatIstStamp)} />
      </Fields>
    </Card>
  );
}

function UsageCard({ uses, problem, onRetry }: { uses: RedeemUse[] | null; problem: Problem | null; onRetry: () => void }) {
  return (
    <Card title="Usage" note="Each drink this code got. A use is given back when the machine fails to make the drink." id="usage" testId="card-code-usage">
      <div className="p-4 sm:p-5">
        <ProblemPanel problem={problem} testId="code-uses-error" onRetry={onRetry} />
        {!(problem && uses === null) && (
        <DataTable testId="code-uses-table">
          <Head>
            <Col>When</Col>
            <Col>Machine</Col>
            <Col>Good</Col>
            <Col>Order</Col>
            <Col>Result</Col>
          </Head>
          <tbody className="divide-y divide-border/70">
            {!uses || uses.length === 0 ? (
              <NoData colSpan={5} loading={uses === null} />
            ) : (
              uses.map((u) => (
                <tr key={u.orderId} data-testid={`use-${u.orderId}`}>
                  <Cell className="whitespace-nowrap text-xs tabular-nums">{formatIstStamp(u.at)}</Cell>
                  <Cell>
                    <GatedLink need="machines.list.view" href={machinePath(u.sn)} className="hover:underline">
                      <MachineLabel deviceExtNo={u.deviceExtNo ?? ""} sn={u.sn} />
                    </GatedLink>
                  </Cell>
                  <Cell>{u.goodsName}</Cell>
                  <Cell>
                    <span className="font-mono text-xs">
                      <GatedLink need="orders.view" href={`/orders/${encodeURIComponent(u.orderId)}`}>
                        {u.orderId}
                      </GatedLink>
                    </span>
                  </Cell>
                  <Cell className="text-xs">
                    {u.returned ? (
                      <>
                        <Pill className="bg-amber-400/15 text-amber-200">Given back</Pill>
                        <span className="mt-1 block whitespace-nowrap text-muted-foreground">{formatIstStamp(u.returnedAt)}</span>
                      </>
                    ) : (
                      <Pill className="bg-emerald-400/15 text-emerald-200">Used</Pill>
                    )}
                  </Cell>
                </tr>
              ))
            )}
          </tbody>
        </DataTable>
        )}
      </div>
    </Card>
  );
}
