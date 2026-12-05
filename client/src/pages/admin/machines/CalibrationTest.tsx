"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FormRow, TextInput } from "./formBits";
import { constantFromTest, formatConstant } from "./calibration";

export function CalibrationTest({ onUse }: { onUse: (constant: string) => void }) {
  const [test, setTest] = useState({ units: "", grams: "" });
  const constant = constantFromTest(Number(test.units), Number(test.grams));
  return (
    <div className="rounded-xl border border-border bg-secondary/30 p-4" data-testid="calibration-test">
      <p className="mb-3 text-sm font-semibold text-foreground">Work it out from a test</p>
      <p className="mb-3 text-xs text-muted-foreground">
        Make a drink with a known amount in the recipe (in units), weigh the powder the machine gave, and enter both.
      </p>
      <div className="flex flex-wrap items-end gap-3">
        <FormRow label="Units sent" htmlFor="test-units">
          <TextInput id="test-units" value={test.units} onChange={(units) => setTest((t) => ({ ...t, units }))} inputMode="decimal" />
        </FormRow>
        <FormRow label="Grams weighed" htmlFor="test-grams">
          <TextInput id="test-grams" value={test.grams} onChange={(grams) => setTest((t) => ({ ...t, grams }))} inputMode="decimal" />
        </FormRow>
        <Button
          type="button"
          variant="outline"
          disabled={constant === null}
          onClick={() => constant !== null && onUse(formatConstant(constant))}
          className="rounded-xl cursor-pointer"
          data-testid="button-use-test"
        >
          Use this
        </Button>
      </div>
    </div>
  );
}
