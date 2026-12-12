import { beforeEach, describe, expect, it, vi } from "vitest";

const { api, admin, sessions } = vi.hoisted(() => ({
  api: {
    IS_PRODUCTION_API: false,
    BEARER_SESSION_ALLOWED: true,
    apiRequest: vi.fn(),
    rawApiRequest: vi.fn(),
    rememberBearerSession: vi.fn(),
    forgetBearerSession: vi.fn(),
  },
  admin: { signOutAsAdmin: vi.fn() },
  sessions: { franchise: vi.fn(), gym: vi.fn(), operator: vi.fn() },
}));
vi.mock("@/lib/apiClient", () => api);
vi.mock("@/lib/adminSession", () => admin);
vi.mock("@/lib/franchiseSession", async (original) => ({ ...(await original<object>()), fetchFranchiseSession: sessions.franchise }));
vi.mock("@/lib/gymSession", async (original) => ({ ...(await original<object>()), fetchGymSession: sessions.gym }));
vi.mock("@/lib/operatorSession", async (original) => ({ ...(await original<object>()), fetchOperatorSession: sessions.operator }));

import {
  findSignedInRole,
  requestMachineConsolePasswordReset,
  selectPortal,
  signInToMachineConsole,
  signOutOfMachineConsole,
  switchPartnerPortal,
} from "@/lib/machineConsoleSignIn";
import { forgetPartner, partnerHint, partnerPortals, rememberPartner } from "@/lib/partnerHint";

const gymPortal = { type: "partner", email: "o@x.in", partnerId: "g1", partnerType: "gym", role: "owner", partnerDisplayName: "Iron Temple", status: "active", expiresAt: "2999-01-01T00:00:00.000Z" };
const franchisePortal = { type: "franchise", email: "o@x.in", franchiseId: "f1", role: "owner", franchiseDisplayName: "Vardhan Ventures", expiresAt: "2999-01-01T00:00:00.000Z" };
const operatorPortal = { type: "operator", operatorId: "op_mbp_01", email: null, name: "Ravi", role: "operator", franchiseId: null, machines: ["SN1"], expiresAt: null };

const ok = (...portals: unknown[]) => ({ kind: "ok", data: { identifier: "o@x.in", portals } });
const status = (code: number, body: unknown = {}, retryAfter?: number) => ({ kind: "status", status: code, body, retryAfter });

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
  forgetPartner();
  for (const f of Object.values(sessions)) f.mockResolvedValue(null);
});

describe("one sign-in for every partner", () => {
  it("posts one identifier to /login, trimmed, whatever kind of account it is", async () => {
    api.rawApiRequest.mockResolvedValue(ok(gymPortal));
    await signInToMachineConsole(" o@x.in ", "pw");
    expect(api.rawApiRequest).toHaveBeenCalledWith("POST", "/login", { body: { identifier: "o@x.in", password: "pw" } });
    await signInToMachineConsole("OP_mbp_01", "pw");
    expect(api.rawApiRequest).toHaveBeenLastCalledWith("POST", "/login", { body: { identifier: "OP_mbp_01", password: "pw" } });
  });

  it("returns one portal for a gym-only email, with the business name to show", async () => {
    api.rawApiRequest.mockResolvedValue(ok(gymPortal));
    const result = await signInToMachineConsole("o@x.in", "pw");
    expect(result).toEqual({
      ok: true,
      portals: [
        {
          role: "partner",
          label: "Iron Temple",
          expiresAt: "2999-01-01T00:00:00.000Z",
          session: { email: "o@x.in", partnerId: "g1", partnerType: "gym", role: "owner", gymStatus: "active" },
        },
      ],
    });
  });

  it("returns both portals when one email holds a gym and a franchise", async () => {
    api.rawApiRequest.mockResolvedValue(ok(gymPortal, franchisePortal));
    const result = await signInToMachineConsole("o@x.in", "pw");
    expect(result.ok && result.portals.map((p) => [p.role, p.label])).toEqual([
      ["partner", "Iron Temple"],
      ["franchise", "Vardhan Ventures"],
    ]);
  });

  it("returns an operator with its machines", async () => {
    api.rawApiRequest.mockResolvedValue(ok(operatorPortal));
    const result = await signInToMachineConsole("op_mbp_01", "pw");
    expect(result.ok && result.portals[0]).toMatchObject({ role: "operator", label: "Ravi", session: { operatorId: "op_mbp_01", machines: ["SN1"] } });
  });

  it("skips a portal type it does not know rather than failing the sign-in", async () => {
    api.rawApiRequest.mockResolvedValue(ok({ type: "robot" }, gymPortal));
    const result = await signInToMachineConsole("o@x.in", "pw");
    expect(result.ok && result.portals.map((p) => p.role)).toEqual(["partner"]);
  });

  it("never offers the admin route an email, which has its own page", async () => {
    api.rawApiRequest.mockResolvedValue(ok(gymPortal));
    await signInToMachineConsole("a@x.in", "pw");
    expect(admin.signOutAsAdmin).not.toHaveBeenCalled();
  });
});

