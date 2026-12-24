import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const api = vi.hoisted(() => ({
  machineOpsConfigured: () => true,
  fetchAlerts: vi.fn(),
  acknowledgeAlert: vi.fn(),
  resolveAlert: vi.fn(),
  fetchTimeline: vi.fn(),
  fetchSettings: vi.fn(),
  fetchSnapshots: vi.fn(),
  fetchSettingsDiff: vi.fn(),
  fetchSettingsFleet: vi.fn(),
  fetchMachineSync: vi.fn(),
  fetchFleetSync: vi.fn(),
}));
vi.mock("@/lib/adminOpsApi", () => api);
const iot = vi.hoisted(() => ({ machineIotConfigured: () => true, sendCommand: vi.fn() }));
vi.mock("@/lib/machineIotApi", () => iot);
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => {
  const { adminViewer } = await import("@shared/admin/viewerSchema");
  return {
    ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
    useMachineGuard: () => ({ state: "ready", session: adminViewer("A", "a@x.in") }),
  };
});
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import {
  alertSchema,
  fleetSyncSchema,
  machineSyncSchema,
  settingsDiffSchema,
  settingsFleetSchema,
  settingsSchema,
  snapshotListSchema,
  timelineSchema,
} from "@shared/admin/opsSchema";
import AdminMachineAlerts from "@/pages/admin/AdminMachineAlerts";
import AdminMachineSync from "@/pages/admin/AdminMachineSync";
import AdminDeviceSettings from "@/pages/admin/AdminDeviceSettings";
import { MachineTimelineTab } from "@/pages/admin/machines/MachineTimelineTab";
import { MachineDeviceSettingsTab } from "@/pages/admin/machines/MachineDeviceSettingsTab";
import { MachineSyncStrip } from "@/pages/admin/machines/syncBits";
import { AdsLivePanel } from "@/pages/admin/machines/AdsLivePanel";

const ok = <T,>(data: T) => ({ ok: true, data });
const fail = (code: string, message: string) => ({ ok: false, error: { code, message }, issues: [] });
const at = "2026-12-14T10:00:00+05:30";

const alertWire = {
  sn: "SN1",
  machineName: "Pune gym",
  key: "fault:E01",
  type: "fault",
  event: "E01",
  level: "E",
  state: "open",
  text: "Machine no water",
  count: 3,
  openedAt: at,
  lastAt: at,
};

beforeEach(() => {
  vi.clearAllMocks();
  window.history.replaceState(null, "", "/");
});

describe("Alerts", () => {
  const listed = (...items: object[]) => ok({ items: items.map((i) => alertSchema.parse(i)), nextCursor: null });

  it("lists open alerts and swaps a row for the server's copy after Acknowledge", async () => {
    api.fetchAlerts.mockResolvedValue(listed(alertWire));
    api.acknowledgeAlert.mockResolvedValue(ok({ alert: alertSchema.parse({ ...alertWire, state: "acknowledged", acknowledgedBy: "ops@mbp.in", acknowledgedAt: at }) }));
    render(<AdminMachineAlerts />);
    const row = await screen.findByTestId("row-alert-SN1-fault:E01");
    expect(row).toHaveTextContent("Machine no water");
    expect(row).toHaveTextContent("Error");
    expect(api.fetchAlerts).toHaveBeenCalledWith("open", "", null);

    await userEvent.click(screen.getByTestId("button-ack-SN1-fault:E01"));
    expect(api.acknowledgeAlert).toHaveBeenCalledWith("SN1", "fault:E01");
    expect(await screen.findByTestId("alert-state-SN1-fault:E01")).toHaveTextContent("Acknowledged");
    expect(screen.queryByTestId("button-ack-SN1-fault:E01")).not.toBeInTheDocument();
    expect(screen.getByTestId("button-resolve-SN1-fault:E01")).toBeInTheDocument();
  });

  it("treats a 404 on Resolve as someone else having done it, and reloads without an error", async () => {
    api.fetchAlerts.mockResolvedValueOnce(listed(alertWire)).mockResolvedValueOnce(listed());
    api.resolveAlert.mockResolvedValue(fail("not_found", "Not found"));
    render(<AdminMachineAlerts />);
    await userEvent.click(await screen.findByTestId("button-resolve-SN1-fault:E01"));
    await userEvent.click(await screen.findByTestId("confirm-resolve-alert-confirm"));
    await vi.waitFor(() => expect(api.fetchAlerts).toHaveBeenCalledTimes(2));
    expect(screen.queryByTestId("alerts-error")).not.toBeInTheDocument();
    expect(screen.queryByTestId("row-alert-SN1-fault:E01")).not.toBeInTheDocument();
  });

  it("switches state tab, filters by machine, and offers no buttons on a resolved alert", async () => {
    api.fetchAlerts.mockResolvedValue(listed({ ...alertWire, state: "resolved", resolvedBy: "ops@mbp.in" }));
    render(<AdminMachineAlerts />);
    await screen.findByTestId("row-alert-SN1-fault:E01");
    await userEvent.click(screen.getByTestId("tab-alerts-resolved"));
    await vi.waitFor(() => expect(api.fetchAlerts).toHaveBeenLastCalledWith("resolved", "", null));
    await userEvent.type(screen.getByTestId("filter-alert-sn"), "SN1");
    await userEvent.click(screen.getByRole("button", { name: "Search" }));
    await vi.waitFor(() => expect(api.fetchAlerts).toHaveBeenLastCalledWith("resolved", "SN1", null));
    expect(screen.queryByTestId("button-resolve-SN1-fault:E01")).not.toBeInTheDocument();
  });
});

