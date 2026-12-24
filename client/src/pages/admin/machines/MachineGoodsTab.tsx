"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  addMachineGoods,
  fetchAvailableGoods,
  fetchMachineGoods,
  updateMachineGoods,
  type MachineCall,
} from "@/lib/adminMachineApi";
import type { MachineGoodsPatch } from "@shared/admin/machines";
import type { AvailableGood, MachineGood } from "@shared/admin/machinesSchema";
import { SuccessPanel } from "../AdminUi";
import { ConsoleLink } from "./ConsoleLink";
import { RatingLink } from "./RatingLink";
import { useCan } from "./viewer";
import { useReportDirty } from "./useReportDirty";
import { useLatest } from "../pageState";
import { hasTwoDecimalsAtMost, parseNumber } from "./formBits";
import {
  Cell,
  Col,
  ConfirmDialog,
  DataTable,
  FilterBar,
  formatRupees,
  GoodsPicture,
  Head,
  MachineDialog,
  NoData,
  problemOf,
  ProblemPanel,
  REFRESH_NOTE,
  SelectFilter,
  TextFilter,
  type Problem,
} from "./MachinesUi";

type Draft = { price: string; sort: string };

const priceText = (good: MachineGood) => (good.devicePriceInr === null ? "" : String(good.devicePriceInr));

export function checkRowDraft(draft: Draft): { patch: Omit<MachineGoodsPatch, "goodsId">; errors: Partial<Draft> } {
  const errors: Partial<Draft> = {};
  const patch: Omit<MachineGoodsPatch, "goodsId"> = {};
  const price = parseNumber(draft.price);
  if (price === null) patch.devicePriceInr = null;
  else if (Number.isNaN(price) || price < 0 || price > 10000) errors.price = "0 to 10000.";
  else if (!hasTwoDecimalsAtMost(price)) errors.price = "Up to 2 decimals.";
  else patch.devicePriceInr = price;
  const sort = parseNumber(draft.sort);
  if (sort === null || Number.isNaN(sort) || !Number.isInteger(sort) || sort < 0 || sort > 9999) {
    errors.sort = "0 to 9999.";
  } else patch.sort = sort;
  return { patch, errors };
}

