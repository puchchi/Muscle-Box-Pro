import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

/**
 * The franchise invite form, and what arriving from an enquiry does to it.
 *
 * `AdminInviteGym.test.tsx`'s division, mocked at the guard and at `createFranchise`. The cases here
 * are the ones the query-string prefill could get wrong without failing:
 *
 * - **The four fields that cross, and the one that must not.** A legal entity name arriving prefilled
 *   from a free-text company field is a value nobody chose the moment they click past it, and it is
 *   what the term sheet identifies its counterparty by. The applicant's own name is the opposite case:
 *   it fills the contact name, because there is no second source for it and it reaches an email
 *   greeting rather than a signed document.
 * - **Which name the form insists on.** The entity name is optional and the person's is required, which
 *   is the route's rule since 2026-09-05 and was the other way round before it. A form that demands the
 *   registered name gets a guess typed off a phone call, into the one field a signature covers.
 * - **`sourceApplicationId` reaching the wire**, since it is the only thing that stops an enquiry and
 *   its franchise being counted as two leads.
 * - **A blank form when nothing was passed**, because that is still how most invites are sent.
 */

const { mockSearchParams } = vi.hoisted(() => ({ mockSearchParams: { current: "" } }));
vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ replace: vi.fn(), push: vi.fn() })),
  usePathname: vi.fn(() => "/admin/franchises/new"),
  useSearchParams: vi.fn(() => new URLSearchParams(mockSearchParams.current)),
}));

vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const { mockFetchSession, mockSignOut } = vi.hoisted(() => ({
  mockFetchSession: vi.fn(),
  mockSignOut: vi.fn(),
}));
vi.mock("@/lib/adminSession", () => ({
  ADMIN_SESSION_QUERY_KEY: ["admin-session"],
  fetchAdminSession: mockFetchSession,
  signOutAsAdmin: mockSignOut,
}));

const { mockCreateFranchise } = vi.hoisted(() => ({ mockCreateFranchise: vi.fn() }));
vi.mock("@/lib/adminFranchiseApi", () => ({ createFranchise: mockCreateFranchise }));

vi.mock("@/lib/queryClient", () => ({
  queryClient: { invalidateQueries: vi.fn().mockResolvedValue(undefined), removeQueries: vi.fn() },
}));

import AdminInviteFranchise from "@/pages/admin/AdminInviteFranchise";
import { inviteHrefForApplication, inviteHrefForPartner } from "@/pages/admin/franchiseInviteLink";
import { franchiseApplicationPageFixture } from "@/test/franchiseApplicationsFixture";

const SESSION = {
  email: "ops@muscleboxpro.com",
  role: "admin",
  displayName: "Ops Team",
  expiresAt: "2026-09-30T19:30:00.000Z",
};

const APPLICATION = franchiseApplicationPageFixture().applications[1];

/** The query string the enquiry list would have linked here with. */
function arrivingFromEnquiry(): void {
  mockSearchParams.current = inviteHrefForApplication(APPLICATION).split("?")[1];
}

beforeEach(() => {
  vi.clearAllMocks();
  mockSearchParams.current = "";
  mockFetchSession.mockResolvedValue(SESSION);
  mockSignOut.mockResolvedValue(undefined);
  mockCreateFranchise.mockResolvedValue({
    ok: true,
    data: {
      franchiseId: "b7e2c1a4-9f38-4d6b-8e05-3c1f7a2d9b64",
      slug: "shetty-fitness",
      onboardingUrl: "https://muscleboxpro.com/franchise/onboarding/shetty-fitness/3f7c9a1e5b2d",
      tokenId: "e5147c02-8b6a-4d93-9f21-3c70a5e8b146",
      expiresAt: "2026-09-30T05:12:00.000Z",
      emailed: true,
    },
  });
});

describe("AdminInviteFranchise, arriving fresh", () => {
  it("opens blank, with no enquiry panel and no application id", async () => {
    render(<AdminInviteFranchise />);

    await screen.findByTestId("franchise-invite-heading");
    expect(screen.queryByTestId("franchise-invite-source")).toBeNull();
    expect(screen.getByTestId("input-sourceApplicationId")).toHaveValue("");
    expect(screen.getByTestId("input-noticesEmail")).toHaveValue("");
  });
});

