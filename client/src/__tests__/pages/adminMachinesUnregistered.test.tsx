import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { adminViewer, type MachineViewer } from "@shared/admin/viewerSchema";
import { unregisteredMachinesSchema } from "@shared/admin/machinesSchema";

const api = vi.hoisted(() => ({
  fetchUnregisteredMachines: vi.fn(),
  dismissUnregisteredMachine: vi.fn(),
  viewer: { current: null as MachineViewer | null },
}));
vi.mock("@/lib/adminMachineApi", () => ({
  fetchUnregisteredMachines: api.fetchUnregisteredMachines,
  dismissUnregisteredMachine: api.dismissUnregisteredMachine,
}));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineGuard: () => ({ state: "ready", session: api.viewer.current }),
}));
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  NoAccess: () => <div data-testid="machines-no-access" />,
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import AdminMachinesUnregistered from "@/pages/admin/AdminMachinesUnregistered";

const minutesAgo = (n: number) => new Date(Date.now() - n * 60_000).toISOString();

const list = (items: Record<string, unknown>[]) => ({
  ok: true,
  data: unregisteredMachinesSchema.parse({ items, total: items.length }),
});

const row = (sn: string, extra: Record<string, unknown> = {}) => ({
  sn,
  firstSeenAt: minutesAgo(600),
  lastSeenAt: minutesAgo(1),
  sightings: 97,
  lastRoute: "device/heart",
  sourceIp: "203.0.113.7",
  userAgent: "okhttp/4.9",
  ...extra,
});

beforeEach(() => {
  vi.clearAllMocks();
  api.viewer.current = adminViewer("Ops", "o@x.in");
  api.dismissUnregisteredMachine.mockResolvedValue({ ok: true, data: { dismissed: true } });
});

describe("unregistered machines", () => {
  it("lists each serial with when it was seen and what it last called", async () => {
    api.fetchUnregisteredMachines.mockResolvedValue(list([row("GS805NEW0001")]));
    render(<AdminMachinesUnregistered />);
    const line = await screen.findByTestId("row-unregistered-GS805NEW0001");
    expect(line).toHaveTextContent("GS805NEW0001");
    expect(line).toHaveTextContent("device/heart");
    expect(line).toHaveTextContent("203.0.113.7");
  });

  it("marks a serial that called in the last few minutes, and not an old one", async () => {
    api.fetchUnregisteredMachines.mockResolvedValue(list([row("FRESH0001"), row("STALE0001", { lastSeenAt: minutesAgo(90) })]));
    render(<AdminMachinesUnregistered />);
    expect(await screen.findByTestId("calling-FRESH0001")).toBeInTheDocument();
    expect(screen.queryByTestId("calling-STALE0001")).not.toBeInTheDocument();
  });

  it("shows a dash where the backend sent nothing", async () => {
    api.fetchUnregisteredMachines.mockResolvedValue(list([row("BARE0001", { lastRoute: null, sourceIp: null, userAgent: null })]));
    render(<AdminMachinesUnregistered />);
    const line = await screen.findByTestId("row-unregistered-BARE0001");
    expect(within(line).getAllByText("—").length).toBeGreaterThanOrEqual(2);
  });

  it("opens the add machine form with the serial filled in", async () => {
    api.fetchUnregisteredMachines.mockResolvedValue(list([row("GS805NEW0001")]));
    render(<AdminMachinesUnregistered />);
    const register = await screen.findByTestId("button-register-GS805NEW0001");
    expect(register).toHaveAttribute("href", "/admin/new?sn=GS805NEW0001");
  });

  it("asks before dismissing, then removes it and reloads", async () => {
    api.fetchUnregisteredMachines.mockResolvedValueOnce(list([row("GS805NEW0001")])).mockResolvedValue(list([]));
    render(<AdminMachinesUnregistered />);
    fireEvent.click(await screen.findByTestId("button-dismiss-GS805NEW0001"));
    expect(api.dismissUnregisteredMachine).not.toHaveBeenCalled();
    fireEvent.click(await screen.findByTestId("dialog-dismiss-unregistered-confirm"));
    await waitFor(() => expect(api.dismissUnregisteredMachine).toHaveBeenCalledWith("GS805NEW0001"));
    await waitFor(() => expect(screen.queryByTestId("row-unregistered-GS805NEW0001")).not.toBeInTheDocument());
  });

  it("hides Dismiss without the right to add machines", async () => {
    const viewer = adminViewer("Ops", "o@x.in");
    api.viewer.current = { ...viewer, can: new Set([...viewer.can].filter((p) => p !== "machines.add.edit")) };
    api.fetchUnregisteredMachines.mockResolvedValue(list([row("GS805NEW0001")]));
    render(<AdminMachinesUnregistered />);
    await screen.findByTestId("row-unregistered-GS805NEW0001");
    expect(screen.queryByTestId("button-dismiss-GS805NEW0001")).not.toBeInTheDocument();
  });

  it("says so when no unknown machine has called", async () => {
    api.fetchUnregisteredMachines.mockResolvedValue(list([]));
    render(<AdminMachinesUnregistered />);
    expect(await screen.findByText("No unknown machines have contacted us.")).toBeInTheDocument();
  });

  it("shows the problem when the list cannot be loaded", async () => {
    api.fetchUnregisteredMachines.mockResolvedValue({ ok: false, error: { code: "forbidden", message: "Not allowed." }, issues: [] });
    render(<AdminMachinesUnregistered />);
    expect(await screen.findByTestId("unregistered-error")).toHaveTextContent("Not allowed.");
  });

  it("is closed to anyone but an admin, without asking for the list", async () => {
    api.viewer.current = { ...adminViewer("Acme", "p@x.in"), role: "partner" };
    render(<AdminMachinesUnregistered />);
    expect(screen.getByTestId("machines-no-access")).toBeInTheDocument();
    expect(api.fetchUnregisteredMachines).not.toHaveBeenCalled();
  });
});
