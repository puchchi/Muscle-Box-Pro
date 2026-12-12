import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const nav = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn(), search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: nav.push, replace: nav.replace }),
  usePathname: () => "/admin/partners",
  useSearchParams: () => new URLSearchParams(nav.search),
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

const api = vi.hoisted(() => ({
  createPartner: vi.fn(),
  fetchPartner: vi.fn(),
  updatePartner: vi.fn(),
  resendPartnerInvite: vi.fn(),
  setPartnerDisabled: vi.fn(),
}));
vi.mock("@/lib/partnersApi", () => api);
vi.mock("@/lib/queryClient", () => ({ queryClient: { invalidateQueries: vi.fn(), removeQueries: vi.fn() } }));

import AdminPartnerNew from "@/pages/admin/AdminPartnerNew";
import AdminPartnerDetail from "@/pages/admin/AdminPartnerDetail";
import { changedFields } from "@/pages/admin/partners/PartnerProfileTab";
import { canResendInvite } from "@/pages/admin/partners/PartnerLoginTab";
import { partner } from "@/test/partnerFixture";

const SESSION = { email: "ops@muscleboxpro.com", role: "admin", displayName: "Ops", expiresAt: "2999-01-01T00:00:00.000Z" };

beforeEach(() => {
  vi.clearAllMocks();
  nav.search = "";
  mockFetchSession.mockResolvedValue(SESSION);
});

const fill = async (user: ReturnType<typeof userEvent.setup>, name: string, email: string, phone: string) => {
  await user.type(screen.getByTestId("input-name"), name);
  await user.type(screen.getByTestId("input-email"), email);
  await user.type(screen.getByTestId("input-phone"), phone);
};

describe("Add a partner", () => {
  it("creates an office with an invite and opens it", async () => {
    const user = userEvent.setup();
    api.createPartner.mockResolvedValue({ ok: true, data: { partner: partner({ partnerId: "p9" }), inviteSent: true } });
    render(<AdminPartnerNew />);
    await screen.findByTestId("partner-form");
    await fill(user, "Acme HQ", "Ops@Acme.in", "9876543210");
    await user.click(screen.getByTestId("button-create-partner"));
    await waitFor(() => expect(api.createPartner).toHaveBeenCalled());
    expect(api.createPartner).toHaveBeenCalledWith({ partnerType: "office", name: "Acme HQ", email: "ops@acme.in", phone: "9876543210", sendInvite: true });
    expect(nav.push).toHaveBeenCalledWith("/admin/partners/p9");
  });

  it("can hold the invite back", async () => {
    const user = userEvent.setup();
    api.createPartner.mockResolvedValue({ ok: true, data: { partner: partner({ partnerId: "p9" }), inviteSent: false } });
    render(<AdminPartnerNew />);
    await screen.findByTestId("partner-form");
    await user.click(screen.getByTestId("input-send-invite"));
    await fill(user, "Acme HQ", "ops@acme.in", "9876543210");
    await user.click(screen.getByTestId("button-create-partner"));
    await waitFor(() => expect(api.createPartner).toHaveBeenCalledWith(expect.objectContaining({ sendInvite: false })));
  });

  it("saves a gym as a draft, sends no invite and lands on Onboarding", async () => {
    const user = userEvent.setup();
    nav.search = "type=gym";
    api.createPartner.mockResolvedValue({ ok: true, data: { partner: partner({ partnerId: "g1", partnerType: "gym", status: "draft" }), inviteSent: false } });
    render(<AdminPartnerNew />);
    await screen.findByTestId("partner-form");
    expect(screen.getByTestId("type-gym")).toBeChecked();
    expect(screen.getByTestId("onboarding-note")).toBeInTheDocument();
    expect(screen.queryByTestId("input-send-invite")).not.toBeInTheDocument();
    await fill(user, "Iron Temple", "owner@iron.in", "9876543210");
    await user.click(screen.getByTestId("button-create-partner"));
    await waitFor(() => expect(api.createPartner).toHaveBeenCalled());
    expect(api.createPartner.mock.calls[0]![0]).toEqual({ partnerType: "gym", name: "Iron Temple", email: "owner@iron.in", phone: "9876543210" });
    expect(nav.push).toHaveBeenCalledWith("/admin/partners/g1?tab=onboarding");
  });

  it("says what is wrong before asking the server, and shows the server's refusal after", async () => {
    const user = userEvent.setup();
    render(<AdminPartnerNew />);
    await screen.findByTestId("partner-form");
    await user.click(screen.getByTestId("button-create-partner"));
    expect(screen.getByTestId("error-name")).toBeInTheDocument();
    expect(screen.getByTestId("error-email")).toBeInTheDocument();
    expect(screen.getByTestId("error-phone")).toBeInTheDocument();
    expect(api.createPartner).not.toHaveBeenCalled();

    api.createPartner.mockResolvedValue({ ok: false, error: { code: "validation", message: "That email is already used.", fieldErrors: { email: "That email is already used." } }, issues: [] });
    await fill(user, "Acme HQ", "ops@acme.in", "9876543210");
    await user.click(screen.getByTestId("button-create-partner"));
    expect(await screen.findByTestId("partner-form-error")).toHaveTextContent("already used");
    expect(screen.getByTestId("error-email")).toHaveTextContent("already used");
    expect(nav.push).not.toHaveBeenCalled();
  });
});