describe("AdminInviteFranchise, arriving from an enquiry", () => {
  it("fills the contact fields and the application id", async () => {
    arrivingFromEnquiry();
    render(<AdminInviteFranchise />);

    await screen.findByTestId("franchise-invite-heading");
    expect(screen.getByTestId("input-contactName")).toHaveValue("Vikram Shetty");
    expect(screen.getByTestId("input-noticesEmail")).toHaveValue("vikram@shettyfitness.in");
    expect(screen.getByTestId("input-noticesPhone")).toHaveValue("+919632440118");
    expect(screen.getByTestId("input-sourceApplicationId")).toHaveValue(APPLICATION.applicationId);
  });

  it("leaves the legal entity name empty and shows what the applicant wrote instead", async () => {
    arrivingFromEnquiry();
    render(<AdminInviteFranchise />);

    await screen.findByTestId("franchise-invite-source");
    expect(screen.getByTestId("input-legalEntityName")).toHaveValue("");
    expect(screen.getByTestId("source-applicant")).toHaveTextContent("Vikram Shetty");
    expect(screen.getByTestId("source-company")).toHaveTextContent("Shetty Fitness Ventures");
  });

  it("selects the tier the applicant asked for", async () => {
    arrivingFromEnquiry();
    render(<AdminInviteFranchise />);

    expect(await screen.findByTestId("tier-territory")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("input-investmentInr")).toHaveValue(25_00_000);
  });

  it("sends the application id with the invite, so the two are not counted twice", async () => {
    arrivingFromEnquiry();
    render(<AdminInviteFranchise />);

    await userEvent.type(
      await screen.findByTestId("input-legalEntityName"),
      "Shetty Fitness Ventures LLP",
    );
    await userEvent.click(screen.getByTestId("button-create-franchise"));

    await waitFor(() =>
      expect(mockCreateFranchise).toHaveBeenCalledWith(
        expect.objectContaining({
          sourceApplicationId: APPLICATION.applicationId,
          contactName: "Vikram Shetty",
          legalEntityName: "Shetty Fitness Ventures LLP",
          noticesEmail: "vikram@shettyfitness.in",
          investmentPaise: 250_000_000,
        }),
      ),
    );
    expect(await screen.findByTestId("franchise-invite-created")).toBeInTheDocument();
  });

  it("continues a draft partner: fills its contact details and sends its id", async () => {
    mockSearchParams.current = inviteHrefForPartner({ partnerId: "p_fr_1", name: "Vikram Shetty", email: "vikram@shettyfitness.in", phone: "9812345678" }).split("?")[1];
    render(<AdminInviteFranchise />);

    expect(await screen.findByTestId("input-contactName")).toHaveValue("Vikram Shetty");
    expect(screen.getByTestId("input-noticesEmail")).toHaveValue("vikram@shettyfitness.in");
    expect(screen.queryByTestId("franchise-invite-source")).toBeNull();
    await userEvent.type(screen.getByTestId("input-legalEntityName"), "Shetty Fitness Ventures LLP");
    await userEvent.click(screen.getByTestId("button-create-franchise"));

    await waitFor(() => expect(mockCreateFranchise).toHaveBeenCalledWith(expect.objectContaining({ partnerId: "p_fr_1", sourceApplicationId: null })));
  });

  it("creates the franchise with no legal entity name, since the franchisee names the entity", async () => {
    // The prefill leaves it blank on purpose and an admin usually cannot fill it, so submitting
    // untouched is the ordinary path rather than an incomplete form.
    arrivingFromEnquiry();
    render(<AdminInviteFranchise />);

    await userEvent.click(await screen.findByTestId("button-create-franchise"));

    await waitFor(() =>
      expect(mockCreateFranchise).toHaveBeenCalledWith(
        expect.objectContaining({ legalEntityName: "", contactName: "Vikram Shetty" }),
      ),
    );
  });

  it("refuses a franchise with nobody's name on it", async () => {
    // Every other required value is prefilled, so clearing this one field is what the refusal is
    // being attributed to.
    arrivingFromEnquiry();
    render(<AdminInviteFranchise />);

    await userEvent.clear(await screen.findByTestId("input-contactName"));
    await userEvent.click(screen.getByTestId("button-create-franchise"));

    await waitFor(() => expect(mockCreateFranchise).not.toHaveBeenCalled());
  });

  it("refuses a legal entity name too short to be one, rather than sending a keystroke", async () => {
    arrivingFromEnquiry();
    render(<AdminInviteFranchise />);

    await userEvent.type(await screen.findByTestId("input-legalEntityName"), "N");
    await userEvent.click(screen.getByTestId("button-create-franchise"));

    await waitFor(() => expect(mockCreateFranchise).not.toHaveBeenCalled());
  });

  it("says none was given when the applicant left the company blank", async () => {
    mockSearchParams.current = inviteHrefForApplication({
      ...APPLICATION,
      company: undefined,
    }).split("?")[1];
    render(<AdminInviteFranchise />);

    expect(await screen.findByTestId("source-company")).toHaveTextContent("None given");
  });
});
