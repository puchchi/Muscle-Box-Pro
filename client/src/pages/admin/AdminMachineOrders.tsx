"use client";

import { useCallback, useEffect, useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { useSearchParams } from "next/navigation";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchAllOrders, fetchOrders } from "@/lib/adminMachineApi";
import type { OrderFilters } from "@shared/admin/machines";
import type { Order } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import {
  Cell,
  Col,
  DataTable,
  FilterBar,
  FilterRange,
  formatIstStamp,
  formatRupees,
  Head,
  LoadMore,
  MachinesHeader,
  NoData,
  problemOf,
  ProblemPanel,
  SelectFilter,
  DateTimeFilter,
  TextFilter,
  type Problem,
} from "./machines/MachinesUi";
import { CANCELLED_HINT, NEEDS_REVIEW_HINT, NEEDS_REVIEW_LABEL, PAY_METHOD_LABEL, STATUS_LABEL, STATUS_PILL_CLASS, UNKNOWN_HINT } from "./machines/orderLabels";
import { Pill } from "./AdminUi";
import { saveCsv } from "./machines/csv";
import { istToday, ORDERS_EXPORT_MAX, ordersCsv } from "./machines/statsRules";
import { WarningPanel } from "./machines/WarningPanel";
import { OwnerCellText, OwnerSelectFilters, useOwnerChoices } from "./machines/ownerBits";
import { GatedLink, machinePath } from "./machines/entityLinks";
import { readUrlParam, writeUrlParams } from "./machines/urlParams";
import { useLatest, useRememberListAddress } from "./pageState";

export default function AdminMachineOrders() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Orders session={guard.session} />;
}

type Draft = {
  orderId: string;
  machine: string;
  goodsName: string;
  payMethod: string;
  status: string;
  review: string;
  from: string;
  to: string;
  franchiseId: string;
  partnerId: string;
};

const EMPTY: Draft = { orderId: "", machine: "", goodsName: "", payMethod: "", status: "", review: "", from: "", to: "", franchiseId: "", partnerId: "" };

const URL_PARAMS: Record<keyof Draft, string> = {
  orderId: "order",
  machine: "machine",
  goodsName: "drink",
  payMethod: "pay",
  status: "status",
  review: "review",
  from: "from",
  to: "to",
  franchiseId: "franchiseId",
  partnerId: "partnerId",
};

function toFilters(d: Draft): OrderFilters {
  return {
    orderId: d.orderId.trim() || undefined,
    machine: d.machine.trim() || undefined,
    goodsName: d.goodsName.trim() || undefined,
    payMethod: (d.payMethod || undefined) as OrderFilters["payMethod"],
    status: (d.status || undefined) as OrderFilters["status"],
    madeAfterRefund: d.review === "true" ? "true" : undefined,
    from: d.from || undefined,
    to: d.to || undefined,
    franchiseId: d.franchiseId || undefined,
    partnerId: d.partnerId || undefined,
  };
}

