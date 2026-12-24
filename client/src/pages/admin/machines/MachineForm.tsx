"use client";

import { Card, FormActions } from "../AdminUi";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { MachineCreateInput, MachineEditInput } from "@shared/admin/machines";
import type { Machine, MachineModel } from "@shared/admin/machinesSchema";
import type { MachineCall } from "@/lib/adminMachineApi";
import type { Permission } from "@shared/admin/viewerSchema";
import { FormRow, NativeSelect, parseNumber, TextInput } from "./formBits";
import { ConfirmDialog, formatIstStamp, ProblemPanel, type Problem } from "./MachinesUi";
import { useReportDirty } from "./useReportDirty";
import { useViewer } from "./viewer";

type Values = {
  sn: string;
  modelId: string;
  deviceExtNo: string;
  name: string;
  servicePhone: string;
  address: string;
  latitude: string;
  longitude: string;
  hotMax: string;
  hotMin: string;
  coldMax: string;
  coldMin: string;
  enabled: boolean;
  qrPay: boolean;
  freeVend: boolean;
};

const SETTING_FIELDS = {
  machineNumber: ["deviceExtNo"],
  name: ["name"],
  servicePhone: ["servicePhone"],
  location: ["address", "latitude", "longitude"],
  hotWater: ["hotMax", "hotMin"],
  coldWater: ["coldMax", "coldMin"],
  enabled: ["enabled"],
  qrPay: ["qrPay"],
  freeVend: ["freeVend"],
} as const satisfies Record<string, ReadonlyArray<keyof MachineEditInput>>;

type SettingGroup = keyof typeof SETTING_FIELDS;
type Access = "edit" | "view" | "hidden";
export type SettingAccess = Record<SettingGroup, Access>;

const GROUPS = Object.keys(SETTING_FIELDS) as SettingGroup[];

export const FULL_ACCESS: SettingAccess = Object.fromEntries(GROUPS.map((g) => [g, "edit"])) as SettingAccess;

export function settingAccess(can: (p: Permission) => boolean): SettingAccess {
  return Object.fromEntries(
    GROUPS.map((g) => [
      g,
      can(`settings.${g}.edit` as Permission) ? "edit" : can(`settings.${g}.view` as Permission) ? "view" : "hidden",
    ]),
  ) as SettingAccess;
}

const groupOf = (field: string) => GROUPS.find((g) => (SETTING_FIELDS[g] as ReadonlyArray<string>).includes(field));

function valuesOf(machine: Machine | null, models: MachineModel[], sn = ""): Values {
  if (!machine) {
    return {
      sn,
      modelId: (models.length === 1 ? models[0].id : ""),
      deviceExtNo: "",
      name: "",
      servicePhone: "",
      address: "",
      latitude: "",
      longitude: "",
      hotMax: "85",
      hotMin: "80",
      coldMax: "8",
      coldMin: "5",
      enabled: true,
      qrPay: false,
      freeVend: false,
    };
  }
  return {
    sn: machine.sn,
    modelId: machine.modelId,
    deviceExtNo: machine.deviceExtNo ?? "",
    name: machine.name,
    servicePhone: machine.servicePhone,
    address: machine.address,
    latitude: machine.latitude === null ? "" : String(machine.latitude),
    longitude: machine.longitude === null ? "" : String(machine.longitude),
    hotMax: String(machine.hotMax ?? ""),
    hotMin: String(machine.hotMin ?? ""),
    coldMax: String(machine.coldMax ?? ""),
    coldMin: String(machine.coldMin ?? ""),
    enabled: machine.enabled ?? true,
    qrPay: machine.qrPay,
    freeVend: machine.freeVend,
  };
}