describe("what a failed sign-in says", () => {
  it("gives one message for every credential failure", async () => {
    api.rawApiRequest.mockResolvedValue(status(401, { code: "validation", message: "Email, operator ID or password is incorrect." }));
    expect(await signInToMachineConsole("x@x.in", "pw")).toEqual({ ok: false, error: { code: "wrong", message: expect.stringContaining("Incorrect sign-in details") } });
  });

  it("carries Retry-After on a throttled sign-in", async () => {
    api.rawApiRequest.mockResolvedValue(status(429, { code: "validation", message: "Too many attempts." }, 90));
    expect(await signInToMachineConsole("x@x.in", "pw")).toMatchObject({ ok: false, error: { code: "throttled", retryAfter: 90 } });
    api.rawApiRequest.mockResolvedValue(status(429));
    const noHeader = await signInToMachineConsole("x@x.in", "pw");
    expect(noHeader).toMatchObject({ ok: false, error: { code: "throttled" } });
    expect(!noHeader.ok && noHeader.error.retryAfter).toBeUndefined();
  });

  it("shows the server's own words for a terminated gym", async () => {
    api.rawApiRequest.mockResolvedValue(status(403, { code: "validation", message: "This gym's agreement has been terminated." }));
    expect(await signInToMachineConsole("g@x.in", "pw")).toEqual({ ok: false, error: { code: "refused", message: "This gym's agreement has been terminated." } });
  });

  it("says the server could not be reached for a dropped connection or a server fault", async () => {
    api.rawApiRequest.mockResolvedValue({ kind: "network" });
    expect(await signInToMachineConsole("x@x.in", "pw")).toMatchObject({ ok: false, error: { code: "network" } });
    api.rawApiRequest.mockResolvedValue(status(502));
    expect(await signInToMachineConsole("x@x.in", "pw")).toMatchObject({ ok: false, error: { code: "network" } });
  });

  it("does not take a 200 with no portal as a sign-in", async () => {
    api.rawApiRequest.mockResolvedValue(ok());
    expect(await signInToMachineConsole("x@x.in", "pw")).toMatchObject({ ok: false, error: { code: "network" } });
  });
});

describe("sandbox bearer tokens, one per portal", () => {
  it("holds each portal's token and hands the chosen one to the client", async () => {
    api.rawApiRequest.mockResolvedValue(ok({ ...gymPortal, sessionToken: "gym-token" }, { ...franchisePortal, sessionToken: "franchise-token" }));
    await signInToMachineConsole("o@x.in", "pw");
    expect(api.rememberBearerSession).not.toHaveBeenCalled();
    selectPortal("partner");
    expect(api.rememberBearerSession).toHaveBeenLastCalledWith("gym-token");
    selectPortal("franchise");
    expect(api.rememberBearerSession).toHaveBeenLastCalledWith("franchise-token");
  });

  it("offers nothing when the response carried no token, as in production", async () => {
    api.rawApiRequest.mockResolvedValue(ok(gymPortal));
    await signInToMachineConsole("o@x.in", "pw");
    selectPortal("partner");
    expect(api.rememberBearerSession).toHaveBeenCalledWith(undefined);
  });
});

