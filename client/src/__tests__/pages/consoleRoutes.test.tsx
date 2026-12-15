import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, waitFor } from "@testing-library/react";

const { mockReplace, guard, pathname } = vi.hoisted(() => ({
  mockReplace: vi.fn(),
  guard: { current: { state: "checking", session: null } as unknown },
  pathname: { current: "/admin/orders" },
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace: mockReplace }), usePathname: () => pathname.current }));
vi.mock("@/pages/admin/machines/viewer", () => ({ useMachineGuard: () => guard.current }));
vi.mock("@/pages/admin/AdminShell", () => ({ AdminChecking: () => <p>checking</p> }));
vi.mock("next/dynamic", () => ({ default: () => () => <p data-testid="page" /> }));

import { ConsolePage } from "@/pages/admin/machines/ConsolePage";
import { consoleHref } from "@/pages/admin/machines/consolePaths";
import { matchConsoleRoute } from "@/pages/admin/machines/consoleRoutes";
import { consoleRoute } from "@/pages/admin/machines/consoleServer";

const viewer = (role: string) => ({ state: "ready", session: { role } });

beforeEach(() => {
  vi.clearAllMocks();
  pathname.current = "/admin/orders";
});

describe("consoleHref", () => {
  it("gives each role its own prefix", () => {
    expect(consoleHref("admin")).toBe("/admin/machines");
    expect(consoleHref("admin", "/orders")).toBe("/admin/orders");
    expect(consoleHref("admin", "/?stock=lack")).toBe("/admin/machines?stock=lack");
    expect(consoleHref("franchise", "/orders")).toBe("/franchise/dashboard/console/orders");
    expect(consoleHref("partner", "/")).toBe("/partner/dashboard/console");
    expect(consoleHref("operator", "/?stock=lack")).toBe("/operator/console?stock=lack");
  });
});

describe("matchConsoleRoute", () => {
  it("matches the list, a static page and its detail", () => {
    expect(matchConsoleRoute(undefined)?.route.id).toBe("machines");
    expect(matchConsoleRoute(["orders"])?.route.id).toBe("orders");
    expect(matchConsoleRoute(["orders", "O%201"])).toMatchObject({ route: { id: "order" }, params: { orderId: "O 1" } });
  });

  it("reads new as a page and anything else as an id", () => {
    expect(matchConsoleRoute(["goods", "new"])?.route.id).toBe("good-new");
    expect(matchConsoleRoute(["goods", "G1"])?.route.id).toBe("good");
    expect(matchConsoleRoute(["SN01"])).toMatchObject({ route: { id: "machine" }, params: { sn: "SN01" } });
    expect(matchConsoleRoute(["SN01", "files"])?.route.id).toBe("machine-files");
  });

  it("keeps the ops pages ahead of a machine serial", () => {
    expect(matchConsoleRoute(["alerts"])?.route.id).toBe("alerts");
    expect(matchConsoleRoute(["sync"])?.route.id).toBe("sync");
    expect(matchConsoleRoute(["device-settings"])?.route.id).toBe("device-settings");
  });

  it("matches nothing deeper than a page knows", () => {
    expect(matchConsoleRoute(["orders", "O1", "extra"])).toBeNull();
    expect(matchConsoleRoute(["SN01", "other"])).toBeNull();
  });
});

describe("ConsolePage", () => {
  it("waits while it is not known who is signed in", () => {
    guard.current = { state: "checking", session: null };
    const { getByText } = render(<ConsolePage role="admin" routeId="orders" params={{}} />);
    expect(getByText("checking")).toBeInTheDocument();
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("opens the page for the role the prefix belongs to", () => {
    guard.current = viewer("admin");
    const { getByTestId } = render(<ConsolePage role="admin" routeId="orders" params={{}} />);
    expect(getByTestId("page")).toBeInTheDocument();
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("sends anyone else to the same page under their own prefix", async () => {
    guard.current = viewer("franchise");
    const { queryByTestId } = render(<ConsolePage role="admin" routeId="orders" params={{}} />);
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith("/franchise/dashboard/console/orders"));
    expect(queryByTestId("page")).not.toBeInTheDocument();
  });

  it("sends the admin's machine list to the other role's list, not to a machine called machines", async () => {
    guard.current = viewer("partner");
    pathname.current = "/admin/machines";
    render(<ConsolePage role="admin" routeId="machines" params={{}} />);
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith("/partner/dashboard/console"));
  });
});

describe("the admin's console route", () => {
  const titleOf = async (role: "admin" | "partner", slug: string[]) =>
    (await consoleRoute(role).generateMetadata({ params: Promise.resolve({ slug }) })).title;

  it("reads /admin/machines as the machine list and /admin/machines/<sn> as a machine", async () => {
    expect(await titleOf("admin", ["machines"])).toBe("Machines | MBP machines");
    expect(await titleOf("admin", ["machines", "SN01"])).toBe("Machine | MBP machines");
    expect(await titleOf("admin", ["goods"])).toBe("Drinks | MBP machines");
  });

  it("leaves other roles' paths alone", async () => {
    expect(await titleOf("partner", ["machines"])).toBe("Machine | MBP machines");
  });
});
