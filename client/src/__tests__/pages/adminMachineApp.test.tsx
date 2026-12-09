import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { MachineViewer, Permission } from "@shared/admin/viewerSchema";

const { mockFetchMachines, viewerRef } = vi.hoisted(() => ({
  mockFetchMachines: vi.fn(),
  viewerRef: { current: null as MachineViewer | null },
}));
vi.mock("@/lib/adminMachineApi", () => ({
  fetchMachines: mockFetchMachines,
  fetchMachineSummary: vi.fn(async () => ({ ok: true, data: { machines: 3, online: 2, offline: 1, faulty: 0, lowStock: 0, restartPending: 0 } })),
  fetchModels: vi.fn(async () => ({ ok: true, data: { items: [] } })),
  fetchBackups: vi.fn(async () => ({ ok: true, data: { items: [] } })),
  fetchBackup: vi.fn(),
  updateMachine: vi.fn(),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineGuard: () => ({ state: "ready", session: viewerRef.current }),
}));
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

import { machineListSchema, machineSchema } from "@shared/admin/machinesSchema";
import AdminMachines from "@/pages/admin/AdminMachines";
import { AppPanel } from "@/pages/admin/machines/AppPanel";
import { MachineSettingsTab } from "@/pages/admin/machines/MachineSettingsTab";
import { appVersionLabel, isStaleReport, seesApp } from "@/pages/admin/machines/appRules";

const viewer = (role: MachineViewer["role"], can: Permission[]): MachineViewer => ({
  role,
  name: "Someone",
  email: "s@x.in",
  operatorId: null,
  franchiseId: null,
  partnerId: null,
  partnerType: null,
  partnerName: null,
  can: new Set(can),
});

const row = (sn: string, extra: Record<string, unknown> = {}) => ({
  sn,
  deviceExtNo: `E${sn}`,
  name: `Machine ${sn}`,
  modelId: "1",
  modelName: "P1",
  enabled: true,
  online: true,
  lastSeenAt: new Date().toISOString(),
  runStatus: 1,
  faultStatus: "normal",
  faultRemark: "",
  statusAt: null,
  stockStatus: "normal",
  stockRemark: "",
  restartPending: false,
  ...extra,
});

const appRow = (sn: string, extra: Record<string, unknown> = {}) =>
  row(sn, {
    appVersionCode: 4,
    appVersionName: "0.4.1",
    appBuild: "release_28f664f",
    appReportedAt: new Date().toISOString(),
    updateState: "idle",
    updateTarget: null,
    updateError: null,
    gsApps: { "com.yj.coffeemachines": "disabled", "com.gs.operation": "absent" },
    gsEnabled: false,
    offeredVersionCode: null,
    ...extra,
  });

const unreported = (sn: string) =>
  row(sn, {
    appVersionCode: null,
    appVersionName: null,
    appBuild: null,
    appReportedAt: null,
    updateState: null,
    updateTarget: null,
    updateError: null,
    gsApps: null,
    gsEnabled: false,
    offeredVersionCode: null,
  });

const fullMachine = (extra: Record<string, unknown>) =>
  machineSchema.parse({
    ...row("SN1"),
    protocol: "mqtt",
    hardwareVersion: "1",
    servicePhone: "",
    address: "",
    latitude: null,
    longitude: null,
    firstSeenAt: null,
    lastBootAt: null,
    version: 1,
    createdAt: null,
    updatedAt: null,
    ...extra,
  });

describe("app fields in the shared schema", () => {
  it("leaves them undefined for a caller who is not an admin", () => {
    const parsed = machineListSchema.parse({ items: [row("A")], total: 1 });
    expect(parsed.items[0]!.appVersionCode).toBeUndefined();
    expect(parsed.appVersions).toBeUndefined();
    expect(seesApp(parsed.items[0]!)).toBe(false);
  });

  it("keeps null for an admin and a machine that has not reported", () => {
    const parsed = machineListSchema.parse({ items: [unreported("A")], total: 1, appVersions: [] });
    expect(parsed.items[0]!.appVersionCode).toBeNull();
    expect(seesApp(parsed.items[0]!)).toBe(true);
    expect(parsed.appVersions).toEqual([]);
  });

  it("reads an unknown update state as nothing rather than refusing the page", () => {
    const parsed = machineListSchema.parse({ items: [appRow("A", { updateState: "rebooting" })], total: 1 });
    expect(parsed.items[0]!.updateState).toBeNull();
  });
});

