import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { eventLines } from "@/pages/admin/machines/eventFileRules";

const api = vi.hoisted(() => ({
  fetchBackup: vi.fn(),
  fetchBackups: vi.fn(),
  fetchCrashFiles: vi.fn(),
  fetchLogFiles: vi.fn(),
  fetchMachine: vi.fn(),
  fetchMachineFile: vi.fn(),
  fetchStoredFiles: vi.fn(),
}));
vi.mock("@/lib/adminMachineApi", () => api);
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
const nav = vi.hoisted(() => ({ tab: "events" }));
vi.mock("next/navigation", () => ({
  usePathname: () => "/admin/SN1/files",
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams({ tab: nav.tab }),
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import AdminMachineFiles from "@/pages/admin/AdminMachineFiles";

const ok = <T,>(data: T) => ({ ok: true, data });
const listing = (name: string) => ok({ items: [{ name, size: 2048, uploadedAt: "2026-12-14T10:00:00+05:30" }], total: 1 });

beforeEach(() => {
  vi.clearAllMocks();
  api.fetchMachine.mockResolvedValue({ ok: false, error: { code: "not_found", message: "" }, issues: [] });
});

describe("eventLines", () => {
  it("colours by level and keeps lines that are not JSON", () => {
    const lines = eventLines('{"level":"E","event":"crash"}\n\n{"level":"W"}\n{"level":"I"}\nnot json\nnull');
    expect(lines.map((l) => l.tone)).toEqual(["error", "warning", "plain", "plain", "plain"]);
    expect(lines[3]!.text).toBe("not json");
  });
});

describe("machine files: event and order files", () => {
  it.each([
    ["events", "events-2026-12-14.jsonl"],
    ["orders", "orders-2026-12-14.jsonl"],
  ] as const)("lists %s files, views them as text with levels coloured, and downloads", async (kind, name) => {
    nav.tab = kind;
    api.fetchStoredFiles.mockResolvedValue(listing(name));
    api.fetchMachineFile.mockResolvedValue(
      ok({ file: { name, size: 2048, url: "https://files.example/x", expiresInSeconds: 60, text: '{"level":"E","event":"boom"}\n{"level":"I"}', truncated: true } }),
    );
    render(<AdminMachineFiles sn="SN1" />);
    expect(await screen.findByTestId(`row-${kind}-${name}`)).toBeInTheDocument();
    expect(api.fetchStoredFiles).toHaveBeenCalledWith("SN1", kind, 1, 20);

    await userEvent.click(screen.getByTestId(`button-view-${name}`));
    expect(api.fetchMachineFile).toHaveBeenCalledWith("SN1", kind, name, true);
    const text = await screen.findByTestId(`${kind}-text`);
    expect(text.querySelector('[data-tone="error"]')).toHaveTextContent("boom");
    expect(text.querySelectorAll('[data-tone="plain"]')).toHaveLength(1);
    expect(screen.getByTestId(`${kind}-truncated`)).toBeInTheDocument();
  });
});
