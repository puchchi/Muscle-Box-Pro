"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { MoreHorizontal, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteGood, fetchAllGoods, fetchGoods, fetchModels, setGoodListing } from "@/lib/adminMachineApi";
import type { Good, MachineModel } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { takeFlash } from "./machines/flash";
import { ComingSoonPill } from "./machines/ComingSoonField";
import { RatingLink } from "./machines/RatingLink";
import { recipeSetOf } from "./machines/calibration";
import { useMachineGuard } from "./machines/viewer";
import { SuccessPanel } from "./AdminUi";
import {
  Cell,
  Col,
  ConfirmDialog,
  DataTable,
  FilterBar,
  formatIstStamp,
  formatRupees,
  GoodsPicture,
  Head,
  MachinesHeader,
  NoData,
  Pager,
  problemOf,
  ProblemPanel,
  REFRESH_NOTE,
  SelectFilter,
  TextFilter,
  type Problem,
} from "./machines/MachinesUi";
import { useLatest, useUrlState, useUrlDraft } from "./pageState";

export default function AdminMachineGoods() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <GoodsLibrary session={guard.session} />;
}

type Filters = { name?: string; modelId?: string; listed?: "yes" | "no"; comingSoon?: "yes" | "no"; setId?: string };

const GLOBAL_SET = "global";

type Pending =
  | { kind: "listing"; good: Good; listed: boolean; count: number }
  | { kind: "delete"; good: Good };

