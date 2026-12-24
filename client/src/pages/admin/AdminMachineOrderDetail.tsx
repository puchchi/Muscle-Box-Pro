"use client";

import { useEffect, useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { fetchMachine, fetchMaterials, fetchOrder } from "@/lib/adminMachineApi";
import type { OrderDetail } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useListHref } from "./pageState";
import { useMachineGuard } from "./machines/viewer";
import { Card, Empty, Field, Fields, Pill } from "./AdminUi";
import {
  Cell,
  Col,
  DataTable,
  formatIstStamp,
  formatRupees,
  Head,
  MachinesHeader,
  problemOf,
  ProblemPanel,
  type Problem,
} from "./machines/MachinesUi";
import {
  PAY_METHOD_LABEL,
  REFUND_LABEL,
  REFUND_PILL_CLASS,
  STATUS_CLASS,
  STATUS_LABEL,
  UNKNOWN_HINT,
  CANCELLED_HINT,
  NEEDS_REVIEW_HINT,
  NEEDS_REVIEW_LABEL,
} from "./machines/orderLabels";
import { FranchiseLink, PartnerLink } from "./machines/ownerBits";
import { GatedLink, machinePath } from "./machines/entityLinks";

const STEP_LABEL: Record<string, string> = { created: "Created", made: "Made", dispensed: "Dispensed", failed: "Failed", cancelled: "Cancelled" };

export default function AdminMachineOrderDetail({ orderId }: { orderId: string }) {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <OrderPage session={guard.session} orderId={orderId} />;
}

