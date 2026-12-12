import { beforeEach, describe, expect, it } from "vitest";
import { forgetPartner, partnerHint, partnerPortals, partnerTypeHint, rememberPartner } from "@/lib/partnerHint";
import { signedInHome } from "@/pages/admin/machines/consolePaths";

beforeEach(() => forgetPartner());

describe("the partner hint", () => {
  it("remembers one role with no portals to switch between", () => {
    rememberPartner("partner");
    expect(partnerHint()).toBe("partner");
    expect(partnerPortals()).toEqual([]);
  });

  it("remembers both roles when a sign-in opened both", () => {
    rememberPartner("franchise", null, Date.now(), ["partner", "franchise"]);
    expect(partnerHint()).toBe("franchise");
    expect(partnerPortals()).toEqual(["partner", "franchise"]);
  });

  it("keeps no list for a single portal", () => {
    rememberPartner("partner", null, Date.now(), ["partner"]);
    expect(partnerPortals()).toEqual([]);
  });

  it("drops anything that is not a partner role", () => {
    localStorage.setItem("mbp:partner", JSON.stringify({ role: "partner", until: Date.now() + 1000, portals: ["partner", "admin", 3] }));
    expect(partnerPortals()).toEqual(["partner"]);
  });

  it("forgets all of it once it has lapsed", () => {
    rememberPartner("partner", null, 0, ["partner", "franchise"]);
    expect(partnerHint()).toBeNull();
    expect(partnerPortals()).toEqual([]);
  });

  it("remembers the partner type, and keeps it when the role is rewritten without one", () => {
    rememberPartner("partner", null, Date.now(), [], "office");
    expect(partnerTypeHint()).toBe("office");
    rememberPartner("franchise");
    expect(partnerTypeHint()).toBe("office");
    rememberPartner("partner", null, Date.now(), [], null);
    expect(partnerTypeHint()).toBeNull();
  });

  it("ignores a type it does not know", () => {
    localStorage.setItem("mbp:partner", JSON.stringify({ role: "partner", until: Date.now() + 1000, partnerType: "kiosk" }));
    expect(partnerTypeHint()).toBeNull();
  });
});

describe("where a partner lands after signing in", () => {
  it.each(["office", "mall", "wellness_center"] as const)("takes a %s straight to its console", (type) => {
    rememberPartner("partner", null, Date.now(), [], type);
    expect(signedInHome("partner")).toBe("/partner/dashboard/console");
  });

  it.each(["gym", "franchise"] as const)("keeps a %s on the portal, which has its figures", (type) => {
    rememberPartner("partner", null, Date.now(), [], type);
    expect(signedInHome("partner")).toBe("/partner/dashboard");
  });

  it("keeps the portal when nothing is known yet", () => {
    expect(signedInHome("partner")).toBe("/partner/dashboard");
  });
});
