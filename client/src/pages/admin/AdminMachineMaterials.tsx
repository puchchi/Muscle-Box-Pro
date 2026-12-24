"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  createMaterial,
  deleteMaterialSet,
  fetchMaterials,
  fetchMaterialSets,
  fetchModels,
  fetchSetMaterials,
  updateMaterial,
  updateSetMaterial,
} from "@/lib/adminMachineApi";
import type { MaterialInput } from "@shared/admin/machines";
import type { MachineModel, Material, MaterialSet, SetMaterial } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { SuccessPanel } from "./AdminUi";
import { FormRow, NativeSelect, parseNumber, TextInput } from "./machines/formBits";
import {
  backendKnowsGrams,
  CALIBRATION_MIN_TESTS,
  calibrationFromTests,
  formatConstant,
  MAX_GRAMS_PER_UNIT,
  MIN_GRAMS_PER_UNIT,
  needsConstant,
} from "./machines/calibration";
import { CalibrationTests, emptyTests, filledTests, testsOf, type TestRow } from "./machines/CalibrationTest";
import { MaterialSetDialog } from "./machines/MaterialSetDialog";
import {
  Cell,
  Col,
  ConfirmDialog,
  DataTable,
  formatIstStamp,
  Head,
  MachineDialog,
  MachinesHeader,
  NoData,
  problemOf,
  ProblemPanel,
  SelectFilter,
  type Problem,
} from "./machines/MachinesUi";
import { useLatest, useUrlState } from "./pageState";

export const RAW_TYPES = ["water", "cup", "powder", "sugar", "ice"] as const;
const UNITS = ["g", "ml", "pcs"] as const;
export const POSITION_WARNING = "The machine will dispense this ingredient from the new slot.";

const inLitres = (rawType: string, unit: string) => rawType.toLowerCase() === "water" && (unit === "g" || unit === "ml");

const savedNotice = (name: string, machines: number) =>
  machines === 0
    ? `${name} saved.`
    : `${name} saved. ${machines === 1 ? "Your machine" : `${machines} machines`} will update within a minute while online.`;

const litres = (amount: number) => Number((amount / 1000).toFixed(3));

const millilitres = (text: string) => {
  const n = parseNumber(text);
  return n === null || Number.isNaN(n) ? text : String(Math.round(n * 1000));
};

type Values = {
  name: string;
  position: string;
  rawType: string;
  unit: string;
  capacity: string;
  warnCapacity: string;
  expendRate: string;
  tests?: TestRow[];
  enabled: boolean;
};

export function validateMaterial(v: Values, calibrated = false, hasConstant = false): { errors: Record<string, string>; input: MaterialInput | null } {
  const errors: Record<string, string> = {};
  const name = v.name.trim();
  if (!name) errors.name = "Required.";
  else if (name.length > 40) errors.name = "Up to 40 characters.";
  const position = v.position.trim();
  if (!/^[1-9]\d?$/.test(position)) errors.position = "A slot number such as 1.";
  if (!(UNITS as readonly string[]).includes(v.unit)) errors.unit = "Must be g, ml or pcs.";
  if (!(RAW_TYPES as readonly string[]).includes(v.rawType)) errors.rawType = "Must be water, cup, powder, sugar or ice.";
  const capacity = parseNumber(v.capacity);
  if (capacity === null || Number.isNaN(capacity) || capacity < 0.01 || capacity > 100000) errors.capacity = "Above 0, up to 100000.";
  const warnCapacity = parseNumber(v.warnCapacity);
  if (warnCapacity === null || Number.isNaN(warnCapacity) || warnCapacity < 0 || warnCapacity > 100000) {
    errors.warnCapacity = "0 or more.";
  } else if (!errors.capacity && capacity !== null && warnCapacity >= capacity) {
    errors.warnCapacity = "Must be below Capacity.";
  }
  let calibration: MaterialInput["calibration"];
  if (calibrated && needsConstant(v.rawType)) {
    const rows = filledTests(v.tests ?? []);
    if (rows.length === 0) {
      if (!hasConstant) errors.calibration = `Required for a powder. Dispense and weigh ${CALIBRATION_MIN_TESTS} tests.`;
    } else if (rows.some((r) => !(Number(r.units) > 0 && Number(r.grams) > 0))) {
      errors.calibration = "Each test needs units and grams above 0.";
    } else if (rows.length < CALIBRATION_MIN_TESTS) {
      errors.calibration = `Enter ${CALIBRATION_MIN_TESTS} tests.`;
    } else if (!calibrationFromTests(testsOf(rows))) {
      errors.calibration = `Those tests give a value outside ${MIN_GRAMS_PER_UNIT} to ${MAX_GRAMS_PER_UNIT} grams per unit.`;
    } else {
      calibration = { tests: testsOf(rows) };
    }
  }
  if (Object.keys(errors).length > 0) return { errors, input: null };
  return {
    errors,
    input: {
      name,
      position,
      unit: v.unit,
      capacity: capacity!,
      warnCapacity: warnCapacity!,
      expendRate: parseNumber(v.expendRate) || 1,
      ...(calibration ? { calibration } : {}),
      enabled: v.enabled,
    },
  };
}

