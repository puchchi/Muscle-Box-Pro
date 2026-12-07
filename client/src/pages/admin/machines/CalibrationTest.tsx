"use client";

import { Button } from "@/components/ui/button";
import { FormRow, TextInput } from "./formBits";
import {
  CALIBRATION_MAX_TESTS,
  CALIBRATION_MIN_TESTS,
  CALIBRATION_SPREAD_WARN_PCT,
  calibrationFromTests,
  formatConstant,
} from "./calibration";

export type TestRow = { units: string; grams: string };

export const emptyTests = (): TestRow[] => Array.from({ length: CALIBRATION_MIN_TESTS }, () => ({ units: "", grams: "" }));

export const filledTests = (rows: ReadonlyArray<TestRow>): TestRow[] => rows.filter((r) => r.units.trim() !== "" || r.grams.trim() !== "");

export const testsOf = (rows: ReadonlyArray<TestRow>) => filledTests(rows).map((r) => ({ units: Number(r.units), grams: Number(r.grams) }));

export function CalibrationTests({
  rows,
  onChange,
  saved,
  error,
}: {
  rows: TestRow[];
  onChange: (rows: TestRow[]) => void;
  saved: { gramsPerUnit: number; calibratedAt: string | null; calibratedBy: string | null } | null;
  error?: string;
}) {
  const result = calibrationFromTests(testsOf(rows));
  const touched = filledTests(rows).length > 0;
  const set = (index: number, key: keyof TestRow) => (value: string) =>
    onChange(rows.map((row, i) => (i === index ? { ...row, [key]: value } : row)));
  return (
    <div className="rounded-xl border border-border bg-secondary/30 p-4" data-testid="calibration-tests">
      <p className="text-sm font-semibold text-foreground">Calibration</p>
      <p className="mb-3 mt-1 text-xs text-muted-foreground">
        Dispense a known amount {CALIBRATION_MIN_TESTS} times, weigh what comes out, and enter each result. The calibration is worked out from them.
      </p>
      <div className="grid gap-3">
        {rows.map((row, i) => (
          <div key={i} className="flex flex-wrap items-end gap-3">
            <span className="w-14 pb-2 text-xs font-semibold text-muted-foreground">Test {i + 1}</span>
            <FormRow label="Units sent" htmlFor={`test-${i}-units`}>
              <TextInput id={`test-${i}-units`} value={row.units} onChange={set(i, "units")} inputMode="decimal" placeholder="20" />
            </FormRow>
            <FormRow label="Grams weighed" htmlFor={`test-${i}-grams`}>
              <TextInput id={`test-${i}-grams`} value={row.grams} onChange={set(i, "grams")} inputMode="decimal" placeholder="8" />
            </FormRow>
          </div>
        ))}
      </div>
      {rows.length < CALIBRATION_MAX_TESTS && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onChange([...rows, { units: "", grams: "" }])}
          className="mt-2 rounded-lg cursor-pointer"
          data-testid="button-add-test"
        >
          Add a test
        </Button>
      )}
      <div className="mt-3 border-t border-border pt-3 text-sm" aria-live="polite">
        {result ? (
          <>
            <p className="font-semibold text-foreground" data-testid="calibration-result">
              Calibration: {formatConstant(result.gramsPerUnit)} g per unit
            </p>
            {result.spreadPct > CALIBRATION_SPREAD_WARN_PCT && (
              <p className="mt-1 text-xs text-amber-200" data-testid="calibration-spread">
                The tests differ by {result.spreadPct}%. Test {result.oddOne + 1} is furthest from the rest; weigh it again.
              </p>
            )}
          </>
        ) : touched ? (
          <p className="text-xs text-muted-foreground" data-testid="calibration-incomplete">
            Enter units and grams for at least {CALIBRATION_MIN_TESTS} tests to see the calibration.
          </p>
        ) : saved ? (
          <p className="text-foreground" data-testid="calibration-saved">
            Calibration: <span className="font-semibold">{formatConstant(saved.gramsPerUnit)} g per unit</span>
            {saved.calibratedAt && <span className="text-xs text-muted-foreground"> · {saved.calibratedAt}</span>}
            {saved.calibratedBy && <span className="text-xs text-muted-foreground"> · {saved.calibratedBy}</span>}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">Not calibrated yet.</p>
        )}
        {error && (
          <p className="mt-1 text-xs text-rose-300" role="alert" data-testid="error-calibration">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