describe("Timeline", () => {
  it("shows each event's fields as key and value and does not assume any key", async () => {
    api.fetchTimeline.mockResolvedValue(
      ok(timelineSchema.parse({ items: [{ at, level: "W", type: "net", event: "offline", fields: { rssi: -80, retry: true } }, { at, level: "I", type: "app", event: "start" }], nextCursor: null })),
    );
    render(<MachineTimelineTab sn="SN1" />);
    const first = await screen.findByTestId("row-timeline-0");
    expect(first).toHaveTextContent("Warning");
    expect(first).toHaveTextContent("rssi");
    expect(first).toHaveTextContent("-80");
    expect(screen.getByTestId("row-timeline-1")).toHaveTextContent("—");
  });
});

describe("Device settings tab", () => {
  const snapshot = {
    takenAt: at,
    takenAtMs: 1,
    receivedAt: at,
    hash: "h1",
    appVersion: "1.2.3",
    groups: { ops: { "ops.playAD": { value: true, type: "bool", source: "local" } }, ui: { "ui.lang": { value: "en", type: "string", source: "default" } } },
    device: { model: "GS805", uptimeSeconds: 90_000 },
  };

  it("offers Fetch settings when the machine has never sent any, and sends uploadSettings", async () => {
    api.fetchSettings.mockResolvedValue(ok(settingsSchema.parse({ sn: "SN1", snapshot: null, currentHash: null, changedSinceSnapshot: null })));
    api.fetchSnapshots.mockResolvedValue(ok(snapshotListSchema.parse({ items: [] })));
    iot.sendCommand.mockResolvedValue(ok({ command: {} }));
    render(<MachineDeviceSettingsTab sn="SN1" />);
    expect(await screen.findByTestId("device-settings-empty")).toBeInTheDocument();
    await userEvent.click(screen.getByTestId("button-fetch-settings"));
    expect(iot.sendCommand).toHaveBeenCalledWith("SN1", "uploadSettings");
    expect(await screen.findByTestId("device-settings-asked")).toBeInTheDocument();
  });

  it("groups settings, marks local ones, shows device facts and a changed-since notice", async () => {
    api.fetchSettings.mockResolvedValue(ok(settingsSchema.parse({ sn: "SN1", snapshot, currentHash: "h2", changedSinceSnapshot: true })));
    api.fetchSnapshots.mockResolvedValue(ok(snapshotListSchema.parse({ items: [{ takenAt: at, takenAtMs: 1, receivedAt: at, hash: "h1", appVersion: "1.2.3" }] })));
    render(<MachineDeviceSettingsTab sn="SN1" />);
    const ops = await screen.findByTestId("settings-group-ops");
    expect(ops).toHaveTextContent("ops.playAD");
    expect(ops).toHaveTextContent("true");
    expect(ops).toHaveTextContent("Changed on the machine");
    expect(within(screen.getByTestId("settings-group-ui")).queryByText("Changed on the machine")).not.toBeInTheDocument();
    expect(screen.getByTestId("settings-device")).toHaveTextContent("1 d 1 h");
    expect(screen.getByTestId("device-settings-changed")).toBeInTheDocument();
  });

  it("compares the latest against the previous, with a snapshot missing on one side", async () => {
    api.fetchSettings.mockResolvedValue(ok(settingsSchema.parse({ sn: "SN1", snapshot, currentHash: "h1", changedSinceSnapshot: false })));
    api.fetchSnapshots.mockResolvedValue(ok(snapshotListSchema.parse({ items: [] })));
    api.fetchSettingsDiff.mockResolvedValue(
      ok(
        settingsDiffSchema.parse({
          from: { takenAt: at, takenAtMs: 1, hash: "a" },
          to: { takenAt: at, takenAtMs: 2, hash: "b" },
          changes: [{ key: "ops.playAD", before: null, after: { value: false, type: "bool", source: "local" } }],
        }),
      ),
    );
    render(<MachineDeviceSettingsTab sn="SN1" />);
    await userEvent.click(await screen.findByTestId("button-compare-latest"));
    expect(api.fetchSettingsDiff).toHaveBeenCalledWith("SN1", undefined, undefined);
    const table = await screen.findByTestId("settings-diff-table");
    expect(table).toHaveTextContent("not set");
    expect(table).toHaveTextContent("false (set on the machine)");
  });

  it("says plainly when there are fewer than two snapshots", async () => {
    api.fetchSettings.mockResolvedValue(ok(settingsSchema.parse({ sn: "SN1", snapshot, currentHash: null, changedSinceSnapshot: null })));
    api.fetchSnapshots.mockResolvedValue(ok(snapshotListSchema.parse({ items: [] })));
    api.fetchSettingsDiff.mockResolvedValue(fail("not_found", "Fewer than two snapshots."));
    render(<MachineDeviceSettingsTab sn="SN1" />);
    await userEvent.click(await screen.findByTestId("button-compare-latest"));
    expect(await screen.findByTestId("settings-diff-error")).toHaveTextContent("Fewer than two snapshots.");
  });
});