export function validateMachine(
  v: Values,
  adding: boolean,
  access: SettingAccess = FULL_ACCESS,
): { errors: Record<string, string>; input: MachineCreateInput | Partial<MachineEditInput> | null } {
  const errors: Record<string, string> = {};
  const sn = v.sn.trim();
  if (adding) {
    if (!sn) errors.sn = "Required.";
    else if (sn.length > 64 || !/^[A-Za-z0-9_-]{4,}$/.test(sn)) errors.sn = "The SN shown on the machine's operator home.";
    if (!v.modelId) errors.modelId = "Required.";
  }
  const deviceExtNo = v.deviceExtNo.trim();
  if (!deviceExtNo) errors.deviceExtNo = "Required.";
  else if (deviceExtNo.length > 16) errors.deviceExtNo = "Up to 16 characters.";
  else if (!/^[A-Za-z0-9-]+$/.test(deviceExtNo)) errors.deviceExtNo = "Letters, digits and - only.";
  const name = v.name.trim();
  if (!name) errors.name = "Required.";
  else if (name.length > 40) errors.name = "Up to 40 characters.";
  const servicePhone = v.servicePhone.trim();
  if (servicePhone.length > 20) errors.servicePhone = "Up to 20 characters.";
  else if (servicePhone && !/^[0-9+ ]+$/.test(servicePhone)) errors.servicePhone = "Digits, + and spaces only.";
  const address = v.address.trim();
  if (address.length > 200) errors.address = "Up to 200 characters.";

  const latitude = parseNumber(v.latitude);
  const longitude = parseNumber(v.longitude);
  if (latitude !== null && (Number.isNaN(latitude) || latitude < -90 || latitude > 90)) errors.latitude = "Must be -90 to 90.";
  if (longitude !== null && (Number.isNaN(longitude) || longitude < -180 || longitude > 180)) {
    errors.longitude = "Must be -180 to 180.";
  }
  if ((latitude === null) !== (longitude === null)) {
    errors[latitude === null ? "latitude" : "longitude"] = "Give both or neither.";
  }

  const temp = (key: "hotMax" | "hotMin" | "coldMax" | "coldMin", min: number, max: number) => {
    const n = parseNumber(v[key]);
    if (n === null) errors[key] = "Required.";
    else if (Number.isNaN(n) || n < min || n > max) errors[key] = `Must be ${min} to ${max}.`;
    return n ?? 0;
  };
  const hotMax = temp("hotMax", 40, 98);
  const hotMin = temp("hotMin", 40, 98);
  const coldMax = temp("coldMax", 1, 25);
  const coldMin = temp("coldMin", 1, 25);
  if (!errors.hotMin && !errors.hotMax && hotMin >= hotMax) errors.hotMin = "Must be below the maximum.";
  if (!errors.coldMin && !errors.coldMax && coldMin >= coldMax) errors.coldMin = "Must be below the maximum.";

  for (const key of Object.keys(errors)) {
    const group = groupOf(key);
    if (group && access[group] !== "edit") delete errors[key];
  }
  if (Object.keys(errors).length > 0) return { errors, input: null };
  const full: MachineCreateInput = {
    sn,
    modelId: v.modelId,
    deviceExtNo,
    name,
    servicePhone,
    address,
    latitude,
    longitude,
    hotMax,
    hotMin,
    coldMax,
    coldMin,
    enabled: v.enabled,
    qrPay: v.qrPay,
    freeVend: v.freeVend,
  };
  if (GROUPS.every((g) => access[g] === "edit")) return { errors, input: full };
  const editable = GROUPS.filter((g) => access[g] === "edit").flatMap((g) => SETTING_FIELDS[g]);
  return { errors, input: Object.fromEntries(editable.map((k) => [k, full[k]])) as Partial<MachineEditInput> };
}