function OrderPage({ session, orderId }: { session: MachineViewer; orderId: string }) {
  const listHref = useListHref("/orders");
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [names, setNames] = useState<Map<string, string>>(new Map());
  const [problem, setProblem] = useState<Problem | null>(null);
  const [namesProblem, setNamesProblem] = useState<Problem | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [namesAttempt, setNamesAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setProblem(null);
    fetchOrder(orderId).then((result) => {
      if (!live) return;
      if (!result.ok) setProblem(problemOf(result));
      else setOrder(result.data.order);
    });
    return () => {
      live = false;
    };
  }, [orderId, attempt]);

  const sn = order?.sn;
  useEffect(() => {
    if (!sn) return;
    let live = true;
    setNamesProblem(null);
    (async () => {
      const machine = await fetchMachine(sn);
      if (!machine.ok) return machine;
      return fetchMaterials(machine.data.machine.modelId);
    })().then((result) => {
      if (!live) return;
      if (!result.ok) setNamesProblem(problemOf(result));
      else if ("items" in result.data) setNames(new Map(result.data.items.map((m) => [m.materialId, m.name])));
    });
    return () => {
      live = false;
    };
  }, [sn, namesAttempt]);

  return (
    <MachinesShell session={session} section="orders">
      <MachinesHeader
        title="Order"
        subtitle={
          <span className="flex flex-wrap items-center gap-2">
            <ConsoleLink href={listHref} className="text-primary hover:underline">
              Machine orders
            </ConsoleLink>
            <span aria-hidden>/</span>
            <span className="font-mono text-xs">{orderId}</span>
          </span>
        }
      />
      <ProblemPanel problem={problem} testId="order-error" onRetry={() => setAttempt((n) => n + 1)} />
      {!order && !problem && <p className="text-sm text-muted-foreground" data-testid="order-loading">Loading…</p>}
      {order && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Card title="Order" testId="card-order">
            <Fields>
              <Field label="Order number" value={order.orderId} mono />
              <Field label="Machine number" value={order.deviceExtNo} />
              <Field label="Machine name" value={order.machineName} />
              <Field
                label="Machine ID"
                value={
                  <GatedLink need="machines.list.view" href={machinePath(order.sn)} testId="order-machine-link">
                    {order.sn}
                  </GatedLink>
                }
                mono
              />
              <div className="grid items-baseline gap-x-4 px-4 sm:px-5 py-2 sm:grid-cols-[14rem_minmax(0,1fr)]">
                <dt className="text-sm text-muted-foreground">Gym</dt>
                <dd className="text-sm text-foreground" data-testid="order-gym">
                  {order.partnerId ? <PartnerLink partnerId={order.partnerId} name={order.partnerName} /> : <span className="text-muted-foreground">Not assigned</span>}
                </dd>
              </div>
              <div className="grid items-baseline gap-x-4 px-4 sm:px-5 py-2 sm:grid-cols-[14rem_minmax(0,1fr)]">
                <dt className="text-sm text-muted-foreground">Franchise</dt>
                <dd className="text-sm text-foreground" data-testid="order-franchise">
                  {order.franchiseId ? (
                    <FranchiseLink franchiseId={order.franchiseId} name={order.franchiseName} />
                  ) : (
                    <span className="text-muted-foreground">{order.partnerId ? "None. The partner was MBP-direct." : "Not assigned"}</span>
                  )}
                </dd>
              </div>
              <Field
                label="Drink name"
                value={
                  order.goodsName && order.goodsId ? (
                    <GatedLink need="goodsLibrary.view" href={`/goods/${encodeURIComponent(order.goodsId)}`} testId="order-drink-link">
                      {order.goodsName}
                    </GatedLink>
                  ) : (
                    order.goodsName
                  )
                }
              />
              <Field label="Amount" value={formatRupees(order.amountInr)} />
              <Field label="Payment method" value={PAY_METHOD_LABEL[order.payMethod]} />
              {order.redeemCode && (
                <Field
                  label="Redeem code"
                  value={
                    <GatedLink need="redeemCodes.view" href={`/redeem-codes/${encodeURIComponent(order.redeemCode)}`} testId="order-code-link">
                      {order.redeemCode}
                    </GatedLink>
                  }
                  mono
                />
              )}
              <div className="grid items-baseline gap-x-4 px-4 sm:px-5 py-2 sm:grid-cols-[14rem_minmax(0,1fr)]">
                <dt className="text-sm text-muted-foreground">Order status</dt>
                <dd className={`text-sm font-semibold ${STATUS_CLASS[order.status]}`} data-testid="order-status">
                  {STATUS_LABEL[order.status]}
                  {order.status === "unknown" && <span className="block text-xs font-normal">{UNKNOWN_HINT}</span>}
                  {order.status === "cancelled" && <span className="block text-xs font-normal">{CANCELLED_HINT}</span>}
                </dd>
              </div>
              {order.madeAfterRefund && (
                <div className="grid items-baseline gap-x-4 px-4 sm:px-5 py-2 sm:grid-cols-[14rem_minmax(0,1fr)]">
                  <dt className="text-sm text-muted-foreground">{NEEDS_REVIEW_LABEL}</dt>
                  <dd className="text-sm text-amber-200" data-testid="order-review">
                    {NEEDS_REVIEW_HINT}
                    {order.madeAfterRefundAt && <span className="block text-xs text-muted-foreground">Noticed {formatIstStamp(order.madeAfterRefundAt)}</span>}
                  </dd>
                </div>
              )}
              <Field label="Dispensed" value={order.dispensed ? "Yes" : "No"} />
              <Field label="Failure reason" value={order.failReason} />
              <Field label="Order time" value={formatIstStamp(order.createdAt)} />
            </Fields>
          </Card>

          <div className="space-y-5">
            {order.payMethod === "qr" && <PaymentCard order={order} />}

            <Card title="Timeline" testId="card-timeline">
              <ol className="divide-y divide-border/70">
                {order.timeline.map((step) => (
                  <li key={step.state} className="flex justify-between gap-4 px-4 py-2 text-sm sm:px-5">
                    <span className={step.state === "failed" ? "text-rose-300" : "text-foreground"}>{STEP_LABEL[step.state] ?? step.state}</span>
                    <span className="tabular-nums text-muted-foreground">{formatIstStamp(step.at)}</span>
                  </li>
                ))}
              </ol>
            </Card>

            <Card title="Ingredients used" note="As the machine reported them, in board units." testId="card-materials">
              {order.materials.length === 0 ? (
                <Empty testId="materials-empty">The machine hasn't reported what it used.</Empty>
              ) : (
                <>
                <ProblemPanel
                  problem={namesProblem && { ...namesProblem, message: `Couldn't load ingredient names, so material IDs are shown. ${namesProblem.message}` }}
                  testId="order-names-error"
                  onRetry={() => setNamesAttempt((n) => n + 1)}
                />
                <DataTable testId="order-materials">
                  <Head>
                    <Col>Material</Col>
                    <Col align="right">Amount</Col>
                    <Col align="right">Time</Col>
                    <Col align="right">Strength offset</Col>
                  </Head>
                  <tbody className="divide-y divide-border/70">
                    {order.materials.map((m, i) => (
                      <tr key={`${m.materialId}-${i}`}>
                        <Cell>{names.get(m.materialId) ?? m.materialId}</Cell>
                        <Cell align="right" className="tabular-nums">{m.amount ?? "—"}</Cell>
                        <Cell align="right" className="tabular-nums">{m.time ?? "—"}</Cell>
                        <Cell align="right" className="tabular-nums">{m.strengthOffset ?? "—"}</Cell>
                      </tr>
                    ))}
                  </tbody>
                </DataTable>
                </>
              )}
            </Card>
          </div>
        </div>
      )}
    </MachinesShell>
  );
}

function PaymentCard({ order }: { order: OrderDetail }) {
  const payment = order.payment;
  return (
    <Card title="Payment" testId="card-payment">
      <Fields>
        <div className="grid items-baseline gap-x-4 px-4 sm:px-5 py-2 sm:grid-cols-[14rem_minmax(0,1fr)]">
          <dt className="text-sm text-muted-foreground">Refund</dt>
          <dd className="text-sm" data-testid="payment-refund">
            <RefundState order={order} />
          </dd>
        </div>
        {payment?.refundReason && <Field label="Refund reason" value={payment.refundReason} />}
        <Field label="Paid at" value={payment ? formatIstStamp(payment.paidAt) : null} />
        <Field label="Payment reference" value={order.payNo} mono />
        <Field label="Razorpay reference" value={order.thirdOrderNo} mono />
      </Fields>
    </Card>
  );
}

function RefundState({ order }: { order: OrderDetail }) {
  const refund = order.payment?.refund ?? null;
  if (refund) return <Pill className={REFUND_PILL_CLASS[refund]}>{REFUND_LABEL[refund]}</Pill>;
  if (!order.payment) return <span className="text-muted-foreground">Not available yet</span>;
  if (order.status === "failed" || (order.status === "made" && !order.dispensed)) {
    return <span className="text-amber-200">No refund started</span>;
  }
  return <span className="text-muted-foreground">None needed</span>;
}
