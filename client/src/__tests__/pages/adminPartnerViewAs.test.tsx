import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: nav.push, replace: vi.fn() }),
  usePathname: () => "/admin/partners/p1/view/console",
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
const nav = vi.hoisted(() => ({ push: vi.fn() }));

const { mockFetchSession } = vi.hoisted(() => ({ mockFetchSession: vi.fn() }));
vi.mock("@/lib/adminSession", () => ({ ADMIN_SESSION_QUERY_KEY: ["admin-session"], fetchAdminSession: mockFetchSession, signOutAsAdmin: vi.fn() }));
const api = vi.hoisted(() => ({ fetchPartner: vi.fn(), fetchViewer: vi.fn() }));
vi.mock("@/lib/partnersApi", () => ({ fetchPartner: api.fetchPartner }));
vi.mock("@/lib/adminMachineApi", () => ({ fetchViewer: api.fetchViewer }));
vi.mock("@/lib/queryClient", () => ({ queryClient: { removeQueries: vi.fn(), invalidateQueries: vi.fn() } }));

import { apiRequest, machineApiRequest } from "@/lib/apiClient";
import { consoleHref } from "@/pages/admin/machines/consolePaths";
import { resolveViewer } from "@/pages/admin/machines/viewer";
import { ViewAsFrame, useViewAsPartner, viewAsConsoleBase, viewAsRoleFor } from "@/pages/admin/partners/ViewAsFrame";
import { VIEW_AS_HEADER, currentViewAs, isViewAsReadOnly, setViewAs, viewAsBase, viewAsHeaders } from "@/lib/viewAs";
import { viewerSchema } from "@shared/admin/viewerSchema";
import { partner } from "@/test/partnerFixture";

const fetchMock = vi.fn();

const respond = (status: number, body: unknown) =>
  fetchMock.mockResolvedValue({ ok: status >= 200 && status < 300, status, text: async () => JSON.stringify(body) });

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("fetch", fetchMock);
  setViewAs(null);
  mockFetchSession.mockResolvedValue({ email: "ops@x.in", role: "admin", displayName: "Ops", expiresAt: "2999-01-01T00:00:00.000Z" });
});

afterEach(() => {
  setViewAs(null);
  vi.unstubAllGlobals();
});

const view = { partnerId: "p1", name: "Acme HQ", role: "partner" as const, base: "/admin/partners/p1/view/console" };

describe("the view-as state", () => {
  it("sends the header only while a view is set", async () => {
    respond(200, {});
    await apiRequest("GET", "/me");
    expect(fetchMock.mock.calls[0]![1].headers).not.toHaveProperty(VIEW_AS_HEADER);

    setViewAs(view);
    expect(viewAsHeaders()).toEqual({ [VIEW_AS_HEADER]: "p1" });
    await apiRequest("GET", "/me");
    expect(fetchMock.mock.calls[1]![1].headers).toMatchObject({ [VIEW_AS_HEADER]: "p1" });

    setViewAs(null);
    await apiRequest("GET", "/me");
    expect(fetchMock.mock.calls[2]![1].headers).not.toHaveProperty(VIEW_AS_HEADER);
  });

  it("keeps the admin's sign-in when a request made while viewing is refused with 401", async () => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_MBP_API_URL", "https://sandbox.example.test/sandbox");
    const client = await import("@/lib/apiClient");
    const views = await import("@/lib/viewAs");
    client.rememberBearerSession("v1.token");
    expect(client.hasBearerSession()).toBe(true);
    respond(401, { code: "invalid_token" });

    views.setViewAs(view);
    await client.apiRequest("GET", "/partner/portal");
    expect(client.hasBearerSession()).toBe(true);

    views.setViewAs(null);
    await client.apiRequest("GET", "/admin/me");
    expect(client.hasBearerSession()).toBe(false);
    vi.unstubAllEnvs();
  });

  it("says a refused write in the partner's words, not as a missing permission", async () => {
    setViewAs(view);
    respond(403, { code: "view_as_read_only", message: "Read only." });
    const result = await machineApiRequest("POST", "/machines/SN1/stock/restock", {});
    expect(result).toMatchObject({ ok: false });
    expect(!result.ok && result.error.message).toBe("You are viewing as Acme HQ. Nothing can be changed here.");
    expect(isViewAsReadOnly({ code: "view_as_read_only" })).toBe(true);
    expect(isViewAsReadOnly({ code: "forbidden" })).toBe(false);
  });

  it("keeps console links inside the view, for its own role only", () => {
    expect(consoleHref("partner", "/orders")).toBe("/partner/dashboard/console/orders");
    setViewAs(view);
    expect(consoleHref("partner", "/orders")).toBe("/admin/partners/p1/view/console/orders");
    expect(consoleHref("partner")).toBe("/admin/partners/p1/view/console");
    expect(consoleHref("admin", "/orders")).toBe("/admin-machines-dashboard/orders");
    expect(viewAsBase("franchise")).toBeNull();
  });

  it("never falls back to the admin's own viewer", async () => {
    setViewAs(view);
    api.fetchViewer.mockResolvedValue({ ok: false, error: { code: "network", message: "x" }, issues: [] });
    expect(await resolveViewer()).toBeNull();
    expect(mockFetchSession).not.toHaveBeenCalled();
  });

  it("picks the role a partner signs in as", () => {
    expect(viewAsRoleFor({ partnerType: "franchise" })).toBe("franchise");
    for (const type of ["gym", "office", "mall", "wellness_center"] as const) expect(viewAsRoleFor({ partnerType: type })).toBe("partner");
    expect(viewAsConsoleBase("a b")).toBe("/admin/partners/a%20b/view/console");
  });
});

