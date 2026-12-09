"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { fetchBackup, fetchBackups, updateMachine } from "@/lib/adminMachineApi";
import type { MachineEditInput } from "@shared/admin/machines";
import type { Machine, MachineModel } from "@shared/admin/machinesSchema";
import { Card, Field, Fields, SuccessPanel } from "../AdminUi";
import { MachineForm, settingAccess } from "./MachineForm";
import { useCan } from "./viewer";
import { formatIstStamp, REFRESH_NOTE } from "./MachinesUi";
import { skipPaymentOn } from "./backupRules";
import { AppPanel } from "./AppPanel";
import { appVersionLabel, seesApp } from "./appRules";

async function skipPaymentBackupAt(sn: string): Promise<string | null> {
  const list = await fetchBackups(sn, 1, 1);
  const latest = list.ok ? list.data.items[0] : undefined;
  if (!latest) return null;
  const backup = await fetchBackup(sn, latest.id);
  return backup.ok && skipPaymentOn(backup.data.backup.config) ? backup.data.backup.at : null;
}

export function MachineSettingsTab({
  machine,
  models,
  online,
  onReload,
  onSaved,
}: {
  machine: Machine;
  models: MachineModel[];
  online: boolean;
  onReload: () => Promise<Machine | null>;
  onSaved: (machine: Machine) => void;
}) {
  const [formKey, setFormKey] = useState(0);
  const [stale, setStale] = useState(false);
  const [saved, setSaved] = useState(false);
  const [skipPaymentAt, setSkipPaymentAt] = useState<string | null>(null);
  const can = useCan();
  const canReadBackups = can("files.backups.view");

  useEffect(() => {
    if (!canReadBackups) return;
    let live = true;
    void skipPaymentBackupAt(machine.sn).then((at) => {
      if (live) setSkipPaymentAt(at);
    });
    return () => {
      live = false;
    };
  }, [machine.sn, canReadBackups]);

  async function reload() {
    const fresh = await onReload();
    if (!fresh) return;
    setStale(false);
    setSaved(false);
    setFormKey((k) => k + 1);
  }

  return (
    <div className="space-y-5">
      <div className="space-y-5">
          {saved && <SuccessPanel testId="machine-saved">Saved. {REFRESH_NOTE}</SuccessPanel>}
          {stale && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={reload}
              className="rounded-xl cursor-pointer"
              data-testid="button-reload-machine"
            >
              Reload
            </Button>
          )}
          <MachineForm
            key={formKey}
            machine={machine}
            models={models}
            skipPaymentBackupAt={skipPaymentAt}
            access={settingAccess(can)}
            submitLabel="Save"
            sectioned
            onSubmit={async (input) => {
              setSaved(false);
              const result = await updateMachine(machine.sn, input as Partial<MachineEditInput>, machine.version);
              if (result.ok) {
                onSaved(result.data.machine);
                setSaved(true);
                setStale(false);
              } else {
                setStale(result.error.code === "stale_write");
              }
              return result;
            }}
          />
      </div>

      <Card title="Machine facts" testId="card-machine-facts">
        <Fields>
          <Field label="Model" value={machine.modelName} />
          <Field label="Protocol" value={machine.protocol} />
          <Field label="Hardware version" value={machine.hardwareVersion} />
          {seesApp(machine) && (
            <Field
              label="App version"
              value={machine.appVersionCode === null ? "Not reported yet" : appVersionLabel(machine.appVersionName, machine.appVersionCode)}
              testId="fact-app-version"
            />
          )}
          <Field label="First seen" value={formatIstStamp(machine.firstSeenAt)} />
          <Field label="Last seen" value={formatIstStamp(machine.lastSeenAt)} testId="fact-last-seen" />
          <Field label="Last app start" value={formatIstStamp(machine.lastBootAt)} />
          <Field label="Added" value={`${formatIstStamp(machine.createdAt)}${machine.createdBy ? ` by ${machine.createdBy}` : ""}`} />
          <Field label="Last edited" value={`${formatIstStamp(machine.updatedAt)}${machine.updatedBy ? ` by ${machine.updatedBy}` : ""}`} />
        </Fields>
      </Card>

      <AppPanel machine={machine} online={online} />
    </div>
  );
}
