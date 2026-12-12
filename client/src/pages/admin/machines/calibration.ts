import type { Good, Material } from "@shared/admin/machinesSchema";

export const MIN_GRAMS_PER_UNIT = 0.0001;
export const MAX_GRAMS_PER_UNIT = 1000;

export const needsConstant = (rawType: string): boolean => /powder|sugar/i.test(rawType);

// A recipe built on a set other than the shared one; null for the shared set or a backend without sets.
export const recipeSetOf = (good: Pick<Good, "materialSet"> | null | undefined): { setId: string; name: string } | null =>
  good?.materialSet && !good.materialSet.isGlobal ? { setId: good.materialSet.setId, name: good.materialSet.name } : null;

export const gramsPerUnitOf = (material: Pick<Material, "gramsPerUnit"> | undefined): number | null =>
  typeof material?.gramsPerUnit === "number" && material.gramsPerUnit > 0 ? material.gramsPerUnit : null;

// A backend that predates the constant leaves the key out altogether.
export const backendKnowsGrams = (materials: ReadonlyArray<Pick<Material, "gramsPerUnit">>): boolean =>
  materials.some((m) => m.gramsPerUnit !== undefined);

export const unitsFromGrams = (grams: number, gramsPerUnit: number): number => Math.max(1, Math.round(grams / gramsPerUnit));

export const gramsFromUnits = (units: number, gramsPerUnit: number): number => Math.round(units * gramsPerUnit * 10) / 10;

export const CALIBRATION_MIN_TESTS = 3;
export const CALIBRATION_MAX_TESTS = 5;
export const CALIBRATION_SPREAD_WARN_PCT = 10;

export type CalibrationTest = { units: number; grams: number };

const validTest = (t: CalibrationTest): boolean =>
  Number.isFinite(t.units) && Number.isFinite(t.grams) && t.units > 0 && t.grams > 0 && t.units <= 100000 && t.grams <= 100000;

// The backend computes the same thing from the same tests; this is only the preview.
export function calibrationFromTests(tests: ReadonlyArray<CalibrationTest>): { gramsPerUnit: number; spreadPct: number; oddOne: number } | null {
  if (tests.length < CALIBRATION_MIN_TESTS || tests.length > CALIBRATION_MAX_TESTS || !tests.every(validTest)) return null;
  const units = tests.reduce((sum, t) => sum + t.units, 0);
  const grams = tests.reduce((sum, t) => sum + t.grams, 0);
  const gramsPerUnit = Math.round((grams / units) * 10000) / 10000;
  if (gramsPerUnit < MIN_GRAMS_PER_UNIT || gramsPerUnit > MAX_GRAMS_PER_UNIT) return null;
  const ratios = tests.map((t) => t.grams / t.units);
  const mean = ratios.reduce((a, b) => a + b, 0) / ratios.length;
  const spreadPct = Math.round(((Math.max(...ratios) - Math.min(...ratios)) / mean) * 1000) / 10;
  const oddOne = ratios.reduce((far, r, i) => (Math.abs(r - mean) > Math.abs(ratios[far]! - mean) ? i : far), 0);
  return { gramsPerUnit, spreadPct, oddOne };
}

export const formatConstant = (value: number): string => String(Math.round(value * 10000) / 10000);
