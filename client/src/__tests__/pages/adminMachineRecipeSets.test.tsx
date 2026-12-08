import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const api = vi.hoisted(() => ({
  fetchMaterials: vi.fn(),
  fetchMaterialSets: vi.fn(),
  fetchSetMaterials: vi.fn(),
  uploadGoodsPicture: vi.fn(),
}));
vi.mock("@/lib/adminMachineApi", () => api);

import { goodSchema, materialSchema, materialSetsSchema, availableGoodsSchema } from "@shared/admin/machinesSchema";
import { GoodEditor, validateGood } from "@/pages/admin/machines/GoodEditor";
import { recipeSetOf } from "@/pages/admin/machines/calibration";

const material = (over: Record<string, unknown> = {}) =>
  materialSchema.parse({
    materialId: "p2",
    no: "2",
    name: "Powder 2",
    position: "2",
    rawType: "powder",
    unit: "g",
    capacity: 2000,
    warnCapacity: 200,
    expendRate: 1,
    gramsPerUnit: 0.5,
    enabled: true,
    version: 1,
    updatedAt: null,
    updatedBy: null,
    ...over,
  });

const sets = materialSetsSchema.parse({
  items: [
    { setId: "global", name: "Global", isGlobal: true, version: 1 },
    { setId: "acme", name: "Acme blend", version: 2 },
  ],
});

const baseGood = {
  goodsId: "g1",
  no: "S1",
  name: "Shake",
  nameEn: "",
  spec: "",
  priceInr: 149,
  sort: 1,
  modelId: "1",
  image: { url: "https://cdn.example/g.png", path: "g.png", fileName: "g.png", md5: "x" },
  recipe: [{ materialId: "p2", qty: 98, grams: 40, waterQty: 0, waterType: 1, kqty: 0 }],
  machinesListed: 1,
  version: 1,
  createdAt: null,
  createdBy: null,
  updatedAt: null,
  updatedBy: null,
};
const models = [{ id: "1", name: "GS805", protocol: "2_000", versions: "1.0" }];

beforeEach(() => {
  vi.clearAllMocks();
  api.fetchMaterials.mockResolvedValue({ ok: true, data: { items: [material({ gramsPerUnit: 0.5 })] } });
  api.fetchSetMaterials.mockResolvedValue({ ok: true, data: { items: [material({ name: "Acme whey", gramsPerUnit: 0.41 })] } });
  api.fetchMaterialSets.mockResolvedValue({ ok: true, data: sets });
});

describe("recipeSetOf", () => {
  it("names a set other than the shared one, and nothing for global or an older backend", () => {
    expect(recipeSetOf(goodSchema.parse({ ...baseGood, materialSet: { setId: "acme", name: "Acme blend" } }))).toEqual({ setId: "acme", name: "Acme blend" });
    expect(recipeSetOf(goodSchema.parse({ ...baseGood, materialSet: { setId: "global", name: "Global", isGlobal: true } }))).toBeNull();
    expect(recipeSetOf(goodSchema.parse(baseGood))).toBeNull();
  });
});

describe("validateGood with a material set", () => {
  const values = { no: "S1", name: "Shake", nameEn: "", spec: "", price: "149", sort: "0", modelId: "1" };
  const line = { key: 1, materialId: "p2", amount: "40", waterType: "1" as const };
  const run = (materials: ReturnType<typeof material>[], setId?: string | null) =>
    validateGood(values, [line], "https://cdn.example/g.png", materials, undefined, null, false, [], setId);

  it("sends the set, and converts with that set's calibration", () => {
    const { input } = run([material({ gramsPerUnit: 0.41 })], "acme");
    expect(input?.materialSetId).toBe("acme");
    expect(input?.recipe[0]).toMatchObject({ qty: 98, grams: 40 });
  });

  it("sends null for the shared set and nothing at all for a backend without sets", () => {
    expect(run([material()], null).input).toHaveProperty("materialSetId", null);
    expect(run([material()], undefined).input).not.toHaveProperty("materialSetId");
  });

  it("refuses a powder that is not calibrated in the chosen set", () => {
    const { errors, input } = run([material({ gramsPerUnit: null })], "acme");
    expect(input).toBeNull();
    expect(errors["recipe.0.qty"]).toMatch(/Calibrate Powder 2 in this set first/);
  });

  it("still lets the shared set keep board units for an uncalibrated powder", () => {
    expect(run([material({ gramsPerUnit: null })], null).input?.recipe[0]).toMatchObject({ qty: 40 });
  });
});