describe("app rules", () => {
  it("shows a version by name and number, or by number alone", () => {
    expect(appVersionLabel("0.4.1", 4)).toBe("0.4.1 (4)");
    expect(appVersionLabel(null, 4)).toBe("4");
    expect(appVersionLabel(null, null)).toBe("—");
  });

  it("calls a report older than a few minutes stale", () => {
    const now = Date.parse("2026-12-05T10:00:00Z");
    expect(isStaleReport("2026-12-05T09:58:00Z", now)).toBe(false);
    expect(isStaleReport("2026-12-05T09:50:00Z", now)).toBe(true);
    expect(isStaleReport(null, now)).toBe(true);
  });
});

describe("App version in the machine's settings", () => {
  const settings = (machine: ReturnType<typeof fullMachine>) =>
    render(<MachineSettingsTab machine={machine} models={[]} online onReload={async () => machine} onSaved={() => undefined} />);

  it("shows the version among the machine facts", () => {
    settings(fullMachine(appRow("SN1")));
    expect(screen.getByTestId("fact-app-version")).toHaveTextContent("0.4.1 (4)");
  });

  it("says when the machine has not reported one", () => {
    settings(fullMachine(unreported("SN1")));
    expect(screen.getByTestId("fact-app-version")).toHaveTextContent("Not reported yet");
  });

  it("shows nothing about the app to a caller who is not an admin", () => {
    settings(fullMachine({}));
    expect(screen.queryByTestId("fact-app-version")).not.toBeInTheDocument();
  });
});

describe("App panel on the machine page", () => {
  it("shows nothing to a caller who is not an admin", () => {
    const { container } = render(<AppPanel machine={fullMachine({})} online />);
    expect(container).toBeEmptyDOMElement();
  });

  it("says a machine that never reported has not", () => {
    render(<AppPanel machine={fullMachine(unreported("SN1"))} online />);
    expect(screen.getByTestId("app-not-reported")).toBeInTheDocument();
  });

  it("shows version, build, update state and the vendor apps by their friendly names", () => {
    render(<AppPanel machine={fullMachine(appRow("SN1", { offeredVersionCode: 5 }))} online />);
    expect(screen.getByTestId("app-version")).toHaveTextContent("0.4.1 (4)");
    expect(screen.getByTestId("app-build")).toHaveTextContent("release_28f664f");
    expect(screen.getByTestId("app-update-state")).toHaveTextContent("Up to date");
    expect(screen.getByTestId("app-offered")).toHaveTextContent("5");
    expect(screen.getByTestId("gs-com.yj.coffeemachines")).toHaveTextContent("Vendor vending app");
    expect(screen.getByTestId("gs-com.gs.operation")).toHaveTextContent("Vendor support tool");
    expect(screen.queryByTestId("app-gs-enabled")).not.toBeInTheDocument();
  });

  it("puts the reason under a failed update and flags GS in red", () => {
    render(
      <AppPanel
        machine={fullMachine(appRow("SN1", { updateState: "failed", updateTarget: 5, updateError: "not enough space", gsEnabled: true, gsApps: { "com.yj.coffeemachines": "enabled" } }))}
        online
      />,
    );
    expect(screen.getByTestId("app-update-state")).toHaveTextContent("Update failed");
    expect(screen.getByTestId("app-update-error")).toHaveTextContent("not enough space");
    expect(screen.getByTestId("app-gs-enabled")).toBeInTheDocument();
    expect(screen.getByTestId("gs-com.yj.coffeemachines")).toHaveTextContent("Enabled");
  });

  it("greys a state reported long ago by a machine that is offline, and says when", () => {
    render(<AppPanel machine={fullMachine(appRow("SN1", { updateState: "failed", appReportedAt: "2026-01-01T00:00:00Z" }))} online={false} />);
    expect(screen.getByTestId("app-update-state").className).toContain("text-muted-foreground");
    expect(screen.getByTestId("app-update-stale")).toHaveTextContent("as of");
  });
});

