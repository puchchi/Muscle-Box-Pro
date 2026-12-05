"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { createPowder, updatePowder, fetchPowders } from "@/lib/adminMachineApi";
import { fetchItems } from "@/lib/inventoryApi";
import type { PowderInput } from "@shared/admin/machines";
import type { Powder } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { SuccessPanel } from "./AdminUi";
import { FormRow, NativeSelect, parseNumber, TextInput } from "./machines/formBits";
import { CalibrationTest } from "./machines/CalibrationTest";
import { formatConstant, MAX_GRAMS_PER_UNIT, MIN_GRAMS_PER_UNIT } from "./machines/calibration";
import { Cell, Col, DataTable, formatIstStamp, Head, MachineDialog, MachinesHeader, NoData, problemOf, ProblemPanel, REFRESH_NOTE, type Problem } from "./machines/MachinesUi";

const TYPES = ["powder", "sugar"] as const;

type Values = { name: string; rawType: string; gramsPerUnit: string; capacity: string; itemId: string; active: boolean };

export function validatePowder(v: Values): { errors: Record<string, string>; input: PowderInput | null } {
  const errors: Record<string, string> = {};
  const name = v.name.trim();
  if (!name) errors.name = "Required.";
  else if (name.length > 40) errors.name = "Up to 40 characters.";
  if (!(TYPES as readonly string[]).includes(v.rawType)) errors.rawType = "Powder or sugar.";
  const gramsPerUnit = parseNumber(v.gramsPerUnit);
  if (gramsPerUnit === null || Number.isNaN(gramsPerUnit) || gramsPerUnit < MIN_GRAMS_PER_UNIT || gramsPerUnit > MAX_GRAMS_PER_UNIT) {
    errors.gramsPerUnit = `${MIN_GRAMS_PER_UNIT} to ${MAX_GRAMS_PER_UNIT}.`;
  }
  const capacity = parseNumber(v.capacity);
  if (capacity === null || Number.isNaN(capacity) || capacity < 1 || capacity > 100000) errors.capacity = "1 to 100000 grams.";
  if (Object.keys(errors).length > 0) return { errors, input: null };
  return {
    errors,
    input: { name, rawType: v.rawType, gramsPerUnit: gramsPerUnit!, capacity: capacity!, itemId: v.itemId || null, active: v.active },
  };
}

export default function AdminMachinePowders() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Powders session={guard.session} />;
}

type Editing = { powder: Powder | null } | null;

