"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fetchPartners } from "@/lib/partnersApi";
import { PARTNER_TYPES, PARTNER_TYPE_LABEL, type PartnerType } from "@shared/admin/partnerTypes";
import type { PartnerRow } from "@shared/admin/partners";
import { useAdminGuard } from "./useAdminGuard";
import { AdminChecking, AdminShell } from "./AdminShell";
import { Chip, ErrorPanel, Th } from "./AdminUi";
import { formatIstDateTime } from "./adminFormat";
import { useLatest, useUrlState } from "./pageState";
import { PartnerStatusPill, PartnerTypePill } from "./partners/partnerUi";

const isType = (value: string | null): value is PartnerType => PARTNER_TYPES.some((t) => t === value);

export default function AdminPartners() {
  const guard = useAdminGuard();
  const [typeParam, setType] = useUrlState("type", "all");
  const type: PartnerType | "all" = isType(typeParam) ? typeParam : "all";
  const [filter, setFilter] = useUrlState("q");
  const [rows, setRows] = useState<PartnerRow[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [problem, setProblem] = useState<{ message: string; issues: string[] } | null>(null);
  const ticket = useLatest();

  const load = useCallback(
    async (from: string | null) => {
      const isCurrent = ticket();
      const result = await fetchPartners({ type: type === "all" ? undefined : type, q: filter, cursor: from ?? undefined });
      if (!isCurrent()) return;
      if (!result.ok) {
        setProblem({ message: result.error.message, issues: result.issues });
        // A failed first page must not leave the previous filter's rows under the new one.
        if (!from) {
          setRows([]);
          setCursor(null);
        }
        return;
      }
      setProblem(null);
      setRows((prev) => (from ? [...prev, ...result.data.items] : result.data.items));
      setCursor(result.data.nextCursor);
    },
    [type, filter, ticket],
  );

  useEffect(() => {
    if (guard.state !== "ready") return;
    setLoading(true);
    const timer = setTimeout(() => void load(null).finally(() => setLoading(false)), filter ? 250 : 0);
    return () => clearTimeout(timer);
  }, [guard.state, load, filter]);

  if (guard.state !== "ready") return <AdminChecking />;

  async function loadMore() {
    if (!cursor) return;
    setLoadingMore(true);
    try {
      await load(cursor);
    } finally {
      setLoadingMore(false);
    }
  }

  function retry() {
    if (cursor) return void loadMore();
    setLoading(true);
    setProblem(null);
    void load(null).finally(() => setLoading(false));
  }

  const narrowed = type !== "all" || filter.trim() !== "";

  return (
    <AdminShell session={guard.session}>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="mb-1 font-display text-2xl font-black tracking-tight text-foreground" data-testid="admin-partners-heading">
            Partners
          </h1>
          <p className="text-sm text-muted-foreground">
            {loading ? "Loading…" : problem && rows.length === 0 ? "Partners could not be loaded." : `${rows.length} loaded, newest first.`} Gyms, wellness centers, offices, malls and franchises.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            <Link href="/admin/franchises?view=applications" className="font-semibold text-primary hover:underline" data-testid="link-franchise-enquiries">
              Franchise enquiries and applications
            </Link>
          </p>
        </div>
        <Button asChild className="rounded-xl cursor-pointer bg-primary-fill font-bold text-primary-foreground">
          <Link href={`/admin/partners/new${type === "all" ? "" : `?type=${type}`}`} data-testid="link-add-partner">
            <Plus className="h-4 w-4" aria-hidden />
            Add partner
          </Link>
        </Button>
      </div>

      {problem && (
        <div className="mb-5">
          <ErrorPanel message={problem.message} issues={problem.issues} testId="admin-partners-error" issuesTestId="admin-partners-issues" onRetry={retry} />
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by type">
          <Chip label="All" selected={type === "all"} onClick={() => setType("all")} testId="chip-all" />
          {PARTNER_TYPES.map((value) => (
            <Chip key={value} label={PARTNER_TYPE_LABEL[value]} selected={type === value} onClick={() => setType(type === value ? "all" : value)} testId={`chip-${value}`} />
          ))}
        </div>
        <div className="relative w-full sm:ml-auto sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" aria-hidden />
          <Input
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder="Search name, email or phone"
            aria-label="Search partners"
            className="h-10 rounded-xl border-border bg-card pl-9"
            data-testid="input-filter"
          />
        </div>
      </div>

      {!loading && rows.length === 0 && !problem && (
        <p className="text-sm text-muted-foreground" data-testid="admin-partners-empty">
          {narrowed ? "No partner matches." : "No partners yet. Add the first one."}
        </p>
      )}

      {rows.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full text-sm" data-testid="partners-table">
            <thead className="border-b border-border bg-secondary/50">
              <tr>
                <Th className="min-w-[13rem]">Partner</Th>
                <Th>Type</Th>
                <Th>Status</Th>
                <Th className="hidden md:table-cell">Contact</Th>
                <Th align="right">Machines</Th>
                <Th className="hidden lg:table-cell">Features</Th>
                <Th className="hidden lg:table-cell">Ingredient set</Th>
                <Th align="right" className="hidden xl:table-cell">Added</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {rows.map((row) => (
                <tr key={row.partnerId} className="relative transition-colors hover:bg-secondary/50" data-testid={`row-partner-${row.partnerId}`}>
                  <td className="px-4 py-2.5">
                    <Link
                      href={`/admin/partners/${encodeURIComponent(row.partnerId)}`}
                      className="font-semibold text-foreground hover:underline after:absolute after:inset-0"
                      data-testid={`link-partner-${row.partnerId}`}
                    >
                      {row.name || row.email}
                    </Link>
                    {row.franchise && <p className="text-xs text-sky-200/80">{row.franchise.name || row.franchise.franchiseId}</p>}
                  </td>
                  <td className="px-4 py-2.5">
                    <PartnerTypePill type={row.partnerType} />
                  </td>
                  <td className="px-4 py-2.5">
                    <PartnerStatusPill status={row.status} testId={`status-${row.partnerId}`} />
                  </td>
                  <td className="relative z-10 hidden px-4 py-2.5 md:table-cell">
                    <p className="text-foreground">{row.email}</p>
                    <p className="text-xs text-muted-foreground">{row.phone}</p>
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{row.machineCount}</td>
                  <td className="hidden px-4 py-2.5 text-muted-foreground lg:table-cell" data-testid={`features-${row.partnerId}`}>
                    {row.features.length === 0 ? "None" : `${row.features.length} on`}
                  </td>
                  <td className="hidden px-4 py-2.5 text-muted-foreground lg:table-cell">{row.materialSet?.name ?? "Global"}</td>
                  <td className="hidden whitespace-nowrap px-4 py-2.5 text-right tabular-nums text-muted-foreground xl:table-cell">{formatIstDateTime(row.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {cursor && (
        <div className="mt-5">
          <Button variant="outline" onClick={loadMore} disabled={loadingMore} className="rounded-xl cursor-pointer" data-testid="button-load-more">
            {loadingMore ? "Loading…" : "Load more"}
          </Button>
        </div>
      )}
    </AdminShell>
  );
}