export function MachineGoodsTab({ sn, onDirtyChange }: { sn: string; onDirtyChange?: (dirty: boolean) => void }) {
  const can = useCan();
  const canAdd = can("machineGoods.add.edit");
  const canList = can("machineGoods.listing.edit");
  const canPrice = can("machineGoods.price.edit");
  const canSort = can("machineGoods.sort.edit");
  const canOpen = can("goodsLibrary.edit");
  const showPrice = can("machineGoods.price.view");
  const showSort = can("machineGoods.sort.view");
  const columns = 6 + (canList ? 1 : 0) + (showSort ? 1 : 0) + (showPrice ? 3 : 0);
  const [rows, setRows] = useState<MachineGood[]>([]);
  const [name, setName] = useState("");
  const [listed, setListed] = useState("");
  const [filters, setFilters] = useState<{ name?: string; listed?: "yes" | "no" }>({});
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [rowErrors, setRowErrors] = useState<Record<string, Partial<Draft>>>({});
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [unlisting, setUnlisting] = useState<string[] | null>(null);
  const latest = useLatest();
  useReportDirty(Object.keys(drafts).length > 0, onDirtyChange);

  const load = useCallback(async () => {
    const current = latest();
    setLoading(true);
    setLoadFailed(false);
    const result = await fetchMachineGoods(sn, filters);
    if (!current()) return;
    setLoading(false);
    if (!result.ok) {
      setRows([]);
      setSelected(new Set());
      setLoadFailed(true);
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setRows(result.data.items);
    setSelected(new Set());
  }, [sn, filters, latest]);

  useEffect(() => {
    void load();
  }, [load]);

  async function save(patches: MachineGoodsPatch[], done: string): Promise<boolean> {
    setBusy(true);
    setNotice(null);
    const result = await updateMachineGoods(sn, patches);
    setBusy(false);
    if (!result.ok) {
      setProblem(problemOf(result));
      setRowErrors(errorsByRow(result, patches));
      return false;
    }
    setProblem(null);
    setNotice(`${done} ${REFRESH_NOTE}`);
    await load();
    return true;
  }

  const draftOf = (good: MachineGood): Draft => drafts[good.goodsId] ?? { price: priceText(good), sort: String(good.sort) };
  const changed = rows.filter((good) => {
    const draft = drafts[good.goodsId];
    return draft && (draft.price.trim() !== priceText(good) || draft.sort.trim() !== String(good.sort));
  });

  async function saveEdits() {
    const errors: Record<string, Partial<Draft>> = {};
    const patches: MachineGoodsPatch[] = [];
    for (const good of changed) {
      const checked = checkRowDraft(draftOf(good));
      if (Object.keys(checked.errors).length > 0) errors[good.goodsId] = checked.errors;
      else
        patches.push({
          goodsId: good.goodsId,
          ...(canPrice ? { devicePriceInr: checked.patch.devicePriceInr } : {}),
          ...(canSort ? { sort: checked.patch.sort } : {}),
        });
    }
    setRowErrors(errors);
    if (Object.keys(errors).length > 0 || patches.length === 0) return;
    if (await save(patches, "Prices and order saved."))
      setDrafts((d) => Object.fromEntries(Object.entries(d).filter(([id]) => !patches.some((p) => p.goodsId === id))));
  }

  const edit = (good: MachineGood, key: keyof Draft) => (value: string) =>
    setDrafts((d) => {
      const next = { ...d, [good.goodsId]: { ...draftOf(good), [key]: value } };
      if (next[good.goodsId].price === priceText(good) && next[good.goodsId].sort === String(good.sort)) delete next[good.goodsId];
      return next;
    });

  const hiddenDrafts = Object.keys(drafts).filter((id) => !rows.some((r) => r.goodsId === id)).length;
  const unlist = (ids: string[]) => save(ids.map((goodsId) => ({ goodsId, listed: false })), "Unlisted.");
  const nothingLeft = !filters.name && filters.listed !== "no" && rows.every((r) => !r.listed || unlisting?.includes(r.goodsId));

  const allSelected = rows.length > 0 && rows.every((r) => selected.has(r.goodsId));

  return (
    <div>
      <ProblemPanel problem={problem} testId="machine-goods-error" onRetry={loadFailed ? () => void load() : undefined} />
      {notice && (
        <div className="mb-4">
          <SuccessPanel testId="machine-goods-saved">{notice}</SuccessPanel>
        </div>
      )}

      <FilterBar
        onSearch={() => setFilters({ name: name.trim() || undefined, listed: (listed || undefined) as "yes" | "no" | undefined })}
        onReset={() => {
          setName("");
          setListed("");
          setFilters({});
        }}
      >
        <TextFilter label="Drink name" value={name} onChange={setName} testId="filter-goods-name" />
        <SelectFilter
          label="Listed"
          value={listed}
          onChange={setListed}
          options={[
            { value: "", label: "All" },
            { value: "yes", label: "Listed" },
            { value: "no", label: "Unlisted" },
          ]}
          testId="filter-listed"
        />
      </FilterBar>

      {(canAdd || canList || canPrice || canSort) && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {canAdd && (
            <Button type="button" size="sm" onClick={() => setPicking(true)} className="rounded-lg cursor-pointer" data-testid="button-add-goods">
              <Plus className="h-4 w-4" aria-hidden />
              Add drinks
            </Button>
          )}
          {canList && (
            <>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={selected.size === 0 || busy}
                onClick={() => save([...selected].map((goodsId) => ({ goodsId, listed: true })), "Listed.")}
                className="rounded-lg cursor-pointer"
                data-testid="button-batch-list"
              >
                List
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={selected.size === 0 || busy}
                onClick={() => setUnlisting([...selected])}
                className="rounded-lg cursor-pointer"
                data-testid="button-batch-unlist"
              >
                Unlist
              </Button>
            </>
          )}
          {selected.size > 0 && <span className="text-xs text-muted-foreground">{selected.size} selected</span>}
          {(canPrice || canSort) && (
            <span className="ml-auto flex items-center gap-2">
              {(changed.length > 0 || hiddenDrafts > 0) && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setDrafts({});
                    setRowErrors({});
                  }}
                  className="rounded-lg cursor-pointer"
                >
                  Discard
                </Button>
              )}
              <Button
                type="button"
                size="sm"
                disabled={changed.length === 0 || busy}
                onClick={saveEdits}
                className="rounded-lg cursor-pointer"
                data-testid="button-save-goods"
              >
                {changed.length > 0 ? `Save ${changed.length} change${changed.length === 1 ? "" : "s"}` : "Save changes"}
              </Button>
            </span>
          )}
        </div>
      )}

      {hiddenDrafts > 0 && (
        <p className="mb-2 text-xs text-amber-300" data-testid="goods-hidden-drafts">
          {hiddenDrafts} unsaved change{hiddenDrafts === 1 ? " is" : "s are"} on drinks hidden by the filter. Reset the filter to save {hiddenDrafts === 1 ? "it" : "them"}.
        </p>
      )}

      <DataTable testId="machine-goods-table">
        <Head>
          {canList && (
            <Col>
              <Checkbox
                checked={allSelected}
                onCheckedChange={(checked) => setSelected(checked ? new Set(rows.map((r) => r.goodsId)) : new Set())}
                aria-label="Select all"
                data-testid="select-all-goods"
              />
            </Col>
          )}
          {showSort && <Col>Sort</Col>}
          <Col>Picture</Col>
          <Col>Drink number</Col>
          <Col>Drink name</Col>
          <Col>Specification</Col>
          {showPrice && (
            <>
              <Col align="right">Library price</Col>
              <Col>Machine price</Col>
              <Col align="right">Shown price</Col>
            </>
          )}
          <Col>Listed</Col>
          <Col>Sold out</Col>
          <Col>Rating</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {rows.length === 0 ? (
            <NoData colSpan={columns} loading={loading} message={loadFailed ? "Couldn't load the drinks. Try again above." : undefined} />
          ) : (
            rows.map((good) => {
              const draft = draftOf(good);
              const errors = rowErrors[good.goodsId] ?? {};
              return (
                <tr key={good.goodsId} className="hover:bg-secondary/40 transition-colors" data-testid={`row-good-${good.goodsId}`}>
                  {canList && (
                    <Cell>
                      <Checkbox
                        checked={selected.has(good.goodsId)}
                        onCheckedChange={(checked) =>
                          setSelected((s) => {
                            const next = new Set(s);
                            if (checked) next.add(good.goodsId);
                            else next.delete(good.goodsId);
                            return next;
                          })
                        }
                        aria-label={`Select ${good.name}`}
                        data-testid={`select-good-${good.goodsId}`}
                      />
                    </Cell>
                  )}
                  {showSort && (
                    <Cell>
                      {canSort ? (
                        <CellInput
                          value={draft.sort}
                          onChange={edit(good, "sort")}
                          error={errors.sort}
                          width="w-16"
                          label={`Sort for ${good.name}`}
                          testId={`sort-${good.goodsId}`}
                        />
                      ) : (
                        <span className="tabular-nums text-muted-foreground">{good.sort}</span>
                      )}
                    </Cell>
                  )}
                  <Cell>
                    <GoodsPicture url={good.image?.url} alt={good.name} />
                  </Cell>
                  <Cell className="font-mono text-xs">{good.no}</Cell>
                  <Cell className="min-w-[8rem]">
                    {canOpen ? (
                      <ConsoleLink
                        href={`/goods/${encodeURIComponent(good.goodsId)}`}
                        className="rounded font-semibold text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        data-testid={`good-link-${good.goodsId}`}
                      >
                        {good.name}
                      </ConsoleLink>
                    ) : (
                      good.name
                    )}
                    {good.nameEn && good.nameEn !== good.name && (
                      <span className="block text-xs text-muted-foreground">{good.nameEn}</span>
                    )}
                  </Cell>
                  <Cell className="text-muted-foreground">{good.spec || "—"}</Cell>
                  {showPrice && (
                    <>
                      <Cell align="right" className="tabular-nums">{formatRupees(good.libraryPriceInr)}</Cell>
                      <Cell>
                        {canPrice ? (
                          <CellInput
                            value={draft.price}
                            onChange={edit(good, "price")}
                            error={errors.price}
                            width="w-24"
                            placeholder="Library"
                            label={`Machine price for ${good.name}`}
                            testId={`price-${good.goodsId}`}
                          />
                        ) : (
                          <span className="tabular-nums text-muted-foreground">
                            {good.devicePriceInr === null ? "Library" : formatRupees(good.devicePriceInr)}
                          </span>
                        )}
                      </Cell>
                      <Cell align="right" className="tabular-nums font-semibold">{formatRupees(good.shownPriceInr)}</Cell>
                    </>
                  )}
                  <Cell>
                    {canList ? (
                      <Switch
                        checked={good.listed}
                        disabled={busy}
                        onCheckedChange={(checked) =>
                          checked ? void save([{ goodsId: good.goodsId, listed: true }], "Listed.") : setUnlisting([good.goodsId])
                        }
                        aria-label={`Listed: ${good.name}`}
                        data-testid={`listed-${good.goodsId}`}
                      />
                    ) : (
                      <span className={good.listed ? "text-foreground" : "text-muted-foreground"} data-testid={`listed-${good.goodsId}`}>
                        {good.listed ? "Yes" : "No"}
                      </span>
                    )}
                  </Cell>
                  <Cell>
                    {good.comingSoon ? (
                      <span className="font-semibold text-sky-200" data-testid={`soldout-${good.goodsId}`}>
                        Coming soon
                      </span>
                    ) : (
                      <span className={good.soldOut ? "font-semibold text-amber-300" : "text-muted-foreground"} data-testid={`soldout-${good.goodsId}`}>
                        {good.soldOut ? "Yes" : "No"}
                      </span>
                    )}
                  </Cell>
                  <Cell>
                    <RatingLink rating={good.rating} sn={sn} testId={`rating-${good.goodsId}`} />
                  </Cell>
                </tr>
              );
            })
          )}
        </tbody>
      </DataTable>
      {(canPrice || canSort) && (
        <p className="mt-2 text-xs text-muted-foreground">
          Leave Machine price empty to use the library price. Lower Sort comes first on the machine.
        </p>
      )}

      <ConfirmDialog
        open={unlisting !== null}
        title={`Unlist ${unlisting?.length ?? 0} drink${unlisting?.length === 1 ? "" : "s"}?`}
        message={`Customers can no longer buy ${unlisting?.length === 1 ? "it" : "them"} on this machine.${nothingLeft ? " Nothing will remain listed, so the machine will have no drinks to sell." : ""}`}
        confirmLabel="Unlist"
        danger
        busy={busy}
        onClose={() => setUnlisting(null)}
        onConfirm={async () => {
          if (unlisting) await unlist(unlisting);
          setUnlisting(null);
        }}
        testId="unlist-goods"
      />

      {canAdd && (
        <GoodsPicker
          open={picking}
          sn={sn}
          onClose={() => setPicking(false)}
          onAdded={async (count) => {
            setPicking(false);
            setNotice(`${count} added and listed. ${REFRESH_NOTE}`);
            await load();
          }}
        />
      )}
    </div>
  );
}