describe("App columns on the machines list", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    viewerRef.current = viewer("admin", ["machines.list.view"]);
  });

  it("shows nothing new when the response carries no app fields", async () => {
    viewerRef.current = viewer("franchise", ["machines.list.view"]);
    mockFetchMachines.mockResolvedValue({ ok: true, data: machineListSchema.parse({ items: [row("A")], total: 1 }) });
    render(<AdminMachines />);
    await screen.findByTestId("row-machine-A");
    expect(screen.queryByText("App")).not.toBeInTheDocument();
    expect(screen.queryByTestId("app-strip")).not.toBeInTheDocument();
    expect(screen.queryByTestId("filter-app-version")).not.toBeInTheDocument();
    expect(mockFetchMachines).toHaveBeenCalledTimes(1);
  });

  it("shows App and GS columns, a dash for a machine that has not reported, and a red badge for GS", async () => {
    mockFetchMachines.mockImplementation(async (filters: Record<string, unknown>) => ({
      ok: true,
      data: machineListSchema.parse({
        items: [appRow("A"), unreported("B"), appRow("C", { gsEnabled: true })],
        total: filters["gsEnabled"] === "yes" ? 1 : 3,
        appVersions: [{ versionCode: 4, versionName: "0.4.1", machines: 2 }],
      }),
    }));
    render(<AdminMachines />);
    await screen.findByTestId("row-machine-A");
    expect(screen.getByTestId("app-A")).toHaveTextContent("0.4.1(4)");
    expect(screen.getByTestId("app-A")).toHaveAttribute("title", "release_28f664f");
    expect(screen.getByTestId("app-B")).toHaveTextContent("—");
    expect(screen.queryByTestId("gs-A")).not.toBeInTheDocument();
    expect(screen.getByTestId("gs-C")).toHaveTextContent("Enabled");
  });

  it("filters by a version picked from the counts, and by the other filters", async () => {
    mockFetchMachines.mockResolvedValue({
      ok: true,
      data: machineListSchema.parse({
        items: [appRow("A")],
        total: 1,
        appVersions: [
          { versionCode: 4, versionName: "0.4.1", machines: 2 },
          { versionCode: 3, versionName: "0.4.0", machines: 1 },
        ],
      }),
    });
    render(<AdminMachines />);
    const chip = await screen.findByTestId("app-version-4");
    expect(chip).toHaveTextContent("0.4.1 · 2 machines");
    expect(screen.getByTestId("app-version-3")).toHaveTextContent("0.4.0 · 1 machine");

    fireEvent.click(chip);
    await waitFor(() => expect(mockFetchMachines.mock.calls.at(-1)![0]).toMatchObject({ appVersion: 4 }));

    fireEvent.click(screen.getByTestId("filter-not-latest"));
    await waitFor(() => expect(mockFetchMachines.mock.calls.at(-1)![0]).toMatchObject({ appVersion: 4, notLatest: "yes" }));

    fireEvent.change(screen.getByTestId("filter-update-state"), { target: { value: "failed" } });
    await waitFor(() => expect(mockFetchMachines.mock.calls.at(-1)![0]).toMatchObject({ updateState: "failed" }));

    fireEvent.click(screen.getByTestId("button-reset"));
    await waitFor(() => expect(mockFetchMachines.mock.calls.at(-1)![0]).not.toHaveProperty("appVersion", 4));
  });

  it("flags GS enabled and failed updates where the admin already looks, and links them to the filtered list", async () => {
    mockFetchMachines.mockImplementation(async (filters: Record<string, unknown>) => ({
      ok: true,
      data: machineListSchema.parse({
        items: [appRow("A")],
        total: filters["gsEnabled"] === "yes" ? 2 : filters["updateState"] === "failed" ? 3 : 9,
        appVersions: [{ versionCode: 4, versionName: "0.4.1", machines: 9 }],
      }),
    }));
    render(<AdminMachines />);
    const gs = await screen.findByTestId("flag-gs");
    expect(gs).toHaveTextContent("GS enabled on 2");
    expect(within(screen.getByTestId("app-strip")).getByTestId("flag-update-failed")).toHaveTextContent("Update failed on 3");

    fireEvent.click(gs);
    await waitFor(() => expect(mockFetchMachines.mock.calls.at(-1)![0]).toMatchObject({ gsEnabled: "yes" }));
  });
});
