import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const api = vi.hoisted(() => ({ fetchPartnerFeatureCatalog: vi.fn(), setPartnerFeatures: vi.fn() }));
vi.mock("@/lib/partnersApi", () => api);

import { PartnerFeaturesTab, featuresToSend, sameFeatures } from "@/pages/admin/partners/PartnerFeaturesTab";
import { tabsFor } from "@/pages/admin/AdminPartnerDetail";
import { adminViewer, roleLabelOf, roleTitleOf, viewerSchema } from "@shared/admin/viewerSchema";
import { partner } from "@/test/partnerFixture";

const catalog = {
  ok: true,
  data: {
    items: [
      { key: "goods", label: "Goods", description: "Add, list and price goods on its machines.", grants: ["goodsLibrary.view", "machineGoods.add.edit"] },
      { key: "discounts", label: "Discounts", description: "Run discounts on its machines.", grants: ["discounts.view", "discounts.edit"] },
      { key: "ads", label: "Ads", description: "Show its own ads.", grants: [] },
    ],
  },
};

beforeEach(() => {
  vi.clearAllMocks();
  api.fetchPartnerFeatureCatalog.mockResolvedValue(catalog);
});

describe("the Features tab", () => {
  it("shows every feature off for a new partner, with what each unlocks", async () => {
    render(<PartnerFeaturesTab partner={partner()} onChanged={vi.fn()} />);
    await screen.findByTestId("partner-features-list");
    for (const key of ["goods", "discounts", "ads"]) expect(screen.getByTestId(`switch-${key}`)).toHaveAttribute("aria-checked", "false");
    expect(screen.getByTestId("button-save-features")).toBeDisabled();
    expect(screen.getByTestId("grants-goods")).toHaveTextContent("What it unlocks (2)");
    expect(screen.queryByTestId("grants-ads")).not.toBeInTheDocument();
  });

  it("saves the whole set with the version, in the catalog's order", async () => {
    const user = userEvent.setup();
    const onChanged = vi.fn();
    api.setPartnerFeatures.mockResolvedValue({ ok: true, data: { partner: partner({ features: ["goods", "discounts"], version: 3 }), inviteSent: false } });
    render(<PartnerFeaturesTab partner={partner({ version: 2 })} onChanged={onChanged} />);
    await screen.findByTestId("partner-features-list");
    await user.click(screen.getByTestId("switch-discounts"));
    await user.click(screen.getByTestId("switch-goods"));
    await user.click(screen.getByTestId("button-save-features"));
    await waitFor(() => expect(api.setPartnerFeatures).toHaveBeenCalledWith("p1", ["goods", "discounts"], 2));
    expect(await screen.findByTestId("partner-features-notice")).toHaveTextContent("next request");
    expect(onChanged).toHaveBeenCalled();
  });

  it("turns a feature off again and sends the empty set", async () => {
    const user = userEvent.setup();
    api.setPartnerFeatures.mockResolvedValue({ ok: true, data: { partner: partner(), inviteSent: false } });
    render(<PartnerFeaturesTab partner={partner({ features: ["ads"], version: 4 })} onChanged={vi.fn()} />);
    await screen.findByTestId("partner-features-list");
    expect(screen.getByTestId("switch-ads")).toHaveAttribute("aria-checked", "true");
    await user.click(screen.getByTestId("switch-ads"));
    await user.click(screen.getByTestId("button-save-features"));
    await waitFor(() => expect(api.setPartnerFeatures).toHaveBeenCalledWith("p1", [], 4));
  });

  it("shows the backend's refusal", async () => {
    const user = userEvent.setup();
    api.setPartnerFeatures.mockResolvedValue({ ok: false, error: { code: "validation", message: "Unknown feature." }, issues: [] });
    render(<PartnerFeaturesTab partner={partner()} onChanged={vi.fn()} />);
    await screen.findByTestId("partner-features-list");
    await user.click(screen.getByTestId("switch-goods"));
    await user.click(screen.getByTestId("button-save-features"));
    expect(await screen.findByTestId("partner-features-error")).toHaveTextContent("Unknown feature");
  });

  it("says why when the catalog cannot load", async () => {
    api.fetchPartnerFeatureCatalog.mockResolvedValue({ ok: false, error: { code: "network", message: "Not found" }, issues: [] });
    render(<PartnerFeaturesTab partner={partner()} onChanged={vi.fn()} />);
    expect(await screen.findByTestId("partner-features-error")).toHaveTextContent("Not found");
    expect(screen.getByTestId("button-save-features")).toBeDisabled();
  });
});

describe("feature rules", () => {
  it("compares sets without caring about order, and drops keys the catalog no longer has", () => {
    expect(sameFeatures(["a", "b"], ["b", "a"])).toBe(true);
    expect(sameFeatures(["a"], ["a", "b"])).toBe(false);
    expect(featuresToSend(new Set(["ads", "gone", "goods"]), catalog.data.items)).toEqual(["goods", "ads"]);
  });

  it("gives features to hosts and not to a franchise", () => {
    expect(tabsFor({ partnerType: "office" }).map((t) => t.id)).toContain("features");
    expect(tabsFor({ partnerType: "gym" }).map((t) => t.id)).toContain("features");
    expect(tabsFor({ partnerType: "franchise" }).map((t) => t.id)).not.toContain("features");
  });
});

describe("wording by partner type", () => {
  it("calls a partner by what it is, and everyone else by role", () => {
    const base = { name: "A", email: null, operatorId: null, franchiseId: null, partnerId: "p", partnerName: null, can: new Set<never>() };
    expect(roleLabelOf({ role: "partner", partnerType: "office" })).toBe("Office");
    expect(roleLabelOf({ role: "partner", partnerType: "wellness_center" })).toBe("Wellness center");
    expect(roleLabelOf({ role: "partner", partnerType: null })).toBe("Partner");
    expect(roleLabelOf({ role: "franchise", partnerType: null })).toBe("Franchise");
    expect(roleLabelOf(adminViewer("A", "a@x.in"))).toBe("MBP team");
    expect(roleTitleOf({ role: "partner", partnerType: "office" })).toBe("Office partner");
    expect(roleTitleOf({ role: "partner", partnerType: "wellness_center" })).toBe("Wellness center partner");
    expect(roleTitleOf({ role: "partner", partnerType: null })).toBe("Partner");
    expect(roleTitleOf({ role: "franchise", partnerType: null })).toBe("Franchise owner");
    expect(viewerSchema.parse({ ...base, role: "partner", partnerType: "mall", can: [] }).partnerType).toBe("mall");
    expect(viewerSchema.parse({ ...base, role: "partner", partnerType: "kiosk", can: [] }).partnerType).toBeNull();
  });
});