describe("ROM vendor service card", () => {
  const probe = {
    stubFound: true,
    interfaceFound: true,
    methodCount: 81,
    methods: { reboot: "->void", installApk2: "String,String,String->void", zeta: "->int" },
    codes: { reboot: 4, installApk2: 20 },
    rom: "rockchip/rk3566_r/rk3566_r:11/RQ3A.210705.001",
  };
  const withProbe = (innohiProbe?: unknown) =>
    ok(settingsSchema.parse({ sn: "SN1", snapshot: { takenAt: at, takenAtMs: 1, receivedAt: at, hash: "h1", appVersion: "1.2.1", groups: {}, device: { model: "GS805", ...(innohiProbe === undefined ? {} : { innohiProbe }) } }, currentHash: "h1", changedSinceSnapshot: false }));

  beforeEach(() => api.fetchSnapshots.mockResolvedValue(ok(snapshotListSchema.parse({ items: [] }))));

  it("shows the status, the facts and the methods sorted by name, with a dash where there is no code", async () => {
    api.fetchSettings.mockResolvedValue(withProbe(probe));
    render(<MachineDeviceSettingsTab sn="SN1" />);
    const card = await screen.findByTestId("settings-vendor");
    expect(card).toHaveTextContent("As of the snapshot taken 2026-12-14 10:00:00");
    expect(within(card).getByTestId("probe-status")).toHaveTextContent("Vendor service reachable");
    expect(within(card).getByTestId("probe-interface")).toHaveTextContent("Yes");
    expect(within(card).getByTestId("probe-count")).toHaveTextContent("81 methods on the ROM");
    expect(within(card).getByTestId("probe-rom")).toHaveTextContent("rockchip/rk3566_r");
    const rows = within(screen.getByTestId("probe-methods")).getAllByRole("row").slice(1);
    expect(rows.map((r) => r.textContent)).toEqual(["installApk2String,String,String->void20", "reboot->void4", "zeta->int-"]);
    expect(screen.getByTestId("probe-caption")).toHaveTextContent("Only the methods the app uses are listed (3 of 81)");
    expect(screen.queryByTestId("probe-raw")).not.toBeInTheDocument();
  });

  it("does not repeat the probe in the plain device facts", async () => {
    api.fetchSettings.mockResolvedValue(withProbe(probe));
    render(<MachineDeviceSettingsTab sn="SN1" />);
    await screen.findByTestId("settings-vendor");
    expect(screen.getByTestId("settings-device")).not.toHaveTextContent("innohiProbe");
    expect(screen.getByTestId("settings-device")).toHaveTextContent("GS805");
  });

  it("says not reachable when the stub was not found, and shows nothing for a missing flag", async () => {
    api.fetchSettings.mockResolvedValue(withProbe({ stubFound: false }));
    const { unmount } = render(<MachineDeviceSettingsTab sn="SN1" />);
    expect(await screen.findByTestId("probe-status")).toHaveTextContent("Not reachable");
    expect(screen.queryByTestId("probe-methods")).not.toBeInTheDocument();
    unmount();
    api.fetchSettings.mockResolvedValue(withProbe({ methodCount: 2 }));
    render(<MachineDeviceSettingsTab sn="SN1" />);
    await screen.findByTestId("settings-vendor");
    expect(screen.queryByTestId("probe-status")).not.toBeInTheDocument();
  });

  it("is not shown when the snapshot has no probe", async () => {
    api.fetchSettings.mockResolvedValue(withProbe());
    render(<MachineDeviceSettingsTab sn="SN1" />);
    await screen.findByTestId("settings-device");
    expect(screen.queryByTestId("settings-vendor")).not.toBeInTheDocument();
  });

  it("keeps keys it does not know in a collapsed Raw block, as plain text", async () => {
    api.fetchSettings.mockResolvedValue(withProbe({ ...probe, vendor: "<img src=x onerror=alert(1)>", methodCount: "many" }));
    render(<MachineDeviceSettingsTab sn="SN1" />);
    const raw = await screen.findByTestId("probe-raw");
    expect(raw).not.toHaveAttribute("open");
    expect(raw).toHaveTextContent("<img src=x onerror=alert(1)>");
    expect(raw).toHaveTextContent('"methodCount": "many"');
    expect(raw.querySelector("img")).toBeNull();
    expect(screen.getByTestId("probe-caption")).toHaveTextContent("The methods the app uses (3)");
  });

  it("copies the ROM string when it is clicked", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    api.fetchSettings.mockResolvedValue(withProbe(probe));
    render(<MachineDeviceSettingsTab sn="SN1" />);
    await userEvent.click(await screen.findByTestId("probe-rom"));
    expect(writeText).toHaveBeenCalledWith(probe.rom);
    expect(await screen.findByText("Copied")).toBeInTheDocument();
  });
});

