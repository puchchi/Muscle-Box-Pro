import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockFetchMaterials } = vi.hoisted(() => ({ mockFetchMaterials: vi.fn() }));
vi.mock("@/lib/adminMachineApi", () => ({
  fetchMaterials: mockFetchMaterials,
  fetchMaterialSets: vi.fn(async () => ({ ok: false, error: { code: "not_found", message: "Not found" }, issues: [] })),
  fetchSetMaterials: vi.fn(),
  uploadGoodsPicture: vi.fn(),
}));

import { goodSchema, materialSchema, type Material } from "@shared/admin/machinesSchema";
import { GoodEditor, validateGood } from "@/pages/admin/machines/GoodEditor";
import { validateMaterial } from "@/pages/admin/AdminMachineMaterials";
import { CalibrationTests, emptyTests } from "@/pages/admin/machines/CalibrationTest";
import {
  backendKnowsGrams,
  calibrationFromTests,
  gramsFromUnits,
  gramsPerUnitOf,
  unitsFromGrams,
} from "@/pages/admin/machines/calibration";

const wireMaterial = (over: Record<string, unknown> = {}) => ({
  materialId: "p2",
  no: "2",
  name: "Powder 2",
  position: "2",
  rawType: "powder",
  unit: "g",
  capacity: 2000,
  warnCapacity: 200,
  expendRate: 5,
  enabled: true,
  version: 1,
  updatedAt: null,
  updatedBy: null,
  ...over,
});

const material = (over: Record<string, unknown> = {}): Material => materialSchema.parse(wireMaterial(over));

const water = material({ materialId: "w", name: "Water", rawType: "water", position: "1", gramsPerUnit: null });

describe("calibration", () => {
  it("turns grams into machine units and back", () => {
    expect(unitsFromGrams(40, 40 / 75)).toBe(75);
    expect(gramsFromUnits(75, 40 / 75)).toBe(40);
  });

  it("never rounds a real amount down to nothing", () => {
    expect(unitsFromGrams(0.1, 1)).toBe(1);
  });

  it("works the calibration out from three weighed tests", () => {
    const result = calibrationFromTests([
      { units: 20, grams: 8 },
      { units: 20, grams: 8.4 },
      { units: 20, grams: 8.2 },
    ]);
    expect(result?.gramsPerUnit).toBe(0.41);
    expect(unitsFromGrams(40, result!.gramsPerUnit)).toBe(98);
  });

  it("refuses too few tests, too many, or nonsense", () => {
    const test = { units: 20, grams: 8 };
    expect(calibrationFromTests([test, test])).toBeNull();
    expect(calibrationFromTests(Array(6).fill(test))).toBeNull();
    expect(calibrationFromTests([test, test, { units: 0, grams: 8 }])).toBeNull();
    expect(calibrationFromTests([test, test, { units: 1, grams: -1 }])).toBeNull();
    expect(calibrationFromTests(Array(3).fill({ units: 1, grams: 5000 }))).toBeNull();
  });

  it("reports how far the tests disagree and which one is odd", () => {
    const result = calibrationFromTests([
      { units: 20, grams: 8 },
      { units: 20, grams: 8.2 },
      { units: 20, grams: 10 },
    ]);
    expect(result?.spreadPct).toBeGreaterThan(10);
    expect(result?.oddOne).toBe(2);
    const steady = calibrationFromTests([
      { units: 20, grams: 8 },
      { units: 20, grams: 8.4 },
      { units: 20, grams: 8.2 },
    ]);
    expect(steady?.spreadPct).toBeLessThan(10);
  });

  it("reads a missing constant as an older backend and a null one as not measured yet", () => {
    expect(backendKnowsGrams([material()])).toBe(false);
    expect(backendKnowsGrams([material({ gramsPerUnit: null })])).toBe(true);
    expect(gramsPerUnitOf(material({ gramsPerUnit: null }))).toBeNull();
    expect(gramsPerUnitOf(material({ gramsPerUnit: 0.5 }))).toBe(0.5);
  });
});