function Orders({ session }: { session: MachineViewer }) {
  const search = useSearchParams();
  const [draft, setDraft] = useState<Draft>(() => {
    const next = { ...EMPTY };
    for (const [key, param] of Object.entries(URL_PARAMS) as [keyof Draft, string][]) next[key] = readUrlParam(param, search);
    return next;
  });
  const [filters, setFilters] = useState<OrderFilters>(() => toFilters(draft));
  const choices = useOwnerChoices();
  const [rows, setRows] = useState<Order[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportNote, setExportNote] = useState<string | null>(null);

  const [retryFrom, setRetryFrom] = useState<{ from: string | null } | null>(null);
  const latest = useLatest();

  useEffect(() => {
    const applied: Partial<Record<keyof Draft, string>> = { ...filters, review: filters.madeAfterRefund };
    writeUrlParams(Object.fromEntries(Object.entries(URL_PARAMS).map(([key, param]) => [param, applied[key as keyof Draft] ?? ""])));
  }, [filters]);

  useRememberListAddress("/orders");

  async function exportCsv() {
    setExporting(true);
    setExportNote(null);
    const result = await fetchAllOrders(filters, ORDERS_EXPORT_MAX);
    setExporting(false);
    if (!result.ok) {
      setRetryFrom(null);
      setProblem(problemOf(result));
      return;
    }
    saveCsv(`mbp-orders-${istToday(Date.now())}.csv`, ordersCsv(result.data.items));
    if (!result.data.complete) {
      setExportNote(`The file has the newest ${ORDERS_EXPORT_MAX.toLocaleString("en-IN")} orders. Narrow the filters to export the rest.`);
    }
  }

  const page = useCallback(
    async (from: string | null) => {
      const current = latest();
      setLoading(true);
      setProblem(null);
      if (!from) {
        setRows([]);
        setCursor(null);
      }
      const result = await fetchOrders(filters, from);
      if (!current()) return;
      setLoading(false);
      if (!result.ok) {
        setRetryFrom({ from });
        setProblem(problemOf(result));
        return;
      }
      setProblem(null);
      setRows((r) => (from ? [...r, ...result.data.items] : result.data.items));
      setCursor(result.data.nextCursor);
    },
    [filters, latest],
  );

  useEffect(() => {
    void page(null);
  }, [page]);

  const set = (key: keyof Draft) => (value: string) => setDraft((d) => ({ ...d, [key]: value }));

  return (
    <MachinesShell session={session} section="orders">
      <MachinesHeader
        title="Machine orders"
        subtitle="Every drink ordered on a machine, newest first. Times are IST."
        action={
          <Button
            type="button"
            variant="outline"
            onClick={() => void exportCsv()}
            disabled={exporting || (rows.length === 0 && !loading)}
            className="rounded-xl cursor-pointer"
            data-testid="button-export-orders"
          >
            <Download className="h-4 w-4" aria-hidden />
            {exporting ? "Exporting…" : "Export CSV"}
          </Button>
        }
      />
      <ProblemPanel problem={problem} testId="orders-error" onRetry={retryFrom ? () => void page(retryFrom.from) : undefined} />
      {exportNote && (
        <div className="mb-4">
          <WarningPanel testId="orders-export-note">{exportNote}</WarningPanel>
        </div>
      )}

      <FilterBar
        onSearch={() => setFilters(toFilters(draft))}
        onReset={() => {
          setDraft(EMPTY);
          setFilters({});
        }}
      >
        <TextFilter label="Order number" value={draft.orderId} onChange={set("orderId")} testId="filter-order" />
        <TextFilter label="Machine" value={draft.machine} onChange={set("machine")} testId="filter-machine" />
        <TextFilter label="Drink name" value={draft.goodsName} onChange={set("goodsName")} testId="filter-goods" />
        <SelectFilter
          label="Payment method"
          value={draft.payMethod}
          onChange={set("payMethod")}
          options={[{ value: "", label: "All" }, ...Object.entries(PAY_METHOD_LABEL).map(([value, label]) => ({ value, label }))]}
          testId="filter-pay"
        />
        <SelectFilter
          label="Order status"
          value={draft.status}
          onChange={set("status")}
          options={[{ value: "", label: "All" }, ...Object.entries(STATUS_LABEL).map(([value, label]) => ({ value, label }))]}
          testId="filter-status"
        />
        <SelectFilter
          label="Review"
          value={draft.review}
          onChange={set("review")}
          options={[
            { value: "", label: "All" },
            { value: "true", label: NEEDS_REVIEW_LABEL },
          ]}
          testId="filter-review"
        />
        <OwnerSelectFilters
          choices={choices}
          franchiseId={draft.franchiseId}
          partnerId={draft.partnerId}
          onFranchise={set("franchiseId")}
          onPartner={set("partnerId")}
        />
        <FilterRange>
          <DateTimeFilter label="From" value={draft.from} onChange={set("from")} testId="filter-from" />
          <DateTimeFilter label="To" value={draft.to} onChange={set("to")} testId="filter-to" defaultTime="23:59" />
        </FilterRange>
      </FilterBar>

      <DataTable testId="orders-table">
        <Head>
          <Col>Time</Col>
          <Col>Order</Col>
          <Col>Machine</Col>
          <Col>Owner</Col>
          <Col>Drink</Col>
          <Col align="right">Amount</Col>
          <Col>Payment</Col>
          <Col>Status</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {rows.length === 0 ? (
            <NoData colSpan={8} loading={loading} message={problem ? "Couldn't load orders." : undefined} />
          ) : (
            rows.map((order) => (
              <tr key={order.orderId} className="hover:bg-secondary/40 transition-colors" data-testid={`row-order-${order.orderId}`}>
                <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{formatIstStamp(order.createdAt)}</Cell>
                <Cell className="whitespace-nowrap font-mono text-xs">
                  <ConsoleLink href={`/orders/${encodeURIComponent(order.orderId)}`} className="text-primary hover:underline">
                    {order.orderId}
                  </ConsoleLink>
                </Cell>
                <Cell className="whitespace-nowrap">
                  <GatedLink need="machines.list.view" href={machinePath(order.sn)} className="block font-semibold text-foreground hover:underline">
                    {order.machineName || order.deviceExtNo || order.sn}
                  </GatedLink>
                  {order.machineName && order.deviceExtNo && (
                    <span className="block text-xs text-muted-foreground">{order.deviceExtNo}</span>
                  )}
                </Cell>
                <Cell className="min-w-[9rem] max-w-[14rem]">
                  <OwnerCellText owner={order} empty="Not assigned" />
                </Cell>
                <Cell className="min-w-[12rem]">
                  {order.goodsId ? (
                    <GatedLink need="goodsLibrary.view" href={`/goods/${encodeURIComponent(order.goodsId)}`}>
                      {order.goodsName || <span className="font-mono text-xs">{order.goodsId}</span>}
                    </GatedLink>
                  ) : (
                    order.goodsName || <span className="font-mono text-xs text-muted-foreground">—</span>
                  )}
                </Cell>
                <Cell align="right" className="whitespace-nowrap tabular-nums">{formatRupees(order.amountInr)}</Cell>
                <Cell className="whitespace-nowrap">
                  {PAY_METHOD_LABEL[order.payMethod]}
                  {order.redeemCode && (
                    <GatedLink need="redeemCodes.view" href={`/redeem-codes/${encodeURIComponent(order.redeemCode)}`} className="block font-mono text-xs text-primary hover:underline">
                      {order.redeemCode}
                    </GatedLink>
                  )}
                </Cell>
                <Cell className="max-w-[16rem]">
                  <span title={order.status === "unknown" ? UNKNOWN_HINT : order.status === "cancelled" ? CANCELLED_HINT : undefined}>
                    <Pill className={STATUS_PILL_CLASS[order.status]} testId={`status-${order.orderId}`}>
                      {STATUS_LABEL[order.status]}
                    </Pill>
                  </span>
                  {order.madeAfterRefund && (
                    <span title={NEEDS_REVIEW_HINT} className="ml-1.5">
                      <Pill className="bg-amber-400/15 text-amber-200" testId={`review-${order.orderId}`}>
                        {NEEDS_REVIEW_LABEL}
                      </Pill>
                    </span>
                  )}
                  <StatusDetail order={order} />
                </Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
      {cursor && <LoadMore onClick={() => page(cursor)} loading={loading} />}
    </MachinesShell>
  );
}

function StatusDetail({ order }: { order: Order }) {
  if (order.status === "failed" && order.failReason) {
    return (
      <span className="mt-1 block truncate text-xs text-muted-foreground" title={order.failReason}>
        {order.failReason}
      </span>
    );
  }
  if (order.status !== "made") return null;
  return order.dispensed ? (
    <span className="mt-1 block text-xs text-muted-foreground">Dispensed</span>
  ) : (
    <span className="mt-1 block text-xs text-amber-200" data-testid={`undispensed-${order.orderId}`}>
      Dispense not confirmed
    </span>
  );
}
