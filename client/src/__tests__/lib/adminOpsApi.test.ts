import { beforeEach, describe, expect, it, vi } from "vitest";

const http = vi.hoisted(() => ({ request: vi.fn() }));
vi.mock("@/lib/apiClient", () => ({ apiBaseUrl: () => "https://ops.example/sandbox", machineApiRequest: http.request }));

import { acknowledgeAlert, fetchAlerts, fetchSettingsDiff, machineOpsConfigured } from "@/lib/adminOpsApi";

const wire = (key: string) => ({ sn: "SN1", key, level: "E", state: "open", text: "t", count: 1, openedAt: null, lastAt: null });
const page = (keys: string[], nextCursor: string | null) => ({ ok: true, data: { items: keys.map(wire), nextCursor } });

beforeEach(() => vi.clearAllMocks());

describe("machine ops API", () => {
  it("is on the machineOps target and encodes the alert key", async () => {
    http.request.mockResolvedValue({ ok: true, data: { alert: { ...wire("fault:E01"), state: "acknowledged" } } });
    await acknowledgeAlert("SN 1", "fault:E01");
    expect(http.request).toHaveBeenCalledWith("POST", "/machines/SN%201/alerts/fault%3AE01/acknowledge", {}, "machineOps");
    expect(machineOpsConfigured()).toBe(true);
  });

  it("keeps reading while a machine filter leaves a page short, and stops at the end", async () => {
    http.request
      .mockResolvedValueOnce(page([], "c1"))
      .mockResolvedValueOnce(page(["a"], "c2"))
      .mockResolvedValueOnce(page(["b"], null));
    const result = await fetchAlerts("open", "SN1", null);
    expect(http.request).toHaveBeenCalledTimes(3);
    expect(result.ok && result.data.items.map((a) => a.key)).toEqual(["a", "b"]);
    expect(result.ok && result.data.nextCursor).toBeNull();
    expect(http.request.mock.calls[2]![1]).toContain("cursor=c2");
    expect(http.request.mock.calls[0]![1]).toContain("sn=SN1");
  });

  it("gives up after a bounded number of reads but hands back the cursor", async () => {
    http.request.mockResolvedValue(page([], "more"));
    const result = await fetchAlerts("open", "SN1", null);
    expect(http.request).toHaveBeenCalledTimes(10);
    expect(result.ok && result.data.nextCursor).toBe("more");
  });

  it("sends no from and to for the latest against the previous", async () => {
    http.request.mockResolvedValue({ ok: false, error: { code: "not_found", message: "x" } });
    await fetchSettingsDiff("SN1");
    expect(http.request.mock.calls[0]![1]).toBe("/machines/SN1/settings/diff");
  });
});