describe("switching between a gym and a franchise", () => {
  it("makes the other portal current without asking the server", () => {
    rememberPartner("partner", null, Date.now(), ["partner", "franchise"]);
    switchPartnerPortal("franchise");
    expect(partnerHint()).toBe("franchise");
    expect(partnerPortals()).toEqual(["partner", "franchise"]);
    expect(api.apiRequest).not.toHaveBeenCalled();
    expect(api.rawApiRequest).not.toHaveBeenCalled();
  });
});

describe("who is already signed in", () => {
  it("finds nobody when no session is live", async () => {
    expect(await findSignedInRole()).toBeNull();
  });

  it("does not look for an admin session, so /login never forwards an admin", async () => {
    await findSignedInRole();
    expect(admin.signOutAsAdmin).not.toHaveBeenCalled();
  });

  it("finds the first kind of account with a live session", async () => {
    sessions.gym.mockResolvedValue({ email: "g@x.in" });
    sessions.franchise.mockResolvedValue({ email: "f@x.in" });
    expect(await findSignedInRole()).toEqual({ role: "franchise", session: { email: "f@x.in" } });
  });

  it("prefers the portal the person was last in", async () => {
    sessions.gym.mockResolvedValue({ email: "g@x.in" });
    sessions.franchise.mockResolvedValue({ email: "f@x.in" });
    rememberPartner("partner");
    expect(await findSignedInRole()).toEqual({ role: "partner", session: { email: "g@x.in" } });
  });

  it("treats a probe that fails as no session", async () => {
    sessions.franchise.mockRejectedValue(new Error("offline"));
    sessions.gym.mockResolvedValue({ email: "g@x.in" });
    expect(await findSignedInRole()).toEqual({ role: "partner", session: { email: "g@x.in" } });
  });
});

describe("signing out", () => {
  it.each(["partner", "franchise", "operator"] as const)("ends every partner role with one POST /logout for a %s", async (role) => {
    api.apiRequest.mockResolvedValue({ ok: true, data: { ok: true } });
    rememberPartner("partner", null, Date.now(), ["partner", "franchise"]);
    await signOutOfMachineConsole(role);
    expect(api.apiRequest).toHaveBeenCalledTimes(1);
    expect(api.apiRequest).toHaveBeenCalledWith("POST", "/logout");
    expect(partnerHint()).toBeNull();
    expect(api.forgetBearerSession).toHaveBeenCalled();
    expect(admin.signOutAsAdmin).not.toHaveBeenCalled();
  });

  it("leaves the page whether or not the call landed", async () => {
    api.apiRequest.mockResolvedValue({ ok: false, error: { code: "network", message: "offline" } });
    rememberPartner("franchise");
    await signOutOfMachineConsole("franchise");
    expect(partnerHint()).toBeNull();
    expect(api.forgetBearerSession).toHaveBeenCalled();
  });

  it("uses the admin route, and leaves a partner's sign-in alone, for an admin", async () => {
    rememberPartner("partner");
    await signOutOfMachineConsole("admin");
    expect(admin.signOutAsAdmin).toHaveBeenCalled();
    expect(api.apiRequest).not.toHaveBeenCalled();
    expect(partnerHint()).toBe("partner");
  });
});

describe("one password reset", () => {
  it("asks the one route, once", async () => {
    api.apiRequest.mockResolvedValue({ ok: true, data: { requested: true } });
    expect(await requestMachineConsolePasswordReset("r@x.in")).toEqual({ ok: true });
    expect(api.apiRequest).toHaveBeenCalledTimes(1);
    expect(api.apiRequest).toHaveBeenCalledWith("POST", "/password-reset", { body: { email: "r@x.in" } });
  });

  it("says it failed when the server cannot be reached", async () => {
    api.apiRequest.mockResolvedValue({ ok: false, error: { code: "network", message: "offline" } });
    expect(await requestMachineConsolePasswordReset("r@x.in")).toEqual({ ok: false });
  });

  it("passes on the server's complaint about a malformed address", async () => {
    api.apiRequest.mockResolvedValue({
      ok: false,
      error: { code: "validation", message: "Some details need fixing.", fieldErrors: { email: "A valid email is required" } },
    });
    expect(await requestMachineConsolePasswordReset("r@x.in")).toEqual({ ok: false, message: "A valid email is required" });
  });
});