function errorsByRow(result: MachineCall<unknown>, patches: MachineGoodsPatch[]): Record<string, Partial<Draft>> {
  if (result.ok || !result.error.fieldErrors) return {};
  const out: Record<string, Partial<Draft>> = {};
  for (const [key, message] of Object.entries(result.error.fieldErrors)) {
    const match = /^items\.(\d+)\.(devicePriceInr|sort)$/.exec(key);
    const goodsId = match ? patches[Number(match[1])]?.goodsId : undefined;
    if (!match || !goodsId) continue;
    out[goodsId] = { ...out[goodsId], [match[2] === "sort" ? "sort" : "price"]: message };
  }
  return out;
}

function CellInput({
  value,
  onChange,
  error,
  width,
  placeholder,
  label,
  testId,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  width: string;
  placeholder?: string;
  label: string;
  testId: string;
}) {
  return (
    <span className="block">
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputMode="decimal"
        placeholder={placeholder}
        aria-label={label}
        aria-invalid={Boolean(error)}
        className={`h-8 ${width} rounded-lg bg-secondary/50 border-border text-sm tabular-nums ${error ? "border-rose-400/60" : ""}`}
        data-testid={testId}
      />
      {error && <span className="mt-0.5 block text-xs text-rose-300">{error}</span>}
    </span>
  );
}

