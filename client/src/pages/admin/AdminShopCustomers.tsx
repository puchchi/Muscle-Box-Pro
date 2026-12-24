"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { formatInr } from "@shared/shop/shopSchema";
import type { ShopCustomerRow } from "@shared/admin/shopAdminSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { fetchShopCustomers, searchShopCustomers, shopAdminConfigured } from "@/lib/shopAdminApi";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { Input } from "@/components/ui/input";
import { Pill } from "./AdminUi";
import { Cell, Col, DataTable, formatIstStamp, Head, LoadMore, MachinesHeader, NoData, problemOf, ProblemPanel, type Problem } from "./machines/MachinesUi";
import { customerHref, ShopNotConfigured } from "./machines/shopBits";
import { useUrlState } from "./pageState";
import { mergeMatches, useServerSearch } from "./useServerSearch";

export default function AdminShopCustomers() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Customers session={guard.session} />;
}

function Customers({ session }: { session: MachineViewer }) {
  const configured = shopAdminConfigured();
  const [rows, setRows] = useState<ShopCustomerRow[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [find, setFind] = useUrlState("find");
  const search = useServerSearch<ShopCustomerRow>(find, async (query, from) => {
    const result = await searchShopCustomers(query, from);
    return result.ok ? { ok: true, ...result.data } : { ok: false };
  });
  const matched = useMemo(() => {
    const q = find.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((c) => [c.email, c.name, c.customerId, c.joinedSn].some((v) => v?.toLowerCase().includes(q)));
  }, [rows, find]);
  const shown = find.trim() ? mergeMatches(matched, search.items, (c) => c.customerId) : matched;
  const more = search.searched ? search.cursor : cursor;

  const page = useCallback(
    async (from: string | null) => {
      if (!configured) return;
      setLoading(true);
      const result = await fetchShopCustomers(from);
      setLoading(false);
      if (!result.ok) {
        setProblem(problemOf(result));
        return;
      }
      setProblem(null);
      setRows((r) => (from ? [...r, ...result.data.items] : result.data.items));
      setCursor(result.data.nextCursor);
    },
    [configured],
  );

  useEffect(() => {
    void page(null);
  }, [page]);

  return (
    <MachinesShell session={session} section="customers">
      <MachinesHeader title="Website customers" subtitle="Everyone who has signed up on the website, newest first." />
      {!configured ? (
        <ShopNotConfigured />
      ) : (
        <>
          <ProblemPanel problem={problem} testId="customers-error" onRetry={() => void page(rows.length ? cursor : null)} />
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Input
              type="search"
              value={find}
              onChange={(event) => setFind(event.target.value)}
              placeholder="Find by email, name or machine"
              aria-label="Find a customer"
              className="h-9 w-72 rounded-lg border-border bg-card text-sm"
              data-testid="customers-find"
            />
            <span className="text-xs text-muted-foreground" data-testid="customers-count">
              {search.searched
                ? `${shown.length}${search.cursor ? "+" : ""} matching`
                : find.trim()
                  ? `${shown.length} of ${rows.length} loaded${search.failed ? ". Couldn't search the rest." : ""}`
                  : `${rows.length} loaded`}
            </span>
          </div>
          <DataTable testId="customers-table">
            <Head>
              <Col>Customer</Col>
              <Col>Name</Col>
              <Col>Joined at machine</Col>
              <Col align="right">Stamps</Col>
              <Col align="right">Drinks</Col>
              <Col align="right">Free drinks</Col>
              <Col align="right">Balance</Col>
              <Col>Joined</Col>
            </Head>
            <tbody className="divide-y divide-border/70">
              {shown.length === 0 ? (
                <NoData colSpan={8} loading={loading} message={problem ? "Couldn't load the customers." : undefined} />
              ) : (
                shown.map((c) => (
                  <tr key={c.customerId} className="hover:bg-secondary/40 transition-colors" data-testid={`row-customer-${c.customerId}`}>
                    <Cell className="whitespace-nowrap">
                      <ConsoleLink href={customerHref(c.customerId)} className="text-primary hover:underline">
                        {c.deletedAt ? "Deleted account" : (c.email ?? c.customerId)}
                      </ConsoleLink>
                      {c.deletedAt && (
                        <span className="ml-2">
                          <Pill testId={`deleted-${c.customerId}`}>Deleted</Pill>
                        </span>
                      )}
                      <span className="block font-mono text-xs text-muted-foreground">{c.customerId}</span>
                    </Cell>
                    <Cell>{c.name ?? <span className="text-muted-foreground">—</span>}</Cell>
                    <Cell className="whitespace-nowrap font-mono text-xs">{c.joinedSn ?? <span className="font-sans text-muted-foreground">—</span>}</Cell>
                    <Cell align="right" className="tabular-nums">{c.stamps}</Cell>
                    <Cell align="right" className="tabular-nums">{c.lifetimeDrinks}</Cell>
                    <Cell align="right" className="tabular-nums">{c.rewardsIssued}</Cell>
                    <Cell align="right" className="whitespace-nowrap tabular-nums">{formatInr(c.balancePaise)}</Cell>
                    <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{formatIstStamp(c.createdAt)}</Cell>
                  </tr>
                ))
              )}
            </tbody>
          </DataTable>
          {more && (
            <LoadMore
              onClick={() => (search.searched ? void search.loadMore() : void page(more))}
              loading={search.searched ? search.loadingMore : loading}
            />
          )}
        </>
      )}
    </MachinesShell>
  );
}
