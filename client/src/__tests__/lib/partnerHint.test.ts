import { beforeEach, describe, expect, it } from "vitest";
import { forgetPartner, partnerHint, partnerPortals, rememberPartner } from "@/lib/partnerHint";

beforeEach(() => forgetPartner());

describe("the partner hint", () => {
  it("remembers one role with no portals to switch between", () => {
    rememberPartner("gym");
    expect(partnerHint()).toBe("gym");
    expect(partnerPortals()).toEqual([]);
  });

  it("remembers both roles when a sign-in opened both", () => {
    rememberPartner("franchise", null, Date.now(), ["gym", "franchise"]);
    expect(partnerHint()).toBe("franchise");
    expect(partnerPortals()).toEqual(["gym", "franchise"]);
  });

  it("keeps no list for a single portal", () => {
    rememberPartner("gym", null, Date.now(), ["gym"]);
    expect(partnerPortals()).toEqual([]);
  });

  it("drops anything that is not a partner role", () => {
    localStorage.setItem("mbp:partner", JSON.stringify({ role: "gym", until: Date.now() + 1000, portals: ["gym", "admin", 3] }));
    expect(partnerPortals()).toEqual(["gym"]);
  });

  it("forgets all of it once it has lapsed", () => {
    rememberPartner("gym", null, 0, ["gym", "franchise"]);
    expect(partnerHint()).toBeNull();
    expect(partnerPortals()).toEqual([]);
  });
});
