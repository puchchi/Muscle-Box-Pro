import type { Material } from "@shared/admin/machinesSchema";

export const MIN_GRAMS_PER_UNIT = 0.0001;
export const MAX_GRAMS_PER_UNIT = 1000;

export const needsConstant = (rawType: string): boolean => /powder|sugar/i.test(rawType);

export const gramsPerUnitOf = (material: Pick<Material, "gramsPerUnit"> | undefined): number | null =>
  typeof material?.gramsPerUnit === "number" && material.gramsPerUnit > 0 ? material.gramsPerUnit : null;

// A backend that predates the constant leaves the key out altogether.
export const backendKnowsGrams = (materials: ReadonlyArray<Pick<Material, "gramsPerUnit">>): boolean =>
  materials.some((m) => m.gramsPerUnit !== undefined);

export const unitsFromGrams = (grams: number, gramsPerUnit: number): number => Math.max(1, Math.round(grams / gramsPerUnit));

export const gramsFromUnits = (units: number, gramsPerUnit: number): number => Math.round(units * gramsPerUnit * 10) / 10;

export function constantFromTest(units: number, grams: number): number | null {
  if (!Number.isFinite(units) || !Number.isFinite(grams) || units <= 0 || grams <= 0) return null;
  const constant = Math.round((grams / units) * 10000) / 10000;
  return constant >= MIN_GRAMS_PER_UNIT && constant <= MAX_GRAMS_PER_UNIT ? constant : null;
}

export const formatConstant = (value: number): string => String(Math.round(value * 10000) / 10000);