export function MachineForm({
  machine,
  models,
  onSubmit,
  onCancel,
  submitLabel,
  skipPaymentBackupAt = null,
  access = FULL_ACCESS,
  sectioned = false,
  fixedSn,
  onDirtyChange,
}: {
  onDirtyChange?: (dirty: boolean) => void;
  sectioned?: boolean;
  fixedSn?: string;
  machine: Machine | null;
  models: MachineModel[];
  skipPaymentBackupAt?: string | null;
  access?: SettingAccess;
  onSubmit: (input: MachineCreateInput | Partial<MachineEditInput>) => Promise<MachineCall<unknown>>;
  onCancel?: () => void;
  submitLabel: string;
}) {
  const adding = machine === null;
  const [values, setValues] = useState<Values>(() => valuesOf(machine, models, fixedSn));
  const [baseline, setBaseline] = useState(values);
  useReportDirty(JSON.stringify(values) !== JSON.stringify(baseline), onDirtyChange);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<Problem | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmFreeVend, setConfirmFreeVend] = useState(false);
  const [freeVendConfirmed, setFreeVendConfirmed] = useState(false);
  const [turningOff, setTurningOff] = useState<string[]>([]);
  const viewer = useViewer();

  const set = (key: keyof Values) => (value: string) => setValues((v) => ({ ...v, [key]: value }));

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const off = adding
      ? []
      : [
          baseline.enabled && !values.enabled && "The machine stops serving drinks.",
          baseline.qrPay && !values.qrPay && "Customers can no longer pay by UPI QR.",
        ].filter((effect): effect is string => Boolean(effect));
    if (off.length > 0 && validateMachine(values, adding, access).input) setTurningOff(off);
    else void save();
  }

  async function save() {
    const checked = validateMachine(values, adding, access);
    setErrors(checked.errors);
    if (!checked.input) return;
    setSaving(true);
    const { sn: _sn, modelId: _modelId, ...edit } = checked.input as Partial<MachineCreateInput>;
    if (!adding && viewer.role !== "admin" && edit.freeVend && freeVendConfirmed) edit.confirmFreeVend = true;
    const result = await onSubmit(adding ? checked.input : edit);
    setSaving(false);
    if (result.ok) {
      setProblem(null);
      setBaseline(values);
      return;
    }
    setErrors(result.error.fieldErrors ?? {});
    setProblem({ message: result.error.message, issues: result.issues });
  }

  const shown = (g: SettingGroup) => access[g] !== "hidden";
  const locked = (g: SettingGroup) => access[g] !== "edit";
  const canSave = GROUPS.some((g) => access[g] === "edit");

  const modelOptions = models.map((m) => ({ value: m.id, label: m.name }));
  if (adding && models.length > 1) modelOptions.unshift({ value: "", label: "Choose a model" });
  if (machine && !models.some((m) => m.id === machine.modelId)) {
    modelOptions.push({ value: machine.modelId, label: machine.modelName });
  }

  return (
    <form onSubmit={submit} className="space-y-5" noValidate data-testid="machine-form">
      <ProblemPanel problem={problem} testId="machine-form-error" />
      <Section sectioned={sectioned} title="Settings" testId="card-machine-settings">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormRow
          label="Machine ID (SN)"
          htmlFor="sn"
          error={errors.sn}
          hint={adding ? (fixedSn ? "From the unregistered list. Can't be changed." : "As shown on the machine. Can't be changed later.") : undefined}
        >
          <TextInput id="sn" value={values.sn} onChange={set("sn")} disabled={!adding || Boolean(fixedSn)} mono />
        </FormRow>
        <FormRow
          label="Model"
          htmlFor="modelId"
          error={errors.modelId}
          hint={adding ? "Can't be changed later." : undefined}
        >
          <NativeSelect
            id="modelId"
            value={values.modelId}
            onChange={set("modelId")}
            options={modelOptions}
            disabled={!adding}
          />
        </FormRow>
        {shown("machineNumber") && (
          <FormRow label="Machine Number" htmlFor="deviceExtNo" error={errors.deviceExtNo}>
            <TextInput id="deviceExtNo" value={values.deviceExtNo} onChange={set("deviceExtNo")} placeholder="MBP-000-00" disabled={locked("machineNumber")} />
          </FormRow>
        )}
        {shown("name") && (
          <FormRow label="Name" htmlFor="name" error={errors.name}>
            <TextInput id="name" value={values.name} onChange={set("name")} disabled={locked("name")} />
          </FormRow>
        )}
        {shown("servicePhone") && (
          <FormRow label="Service phone" htmlFor="servicePhone" error={errors.servicePhone} hint="Shown in the machine's header.">
            <TextInput
              id="servicePhone"
              value={values.servicePhone}
              onChange={set("servicePhone")}
              inputMode="numeric"
              disabled={locked("servicePhone")}
            />
          </FormRow>
        )}
        {shown("location") && (
          <>
            <FormRow label="Address" htmlFor="address" error={errors.address} className="sm:col-span-2">
              <TextInput id="address" value={values.address} onChange={set("address")} disabled={locked("location")} />
            </FormRow>
            <FormRow label="Latitude" htmlFor="latitude" error={errors.latitude}>
              <TextInput id="latitude" value={values.latitude} onChange={set("latitude")} inputMode="decimal" disabled={locked("location")} />
            </FormRow>
            <FormRow label="Longitude" htmlFor="longitude" error={errors.longitude}>
              <TextInput id="longitude" value={values.longitude} onChange={set("longitude")} inputMode="decimal" disabled={locked("location")} />
            </FormRow>
          </>
        )}
        {shown("hotWater") && (
          <>
            <FormRow label="Hot water max (°C)" htmlFor="hotMax" error={errors.hotMax}>
              <TextInput id="hotMax" value={values.hotMax} onChange={set("hotMax")} inputMode="numeric" disabled={locked("hotWater")} />
            </FormRow>
            <FormRow label="Hot water min (°C)" htmlFor="hotMin" error={errors.hotMin}>
              <TextInput id="hotMin" value={values.hotMin} onChange={set("hotMin")} inputMode="numeric" disabled={locked("hotWater")} />
            </FormRow>
          </>
        )}
        {shown("coldWater") && (
          <>
            <FormRow label="Cold water max (°C)" htmlFor="coldMax" error={errors.coldMax}>
              <TextInput id="coldMax" value={values.coldMax} onChange={set("coldMax")} inputMode="numeric" disabled={locked("coldWater")} />
            </FormRow>
            <FormRow label="Cold water min (°C)" htmlFor="coldMin" error={errors.coldMin}>
              <TextInput id="coldMin" value={values.coldMin} onChange={set("coldMin")} inputMode="numeric" disabled={locked("coldWater")} />
            </FormRow>
          </>
        )}
      </div>
      </Section>

      {(shown("enabled") || shown("qrPay") || shown("freeVend")) && (
        <Section sectioned={sectioned} title="Status and payment" testId="card-machine-payment">
        <div
          className={sectioned ? "divide-y divide-border" : "divide-y divide-border rounded-xl border border-border px-4"}
          data-testid="pay-settings"
        >
          {shown("enabled") && (
            <SwitchRow
              checked={values.enabled}
              onChange={(checked) => setValues((v) => ({ ...v, enabled: checked }))}
              label="Enabled"
              help="Off stops the machine serving drinks."
              testId="input-enabled"
              disabled={locked("enabled")}
            />
          )}
          {shown("qrPay") && (
              <SwitchRow
                checked={values.qrPay}
                onChange={(checked) => setValues((v) => ({ ...v, qrPay: checked }))}
                label="QR payment"
                help="Customers pay by scanning a UPI QR code."
                testId="input-qrPay"
                disabled={locked("qrPay")}
              />
            )}
            {shown("freeVend") && (
              <SwitchRow
                disabled={locked("freeVend")}
                checked={values.freeVend}
                onChange={(checked) => {
                  if (checked) setConfirmFreeVend(true);
                  else {
                    setValues((v) => ({ ...v, freeVend: false }));
                    setFreeVendConfirmed(false);
                  }
                }}
                label="Free vend"
                help="Drinks are free and recorded as free orders."
                testId="input-freeVend"
              >
                {machine?.freeVendChangedAt && (
                  <span className="mt-1 block text-xs text-muted-foreground" data-testid="free-vend-changed">
                    Last changed {formatIstStamp(machine.freeVendChangedAt)}
                    {machine.freeVendChangedBy ? ` by ${machine.freeVendChangedBy}` : ""}
                  </span>
                )}
                {skipPaymentBackupAt && (
                  <span className="mt-1 block text-xs text-amber-200" data-testid="skip-payment-note">
                    Skip payment is on at the machine (backup of {formatIstStamp(skipPaymentBackupAt)})
                  </span>
                )}
              </SwitchRow>
            )}
        </div>
        </Section>
      )}

      <ConfirmDialog
        open={confirmFreeVend}
        title={`Turn on free vend for ${values.name.trim() || machine?.name || "this machine"}?`}
        message="Customers will get drinks without paying until free vend is turned off. Save to send it to the machine."
        confirmLabel="Turn on"
        onConfirm={() => {
          setValues((v) => ({ ...v, freeVend: true }));
          setFreeVendConfirmed(true);
          setConfirmFreeVend(false);
        }}
        onClose={() => setConfirmFreeVend(false)}
        testId="confirm-free-vend"
      />

      <ConfirmDialog
        open={turningOff.length > 0}
        title={`Save these changes to ${values.name.trim() || machine?.name || "this machine"}?`}
        message={turningOff.join(" ")}
        confirmLabel="Save"
        danger
        onConfirm={() => {
          setTurningOff([]);
          void save();
        }}
        onClose={() => setTurningOff([])}
        testId="confirm-turn-off"
      />

      {canSave && (
        <FormActions>
          <Button type="submit" disabled={saving} className="rounded-xl cursor-pointer" data-testid="button-save-machine">
            {saving ? "Saving…" : submitLabel}
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} className="rounded-xl cursor-pointer">
              Cancel
            </Button>
          )}
        </FormActions>
      )}
    </form>
  );
}

function Section({ sectioned, title, testId, children }: { sectioned: boolean; title: string; testId: string; children: React.ReactNode }) {
  if (!sectioned) return <>{children}</>;
  return (
    <Card title={title} testId={testId}>
      <div className="p-4 sm:p-5">{children}</div>
    </Card>
  );
}

function SwitchRow({
  checked,
  onChange,
  label,
  help,
  testId,
  children,
  disabled = false,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  help: string;
  testId: string;
  children?: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 text-sm">
      <label htmlFor={testId} className={`min-w-0 ${disabled ? "" : "cursor-pointer"}`}>
        <span className="block font-medium text-foreground">{label}</span>
        <span className="block text-xs text-muted-foreground">{help}</span>
        {children}
      </label>
      <Switch id={testId} checked={checked} onCheckedChange={onChange} disabled={disabled} className="shrink-0" data-testid={testId} />
    </div>
  );
}
