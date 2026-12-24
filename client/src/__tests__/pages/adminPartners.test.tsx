import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const search = vi.hoisted(() => ({ value: "" }));
vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ replace: vi.fn(), push: vi.fn() })),
  usePathname: vi.fn(() => "/admin/partners"),
  useSearchParams: () => new URLSearchParams(search.value),
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const { mockFetchSession } = vi.hoisted(() => ({ mockFetchSession: vi.fn() }));
vi.mock("@/lib/adminSession", () => ({
  ADMIN_SESSION_QUERY_KEY: ["admin-session"],
  fetchAdminSession: mockFetchSession,
  signOutAsAdmin: vi.fn(),
}));

const { mockFetchPartners } = vi.hoisted(() => ({ mockFetchPartners: vi.fn() }));
vi.mock("@/lib/partnersApi", () => ({ fetchPartners: mockFetchPartners, PARTNERS_QUERY_KEY: ["admin", "partners"] }));
vi.mock("@/lib/queryClient", () => ({ queryClient: { invalidateQueries: vi.fn(), removeQueries: vi.fn() } }));

import AdminPartners from "@/pages/admin/AdminPartners";
import { checkPartnerFields, partnerListSchema, partnerStatusLabel } from "@shared/admin/partners";
import { partnerList } from "@/test/partnerFixture";

const SESSION = { email: "ops@muscleboxpro.com", role: "admin", displayName: "Ops", expiresAt: "2999-01-01T00:00:00.000Z" };

beforeEach(() => {
  vi.clearAllMocks();
  search.value = "";
  window.history.replaceState(null, "", "/admin/partners");
  mockFetchSession.mockResolvedValue(SESSION);
});

describe("the partner schema", () => {
  it("fills in what a row may leave out", () => {
    const list = partnerListSchema.parse({
      items: [{ partnerId: "p", partnerType: "mall", name: "Mall", email: "m@x.in", phone: "9", status: "draft", machineCount: 0, createdAt: "2026-01-01T00:00:00Z" }],
    });
    expect(list.items[0]).toMatchObject({ features: [], materialSet: null, franchise: null, hasOnboarding: false });
    expect(list.nextCursor).toBeNull();
  });

  it("refuses a type it does not know", () => {
    expect(partnerListSchema.safeParse({ items: [{ partnerId: "p", partnerType: "kiosk", name: "", email: "", phone: "", status: "", machineCount: 0, createdAt: "" }] }).success).toBe(false);
  });

  it("words a status the backend adds later instead of showing nothing", () => {
    expect(partnerStatusLabel("active")).toBe("Active");
    expect(partnerStatusLabel("deposit_paid")).toBe("Deposit paid");
  });
});

describe("checkPartnerFields", () => {
  it("accepts and tidies a name, an email and a phone", () => {
    expect(checkPartnerFields({ name: "  Acme HQ ", email: " Ops@Acme.IN ", phone: " 98765 43210 " }).fields).toEqual({
      name: "Acme HQ",
      email: "ops@acme.in",
      phone: "98765 43210",
    });
  });

  it("says what is wrong with each, and only checks the fields asked for", () => {
    const { errors, fields } = checkPartnerFields({ name: "A", email: "nope", phone: "12" });
    expect(fields).toBeNull();
    expect(errors).toEqual({ name: "At least 2 characters.", email: "A valid email is required.", phone: "A valid phone number is required." });
    expect(checkPartnerFields({ name: "A", email: "ok@x.in", phone: "12" }, ["email"]).fields).not.toBeNull();
  });
});

