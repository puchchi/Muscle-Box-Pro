"use client";

import { useCallback, useEffect, useState } from "react";
import { ConsoleLink } from "./machines/ConsoleLink";
import { fetchGood, fetchMaterials, fetchModels, fetchSetMaterials, updateGood } from "@/lib/adminMachineApi";
import type { Good, MachineModel, Material } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { ActivityLinks } from "./machines/ActivityLinks";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { GoodEditor } from "./machines/GoodEditor";
import { Card, Field, Fields } from "./AdminUi";
import { recipeSetOf } from "./machines/calibration";
import { formatIstStamp, formatRupees, GoodsPicture, MachinesHeader, problemOf, ProblemPanel, type Problem } from "./machines/MachinesUi";

export default function AdminMachineGoodEdit({ goodsId }: { goodsId: string }) {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <EditGood session={guard.session} goodsId={goodsId} />;
}

function EditGood({ session, goodsId }: { session: MachineViewer; goodsId: string }) {
  const [good, setGood] = useState<Good | null>(null);
  const [models, setModels] = useState<MachineModel[] | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [formKey, setFormKey] = useState(0);

  const [modelsProblem, setModelsProblem] = useState<Problem | null>(null);
  const canEdit = session.can.has("goodsLibrary.edit");

  const loadModels = useCallback(async () => {
    const result = await fetchModels();
    setModelsProblem(problemOf(result));
    setModels(result.ok ? result.data.items : []);
  }, []);

  const load = useCallback(async () => {
    const result = await fetchGood(goodsId);
    if (!result.ok) {
      setProblem(problemOf(result));
      return;
    }
    setProblem(null);
    setGood(result.data.good);
    setFormKey((k) => k + 1);
  }, [goodsId]);

  useEffect(() => {
    void load();
    if (canEdit) void loadModels();
  }, [load, loadModels, canEdit]);

  return (
    <MachinesShell session={session} section="goods" needs="goodsLibrary.view">
      <MachinesHeader
        title={good ? good.name : "Drink"}
        action={good && <ActivityLinks orders={{ drink: good.name }} report={{ report: "sales", drink: good.name }} />}
        subtitle={
          <span className="flex flex-wrap items-center gap-2">
            <ConsoleLink href="/goods" className="text-primary hover:underline">
              Drinks
            </ConsoleLink>
            {good && (
              <span className="text-xs">
                Listed on {good.machinesListed} machine{good.machinesListed === 1 ? "" : "s"}. Last edited{" "}
                {formatIstStamp(good.updatedAt)}
                {good.updatedBy ? ` by ${good.updatedBy}` : ""}.
              </span>
            )}
          </span>
        }
      />
      <ProblemPanel problem={problem} testId="good-load-error" onRetry={good ? undefined : () => void load()} />
      <ProblemPanel problem={modelsProblem} testId="good-models-error" onRetry={() => void loadModels()} />
      {good && !canEdit && <GoodReadOnly good={good} />}
      {good && canEdit && models && (
        <GoodEditor
          key={formKey}
          good={good}
          models={models.some((m) => m.id === good.modelId) ? models : [...models, { id: good.modelId, name: good.modelId, protocol: "", versions: "" }]}
          onReload={load}
          onSubmit={async ({ modelId: _modelId, ...input }) => {
            const result = await updateGood(good.goodsId, input, good.version);
            if (result.ok) setGood(result.data.good);
            return result;
          }}
        />
      )}
    </MachinesShell>
  );
}

function GoodReadOnly({ good }: { good: Good }) {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [materialsProblem, setMaterialsProblem] = useState<Problem | null>(null);
  const setId = recipeSetOf(good)?.setId;

  const loadMaterials = useCallback(async () => {
    const result = await (setId ? fetchSetMaterials(setId) : fetchMaterials(good.modelId));
    setMaterialsProblem(problemOf(result));
    if (result.ok) setMaterials(result.data.items);
  }, [setId, good.modelId]);

  useEffect(() => {
    void loadMaterials();
  }, [loadMaterials]);

  return (
    <div className="space-y-5" data-testid="good-readonly">
      <p className="text-sm text-muted-foreground">You can view drinks but not change them.</p>
      <Card title="Drink details" testId="card-good-summary">
        <Fields>
          <Field label="Picture" value={<GoodsPicture url={good.image?.url} alt="Drink picture" size={96} />} />
          <Field label="Drink number" value={good.no} mono />
          <Field label="Name" value={good.name} />
          <Field label="English name" value={good.nameEn} />
          <Field label="Specification" value={good.spec} />
          <Field label="Price" value={formatRupees(good.priceInr)} />
          <Field label="Coming soon" value={good.comingSoon ? "Yes" : "No"} />
        </Fields>
      </Card>
      <ProblemPanel
        problem={materialsProblem && { ...materialsProblem, message: `Ingredient names didn't load, so IDs are shown. ${materialsProblem.message}` }}
        testId="good-materials-error"
        onRetry={() => void loadMaterials()}
      />
      <Card title="Recipe" testId="card-recipe-summary">
        <Fields>
          {good.recipe.map((line, i) => (
            <Field
              key={`${line.materialId}-${i}`}
              label={materials.find((m) => m.materialId === line.materialId)?.name ?? line.materialId}
              value={
                line.waterQty
                  ? `${line.waterQty} ml ${line.waterType === 2 ? "cold" : "hot"} water`
                  : line.kqty
                    ? `${line.kqty} ice`
                    : line.grams
                      ? `${line.grams} g`
                      : `${line.qty} board units`
              }
            />
          ))}
        </Fields>
      </Card>
    </div>
  );
}