describe("the calibration rows", () => {
  const Harness = ({ saved = null }: { saved?: { gramsPerUnit: number; calibratedAt: string | null; calibratedBy: string | null } | null }) => {
    const [rows, setRows] = useState(emptyTests());
    return <CalibrationTests rows={rows} onChange={setRows} saved={saved} />;
  };

  it("shows the saved calibration until something is typed, then the new one", async () => {
    const user = userEvent.setup();
    render(<Harness saved={{ gramsPerUnit: 0.5, calibratedAt: null, calibratedBy: "a@b.c" }} />);
    expect(screen.getByTestId("calibration-saved")).toHaveTextContent("0.5 g per unit");
    await user.type(screen.getByTestId("input-test-0-units"), "20");
    expect(screen.getByTestId("calibration-incomplete")).toBeInTheDocument();
    for (const [i, grams] of [8, 8.4, 8.2].entries()) {
      if (i > 0) await user.type(screen.getByTestId(`input-test-${i}-units`), "20");
      await user.type(screen.getByTestId(`input-test-${i}-grams`), String(grams));
    }
    expect(screen.getByTestId("calibration-result")).toHaveTextContent("0.41 g per unit");
    expect(screen.queryByTestId("calibration-spread")).not.toBeInTheDocument();
  });

  it("warns when one test is far from the others, and allows up to five rows", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    for (const [i, grams] of [8, 8.2, 12].entries()) {
      await user.type(screen.getByTestId(`input-test-${i}-units`), "20");
      await user.type(screen.getByTestId(`input-test-${i}-grams`), String(grams));
    }
    expect(screen.getByTestId("calibration-spread")).toHaveTextContent("Test 3");
    await user.click(screen.getByTestId("button-add-test"));
    await user.click(screen.getByTestId("button-add-test"));
    expect(screen.queryByTestId("button-add-test")).not.toBeInTheDocument();
    expect(screen.getByTestId("input-test-4-grams")).toBeInTheDocument();
  });
});

describe("validateMaterial with calibration", () => {
  const tests = [
    { units: "20", grams: "8" },
    { units: "20", grams: "8.4" },
    { units: "20", grams: "8.2" },
  ];
  const values = {
    name: "Whey",
    position: "3",
    rawType: "powder",
    unit: "g",
    capacity: "2000",
    warnCapacity: "200",
    expendRate: "5",
    tests,
    enabled: true,
  };

  it("sends the tests, never the constant, and keeps sending the consume rate the backend requires", () => {
    expect(validateMaterial(values, true).input).toEqual({
      name: "Whey",
      position: "3",
      unit: "g",
      capacity: 2000,
      warnCapacity: 200,
      expendRate: 5,
      calibration: { tests: [{ units: 20, grams: 8 }, { units: 20, grams: 8.4 }, { units: 20, grams: 8.2 }] },
      enabled: true,
    });
  });

  it("wants three tests for a powder that has none, but not for water", () => {
    const empty = [{ units: "", grams: "" }, { units: "", grams: "" }, { units: "", grams: "" }];
    expect(validateMaterial({ ...values, tests: empty }, true).errors.calibration).toMatch(/Required/);
    const asWater = validateMaterial({ ...values, rawType: "water", unit: "ml", tests: empty }, true);
    expect(asWater.errors.calibration).toBeUndefined();
    expect(asWater.input).not.toHaveProperty("calibration");
  });

  it("leaves an existing calibration alone when no tests are entered", () => {
    const empty = [{ units: "", grams: "" }, { units: "", grams: "" }, { units: "", grams: "" }];
    const kept = validateMaterial({ ...values, tests: empty }, true, true);
    expect(kept.errors.calibration).toBeUndefined();
    expect(kept.input).not.toHaveProperty("calibration");
  });

  it("refuses two tests, a half-filled test and nonsense", () => {
    expect(validateMaterial({ ...values, tests: tests.slice(0, 2) }, true).errors.calibration).toMatch(/3 tests/);
    expect(validateMaterial({ ...values, tests: [...tests.slice(0, 2), { units: "20", grams: "" }] }, true).errors.calibration).toMatch(/above 0/);
    expect(validateMaterial({ ...values, tests: tests.map(() => ({ units: "1", grams: "5000" })) }, true).errors.calibration).toMatch(/outside/);
  });

  it("never asks for the consume rate, and still sends one because the backend requires it", () => {
    expect(validateMaterial({ ...values, expendRate: "" }, true).errors).toEqual({});
    expect(validateMaterial({ ...values, expendRate: "" }, false).input?.expendRate).toBe(1);
  });
});

describe("validateGood with powder in grams", () => {
  const values = { no: "S1", name: "Shake", nameEn: "", spec: "", price: "149", sort: "0", modelId: "1" };
  const line = (materialId: string, amount: string) => ({ key: 1, materialId, amount, waterType: "1" as const });
  const check = (lines: ReturnType<typeof line>[], materials: Material[]) =>
    validateGood(values, lines, "https://cdn.example/g.png", materials);

  it("sends the grams and the units they come to for a powder with a constant", () => {
    const calibrated = material({ gramsPerUnit: 40 / 75 });
    const { input } = check([line("p2", "40")], [calibrated, water]);
    expect(input?.recipe[0]).toMatchObject({ materialId: "p2", qty: 75, grams: 40 });
  });

  it("sends the amount as typed, in board units, for a powder without one", () => {
    const { input } = check([line("p2", "75")], [material({ gramsPerUnit: null }), water]);
    expect(input?.recipe[0]).toMatchObject({ qty: 75 });
    expect(input?.recipe[0]).not.toHaveProperty("grams");
  });

  it("leaves water in board units", () => {
    const { input } = check([line("w", "120")], [material({ gramsPerUnit: 0.5 }), water]);
    expect(input?.recipe[0]).toMatchObject({ waterQty: 120, qty: 0 });
    expect(input?.recipe[0]).not.toHaveProperty("grams");
  });
});

