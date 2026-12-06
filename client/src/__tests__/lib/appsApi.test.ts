import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { call } = vi.hoisted(() => ({ call: vi.fn() }));
vi.mock("@/lib/adminMachineApi", () => ({
  machineCall: call,
  queryString: (params: Record<string, string | null | undefined>) => {
    const text = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]).toString();
    return text ? `?${text}` : "";
  },
}));

import { fetchAudit, fetchOffers, uploadApk } from "@/lib/appsApi";

class FakeRequest {
  static outcome: "ok" | "refused" | "broken" = "ok";
  static last: FakeRequest | null = null;
  headers: Record<string, string> = {};
  upload: { onprogress: ((e: { lengthComputable: boolean; loaded: number; total: number }) => void) | null } = { onprogress: null };
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  status = 200;
  method = "";
  url = "";
  body: unknown;
  open(method: string, url: string) {
    this.method = method;
    this.url = url;
    FakeRequest.last = this;
  }
  setRequestHeader(name: string, value: string) {
    this.headers[name] = value;
  }
  send(body: unknown) {
    this.body = body;
    queueMicrotask(() => {
      this.upload.onprogress?.({ lengthComputable: true, loaded: 50, total: 100 });
      if (FakeRequest.outcome === "broken") return this.onerror?.();
      this.status = FakeRequest.outcome === "ok" ? 200 : 403;
      this.onload?.();
    });
  }
}

const started = { ok: true, data: { uploadId: "u1", url: "https://s3.example/put", headers: { "x-amz-meta": "1" }, expiresInSeconds: 60 } };
const apk = new File([new Uint8Array(10)], "muscle.apk");

beforeEach(() => {
  vi.clearAllMocks();
  FakeRequest.outcome = "ok";
  FakeRequest.last = null;
  vi.stubGlobal("XMLHttpRequest", FakeRequest);
});
afterEach(() => vi.unstubAllGlobals());

describe("uploadApk", () => {
  it("starts an apk upload, PUTs with the signed headers and no cookies, reports progress, then completes", async () => {
    call.mockResolvedValueOnce(started).mockResolvedValueOnce({ ok: true, data: {} });
    const progress = vi.fn();
    const result = await uploadApk(apk, progress);

    expect(result).toEqual({ ok: true, data: { uploadId: "u1" } });
    expect(call.mock.calls[0]!.slice(1)).toEqual([
      "POST",
      "/uploads",
      { kind: "apk", fileName: "muscle.apk", contentType: "application/vnd.android.package-archive", size: 10 },
    ]);
    expect(FakeRequest.last).toMatchObject({ method: "PUT", url: "https://s3.example/put", headers: { "x-amz-meta": "1" }, body: apk });
    expect(progress).toHaveBeenCalledWith(0.5);
    expect(call.mock.calls[1]!.slice(1, 3)).toEqual(["POST", "/uploads/u1/complete"]);
  });

  it.each(["refused", "broken"] as const)("says the file didn't arrive when the PUT is %s, and does not complete", async (outcome) => {
    FakeRequest.outcome = outcome;
    call.mockResolvedValueOnce(started);
    const result = await uploadApk(apk, vi.fn());
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.message).toMatch(/didn't upload/);
    expect(call).toHaveBeenCalledTimes(1);
  });

  it("stops at a refused start without touching storage", async () => {
    call.mockResolvedValueOnce({ ok: false, error: { code: "forbidden", message: "no" }, issues: [] });
    expect((await uploadApk(apk, vi.fn())).ok).toBe(false);
    expect(FakeRequest.last).toBeNull();
  });
});

describe("apps routes", () => {
  it("asks for offers by state and audit by cursor", async () => {
    call.mockResolvedValue({ ok: true, data: { items: [] } });
    await fetchOffers("pending");
    await fetchAudit("c2");
    await fetchAudit(null);
    expect(call.mock.calls.map((c) => c[2])).toEqual(["/apps/offers?state=pending", "/apps/audit?cursor=c2", "/apps/audit"]);
  });
});
