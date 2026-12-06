import { beforeEach, describe, expect, it, vi } from "vitest";

const { api, admin, franchise, gym, operator } = vi.hoisted(() => ({
  api: { IS_PRODUCTION_API: false, forgetBearerSession: () => {} },
  admin: { signInAsAdmin: vi.fn(), signOutAsAdmin: vi.fn(), fetchAdminSession: vi.fn() },
  franchise: { signInToFranchisePortal: vi.fn(), signOutOfFranchisePortal: vi.fn(), requestFranchisePasswordReset: vi.fn(), fetchFranchiseSession: vi.fn() },
  gym: { signInToPortal: vi.fn(), signOutOfPortal: vi.fn(), requestPortalPasswordReset: vi.fn(), fetchGymSession: vi.fn() },
  operator: { signInAsOperator: vi.fn(), signOutAsOperator: vi.fn(), fetchOperatorSession: vi.fn() },
}));
vi.mock("@/lib/apiClient", () => api);
vi.mock("@/lib/adminSession", () => admin);
vi.mock("@/lib/franchiseSession", () => franchise);
vi.mock("@/lib/gymSession", () => gym);
vi.mock("@/lib/operatorSession", () => operator);

import { findSignedInRole, requestMachineConsolePasswordReset, signInToMachineConsole } from "@/lib/machineConsoleSignIn";

const wrong = { ok: false, error: { code: "invalid_token", message: "Incorrect email or password. Please try again." } };

beforeEach(() => {
  vi.clearAllMocks();
  for (const f of [franchise.signInToFranchisePortal, gym.signInToPortal, operator.signInAsOperator]) f.mockResolvedValue(wrong);
});

describe("one sign-in for the machine console", () => {
  it("stops at the first kind of account that takes the password", async () => {
    gym.signInToPortal.mockResolvedValue({ ok: true, data: {} });
    expect(await signInToMachineConsole("g@x.in", "pw")).toEqual({ ok: true, role: "gym", session: {} });
    expect(franchise.signInToFranchisePortal).toHaveBeenCalledWith("g@x.in", "pw");
    expect(operator.signInAsOperator).not.toHaveBeenCalled();
  });

  it("sends an operator ID only to the operator route", async () => {
    operator.signInAsOperator.mockResolvedValue({ ok: true, data: {} });
    expect(await signInToMachineConsole(" op_mbp_01 ", "pw")).toEqual({ ok: true, role: "operator", session: {} });
    expect(operator.signInAsOperator).toHaveBeenCalledWith("op_mbp_01", "pw");
    expect(admin.signInAsAdmin).not.toHaveBeenCalled();
    expect(gym.signInToPortal).not.toHaveBeenCalled();
  });

  it("never offers an email to the admin route, which has its own page", async () => {
    await signInToMachineConsole("a@x.in", "pw");
    expect(admin.signInAsAdmin).not.toHaveBeenCalled();
  });

  it("never sends an email to the operator route", async () => {
    expect(await signInToMachineConsole("r@x.in", "pw")).toMatchObject({ ok: false, error: { code: "wrong" } });
    expect(operator.signInAsOperator).not.toHaveBeenCalled();
  });

  it("says wrong password, throttled or unreachable, in that order of what is known", async () => {
    expect(await signInToMachineConsole("x@x.in", "pw")).toMatchObject({ ok: false, error: { code: "wrong" } });
    franchise.signInToFranchisePortal.mockResolvedValue({ ok: false, error: { code: "network", message: "offline" } });
    expect(await signInToMachineConsole("x@x.in", "pw")).toMatchObject({ ok: false, error: { code: "network" } });
    gym.signInToPortal.mockResolvedValue({ ok: false, error: { code: "validation", message: "Too many attempts. Try again shortly." } });
    expect(await signInToMachineConsole("x@x.in", "pw")).toMatchObject({ ok: false, error: { code: "throttled" } });
  });

  it("never tries the operator route where operator accounts are off", async () => {
    vi.resetModules();
    api.IS_PRODUCTION_API = true;
    const { signInToMachineConsole: inProduction } = await import("@/lib/machineConsoleSignIn");
    expect(await inProduction("op_mbp_01", "pw")).toMatchObject({ ok: false, error: { code: "wrong" } });
    expect(operator.signInAsOperator).not.toHaveBeenCalled();
    api.IS_PRODUCTION_API = false;
  });
});

describe("who is already signed in", () => {
  beforeEach(() => {
    for (const f of [franchise.fetchFranchiseSession, gym.fetchGymSession, operator.fetchOperatorSession]) f.mockResolvedValue(null);
  });

  it("finds nobody when no session is live", async () => {
    expect(await findSignedInRole()).toBeNull();
  });

  it("does not look for an admin session, so /login never forwards an admin", async () => {
    await findSignedInRole();
    expect(admin.fetchAdminSession).not.toHaveBeenCalled();
  });

  it("finds the first kind of account with a live session", async () => {
    gym.fetchGymSession.mockResolvedValue({ email: "g@x.in" });
    franchise.fetchFranchiseSession.mockResolvedValue({ email: "f@x.in" });
    expect(await findSignedInRole()).toEqual({ role: "franchise", session: { email: "f@x.in" } });
  });

  it("treats a probe that fails as no session", async () => {
    franchise.fetchFranchiseSession.mockRejectedValue(new Error("offline"));
    gym.fetchGymSession.mockResolvedValue({ email: "g@x.in" });
    expect(await findSignedInRole()).toEqual({ role: "gym", session: { email: "g@x.in" } });
  });
});

describe("one password reset for gyms and franchises", () => {
  const sent = { ok: true, data: undefined };
  const down = { ok: false, error: { code: "network", message: "offline" } };

  it("asks the franchise and the gym route, since the address does not say which it is", async () => {
    franchise.requestFranchisePasswordReset.mockResolvedValue(sent);
    gym.requestPortalPasswordReset.mockResolvedValue(sent);
    expect(await requestMachineConsolePasswordReset("r@x.in")).toEqual({ ok: true });
    expect(franchise.requestFranchisePasswordReset).toHaveBeenCalledWith("r@x.in");
    expect(gym.requestPortalPasswordReset).toHaveBeenCalledWith("r@x.in");
  });

  it("counts as sent when only one route was reached", async () => {
    franchise.requestFranchisePasswordReset.mockResolvedValue(down);
    gym.requestPortalPasswordReset.mockResolvedValue(sent);
    expect(await requestMachineConsolePasswordReset("r@x.in")).toEqual({ ok: true });
  });

  it("says it failed only when neither route was reached", async () => {
    franchise.requestFranchisePasswordReset.mockResolvedValue(down);
    gym.requestPortalPasswordReset.mockResolvedValue(down);
    expect(await requestMachineConsolePasswordReset("r@x.in")).toEqual({ ok: false });
  });

  it("never asks the admin or operator routes", async () => {
    franchise.requestFranchisePasswordReset.mockResolvedValue(sent);
    gym.requestPortalPasswordReset.mockResolvedValue(sent);
    await requestMachineConsolePasswordReset("r@x.in");
    expect(admin.signInAsAdmin).not.toHaveBeenCalled();
    expect(operator.signInAsOperator).not.toHaveBeenCalled();
  });
});