describe("the recipe editor", () => {
  const good = goodSchema.parse({
    goodsId: "g1",
    no: "S1",
    name: "Shake",
    nameEn: "",
    spec: "",
    priceInr: 149,
    sort: 1,
    modelId: "1",
    image: { url: "https://cdn.example/g.png", path: "g.png", fileName: "g.png", md5: "x" },
    recipe: [{ materialId: "p2", qty: 75, waterQty: 0, waterType: 1, kqty: 0 }],
    machinesListed: 1,
    version: 1,
    createdAt: null,
    createdBy: null,
    updatedAt: null,
    updatedBy: null,
  });
  const models = [{ id: "1", name: "GS805", protocol: "2_000", versions: "1.0" }];

  beforeEach(() => vi.clearAllMocks());

  it("shows a saved powder amount in grams, and what it comes to on the machine", async () => {
    mockFetchMaterials.mockResolvedValue({ ok: true, data: { items: [material({ gramsPerUnit: 40 / 75 })] } });
    render(<GoodEditor good={good} models={models} onSubmit={vi.fn()} />);
    await waitFor(() => expect((document.getElementById("recipe-0-amount") as HTMLInputElement).value).toBe("40"));
    expect(screen.getByText("Powder (g)")).toBeInTheDocument();
    expect(screen.getByTestId("recipe-0-units")).toHaveTextContent("= 75 units on the machine");
  });

  it("keeps the stored grams when the library has them, rather than working them back from units", async () => {
    const withGrams = goodSchema.parse({ ...good, recipe: [{ materialId: "p2", qty: 75, grams: 40.2, waterQty: 0, waterType: 1, kqty: 0 }] });
    mockFetchMaterials.mockResolvedValue({ ok: true, data: { items: [material({ gramsPerUnit: 40 / 75 })] } });
    render(<GoodEditor good={withGrams} models={models} onSubmit={vi.fn()} />);
    await waitFor(() => expect((document.getElementById("recipe-0-amount") as HTMLInputElement).value).toBe("40.2"));
  });

  it("stays in board units when a powder has no constant yet", async () => {
    mockFetchMaterials.mockResolvedValue({ ok: true, data: { items: [material({ gramsPerUnit: null })] } });
    render(<GoodEditor good={good} models={models} onSubmit={vi.fn()} />);
    await waitFor(() => expect(mockFetchMaterials).toHaveBeenCalled());
    expect(screen.queryByTestId("recipe-0-uncalibrated")).not.toBeInTheDocument();
    expect((document.getElementById("recipe-0-amount") as HTMLInputElement).value).toBe("75");
  });

  it("looks exactly as before when the backend does not know grams", async () => {
    mockFetchMaterials.mockResolvedValue({ ok: true, data: { items: [material()] } });
    render(<GoodEditor good={good} models={models} onSubmit={vi.fn()} />);
    await waitFor(() => expect(mockFetchMaterials).toHaveBeenCalled());
    expect(screen.queryByTestId("recipe-0-uncalibrated")).not.toBeInTheDocument();
    expect(screen.getByText("Amount (board units)")).toBeInTheDocument();
  });

  it("saves the typed grams together with the units they come to", async () => {
    mockFetchMaterials.mockResolvedValue({ ok: true, data: { items: [material({ gramsPerUnit: 40 / 75 })] } });
    const onSubmit = vi.fn(async () => ({ ok: true as const, data: { good } }));
    const user = userEvent.setup();
    render(<GoodEditor good={good} models={models} onSubmit={onSubmit} />);
    await waitFor(() => expect((document.getElementById("recipe-0-amount") as HTMLInputElement).value).toBe("40"));
    const amount = document.getElementById("recipe-0-amount") as HTMLInputElement;
    await user.clear(amount);
    await user.type(amount, "30");
    await user.click(screen.getByTestId("button-save-good"));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect((onSubmit.mock.calls[0] as unknown[])[0]).toMatchObject({ recipe: [{ materialId: "p2", qty: 56, grams: 30 }] });
  });
});