describe("the Partners list", () => {
  it("lists every type together with its status, machines and set", async () => {
    mockFetchPartners.mockResolvedValue({
      ok: true,
      data: partnerList([
        { partnerId: "p1", name: "Acme HQ", partnerType: "office", features: ["goods", "ads"], materialSet: { setId: "s", name: "Acme blend" } },
        { partnerId: "p2", name: "Iron Temple", partnerType: "gym", status: "draft", machineCount: 0, hasOnboarding: true },
      ]),
    });
    render(<AdminPartners />);
    expect(await screen.findByTestId("row-partner-p1")).toHaveTextContent("Acme HQ");
    expect(screen.getByTestId("row-partner-p1")).toHaveTextContent("Office");
    expect(screen.getByTestId("features-p1")).toHaveTextContent("2 on");
    expect(screen.getByTestId("row-partner-p1")).toHaveTextContent("Acme blend");
    expect(screen.getByTestId("status-p2")).toHaveTextContent("Draft");
    expect(screen.getByTestId("features-p2")).toHaveTextContent("None");
    expect(screen.getByTestId("link-partner-p1")).toHaveAttribute("href", "/admin/partners/p1");
    expect(screen.getByTestId("link-add-partner")).toHaveAttribute("href", "/admin/partners/new");
  });

  it("asks the server for a type when a chip is pressed, and carries it to Add partner", async () => {
    const user = userEvent.setup();
    mockFetchPartners.mockResolvedValue({ ok: true, data: partnerList() });
    render(<AdminPartners />);
    await screen.findByTestId("row-partner-p1");
    await user.click(screen.getByTestId("chip-mall"));
    await waitFor(() => expect(mockFetchPartners).toHaveBeenLastCalledWith(expect.objectContaining({ type: "mall" })));
    expect(screen.getByTestId("link-add-partner")).toHaveAttribute("href", "/admin/partners/new?type=mall");
  });

  it("starts on the type in the address, which is where the old Gyms and Franchises links land", async () => {
    search.value = "type=franchise";
    window.history.replaceState(null, "", "/admin/partners?type=franchise");
    mockFetchPartners.mockResolvedValue({ ok: true, data: partnerList() });
    render(<AdminPartners />);
    await waitFor(() => expect(mockFetchPartners).toHaveBeenCalledWith(expect.objectContaining({ type: "franchise" })));
    expect(screen.getByTestId("chip-franchise")).toHaveAttribute("aria-pressed", "true");
  });

  it("searches on the server and says when nothing matches", async () => {
    const user = userEvent.setup();
    mockFetchPartners.mockResolvedValue({ ok: true, data: partnerList() });
    render(<AdminPartners />);
    await screen.findByTestId("row-partner-p1");
    mockFetchPartners.mockResolvedValue({ ok: true, data: partnerList([]) });
    await user.type(screen.getByTestId("input-filter"), "zzz");
    await waitFor(() => expect(mockFetchPartners).toHaveBeenLastCalledWith(expect.objectContaining({ q: "zzz" })));
    expect(await screen.findByTestId("admin-partners-empty")).toHaveTextContent("No partner matches");
  });

  it("appends the next page", async () => {
    const user = userEvent.setup();
    mockFetchPartners.mockResolvedValueOnce({ ok: true, data: partnerList([{ partnerId: "p1" }], "c1") });
    mockFetchPartners.mockResolvedValueOnce({ ok: true, data: partnerList([{ partnerId: "p2", name: "Second" }]) });
    render(<AdminPartners />);
    await screen.findByTestId("row-partner-p1");
    await user.click(screen.getByTestId("button-load-more"));
    expect(await screen.findByTestId("row-partner-p2")).toBeInTheDocument();
    expect(screen.getByTestId("row-partner-p1")).toBeInTheDocument();
    expect(mockFetchPartners).toHaveBeenLastCalledWith(expect.objectContaining({ cursor: "c1" }));
  });

  it("shows the server's reason when the list cannot load", async () => {
    mockFetchPartners.mockResolvedValue({ ok: false, error: { code: "network", message: "Not found" }, issues: ["items.0.partnerType: Invalid"] });
    render(<AdminPartners />);
    expect(await screen.findByTestId("admin-partners-error")).toHaveTextContent("Not found");
    expect(screen.getByTestId("admin-partners-issues")).toHaveTextContent("partnerType");
  });
});