function GoodsPicker({
  open,
  sn,
  onClose,
  onAdded,
}: {
  open: boolean;
  sn: string;
  onClose: () => void;
  onAdded: (count: number) => void;
}) {
  const [goods, setGoods] = useState<AvailableGood[] | null>(null);
  const [hidden, setHidden] = useState(0);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [problem, setProblem] = useState<Problem | null>(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!open) return;
    setGoods(null);
    setPicked(new Set());
    setProblem(null);
    fetchAvailableGoods(sn).then((result) => {
      if (result.ok) {
        setGoods(result.data.items);
        setHidden(result.data.hiddenBecauseOfSet);
      } else setProblem(problemOf(result));
    });
  }, [open, sn]);

  async function add() {
    setAdding(true);
    const result = await addMachineGoods(sn, [...picked]);
    setAdding(false);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    onAdded(picked.size);
  }

  return (
    <MachineDialog
      open={open}
      onClose={onClose}
      wide
      title="Add drinks"
      description="Library drinks for this machine's model that it doesn't sell yet. They are added as listed."
      testId="goods-picker"
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose} className="rounded-xl cursor-pointer">
            Cancel
          </Button>
          <Button
            type="button"
            onClick={add}
            disabled={picked.size === 0 || adding}
            className="rounded-xl cursor-pointer"
            data-testid="button-add-picked"
          >
            {adding ? "Adding…" : picked.size > 0 ? `Add ${picked.size}` : "Add"}
          </Button>
        </>
      }
    >
      <ProblemPanel problem={problem} testId="goods-picker-error" />
      {hidden > 0 && (
        <p className="text-xs text-muted-foreground" data-testid="goods-picker-hidden">
          {hidden} recipe{hidden === 1 ? " is" : "s are"} not shown because {hidden === 1 ? "it uses" : "they use"} a different ingredient set from this machine&apos;s.
        </p>
      )}
      <DataTable testId="goods-picker-table">
        <Head>
          <Col />
          <Col>Picture</Col>
          <Col>Drink number</Col>
          <Col>Drink name</Col>
          <Col>Specification</Col>
          <Col align="right">Price</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {!goods || goods.length === 0 ? (
            <NoData colSpan={6} loading={goods === null && !problem} />
          ) : (
            goods.map((good) => (
              <tr key={good.goodsId} data-testid={`pick-row-${good.goodsId}`}>
                <Cell>
                  <Checkbox
                    checked={picked.has(good.goodsId)}
                    onCheckedChange={(checked) =>
                      setPicked((s) => {
                        const next = new Set(s);
                        if (checked) next.add(good.goodsId);
                        else next.delete(good.goodsId);
                        return next;
                      })
                    }
                    aria-label={`Pick ${good.name}`}
                    data-testid={`pick-${good.goodsId}`}
                  />
                </Cell>
                <Cell>
                  <GoodsPicture url={good.image?.url} alt={good.name} size={32} />
                </Cell>
                <Cell className="font-mono text-xs">{good.no}</Cell>
                <Cell>{good.name}</Cell>
                <Cell className="text-muted-foreground">{good.spec || "—"}</Cell>
                <Cell align="right" className="tabular-nums">{formatRupees(good.priceInr)}</Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
    </MachineDialog>
  );
}