describe("the partner page", () => {
  it("shows who it is and opens on Profile", async () => {
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ name: "Acme HQ", status: "invited" }), inviteSent: false } });
    render(<AdminPartnerDetail partnerId="p1" />);
    expect(await screen.findByTestId("admin-partner-heading")).toHaveTextContent("Acme HQ");
    expect(screen.getByTestId("partner-type")).toHaveTextContent("Office");
    expect(screen.getByTestId("partner-status")).toHaveTextContent("Invited");
    expect(screen.getByTestId("input-name")).toHaveValue("Acme HQ");
  });

  it("sends only what changed, with the version, and warns about an email change", async () => {
    const user = userEvent.setup();
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ version: 5 }), inviteSent: false } });
    api.updatePartner.mockResolvedValue({ ok: true, data: { partner: partner({ version: 6, email: "new@acme.in" }), inviteSent: false } });
    render(<AdminPartnerDetail partnerId="p1" />);
    await screen.findByTestId("partner-profile-form");
    expect(screen.getByTestId("button-save-partner")).toBeDisabled();
    await user.clear(screen.getByTestId("input-email"));
    await user.type(screen.getByTestId("input-email"), "New@Acme.in");
    expect(screen.getByTestId("email-change-note")).toHaveTextContent("signs them out");
    await user.click(screen.getByTestId("button-save-partner"));
    await waitFor(() => expect(api.updatePartner).toHaveBeenCalledWith("p1", { email: "new@acme.in" }, 5));
    expect(await screen.findByTestId("partner-profile-saved")).toBeInTheDocument();
  });

  it("offers a reload when someone else changed it first", async () => {
    const user = userEvent.setup();
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner(), inviteSent: false } });
    api.updatePartner.mockResolvedValue({ ok: false, error: { code: "already_signed", message: "Changed since you opened it.", fieldErrors: { expectedVersion: "stale" } }, issues: [] });
    render(<AdminPartnerDetail partnerId="p1" />);
    await screen.findByTestId("partner-profile-form");
    await user.type(screen.getByTestId("input-name"), " 2");
    await user.click(screen.getByTestId("button-save-partner"));
    await user.click(await screen.findByTestId("button-reload-partner"));
    expect(api.fetchPartner).toHaveBeenCalledTimes(2);
  });

  it("resends an invite and turns sign-in off after a confirmation", async () => {
    const user = userEvent.setup();
    nav.search = "tab=login";
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ status: "invited", invite: { state: "sent", sentAt: "2026-12-01T05:00:00Z" } }), inviteSent: false } });
    api.resendPartnerInvite.mockResolvedValue({ ok: true, data: { partner: partner({ status: "invited" }), inviteSent: true } });
    api.setPartnerDisabled.mockResolvedValue({ ok: true, data: { partner: partner({ status: "disabled" }), inviteSent: false } });
    render(<AdminPartnerDetail partnerId="p1" />);
    await user.click(await screen.findByTestId("button-resend-invite"));
    expect(api.resendPartnerInvite).toHaveBeenCalledWith("p1");
    expect(await screen.findByTestId("partner-login-notice")).toHaveTextContent("Invite sent to ops@acme.in");

    await user.click(screen.getByTestId("button-toggle-disabled"));
    expect(api.setPartnerDisabled).not.toHaveBeenCalled();
    await user.click(await screen.findByTestId("disable-partner-confirm-confirm"));
    await waitFor(() => expect(api.setPartnerDisabled).toHaveBeenCalledWith("p1", true));
    expect(await screen.findByTestId("button-toggle-disabled")).toHaveTextContent("Turn sign-in back on");
  });

  it("leaves a gym's invite to its onboarding", async () => {
    nav.search = "tab=login";
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ partnerType: "gym", status: "draft", hasOnboarding: true }), inviteSent: false } });
    render(<AdminPartnerDetail partnerId="p1" />);
    expect(await screen.findByTestId("login-onboarding-note")).toBeInTheDocument();
    expect(screen.queryByTestId("button-resend-invite")).not.toBeInTheDocument();
  });

  it("offers to view as the partner, and its portal only when it is a gym", async () => {
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ partnerId: "p1", name: "Acme HQ" }), inviteSent: false } });
    const { unmount } = render(<AdminPartnerDetail partnerId="p1" />);
    expect(await screen.findByTestId("link-view-as-console")).toHaveAttribute("href", "/admin/partners/p1/view/console");
    expect(screen.getByTestId("link-view-as-console")).toHaveTextContent("View as Acme HQ");
    expect(screen.queryByTestId("link-view-as-portal")).not.toBeInTheDocument();
    unmount();

    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ partnerId: "g1", partnerType: "gym", hasOnboarding: true }), inviteSent: false } });
    render(<AdminPartnerDetail partnerId="g1" />);
    expect(await screen.findByTestId("link-view-as-portal")).toHaveAttribute("href", "/admin/partners/g1/view/portal");
  });

  it("does not offer to view a draft or a franchise, which the server cannot answer as", async () => {
    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ partnerType: "gym", status: "draft", hasOnboarding: true }), inviteSent: false } });
    const { unmount } = render(<AdminPartnerDetail partnerId="p1" />);
    expect(await screen.findByTestId("view-as-unavailable")).toBeDisabled();
    expect(screen.queryByTestId("link-view-as-console")).not.toBeInTheDocument();
    expect(screen.queryByTestId("link-view-as-portal")).not.toBeInTheDocument();
    unmount();

    api.fetchPartner.mockResolvedValue({ ok: true, data: { partner: partner({ partnerType: "franchise", status: "active", hasOnboarding: true }), inviteSent: false } });
    render(<AdminPartnerDetail partnerId="f1" />);
    expect(await screen.findByTestId("view-as-unavailable")).toBeDisabled();
  });

  it("shows the server's reason when the partner cannot load", async () => {
    api.fetchPartner.mockResolvedValue({ ok: false, error: { code: "network", message: "Not found" }, issues: [] });
    render(<AdminPartnerDetail partnerId="p1" />);
    expect(await screen.findByTestId("admin-partner-error")).toHaveTextContent("Not found");
  });
});

describe("profile and login rules", () => {
  it("finds what changed, ignoring case and spaces", () => {
    const p = partner();
    expect(changedFields(p, { name: " Acme HQ ", email: "OPS@acme.in", phone: p.phone })).toEqual({});
    expect(changedFields(p, { name: "Acme", email: p.email, phone: "9" })).toEqual({ name: "Acme", phone: "9" });
  });

  it("offers a resend only to a host that is not active or disabled", () => {
    expect(canResendInvite({ status: "invited", partnerType: "office" })).toBe(true);
    expect(canResendInvite({ status: "active", partnerType: "office" })).toBe(false);
    expect(canResendInvite({ status: "disabled", partnerType: "mall" })).toBe(false);
    expect(canResendInvite({ status: "invited", partnerType: "gym" })).toBe(false);
  });
});

