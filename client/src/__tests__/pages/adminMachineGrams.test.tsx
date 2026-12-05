import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockFetchMaterials } = vi.hoisted(() => ({ mockFetchMaterials: vi.fn() }));
vi.mock("@/lib/adminMachineApi", () => ({
  fetchMaterials: mockFetchMaterials,
  uploadGoodsPicture: vi.fn(),
}));

import { goodSchema, materialSchema, type Material } from "@shared/admin/machinesSchema";
import { GoodEditor, validateGood } from "@/pages/admin/machines/GoodEditor";
import { validateMaterial } from "@/pages/admin/AdminMachineMaterials";
import {
  backendKnowsGrams,
  constantFromTest,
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

  it("works the constant out from a weighed test, or refuses nonsense", () => {
    expect(constantFromTest(75, 40)).toBe(0.5333);
    expect(constantFromTest(0, 40)).toBeNull();
    expect(constantFromTest(75, -1)).toBeNull();
    expect(constantFromTest(1, 5000)).toBeNull();
  });

  it("reads a missing constant as an older backend and a null one as not measured yet", () => {
    expect(backendKnowsGrams([material()])).toBe(false);
    expect(backendKnowsGrams([material({ gramsPerUnit: null })])).toBe(true);
    expect(gramsPerUnitOf(material({ gramsPerUnit: null }))).toBeNull();
    expect(gramsPerUnitOf(material({ gramsPerUnit: 0.5 }))).toBe(0.5);
  });
});

describe("validateMaterial with grams per unit", () => {
  const values = {
    name: "Whey",
    position: "3",
    rawType: "powder",
    unit: "g",
    capacity: "2000",
    warnCapacity: "200",
    expendRate: "5",
    gramsPerUnit: "0.5333",
    enabled: true,
  };

  it("sends the constant and still sends the consume rate the backend requires", () => {
    expect(validateMaterial(values, true).input).toEqual({
      name: "Whey",
      position: "3",
      unit: "g",
      capacity: 2000,
      warnCapacity: 200,
      expendRate: 5,
      gramsPerUnit: 0.5333,
      enabled: true,
    });
  });

  it("wants a constant for a powder, but not for water", () => {
    expect(validateMaterial({ ...values, gramsPerUnit: "" }, true).errors.gramsPerUnit).toMatch(/Required/);
    const asWater = validateMaterial({ ...values, rawType: "water", unit: "ml", gramsPerUnit: "" }, true);
    expect(asWater.errors.gramsPerUnit).toBeUndefined();
    expect(asWater.input).toMatchObject({ gramsPerUnit: null });
  });

  it("keeps a constant within a sensible range", () => {
    expect(validateMaterial({ ...values, gramsPerUnit: "0" }, true).errors.gramsPerUnit).toBeDefined();
    expect(validateMaterial({ ...values, gramsPerUnit: "5000" }, true).errors.gramsPerUnit).toBeDefined();
  });

  it("does not ask for the consume rate once grams per unit replaces it", () => {
    expect(validateMaterial({ ...values, expendRate: "" }, true).errors.expendRate).toBeUndefined();
    expect(validateMaterial({ ...values, expendRate: "" }, false).errors.expendRate).toBeDefined();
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

  it("stays in board units and says why when a powder has no constant yet", async () => {
    mockFetchMaterials.mockResolvedValue({ ok: true, data: { items: [material({ gramsPerUnit: null })] } });
    render(<GoodEditor good={good} models={models} onSubmit={vi.fn()} />);
    expect(await screen.findByTestId("recipe-0-uncalibrated")).toHaveTextContent("Set grams per unit on Materials");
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