function GoodsLibrary({ session }: { session: MachineViewer }) {
  const canEdit = session.can.has("goodsLibrary.edit");
  const scopeSet = session.role === "partner" ? session.materialSetId : undefined;
  const showSetFilter = session.role !== "partner";
  const [models, setModels] = useState<MachineModel[]>([]);
  const [setOptions, setSetOptions] = useState<{ value: string; label: string }[]>([]);
  const [rows, setRows] = useState<Good[]>([]);
  const showSet = rows.some((good) => recipeSetOf(good) !== null);
  const [total, setTotal] = useState(0);
  const [pageParam, setPageParam] = useUrlState("page", "1");
  const page = Math.max(1, Number(pageParam) || 1);
  const setPage = (next: number) => setPageParam(String(next));
  const [pageSize, setPageSize] = useState(20);
  const [nameQuery, setNameQuery] = useUrlState("name");
  const [modelQuery, setModelQuery] = useUrlState("model");
  const [listedQuery, setListedQuery] = useUrlState("listed");
  const [statusQuery, setStatusQuery] = useUrlState("status");
  const [setQuery, setSetQuery] = useUrlState("set");
  const [name, setName] = useUrlDraft(nameQuery);
  const [modelId, setModelId] = useUrlDraft(modelQuery);
  const [listed, setListed] = useUrlDraft(listedQuery);
  const [status, setStatus] = useUrlDraft(statusQuery);
  const [setPick, setSetPick] = useUrlDraft(setQuery);
  const [searchCount, setSearchCount] = useState(0);
  const filters = useMemo<Filters>(
    () => ({
      name: nameQuery || undefined,
      modelId: modelQuery || undefined,
      listed: (listedQuery || undefined) as Filters["listed"],
      comingSoon: (statusQuery || undefined) as Filters["comingSoon"],
      setId: setQuery || undefined,
    }),
    [nameQuery, modelQuery, listedQuery, statusQuery, setQuery],
  );
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [lookupProblem, setLookupProblem] = useState<Problem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [busy, setBusy] = useState(false);
  const latest = useLatest();

  const loadLookups = useCallback(async () => {
    const [modelsResult, allResult] = await Promise.all([fetchModels(), showSetFilter ? fetchAllGoods() : null]);
    setLookupProblem(problemOf(modelsResult) ?? (allResult ? problemOf(allResult) : null));
    if (modelsResult.ok) setModels(modelsResult.data.items);
    if (!allResult?.ok) return;
    const named = new Map<string, string>();
    let global = false;
    for (const good of allResult.data) {
      const set = recipeSetOf(good);
      if (set) named.set(set.setId, set.name);
      else global = true;
    }
    const sets = [...named].map(([value, label]) => ({ value, label })).sort((a, b) => a.label.localeCompare(b.label));
    setSetOptions(global ? [{ value: GLOBAL_SET, label: "Global" }, ...sets] : sets);
  }, [showSetFilter]);

  useEffect(() => {
    const flash = takeFlash();
    if (flash) setNotice(flash.notice);
  }, []);

  useEffect(() => {
    void loadLookups();
  }, [loadLookups]);

  const load = useCallback(async () => {
    const current = latest();
    setLoading(true);
    const { setId, ...server } = filters;
    const narrowedBySet = Boolean(setId) || scopeSet !== undefined;
    let result: Awaited<ReturnType<typeof fetchGoods>> | Awaited<ReturnType<typeof fetchAllGoods>> = await fetchGoods(filters, page, pageSize);
    // A backend that can't filter by set would give short pages and a wrong total, so load everything instead.
    if (narrowedBySet && result.ok && !result.data.filteredBySet) result = await fetchAllGoods(server);
    if (!current()) return;
    setLoading(false);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    const listPage = Array.isArray(result.data) ? null : result.data;
    const items = listPage ? listPage.items : (result.data as Good[]);
    if (listPage?.filteredBySet) {
      setRows(items);
      setTotal(listPage.total);
      return;
    }
    const inSet = setId ? items.filter((g) => (recipeSetOf(g)?.setId ?? GLOBAL_SET) === setId) : items;
    const wanted = filters.comingSoon;
    const byStatus = wanted ? inSet.filter((g) => g.comingSoon === (wanted === "yes")) : inSet;
    const mine = scopeSet === undefined ? byStatus : byStatus.filter((g) => (recipeSetOf(g)?.setId ?? null) === scopeSet);
    if (listPage) {
      setRows(mine);
      setTotal(listPage.total - (byStatus.length - mine.length));
    } else {
      setRows(mine.slice((page - 1) * pageSize, page * pageSize));
      setTotal(mine.length);
    }
  }, [filters, page, pageSize, scopeSet, searchCount, latest]);

  useEffect(() => {
    void load();
  }, [load]);

  const clearRows = () => {
    setRows([]);
    setTotal(0);
    setLoading(true);
  };

  const modelName = (id: string) => models.find((m) => m.id === id)?.name ?? id;

  async function askListing(good: Good, nextListed: boolean) {
    setNotice(null);
    setBusy(true);
    const result = await setGoodListing(good.goodsId, nextListed, true);
    setBusy(false);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setPending({ kind: "listing", good, listed: nextListed, count: result.data.machinesChanged });
  }

  async function confirm() {
    if (!pending) return;
    if (pending.kind === "listing" && pending.count === 0) {
      setPending(null);
      return;
    }
    setBusy(true);
    if (pending.kind === "listing") {
      const result = await setGoodListing(pending.good.goodsId, pending.listed, false);
      setBusy(false);
      setPending(null);
      if (!result.ok) {
        setProblem(problemOf(result));
        return;
      }
      const n = result.data.machinesChanged;
      setNotice(
        `${pending.good.name} ${pending.listed ? "listed on" : "unlisted from"} ${n} machine${n === 1 ? "" : "s"}. ${REFRESH_NOTE}`,
      );
    } else {
      const result = await deleteGood(pending.good.goodsId);
      setBusy(false);
      setPending(null);
      if (!result.ok) {
        setProblem(problemOf(result));
        return;
      }
      setNotice(`${pending.good.name} deleted.`);
    }
    setProblem(null);
    await load();
  }

  return (
    <MachinesShell session={session} section="goods">
      <MachinesHeader
        title="Drinks"
        subtitle="Every drink and its recipe, before it is put on machines."
        action={
          canEdit && (
            <Button asChild className="rounded-xl" data-testid="button-new-good">
              <ConsoleLink href="/goods/new">
                <Plus className="h-4 w-4" aria-hidden />
                New drink
              </ConsoleLink>
            </Button>
          )
        }
      />

      <ProblemPanel problem={problem} testId="goods-error" onRetry={() => void load()} />
      <ProblemPanel
        problem={lookupProblem && { ...lookupProblem, message: `Model names or ingredient sets didn't load. ${lookupProblem.message}` }}
        testId="goods-lookup-error"
        onRetry={() => void loadLookups()}
      />
      {notice && (
        <div className="mb-4">
          <SuccessPanel testId="goods-notice">{notice}</SuccessPanel>
        </div>
      )}

      <FilterBar
        onSearch={() => {
          clearRows();
          setNameQuery(name.trim());
          setModelQuery(modelId);
          setListedQuery(listed);
          setStatusQuery(status);
          setSetQuery(setPick);
          setPage(1);
          setSearchCount((n) => n + 1);
        }}
        onReset={() => {
          setName("");
          setModelId("");
          setListed("");
          setStatus("");
          setSetPick("");
          clearRows();
          setNameQuery("");
          setModelQuery("");
          setListedQuery("");
          setStatusQuery("");
          setSetQuery("");
          setPage(1);
          setSearchCount((n) => n + 1);
        }}
      >
        <TextFilter label="Name" value={name} onChange={setName} testId="filter-name" placeholder="Search by name" />
        <SelectFilter
          label="Model"
          value={modelId}
          onChange={setModelId}
          options={[{ value: "", label: "All" }, ...models.map((m) => ({ value: m.id, label: m.name }))]}
          testId="filter-model"
        />
        {showSetFilter && setOptions.length > 1 && (
          <SelectFilter
            label="Ingredient set"
            value={setPick}
            onChange={setSetPick}
            options={[{ value: "", label: "All" }, ...setOptions]}
            testId="filter-set"
          />
        )}
        <SelectFilter
          label="Listed anywhere"
          value={listed}
          onChange={setListed}
          options={[
            { value: "", label: "All" },
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          testId="filter-listed"
        />
        <SelectFilter
          label="Status"
          value={status}
          onChange={setStatus}
          options={[
            { value: "", label: "All" },
            { value: "no", label: "On sale" },
            { value: "yes", label: "Coming soon" },
          ]}
          testId="filter-status"
        />
      </FilterBar>

      <DataTable testId="goods-table">
        <Head>
          <Col align="right" className="w-12">Sort</Col>
          <Col>Drink</Col>
          <Col align="right">Price</Col>
          <Col>Model</Col>
          {showSet && <Col>Ingredient set</Col>}
          <Col align="right">Listed on</Col>
          <Col>Rating</Col>
          <Col>Updated</Col>
          <Col align="right">
            <span className="sr-only">Actions</span>
          </Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {rows.length === 0 ? (
            <NoData colSpan={showSet ? 9 : 8} loading={loading} message={problem ? "Couldn't load the drinks." : undefined} />
          ) : (
            rows.map((good) => {
              const editHref = `/goods/${encodeURIComponent(good.goodsId)}`;
              const subtitle = [good.nameEn, good.spec].filter(Boolean).join(" · ");
              return (
                <tr key={good.goodsId} className="hover:bg-secondary/40 transition-colors" data-testid={`row-good-${good.goodsId}`}>
                  <Cell align="right" className="tabular-nums text-muted-foreground">{good.sort}</Cell>
                  <Cell className="min-w-[16rem]">
                    <span className="flex items-center gap-3">
                      <span className="relative shrink-0">
                        <GoodsPicture url={good.image?.url} alt={good.name} />
                        {good.media.length > 0 && (
                          <span
                            className="absolute -bottom-1 -right-1.5 rounded-full border border-border bg-card px-1.5 text-xs font-semibold leading-4 text-foreground"
                            title={`${good.media.length} more pictures and videos`}
                            data-testid={`gallery-count-${good.goodsId}`}
                          >
                            <span aria-hidden>+{good.media.length}</span>
                            <span className="sr-only">{good.media.length} more pictures and videos</span>
                          </span>
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-2">
                          <ConsoleLink href={editHref} className="font-semibold text-foreground hover:underline">
                            {good.name}
                          </ConsoleLink>
                          {good.comingSoon && <ComingSoonPill testId={`coming-soon-${good.goodsId}`} />}
                        </span>
                        {subtitle && <span className="block text-xs text-muted-foreground">{subtitle}</span>}
                      </span>
                    </span>
                  </Cell>
                  <Cell align="right" className="whitespace-nowrap tabular-nums">{formatRupees(good.priceInr)}</Cell>
                  <Cell className="whitespace-nowrap">{modelName(good.modelId)}</Cell>
                  {showSet && (
                    <Cell className="whitespace-nowrap text-muted-foreground">
                      <span data-testid={`set-${good.goodsId}`}>{recipeSetOf(good)?.name ?? "Global"}</span>
                    </Cell>
                  )}
                  <Cell align="right" className="whitespace-nowrap tabular-nums">
                    <span data-testid={`listed-count-${good.goodsId}`}>{good.machinesListed}</span>
                    <span className="text-muted-foreground"> {good.machinesListed === 1 ? "machine" : "machines"}</span>
                  </Cell>
                  <Cell>
                    <RatingLink rating={good.rating} testId={`rating-${good.goodsId}`} />
                  </Cell>
                  <Cell className="whitespace-nowrap text-xs text-muted-foreground">
                    {formatIstStamp(good.updatedAt)}
                    {good.updatedBy && <span className="block">{good.updatedBy}</span>}
                  </Cell>
                  <Cell align="right" className="whitespace-nowrap">
                    {canEdit && (
                      <span className="inline-flex items-center gap-1">
                        <ConsoleLink
                          href={editHref}
                          className="rounded-lg px-2.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                          data-testid={`edit-${good.goodsId}`}
                        >
                          Edit
                        </ConsoleLink>
                        <RowMenu
                          good={good}
                          disabled={busy}
                          onList={() => askListing(good, true)}
                          onUnlist={() => askListing(good, false)}
                          onDelete={() => {
                            setNotice(null);
                            if (good.machinesListed > 0) setProblem({ message: listedMessage(good), issues: [] });
                            else setPending({ kind: "delete", good });
                          }}
                        />
                      </span>
                    )}
                  </Cell>
                </tr>
              );
            })
          )}
        </tbody>
      </DataTable>

      <Pager
        total={total}
        page={page}
        pageSize={pageSize}
        onPage={(next) => {
          clearRows();
          setPage(next);
        }}
        onPageSize={(size) => {
          setPageSize(size);
          setPage(1);
        }}
      />

      <ConfirmDialog
        open={pending !== null}
        onClose={() => setPending(null)}
        busy={busy}
        onConfirm={confirm}
        danger={pending?.kind === "delete"}
        testId="goods-confirm"
        {...confirmCopy(pending)}
      />
    </MachinesShell>
  );
}

export function hasPayScreenDetails(good: Pick<Good, "tagline" | "nutrition" | "ingredients">): boolean {
  return Boolean(good.tagline) || good.nutrition.length > 0 || good.ingredients.length > 0;
}

function listedMessage(good: Good): string {
  const n = good.machinesListed;
  return `${good.name} is listed on ${n} machine${n === 1 ? "" : "s"}, so it can't be deleted. Unlist it first.`;
}

function confirmCopy(pending: Pending | null): { title: string; message: string; confirmLabel: string } {
  if (!pending) return { title: "", message: "", confirmLabel: "" };
  if (pending.kind === "delete") {
    return {
      title: `Delete ${pending.good.name}?`,
      message: "It is removed from the library and from every machine it was added to. This can't be undone.",
      confirmLabel: "Delete",
    };
  }
  const n = pending.count;
  const machines = `${n} machine${n === 1 ? "" : "s"}`;
  if (n === 0) {
    return {
      title: pending.listed ? "List on all machines" : "Unlist from all machines",
      message: pending.listed
        ? `${pending.good.name} is already listed on every machine of its model. Nothing changes.`
        : `${pending.good.name} isn't listed on any machine. Nothing changes.`,
      confirmLabel: "OK",
    };
  }
  return {
    title: pending.listed ? "List on all machines" : "Unlist from all machines",
    message: pending.listed
      ? `${pending.good.name} will be listed on ${machines} of its model.`
      : `${pending.good.name} will be unlisted from ${machines}.`,
    confirmLabel: pending.listed ? `List on ${machines}` : `Unlist from ${machines}`,
  };
}

function RowMenu({
  good,
  disabled,
  onList,
  onUnlist,
  onDelete,
}: {
  good: Good;
  disabled: boolean;
  onList: () => void;
  onUnlist: () => void;
  onDelete: () => void;
}) {
  return (
    // Non-modal: a modal menu that opens a dialog can leave pointer-events: none on body.
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        disabled={disabled}
        aria-label={`More actions for ${good.name}`}
        className="inline-flex h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        data-testid={`more-${good.goodsId}`}
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden />
      </DropdownMenuTrigger>
      {/* The portal mounts on body, outside MachinesShell, so the console theme has to be set again here. */}
      <DropdownMenuContent align="end" className="dark theme-console min-w-[13rem] rounded-xl border-border bg-card">
        <DropdownMenuItem onSelect={onList} className="cursor-pointer" data-testid={`list-all-${good.goodsId}`}>
          List on all machines
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={onUnlist}
          disabled={good.machinesListed === 0}
          className="cursor-pointer"
          data-testid={`unlist-all-${good.goodsId}`}
        >
          Unlist from all machines
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-border" />
        <DropdownMenuItem
          onSelect={onDelete}
          className="cursor-pointer text-rose-300 focus:text-rose-200"
          data-testid={`delete-${good.goodsId}`}
        >
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