function Powders({ session }: { session: MachineViewer }) {
  const canEdit = session.can.has("powders.edit");
  const [rows, setRows] = useState<Powder[]>([]);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [editing, setEditing] = useState<Editing>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const result = await fetchPowders();
    setLoading(false);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setRows(result.data.items);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <MachinesShell session={session} section="powders">
      <MachinesHeader
        title="Powders"
        subtitle="The powders you buy. A machine can hold a different one in a jar than the model's default."
        action={
          canEdit && (
            <Button
              type="button"
              onClick={() => {
                setNotice(null);
                setEditing({ powder: null });
              }}
              className="rounded-xl cursor-pointer"
              data-testid="button-add-powder"
            >
              <Plus className="h-4 w-4" aria-hidden />
              Add powder
            </Button>
          )
        }
      />

      <ProblemPanel problem={problem} testId="powders-error" />
      {notice && (
        <div className="mb-4">
          <SuccessPanel testId="powders-notice">{notice}</SuccessPanel>
        </div>
      )}

      <DataTable testId="powders-table">
        <Head>
          <Col>Name</Col>
          <Col>Type</Col>
          <Col align="right">Grams per unit</Col>
          <Col align="right">Full jar (g)</Col>
          <Col align="right">In use on</Col>
          <Col>Active</Col>
          <Col>Updated</Col>
          {canEdit && <Col>Operate</Col>}
        </Head>
        <tbody className="divide-y divide-border/70">
          {rows.length === 0 ? (
            <NoData colSpan={canEdit ? 8 : 7} loading={loading} />
          ) : (
            rows.map((p) => (
              <tr key={p.powderId} className="hover:bg-secondary/40 transition-colors" data-testid={`row-powder-${p.powderId}`}>
                <Cell className="font-semibold">{p.name}</Cell>
                <Cell className="text-muted-foreground">{p.rawType}</Cell>
                <Cell align="right" className="tabular-nums">{formatConstant(p.gramsPerUnit)}</Cell>
                <Cell align="right" className="tabular-nums">{p.capacity}</Cell>
                <Cell align="right" className="tabular-nums">
                  {p.machines} {p.machines === 1 ? "machine" : "machines"}
                </Cell>
                <Cell>
                  <span className={p.active ? "text-emerald-200" : "text-muted-foreground"}>{p.active ? "Yes" : "No"}</span>
                </Cell>
                <Cell className="whitespace-nowrap text-xs text-muted-foreground">
                  {formatIstStamp(p.updatedAt)}
                  {p.updatedBy && <span className="block">{p.updatedBy}</span>}
                </Cell>
                {canEdit && (
                  <Cell>
                    <button
                      type="button"
                      onClick={() => {
                        setNotice(null);
                        setEditing({ powder: p });
                      }}
                      className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                      data-testid={`edit-powder-${p.powderId}`}
                    >
                      Edit
                    </button>
                  </Cell>
                )}
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
      <p className="mt-2 text-xs text-muted-foreground">
        Pick the powder for a jar on that machine&apos;s Stock tab. Until you do, a jar uses its model&apos;s material.
      </p>

      {editing && (
        <PowderDialog
          key={editing.powder?.powderId ?? "new"}
          powder={editing.powder}
          onClose={() => setEditing(null)}
          onSaved={async (name, machines) => {
            setEditing(null);
            setNotice(`${name} saved. ${machines} machine${machines === 1 ? "" : "s"} updated. ${REFRESH_NOTE}`);
            await load();
          }}
        />
      )}
    </MachinesShell>
  );
}

function PowderDialog({ powder, onClose, onSaved }: { powder: Powder | null; onClose: () => void; onSaved: (name: string, machines: number) => void }) {
  const [values, setValues] = useState<Values>(() => ({
    name: powder?.name ?? "",
    rawType: powder?.rawType ?? "powder",
    gramsPerUnit: powder ? formatConstant(powder.gramsPerUnit) : "",
    capacity: powder ? String(powder.capacity) : "",
    itemId: powder?.itemId ?? "",
    active: powder?.active ?? true,
  }));
  const [items, setItems] = useState<{ itemId: string; name: string }[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<Problem | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchItems().then((result) => {
      if (result.ok) setItems(result.data.items.filter((i) => i.active && (i.kind === "powder" || i.kind === "protein")));
    });
  }, []);

  const set = (key: keyof Values) => (value: string) => setValues((v) => ({ ...v, [key]: value }));

  async function save() {
    const checked = validatePowder(values);
    setErrors(checked.errors);
    if (!checked.input) return;
    setSaving(true);
    const result = powder ? await updatePowder(powder.powderId, checked.input, powder.version) : await createPowder(checked.input);
    setSaving(false);
    if (!result.ok) {
      setErrors(result.error.fieldErrors ?? {});
      setProblem(problemOf(result));
      return;
    }
    onSaved(result.data.powder.name, result.data.machinesUpdated ?? 0);
  }

  return (
    <MachineDialog
      open
      onClose={onClose}
      title={powder ? `Edit ${powder.name}` : "Add powder"}
      testId="powder-dialog"
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose} className="rounded-xl cursor-pointer">
            Cancel
          </Button>
          <Button type="button" onClick={save} disabled={saving} className="rounded-xl cursor-pointer" data-testid="button-save-powder">
            {saving ? "Saving…" : "Save"}
          </Button>
        </>
      }
    >
      <ProblemPanel problem={problem} testId="powder-error" />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormRow label="Name" htmlFor="name" error={errors.name}>
          <TextInput id="name" value={values.name} onChange={set("name")} placeholder="Brand A whey chocolate" />
        </FormRow>
        <FormRow label="Type" htmlFor="rawType" error={errors.rawType}>
          <NativeSelect id="rawType" value={values.rawType} onChange={set("rawType")} options={TYPES.map((t) => ({ value: t, label: t }))} />
        </FormRow>
        <FormRow label="Grams per unit" htmlFor="gramsPerUnit" error={errors.gramsPerUnit} hint="Grams the machine gives for one unit of a recipe amount.">
          <TextInput id="gramsPerUnit" value={values.gramsPerUnit} onChange={set("gramsPerUnit")} inputMode="decimal" />
        </FormRow>
        <FormRow label="Full jar (g)" htmlFor="capacity" error={errors.capacity} hint="What a full jar of this powder weighs.">
          <TextInput id="capacity" value={values.capacity} onChange={set("capacity")} inputMode="decimal" />
        </FormRow>
        {items.length > 0 && (
          <FormRow label="Stock item" htmlFor="itemId" error={errors.itemId} hint="So cost of drinks uses this powder's price.">
            <NativeSelect id="itemId" value={values.itemId} onChange={set("itemId")} options={[{ value: "", label: "None" }, ...items.map((i) => ({ value: i.itemId, label: i.name }))]} />
          </FormRow>
        )}
      </div>
      <CalibrationTest onUse={(constant) => set("gramsPerUnit")(constant)} />
      <label className="flex items-center gap-3 text-sm text-foreground">
        <Switch checked={values.active} onCheckedChange={(active) => setValues((v) => ({ ...v, active }))} data-testid="input-active" />
        <span>
          Active
          <span className="block text-xs text-muted-foreground">Off hides it from the Stock tab. Refused while a machine uses it.</span>
        </span>
      </label>
    </MachineDialog>
  );
}
