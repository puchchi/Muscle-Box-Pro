import { beforeEach, describe, expect, it } from "vitest";
import { forgetPartner, partnerHint, partnerPortals, rememberPartner } from "@/lib/partnerHint";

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
});