const meOf = (over: Record<string, unknown> = {}) =>
  viewerSchema.parse({ role: "partner", name: "Acme HQ", email: "ops@acme.in", franchiseId: null, partnerId: "p1", partnerType: "office", partnerName: "Acme HQ", can: ["machines.list.view"], ...over });

function Probe() {
  const ready = useViewAsPartner();
  return <p data-testid="probe">{ready ? `${ready.role}:${currentViewAs()?.partnerId}` : "none"}</p>;
}

describe("the view-as frame", () => {
  it("opens the partner's view, banners it read only, and clears everything on the way out", async () => {
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ name: "Acme HQ" }), inviteSent: false } });
    api.fetchViewer.mockImplementation(async () => {
      expect(currentViewAs()?.partnerId).toBe("p1");
      return { ok: true, data: meOf() };
    });
    const { unmount } = render(
      <ViewAsFrame partnerId="p1">
        <Probe />
      </ViewAsFrame>,
    );
    expect(await screen.findByTestId("probe")).toHaveTextContent("partner:p1");
    expect(screen.getByTestId("view-as-banner")).toHaveTextContent("Viewing as Acme HQ (Office). Read only.");
    expect(screen.getByTestId("view-as-exit")).toHaveAttribute("href", "/admin/partners/p1");
    unmount();
    expect(currentViewAs()).toBeNull();
  });

  it("views a franchise as a franchise", async () => {
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ partnerType: "franchise", name: "Northline" }), inviteSent: false } });
    api.fetchViewer.mockResolvedValue({ ok: true, data: meOf({ role: "franchise", partnerType: null }) });
    render(
      <ViewAsFrame partnerId="p1">
        <Probe />
      </ViewAsFrame>,
    );
    expect(await screen.findByTestId("probe")).toHaveTextContent("franchise:p1");
  });

  it("explains itself when the partner or its view cannot be opened, and sets nothing", async () => {
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner(), inviteSent: false } });
    api.fetchViewer.mockResolvedValue({ ok: false, error: { code: "forbidden", message: "You cannot view as a partner." }, issues: [] });
    render(
      <ViewAsFrame partnerId="p1">
        <Probe />
      </ViewAsFrame>,
    );
    expect(await screen.findByTestId("view-as-error")).toHaveTextContent("You cannot view as a partner.");
    expect(screen.queryByTestId("probe")).not.toBeInTheDocument();
    expect(screen.getByTestId("view-as-back")).toHaveAttribute("href", "/admin/partners/p1");
    expect(currentViewAs()).toBeNull();
  });

  it("shows the reason when the partner does not exist", async () => {
    api.fetchPartner.mockResolvedValue({ ok: false, error: { code: "network", message: "Not found" }, issues: [] });
    render(
      <ViewAsFrame partnerId="nope">
        <Probe />
      </ViewAsFrame>,
    );
    expect(await screen.findByTestId("view-as-error")).toHaveTextContent("Not found");
    expect(api.fetchViewer).not.toHaveBeenCalled();
  });
});