describe("Machine settings across the fleet", () => {
  it("searches one setting and says how many machines never reported", async () => {
    api.fetchSettingsFleet.mockResolvedValue(
      ok(
        settingsFleetSchema.parse({
          key: "ops.playAD",
          value: "false",
          machinesWithoutSnapshot: 2,
          items: [{ sn: "SN1", deviceExtNo: "MBP-1", machineName: "Pune", takenAt: at, value: false, type: "bool", source: "local" }],
        }),
      ),
    );
    render(<AdminDeviceSettings />);
    await userEvent.type(screen.getByTestId("filter-setting-key"), "ops.playAD");
    await userEvent.type(screen.getByTestId("filter-setting-value"), "false");
    await userEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(api.fetchSettingsFleet).toHaveBeenCalledWith("ops.playAD", "false");
    expect(await screen.findByTestId("row-setting-SN1")).toHaveTextContent("false");
    expect(screen.getByTestId("fleet-settings-missing")).toHaveTextContent("2 machines have never reported.");
  });

  it("asks for a setting name before searching", async () => {
    render(<AdminDeviceSettings />);
    await userEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(api.fetchSettingsFleet).not.toHaveBeenCalled();
    expect(await screen.findByTestId("fleet-settings-error")).toHaveTextContent("Enter a setting name");
  });
});

