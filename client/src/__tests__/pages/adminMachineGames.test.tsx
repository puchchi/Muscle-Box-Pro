import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const api = vi.hoisted(() => ({ fetchGameStats: vi.fn(), session: { role: "admin" as "admin" | "franchise" } }));
vi.mock("@/lib/adminOpsApi", () => ({ machineOpsConfigured: () => true, fetchGameStats: api.fetchGameStats }));
vi.mock("@/lib/adminMachineApi", () => ({ fetchOrderStats: vi.fn(), fetchSalesStats: vi.fn(), fetchAdStats: vi.fn() }));
vi.mock("@/lib/adminOwnershipApi", () => ({
  fetchOwnerChoices: vi.fn(async () => ({ ok: false, error: { code: "forbidden", message: "" }, issues: [] })),
}));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => {
  const { adminViewer } = await import("@shared/admin/viewerSchema");
  return {
    ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
    useMachineGuard: () => ({ state: "ready", session: { ...adminViewer("A", "a@x.in"), role: api.session.role } }),
  };
});
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("next/navigation", () => ({
  usePathname: () => "/admin/statistics",
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams({ report: "games" }),
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { gameStatsSchema } from "@shared/admin/opsSchema";
import AdminMachineStatistics from "@/pages/admin/AdminMachineStatistics";
import { hourLabel, percent, seconds1, sumByGame, withRates } from "@/pages/admin/machines/statsRules";

const ok = <T,>(data: T) => ({ ok: true, data });
const figures = (shown: number, touched: number, hidden: number, seconds: number) => withRates({ shown, touched, hidden, seconds });

const report = gameStatsSchema.parse({
  period: "day",
  from: "2026-12-01",
  to: "2026-12-20",
  rows: [
    { period: "2026-12-20", sn: "GS805A", deviceExtNo: "MB-0007", machineName: "Gym A", game: "stack", ...figures(4, 2, 1, 85) },
    { period: "2026-12-20", sn: "GS805B", deviceExtNo: "", machineName: "", game: "stack", ...figures(2, 2, 0, 20) },
    { period: "2026-12-19", sn: "GS805A", deviceExtNo: "MB-0007", machineName: "Gym A", game: "snake", ...figures(0, 0, 0, 0) },
  ],
  byHour: [{ hour: 10, game: "stack", ...figures(2, 1, 0, 40) }],
  totals: figures(6, 4, 1, 105),
});

beforeEach(() => {
  vi.clearAllMocks();
  api.session.role = "admin";
});

describe("rates", () => {
  it("shows a dash for no showings and a percentage otherwise", () => {
    expect(percent(null)).toBe("—");
    expect(percent(0.5)).toBe("50%");
    expect(percent(0.6667)).toBe("66.7%");
    expect(seconds1(null)).toBe("—");
    expect(seconds1(21.3)).toBe("21.3 s");
    expect(hourLabel(9)).toBe("09:00 to 09:59");
    expect(withRates({ shown: 0, touched: 0, hidden: 0, seconds: 0 })).toMatchObject({ touchRate: null, hideRate: null, avgSeconds: null });
  });

  it("sums rows across machines per game, most shown first, with the rates recomputed", () => {
    const [first, second] = sumByGame(report.rows);
    expect(first).toMatchObject({ game: "stack", shown: 6, touched: 4, hidden: 1, seconds: 105, touchRate: 0.6667, hideRate: 0.1667, avgSeconds: 17.5 });
    expect(second).toMatchObject({ game: "snake", shown: 0, touchRate: null });
  });
});

describe("Games report", () => {
  it("loads the range and shows totals, rows with rates, per-game sums and the busiest hours", async () => {
    api.fetchGameStats.mockResolvedValue(ok(report));
    render(<AdminMachineStatistics />);
    expect(await screen.findByTestId("total-shown")).toHaveTextContent("6");
    expect(api.fetchGameStats).toHaveBeenCalledWith(expect.objectContaining({ period: "day", game: undefined }));
    expect(screen.getByTestId("total-touched")).toHaveTextContent("4 (66.7%)");
    expect(screen.getByTestId("total-hidden")).toHaveTextContent("1 (16.7%)");
    expect(screen.getByTestId("total-avg")).toHaveTextContent("17.5 s");
    const row = screen.getByTestId("game-row-2026-12-20-GS805A-stack");
    expect(row).toHaveTextContent("2 (50%)");
    expect(row).toHaveTextContent("1 (25%)");
    expect(screen.getByTestId("game-row-2026-12-19-GS805A-snake")).toHaveTextContent("(—)");
    expect(within(screen.getByTestId("game-total-stack")).getByText("66.7%")).toBeInTheDocument();
    expect(screen.getByTestId("game-hour-10-stack")).toHaveTextContent("10:00 to 10:59");
    expect(screen.getByTestId("games-note")).toHaveTextContent("first report only starts the counting");
  });

  it("says there are no plays yet when nothing came back", async () => {
    api.fetchGameStats.mockResolvedValue(ok(gameStatsSchema.parse({ ...report, rows: [], byHour: [], totals: figures(0, 0, 0, 0) })));
    render(<AdminMachineStatistics />);
    expect(await screen.findByText("No game plays yet.")).toBeInTheDocument();
    expect(screen.queryByTestId("games-by-hour")).not.toBeInTheDocument();
    expect(screen.getByTestId("total-touched")).toHaveTextContent("0 (—)");
  });

  it("sends the machine text and the game text", async () => {
    api.fetchGameStats.mockResolvedValue(ok(report));
    render(<AdminMachineStatistics />);
    await screen.findByTestId("total-shown");
    await userEvent.type(screen.getByTestId("filter-machine"), "Gym");
    await userEvent.type(screen.getByTestId("filter-game"), "stack");
    await userEvent.click(screen.getByRole("button", { name: "Search" }));
    await vi.waitFor(() => expect(api.fetchGameStats).toHaveBeenLastCalledWith(expect.objectContaining({ machine: "Gym", game: "stack" })));
    expect(screen.queryByTestId("filter-pay")).not.toBeInTheDocument();
  });

  it("does not offer the Games tab to a franchise session", async () => {
    api.session.role = "franchise";
    render(<AdminMachineStatistics />);
    expect(await screen.findByTestId("tab-orders")).toBeInTheDocument();
    expect(screen.queryByTestId("tab-games")).not.toBeInTheDocument();
    expect(api.fetchGameStats).not.toHaveBeenCalled();
  });
});