describe("the recipe editor with material sets", () => {
  it("offers no set against a backend without sets", async () => {
    api.fetchMaterialSets.mockResolvedValue({ ok: false, error: { code: "not_found", message: "Not found" }, issues: [] });
    render(<GoodEditor good={goodSchema.parse(baseGood)} models={models} onSubmit={vi.fn()} />);
    await screen.findByTestId("recipe-line-0");
    expect(screen.queryByTestId("input-materialSetId")).not.toBeInTheDocument();
    expect(screen.queryByTestId("recipe-set")).not.toBeInTheDocument();
  });

  it("starts a new recipe on the partner's own set when the list has no global entry", async () => {
    api.fetchMaterialSets.mockResolvedValue({
      ok: true,
      data: materialSetsSchema.parse({ items: [{ setId: "acme", name: "Acme blend", version: 2 }] }),
    });
    render(<GoodEditor good={null} models={models} onSubmit={vi.fn()} />);
    await waitFor(() => expect(api.fetchSetMaterials).toHaveBeenCalledWith("acme"));
    expect(screen.getByTestId("input-materialSetId")).toHaveValue("acme");
    expect(screen.getByTestId("recipe-set")).toHaveTextContent("Acme blend");
  });

  it("labels every powder in grams on a set's recipe, calibrated or not", async () => {
    api.fetchMaterialSets.mockResolvedValue({
      ok: true,
      data: materialSetsSchema.parse({ items: [{ setId: "acme", name: "Acme blend", version: 2 }] }),
    });
    api.fetchSetMaterials.mockResolvedValue({ ok: true, data: { items: [material({ name: "Acme whey", gramsPerUnit: null })] } });
    render(<GoodEditor good={null} models={models} onSubmit={vi.fn()} />);
    await screen.findByRole("option", { name: /Acme whey/ });
    await userEvent.setup().selectOptions(screen.getByTestId("input-recipe-0-material"), "p2");
    expect(await screen.findByText("Powder (g)")).toBeInTheDocument();
    expect(screen.queryByText("Powder (board units)")).not.toBeInTheDocument();
  });

  it("lists the partner's own set's materials, never the global ones, for a list with no global entry", async () => {
    api.fetchMaterialSets.mockResolvedValue({
      ok: true,
      data: materialSetsSchema.parse({ items: [{ setId: "acme", name: "Acme blend", version: 2 }] }),
    });
    render(<GoodEditor good={null} models={models} onSubmit={vi.fn()} />);
    expect(await screen.findByRole("option", { name: /Acme whey/ })).toBeInTheDocument();
    expect(api.fetchMaterials).not.toHaveBeenCalled();
    expect(screen.queryByRole("option", { name: /Powder 2/ })).not.toBeInTheDocument();
  });

  it("shows which set a recipe uses, loads that set's materials, and re-converts when it changes", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue({ ok: true, data: { good: goodSchema.parse(baseGood) } });
    render(<GoodEditor good={goodSchema.parse({ ...baseGood, materialSet: { setId: "acme", name: "Acme blend" } })} models={models} onSubmit={onSubmit} />);

    await waitFor(() => expect(api.fetchSetMaterials).toHaveBeenCalledWith("acme"));
    expect(await screen.findByTestId("recipe-set")).toHaveTextContent("Acme blend");
    expect(screen.getByTestId("input-materialSetId")).toHaveValue("acme");
    expect(await screen.findByRole("option", { name: /Acme whey/ })).toBeInTheDocument();

    await user.selectOptions(screen.getByTestId("input-materialSetId"), "");
    expect(api.fetchMaterials).toHaveBeenCalled();
    expect(screen.getByTestId("recipe-set")).toHaveTextContent("Global (shared)");
    expect(await screen.findByRole("option", { name: /Powder 2/ })).toBeInTheDocument();

    await user.click(screen.getByTestId("button-save-good"));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.calls[0]![0]).toMatchObject({ materialSetId: null });
    expect(onSubmit.mock.calls[0]![0].recipe[0]).toMatchObject({ qty: 80, grams: 40 });
  });
});

describe("the add goods picker answer", () => {
  it("carries how many recipes were hidden because of the machine's set", () => {
    expect(availableGoodsSchema.parse({ items: [] }).hiddenBecauseOfSet).toBe(0);
    expect(availableGoodsSchema.parse({ items: [], hiddenBecauseOfSet: 3 }).hiddenBecauseOfSet).toBe(3);
  });
});