describe("Is it live on the machine", () => {
  const list = (over: object = {}) => ({ status: "live", currentVersion: "v1", reportedVersion: "v1", loadedAt: at, ...over });
  const machine = (over: object = {}) =>
    machineSyncSchema.parse({
      sn: "SN1",
      machineName: "Pune",
      online: true,
      reportedAt: at,
      overall: "waiting",
      lists: { menu: list({ status: "waiting", reportedVersion: "v0" }), ads: list({ missing: ["ad9"] }), voices: list() },
      ...over,
    });

  it("shows a chip per list, with how stale a waiting list is and what is not downloaded", async () => {
    api.fetchMachineSync.mockResolvedValue(ok({ machine: machine() }));
    render(<MachineSyncStrip sn="SN1" />);
    const menu = await screen.findByTestId("machine-sync-chips-menu");
    expect(menu).toHaveAttribute("data-state", "waiting");
    expect(menu).toHaveAttribute("title", expect.stringContaining("Last loaded 2026-12-14"));
    expect(screen.getByTestId("machine-sync-chips-ads")).toHaveTextContent("1 not downloaded");
    expect(screen.getByTestId("machine-sync-chips-voices")).toHaveAttribute("data-state", "live");
  });

  it("greys every list out when the machine is offline", async () => {
    api.fetchMachineSync.mockResolvedValue(ok({ machine: machine({ overall: "offline", online: false }) }));
    render(<MachineSyncStrip sn="SN1" />);
    const menu = await screen.findByTestId("machine-sync-chips-menu");
    expect(menu).toHaveAttribute("data-state", "offline");
    expect(menu).toHaveClass("opacity-60");
    expect(screen.getByTestId("machine-sync")).toHaveTextContent("No heartbeat for 3 minutes");
  });

  it("lists the fleet with counts and an overall state per machine", async () => {
    api.fetchFleetSync.mockResolvedValue(ok(fleetSyncSchema.parse({ items: [machine()], counts: { waiting: 1, live: 4 } })));
    render(<AdminMachineSync />);
    expect(await screen.findByTestId("sync-overall-SN1")).toHaveTextContent("Waiting");
    expect(screen.getByTestId("sync-count-live")).toHaveTextContent("Live: 4");
    expect(screen.getByTestId("sync-count-failed")).toHaveTextContent("Failed: 0");
    await userEvent.type(screen.getByTestId("filter-sync-machine"), "Pune");
    await userEvent.click(screen.getByRole("button", { name: "Search" }));
    await vi.waitFor(() => expect(api.fetchFleetSync).toHaveBeenLastCalledWith("Pune"));
  });
});

describe("Partner access to sync status", () => {
  it.each([
    ["a session that ended", "invalid_token"],
    ["the feature switched off", "forbidden"],
    ["a machine that is not theirs", "not_found"],
  ])("hides the machine strip without an error for %s", async (_label, code) => {
    api.fetchMachineSync.mockResolvedValue(fail(code, "No."));
    render(<MachineSyncStrip sn="SN1" />);
    await vi.waitFor(() => expect(api.fetchMachineSync).toHaveBeenCalled());
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(screen.queryByTestId("machine-sync")).not.toBeInTheDocument();
    expect(screen.queryByTestId("sync-error")).not.toBeInTheDocument();
  });

  it("still reports an error that is not a refusal", async () => {
    api.fetchMachineSync.mockResolvedValue(fail("network", "We couldn't reach the server."));
    render(<MachineSyncStrip sn="SN1" />);
    expect(await screen.findByTestId("sync-error")).toBeInTheDocument();
  });

  it("refreshes the strip only when asked", async () => {
    api.fetchMachineSync.mockResolvedValue(ok({ machine: machineSyncSchema.parse({ sn: "SN1", overall: "live", lists: {} }) }));
    render(<MachineSyncStrip sn="SN1" />);
    await userEvent.click(await screen.findByTestId("button-sync-refresh"));
    expect(api.fetchMachineSync).toHaveBeenCalledTimes(2);
  });
});