export default function AdminMachineMaterials() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Materials session={guard.session} />;
}

type Editing = { material: Material | null } | null;

const defaultSetId = (sets: MaterialSet[]): string =>
  sets.some((s) => s.isGlobal) ? "" : (sets.find((s) => !s.isGlobal)?.setId ?? "");

function Materials({ session }: { session: MachineViewer }) {
  const [models, setModels] = useState<MachineModel[]>([]);
  const [modelQuery, setModelQuery] = useUrlState("model");
  const [setQuery, setSetQuery] = useUrlState("set");
  const modelId = models.some((m) => m.id === modelQuery) ? modelQuery : (models[0]?.id ?? "");
  const setId = setQuery === "" ? null : setQuery === "global" ? "" : setQuery;
  const setSetId = (id: string | null) => setSetQuery(id === null ? "" : id || "global");
  const [loaded, setLoaded] = useState<{ key: string; items: SetMaterial[] }>({ key: "", items: [] });
  const key = `${modelId}|${setQuery}`;
  const rows = loaded.key === key ? loaded.items : [];
  const [sets, setSets] = useState<MaterialSet[]>([]);
  const [setDialog, setSetDialog] = useState<{ renaming: MaterialSet | null } | null>(null);
  const [deleting, setDeleting] = useState<MaterialSet | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [editing, setEditing] = useState<Editing>(null);
  const isAdmin = session.role === "admin";
  const latest = useLatest();

  const loadModels = useCallback(async () => {
    const result = await fetchModels();
    if (!result.ok) {
      setProblem(problemOf(result));
      setLoading(false);
      return;
    }
    setProblem(null);
    setModels(result.data.items);
    if (result.data.items.length === 0) setLoading(false);
  }, []);

  useEffect(() => {
    void loadModels();
  }, [loadModels]);

  const load = useCallback(async () => {
    if (!modelId) return;
    const current = latest();
    setLoading(true);
    const setsResult = await fetchMaterialSets(modelId);
    if (!current()) return;
    // not_found means this backend has no ingredient sets at all.
    if (!setsResult.ok && setsResult.error.code !== "not_found") {
      // Without the sets, the global rows would pass for the viewer's own.
      setSets([]);
      setLoaded({ key, items: [] });
      setLoading(false);
      setProblem(problemOf(setsResult));
      return;
    }
    const nextSets = setsResult.ok ? setsResult.data.items : [];
    setSets(nextSets);
    const chosen = setId ?? defaultSetId(nextSets);
    const open = nextSets.find((s) => s.setId === chosen && !s.isGlobal);
    const result = open ? await fetchSetMaterials(open.setId) : await fetchMaterials(modelId);
    if (!current()) return;
    setLoading(false);
    if (!result.ok) {
      setLoaded({ key, items: [] });
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setLoaded({ key, items: result.data.items });
  }, [modelId, setId, key, latest]);

  useEffect(() => {
    void load();
  }, [load]);

  const model = models.find((m) => m.id === modelId);
  const calibrated = backendKnowsGrams(rows);
  const activeSet = sets.find((s) => s.setId === (setId ?? defaultSetId(sets)) && !s.isGlobal) ?? null;
  const setsKnown = sets.length > 0;
  const canEditSets = session.can.has("materialSets.edit");
  const canEditRows = session.can.has("materials.edit") && (isAdmin || activeSet !== null);
  const canAdd = canEditRows && isAdmin && activeSet === null;

  async function removeSet() {
    if (!deleting) return;
    setDeleteBusy(true);
    const result = await deleteMaterialSet(deleting.setId);
    setDeleteBusy(false);
    setDeleting(null);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setNotice(`${deleting.name} deleted.`);
    setSetId(null);
  }
  const noModels = !loading && !problem && models.length === 0;

  return (
    <MachinesShell session={session} section="materials">
      <MachinesHeader
        title="Ingredients"
        subtitle={isAdmin ? "The canisters of each model. Recipes and stock slots are made from these." : undefined}
        action={
          !noModels && canAdd && (
            <Button
              type="button"
              onClick={() => {
                setNotice(null);
                setEditing({ material: null });
              }}
              disabled={!modelId}
              className="rounded-xl cursor-pointer"
              data-testid="button-add-material"
            >
              <Plus className="h-4 w-4" aria-hidden />
              Add ingredient
            </Button>
          )
        }
      />

      <ProblemPanel problem={problem} testId="materials-error" onRetry={() => void (modelId ? load() : loadModels())} />
      {notice && (
        <div className="mb-4">
          <SuccessPanel testId="materials-notice">{notice}</SuccessPanel>
        </div>
      )}

      {noModels ? (
        <p className="rounded-2xl border border-border bg-card px-5 py-6 text-sm text-muted-foreground" data-testid="materials-no-models">
          There are no machine models yet. A model is added when its first machine is set up, and its ingredients can be edited here after that.
        </p>
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-end gap-4">
            {models.length > 1 && (
              <SelectFilter
                label="Model"
                value={modelId}
                onChange={(id) => {
                  setSets([]);
                  setEditing(null);
                  setModelQuery(id);
                  setSetId(null);
                }}
                options={models.map((m) => ({ value: m.id, label: m.name }))}
                testId="filter-model"
              />
            )}
            {setsKnown && (
              <SelectFilter
                label="Ingredient set"
                value={activeSet?.setId ?? ""}
                onChange={setSetId}
                options={sets.map((s) => ({ value: s.isGlobal ? "" : s.setId, label: s.isGlobal ? "Global (shared)" : s.name }))}
                testId="filter-set"
              />
            )}
            {setsKnown && canEditSets && (
              <div className="flex gap-2 pb-0.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSetDialog({ renaming: null })}
                  className="rounded-lg cursor-pointer"
                  data-testid="button-new-set"
                >
                  <Plus className="h-4 w-4" aria-hidden />
                  New set
                </Button>
                {activeSet && (
                  <>
                    <Button type="button" variant="ghost" size="sm" onClick={() => setSetDialog({ renaming: activeSet })} className="rounded-lg cursor-pointer" data-testid="button-rename-set">
                      Rename
                    </Button>
                    <Button type="button" variant="ghost" size="sm" onClick={() => setDeleting(activeSet)} className="rounded-lg cursor-pointer text-rose-300" data-testid="button-delete-set">
                      Delete
                    </Button>
                  </>
                )}
              </div>
            )}
            {isAdmin && model && (
              <p className="pb-2 text-xs text-muted-foreground">
                Protocol {model.protocol || "—"}. Hardware {model.versions || "—"}.
              </p>
            )}
          </div>

          {setsKnown && <SetUse set={activeSet} global={sets.find((s) => s.isGlobal) ?? null} brief={!isAdmin} />}

          <DataTable testId="materials-table">
            <Head>
              <Col>Position</Col>
              <Col>Name</Col>
              <Col>Type</Col>
              <Col align="right">Capacity</Col>
              <Col align="right">Warning</Col>
              {calibrated && <Col align="right">Calibration (g/unit)</Col>}
              <Col>Enabled</Col>
              <Col>Updated</Col>
              <Col>
                <span className="sr-only">Actions</span>
              </Col>
            </Head>
            <tbody className="divide-y divide-border/70">
              {rows.length === 0 ? (
                <NoData
                  colSpan={calibrated ? 9 : 8}
                  loading={!problem && (loading || loaded.key !== key)}
                  message={problem ? "Couldn't load the ingredients." : undefined}
                />
              ) : (
                rows.map((m) => (
                  <tr key={m.materialId} className="hover:bg-secondary/40 transition-colors" data-testid={`row-material-${m.materialId}`}>
                    <Cell className="tabular-nums">{m.position}</Cell>
                    <Cell className="font-semibold">{m.name}</Cell>
                    <Cell className="text-muted-foreground">{m.rawType}</Cell>
                    <Cell align="right" className="whitespace-nowrap tabular-nums">
                      {inLitres(m.rawType, m.unit) ? litres(m.capacity) : m.capacity}{" "}
                      <span className="text-muted-foreground">{inLitres(m.rawType, m.unit) ? "L" : m.unit}</span>
                    </Cell>
                    <Cell align="right" className="whitespace-nowrap tabular-nums">
                      {inLitres(m.rawType, m.unit) ? litres(m.warnCapacity) : m.warnCapacity}{" "}
                      <span className="text-muted-foreground">{inLitres(m.rawType, m.unit) ? "L" : m.unit}</span>
                    </Cell>
                    {calibrated && (
                      <Cell align="right" className="tabular-nums" data-testid={`rate-${m.materialId}`}>
                        {m.gramsPerUnit != null ? formatConstant(m.gramsPerUnit) : "—"}
                      </Cell>
                    )}
                    <Cell>
                      <span className={m.enabled ? "text-emerald-200" : "text-muted-foreground"} data-testid={`enabled-${m.materialId}`}>
                        {m.enabled ? "Yes" : "No"}
                      </span>
                    </Cell>
                    <Cell className="whitespace-nowrap text-xs text-muted-foreground">
                      {formatIstStamp(m.updatedAt)}
                      {isAdmin && m.updatedBy && <span className="block">{m.updatedBy}</span>}
                    </Cell>
                    <Cell>
                      {canEditRows && (
                        <button
                          type="button"
                          onClick={() => {
                            setNotice(null);
                            setEditing({ material: m });
                          }}
                          className="rounded-lg px-2.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer pointer-coarse:min-h-11"
                          data-testid={`edit-material-${m.materialId}`}
                        >
                          Edit
                        </button>
                      )}
                    </Cell>
                  </tr>
                ))
              )}
            </tbody>
          </DataTable>
          {canAdd && (
            <p className="mt-2 text-xs text-muted-foreground">
              Position is the physical canister slot and decides which motor runs. Adding an ingredient makes an empty stock slot on
              every machine of the model.
            </p>
          )}
        </>
      )}

      {editing && modelId && (
        <MaterialDialog
          key={editing.material?.materialId ?? "new"}
          modelId={modelId}
          material={editing.material}
          set={activeSet}
          calibrated={calibrated}
          onClose={() => setEditing(null)}
          onSaved={async (name, machines) => {
            setEditing(null);
            setNotice(savedNotice(name, machines));
            await load();
          }}
        />
      )}

      {setDialog && modelId && (
        <MaterialSetDialog
          key={setDialog.renaming?.setId ?? "new"}
          modelId={modelId}
          sets={sets}
          renaming={setDialog.renaming}
          onClose={() => setSetDialog(null)}
          onSaved={(saved, created) => {
            setSetDialog(null);
            setNotice(created ? `${saved.name} created. Assign it to a partner from the partner's page.` : `Renamed to ${saved.name}.`);
            if (created) setSetId(saved.setId);
            else void load();
          }}
        />
      )}
      <ConfirmDialog
        open={deleting !== null}
        title={`Delete ${deleting?.name ?? "this set"}?`}
        message="Refused while a partner uses it or a recipe points at it."
        confirmLabel="Delete set"
        danger
        busy={deleteBusy}
        onConfirm={() => void removeSet()}
        onClose={() => setDeleting(null)}
        testId="delete-set-confirm"
      />
    </MachinesShell>
  );
}

function SetUse({ set, global, brief }: { set: MaterialSet | null; global: MaterialSet | null; brief: boolean }) {
  const shown = set ?? global;
  if (!shown) return null;
  const uncalibrated =
    shown.uncalibrated > 0 ? (
      <span className="text-amber-200" data-testid="set-uncalibrated">
        {shown.uncalibrated} powder{shown.uncalibrated === 1 ? " is" : "s are"} not calibrated.
      </span>
    ) : null;
  if (brief) return uncalibrated && <p className="mb-3 text-xs">{uncalibrated}</p>;
  const partners = shown.partners.map((p) => p.name || p.partnerId);
  return (
    <p className="mb-3 text-xs text-muted-foreground" data-testid="set-use">
      {set === null
        ? "The shared set. Every machine without its own set, and every recipe by default, uses it."
        : partners.length > 0
          ? `Used by ${partners.join(", ")}.`
          : "Not assigned to any partner yet."}{" "}
      {shown.machines} machine{shown.machines === 1 ? "" : "s"}, {shown.goods} recipe{shown.goods === 1 ? "" : "s"}. {uncalibrated}
    </p>
  );
}

function savedCalibration(material: Material | null) {
  const constant = material?.calibration?.gramsPerUnit ?? material?.gramsPerUnit;
  if (!material || constant == null) return null;
  return {
    gramsPerUnit: constant,
    calibratedAt: material.calibration?.calibratedAt ? formatIstStamp(material.calibration.calibratedAt) : null,
    calibratedBy: material.calibration?.calibratedBy ?? null,
  };
}

function MaterialDialog({
  modelId,
  material,
  set: inSet,
  calibrated,
  onClose,
  onSaved,
}: {
  modelId: string;
  material: Material | null;
  set: MaterialSet | null;
  calibrated: boolean;
  onClose: () => void;
  onSaved: (name: string, machinesUpdated: number) => void;
}) {
  const [initial] = useState<Values>(() => ({
    name: material?.name ?? "",
    position: material?.position ?? "",
    rawType: material?.rawType ?? "powder",
    unit: material?.unit ?? "g",
    capacity: material ? String(inLitres(material.rawType, material.unit) ? litres(material.capacity) : material.capacity) : "",
    warnCapacity: material ? String(inLitres(material.rawType, material.unit) ? litres(material.warnCapacity) : material.warnCapacity) : "",
    expendRate: material ? String(material.expendRate) : "1",
    tests: emptyTests(),
    enabled: material?.enabled ?? true,
  }));
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<Problem | null>(null);
  const [confirmMove, setConfirmMove] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = (key: keyof Values) => (value: string) => {
    setConfirmMove(false);
    setValues((v) => ({ ...v, [key]: value }));
  };

  const litreInput = inLitres(values.rawType, values.unit);

  async function save() {
    const checked = validateMaterial(
      litreInput ? { ...values, capacity: millilitres(values.capacity), warnCapacity: millilitres(values.warnCapacity) } : values,
      calibrated,
      material?.gramsPerUnit != null,
    );
    setErrors(checked.errors);
    if (!checked.input) return;
    if (material && checked.input.position !== material.position && !confirmMove) {
      setConfirmMove(true);
      return;
    }
    setSaving(true);
    const { name, capacity, warnCapacity, enabled, calibration } = checked.input;
    const result =
      material && inSet
        ? await updateSetMaterial(inSet.setId, material.materialId, { name, capacity, warnCapacity, enabled, ...(calibration ? { calibration } : {}) }, material.version)
        : material
          ? await updateMaterial(modelId, material.materialId, checked.input, material.version)
          : await createMaterial(modelId, { ...checked.input, rawType: values.rawType });
    setSaving(false);
    if (!result.ok) {
      setConfirmMove(false);
      setErrors(result.error.fieldErrors ?? {});
      setProblem(problemOf(result));
      return;
    }
    onSaved(result.data.material.name, result.data.machinesUpdated);
  }

  return (
    <MachineDialog
      open
      dirty={JSON.stringify(values) !== JSON.stringify(initial)}
      onClose={onClose}
      title={material ? `Edit ${material.name}` : "Add ingredient"}
      testId="material-dialog"
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose} className="rounded-xl cursor-pointer">
            Cancel
          </Button>
          <Button type="button" onClick={save} disabled={saving} className="rounded-xl cursor-pointer" data-testid="button-save-material">
            {saving ? "Saving…" : confirmMove ? "Move and save" : "Save"}
          </Button>
        </>
      }
    >
      <ProblemPanel problem={problem} testId="material-error" />
      {confirmMove && (
        <p className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200" role="alert" data-testid="position-warning">
          Slot {material?.position} to slot {values.position.trim()}. {POSITION_WARNING}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <FormRow label="Name" htmlFor="name" error={errors.name}>
          <TextInput id="name" value={values.name} onChange={set("name")} placeholder="Whey chocolate" />
        </FormRow>
        <FormRow label="Position" htmlFor="position" error={errors.position} hint="The canister slot, such as 1.">
          <TextInput id="position" value={values.position} onChange={set("position")} inputMode="numeric" disabled={inSet !== null} />
        </FormRow>
        <FormRow label="Type" htmlFor="rawType" error={errors.rawType} hint={material ? "Set when added." : "Can't be changed later."}>
          <NativeSelect
            id="rawType"
            value={values.rawType}
            onChange={set("rawType")}
            options={RAW_TYPES.map((t) => ({ value: t, label: t }))}
            disabled={material !== null}
          />
        </FormRow>
        <FormRow label="Unit" htmlFor="unit" error={errors.unit}>
          <NativeSelect id="unit" value={values.unit} onChange={set("unit")} options={UNITS.map((u) => ({ value: u, label: u }))} disabled={inSet !== null} />
        </FormRow>
        <FormRow
          label={`Capacity (${litreInput ? "L" : values.unit})`}
          htmlFor="capacity"
          error={errors.capacity}
          hint={
            calibrated && needsConstant(values.rawType)
              ? "A full jar in grams, not litres. A 4 L jar holds about 1.8 to 2.4 kg of most protein powders; weigh a full one."
              : litreInput
                ? "A full water tank."
                : "A full canister."
          }
        >
          <TextInput id="capacity" value={values.capacity} onChange={set("capacity")} inputMode="decimal" />
        </FormRow>
        <FormRow label={litreInput ? "Warning (L)" : "Warning"} htmlFor="warnCapacity" error={errors.warnCapacity} hint="Below this, stock shows Lack.">
          <TextInput id="warnCapacity" value={values.warnCapacity} onChange={set("warnCapacity")} inputMode="decimal" />
        </FormRow>
      </div>
      {calibrated && needsConstant(values.rawType) && (
        <CalibrationTests
          rows={values.tests ?? emptyTests()}
          onChange={(tests) => {
            setConfirmMove(false);
            setValues((v) => ({ ...v, tests }));
          }}
          saved={savedCalibration(material)}
          error={errors.calibration}
        />
      )}
      <label className="flex items-center gap-3 text-sm text-foreground">
        <Switch
          checked={values.enabled}
          onCheckedChange={(checked) => setValues((v) => ({ ...v, enabled: checked }))}
          data-testid="input-enabled"
        />
        <span>
          Enabled
          <span className="block text-xs text-muted-foreground">Off hides it on machines. Refused while a recipe uses it.</span>
        </span>
      </label>
    </MachineDialog>
  );
}
