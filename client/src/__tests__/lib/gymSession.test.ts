import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * The gym portal's session seam.
 *
 * Mocked at `apiRequest`, so what is under test is the seam's own judgement — which routes it
 * calls, what it takes from a response body, and what it does with a sandbox token — and not
 * the transport, which `apiClient.test.ts` covers.
 *
 * The case worth a test is **reading `gymStatus` off the wire.** The server calls that field
 * `status`. Nothing renders it today, which is exactly why a rename at this boundary needs a
 * test: the first thing to read it would find `null` on a gym mid-onboarding and show the wrong portal.
 */

const { mockApiRequest } = vi.hoisted(() => ({ mockApiRequest: vi.fn() }));

vi.mock("@/lib/apiClient", () => ({ apiRequest: mockApiRequest }));

import * as gymSession from "@/lib/gymSession";

/** A complete `GET /partner/session` body, as the deployed handler sends it. */
const LIVE_SESSION = {
  email: "owner@testgym7.com",
  partnerId: "04e97b8c-641b-4707-914e-f9294d8aed4a",
  partnerType: "gym",
  role: "owner",
  partnerDisplayName: "test gym 7",
  status: "deposit_paid",
  expiresAt: "2026-08-27T06:03:53.102Z",
};

function resolves(data: unknown) {
  mockApiRequest.mockResolvedValue({ ok: true, data });
}

function fails(code: string, message: string) {
  mockApiRequest.mockResolvedValue({ ok: false, error: { code, message } });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("asking who is signed in", () => {
  it("reads the guard route", async () => {
    resolves(LIVE_SESSION);
    const { fetchGymSession } = gymSession;
    await fetchGymSession();
    const [method, path] = mockApiRequest.mock.calls[0] as [string, string];
    expect(method).toBe("GET");
    expect(path).toBe("/partner/session");
  });

  it("answers null when there is no session and when we could not ask", async () => {
    // Both, deliberately conflated: the caller sends them to sign in either way, and telling
    // them apart would let a network blip render a dashboard shell with no data in it.
    const { fetchGymSession } = gymSession;
    fails("invalid_token", "This link is no longer usable.");
    expect(await fetchGymSession()).toBeNull();
    fails("network", "We couldn't reach us just now.");
    expect(await fetchGymSession()).toBeNull();
    // And a 200 that describes nobody. `apiRequest` casts rather than validates.
    resolves({ partnerId: "gym_1", role: "owner" });
    expect(await fetchGymSession()).toBeNull();
  });

  it("takes the onboarding status from the field the server actually sends", async () => {
    // `status` on the wire, `gymStatus` here. A gym that has signed but not paid its deposit
    // is `signed`, not a lapsed lead, and the dashboard's "your machine is being installed"
    // state is what reads this — a silent `null` shows an empty portal instead.
    const { fetchGymSession, asGymSession } = gymSession;

    resolves(LIVE_SESSION);
    expect(await fetchGymSession()).toEqual({
      email: "owner@testgym7.com",
      partnerId: "04e97b8c-641b-4707-914e-f9294d8aed4a",
      partnerType: "gym",
      role: "owner",
      gymStatus: "deposit_paid",
    });

    // The login response carries it too, and the login page renders from that one.
    expect(asGymSession(LIVE_SESSION, "owner@testgym7.com").gymStatus).toBe("deposit_paid");
  });

  it("nulls the fields a body left out rather than guessing them", async () => {
    // `partnerId` is for display and for support calls, never sent back as a parameter, so an
    // absent one is renderable. Inventing any of these would be the browser deciding what
    // it may reach.
    resolves({ email: "owner@testgym7.com" });
    const { fetchGymSession } = gymSession;
    expect(await fetchGymSession()).toEqual({
      email: "owner@testgym7.com",
      partnerId: null,
      partnerType: null,
      role: null,
      gymStatus: null,
    });
  });
});