describe("Ads: are they live on the machines", () => {
  const listOf = (over: object) => ({ status: "live", currentVersion: "v1", reportedVersion: "v1", loadedAt: at, ...over });
  const machines = [
    machineSyncSchema.parse({ sn: "A", machineName: "Pune", online: true, overall: "waiting", lists: { ads: listOf({ status: "waiting", missing: ["ad2"], playing: ["ad1"] }) } }),
    machineSyncSchema.parse({ sn: "B", machineName: "Noida", online: false, overall: "offline", lists: { ads: listOf({ status: "live", playing: ["ad1"] }) } }),
  ];
  const names = new Map([["ad1", "Summer sale"], ["ad2", "Festival"]]);

  it("loads for a partner, maps ad ids to names, and greys out an offline machine", async () => {
    api.fetchFleetSync.mockResolvedValue(ok(fleetSyncSchema.parse({ items: machines, counts: {} })));
    render(<AdsLivePanel adNames={names} auto />);
    expect(await screen.findByTestId("ads-live-state-A")).toHaveTextContent("Waiting");
    expect(api.fetchFleetSync).toHaveBeenCalledWith("");
    expect(screen.getByTestId("ads-live-waiting-A")).toHaveTextContent("older version");
    expect(screen.getByTestId("ads-live-missing-A")).toHaveTextContent("Festival");
    expect(screen.getByTestId("ads-live-playing-A")).toHaveTextContent("Summer sale");
    expect(screen.getByTestId("ads-live-A")).toHaveTextContent("Last loaded 2026-12-14");
    const offline = screen.getByTestId("ads-live-B");
    expect(offline).toHaveClass("opacity-60");
    expect(screen.getByTestId("ads-live-state-B")).toHaveTextContent("Offline");
    expect(screen.queryByTestId("ads-live-playing-B")).not.toBeInTheDocument();
  });

  it("names ads that aren't on this page from the sync response", async () => {
    api.fetchFleetSync.mockResolvedValue(ok(fleetSyncSchema.parse({ items: [machines[0]], counts: {}, adNames: { ad2: "Diwali" } })));
    render(<AdsLivePanel adNames={new Map()} auto />);
    expect(await screen.findByTestId("ads-live-missing-A")).toHaveTextContent("Diwali");
  });

  it("falls back to the id for an ad not on this page", async () => {
    api.fetchFleetSync.mockResolvedValue(ok(fleetSyncSchema.parse({ items: [machines[0]], counts: {} })));
    render(<AdsLivePanel adNames={new Map()} auto />);
    expect(await screen.findByTestId("ads-live-missing-A")).toHaveTextContent("ad2");
  });

  it("waits for a click when it is not automatic, and reads again only on Refresh", async () => {
    api.fetchFleetSync.mockResolvedValue(ok(fleetSyncSchema.parse({ items: machines, counts: {} })));
    render(<AdsLivePanel adNames={names} auto={false} />);
    expect(api.fetchFleetSync).not.toHaveBeenCalled();
    await userEvent.click(screen.getByTestId("button-ads-live-refresh"));
    await screen.findByTestId("ads-live-A");
    await userEvent.click(screen.getByTestId("button-ads-live-refresh"));
    expect(api.fetchFleetSync).toHaveBeenCalledTimes(2);
  });

  it.each(["invalid_token", "forbidden"])("disappears without an error on %s", async (code) => {
    api.fetchFleetSync.mockResolvedValue(fail(code, "No."));
    render(<AdsLivePanel adNames={names} auto />);
    await vi.waitFor(() => expect(api.fetchFleetSync).toHaveBeenCalled());
    await vi.waitFor(() => expect(screen.queryByTestId("ads-live")).not.toBeInTheDocument());
    expect(screen.queryByTestId("ads-live-error")).not.toBeInTheDocument();
  });
});
