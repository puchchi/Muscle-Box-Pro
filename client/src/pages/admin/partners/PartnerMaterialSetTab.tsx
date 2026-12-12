"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { fetchMaterialSets, fetchModels } from "@/lib/adminMachineApi";
import { setPartnerMaterialSet } from "@/lib/partnersApi";
import type { MachineModel, MaterialSet } from "@shared/admin/machinesSchema";
import type { Partner } from "@shared/admin/partners";
import { Card, ErrorPanel, SuccessPanel } from "../AdminUi";
import { FormRow, NativeSelect } from "../machines/formBits";
import { consoleHref } from "../machines/consolePaths";
import { ConfirmDialog } from "../machines/MachinesUi";

export function changeWarning(partner: Pick<Partner, "machineCount">, to: string): string {
  const n = partner.machineCount;
  const where = n === 0 ? "Its machines, when it has some," : `${n} machine${n === 1 ? "" : "s"}`;
  return `${where} will take powder names, jar sizes and calibrations from ${to}. Recipes that use another set are unlisted from them. Levels are kept, but check them after refilling.`;
}

export function PartnerMaterialSetTab({ partner, onChanged }: { partner: Partner; onChanged: (partner: Partner) => void }) {
  const [models, setModels] = useState<MachineModel[]>([]);
  const [modelId, setModelId] = useState("");
  const [sets, setSets] = useState<MaterialSet[] | null>(null);
  const [choice, setChoice] = useState(partner.materialSet?.setId ?? "");
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [problem, setProblem] = useState<{ message: string; issues: string[] } | null>(null);

  useEffect(() => {
    fetchModels().then((result) => {
      if (!result.ok) return setProblem({ message: result.error.message, issues: result.issues });
      setModels(result.data.items);
      setModelId(result.data.items[0]?.id ?? "");
    });
  }, []);

  useEffect(() => {
    if (!modelId) return;
    setSets(null);
    fetchMaterialSets(modelId).then((result) => setSets(result.ok ? result.data.items : []));
  }, [modelId]);

  useEffect(() => {
    setChoice(partner.materialSet?.setId ?? "");
  }, [partner.materialSet?.setId, partner.version]);

  const unchanged = choice === (partner.materialSet?.setId ?? "");
  const chosenName = sets?.find((s) => s.setId === choice)?.name ?? "the global set";

  async function save() {
    setBusy(true);
    const result = await setPartnerMaterialSet(partner.partnerId, choice || null, partner.version);
    setBusy(false);
    setConfirm(false);
    if (!result.ok) return setProblem({ message: result.error.message, issues: result.issues });
    setProblem(null);
    const { machinesUpdated, goodsUnlisted } = result.data;
    setNotice(
      `Now using ${choice ? chosenName : "the global set"}. ${machinesUpdated} machine${machinesUpdated === 1 ? "" : "s"} updated${goodsUnlisted > 0 ? `, ${goodsUnlisted} recipe${goodsUnlisted === 1 ? "" : "s"} unlisted` : ""}.`,
    );
    onChanged(result.data.partner);
  }

  if (sets !== null && sets.length === 0) {
    return (
      <Card title="Ingredient set" testId="card-partner-set">
        <p className="px-4 py-4 text-sm text-muted-foreground sm:px-5" data-testid="partner-set-unsupported">
          Ingredient sets are not available yet. Every machine uses the global set.
        </p>
      </Card>
    );
  }

  return (
    <div className="max-w-2xl space-y-4">
      {problem && <ErrorPanel message={problem.message} issues={problem.issues} testId="partner-set-error" />}
      {notice && <SuccessPanel testId="partner-set-notice">{notice}</SuccessPanel>}
      <Card title="Ingredient set" note="The powders, jar sizes and calibrations this partner's machines use." testId="card-partner-set">
        <div className="space-y-4 p-4 sm:p-5">
          {models.length > 1 && (
            <FormRow label="Model" htmlFor="set-model">
              <NativeSelect id="set-model" value={modelId} onChange={setModelId} options={models.map((m) => ({ value: m.id, label: m.name }))} />
            </FormRow>
          )}
          <FormRow label="Set" htmlFor="partner-set" hint="One set for all of this partner's machines.">
            <NativeSelect
              id="partner-set"
              value={choice}
              onChange={setChoice}
              disabled={sets === null}
              options={(sets ?? []).map((s) => ({ value: s.isGlobal ? "" : s.setId, label: s.isGlobal ? "Global (shared)" : s.name }))}
            />
          </FormRow>
          <p className="text-xs text-muted-foreground">
            Make or edit sets in{" "}
            <Link href={consoleHref("admin", "/materials")} className="font-semibold text-primary hover:underline" data-testid="link-materials">
              Ingredients
            </Link>
            .
          </p>
          <Button type="button" disabled={unchanged || busy || sets === null} onClick={() => setConfirm(true)} className="rounded-xl cursor-pointer" data-testid="button-save-set">
            Save
          </Button>
        </div>
      </Card>
      <ConfirmDialog
        open={confirm}
        title={`Use ${chosenName} for ${partner.name}?`}
        message={changeWarning(partner, chosenName)}
        confirmLabel="Change set"
        busy={busy}
        onConfirm={() => void save()}
        onClose={() => setConfirm(false)}
        testId="partner-set-confirm"
      />
    </div>
  );
}
