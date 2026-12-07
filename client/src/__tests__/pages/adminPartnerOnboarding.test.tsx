import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { PartnerOnboardingTab, onboardingRecordHref } from "@/pages/admin/partners/PartnerOnboardingTab";
import { tabsFor } from "@/pages/admin/AdminPartnerDetail";
import { gymInvitePrefillFrom, inviteHrefForPartner } from "@/pages/admin/gymInviteLink";
import { invitePrefillFrom, inviteHrefForPartner as franchiseHref } from "@/pages/admin/franchiseInviteLink";
import { partner } from "@/test/partnerFixture";

const who = { partnerId: "p 1", name: "Iron Temple", email: "owner@iron.in", phone: "98765 43210" };

beforeEach(() => vi.clearAllMocks());

describe("which tabs a partner has", () => {
  it("gives only a gym and a franchise an Onboarding tab", () => {
    const ids = (type: "gym" | "franchise" | "office" | "mall" | "wellness_center") => tabsFor({ partnerType: type }).map((t) => t.id);
    expect(ids("gym")).toContain("onboarding");
    expect(ids("franchise")).toContain("onboarding");
    for (const type of ["office", "mall", "wellness_center"] as const) expect(ids(type)).not.toContain("onboarding");
  });
});

describe("the onboarding links", () => {
  it("opens the invite form with the draft's details and its id, and reads them back", () => {
    const query = new URLSearchParams(inviteHrefForPartner(who).split("?")[1]);
    expect(inviteHrefForPartner(who)).toMatch(/^\/admin\/gyms\/new\?/);
    expect(gymInvitePrefillFrom(query)).toEqual({ tradeName: "Iron Temple", noticesEmail: "owner@iron.in", noticesPhone: "98765 43210", source: null, partnerId: "p 1" });
  });

  it("does the same for a franchise, and only trusts a partner id on its own", () => {
    const query = new URLSearchParams(franchiseHref(who).split("?")[1]);
    expect(franchiseHref(who)).toMatch(/^\/admin\/franchises\/new\?/);
    const read = invitePrefillFrom(query);
    expect(read.partnerId).toBe("p 1");
    expect(read.defaults.contactName).toBe("Iron Temple");
    expect(read.defaults.sourceApplicationId).toBe("");
    expect(invitePrefillFrom(new URLSearchParams("email=a@b.in")).partnerId).toBeNull();
  });

  it("starts a draft, and opens the record once there is one", () => {
    expect(onboardingRecordHref({ ...who, partnerType: "gym", status: "draft" })).toMatch(/^\/admin\/gyms\/new\?/);
    expect(onboardingRecordHref({ ...who, partnerType: "gym", status: "invited" })).toBe("/admin/gyms/p%201");
    expect(onboardingRecordHref({ ...who, partnerType: "franchise", status: "active" })).toBe("/admin/franchises/p%201");
    expect(onboardingRecordHref({ ...who, partnerType: "office", status: "draft" })).toBeNull();
  });
});

describe("the Onboarding tab", () => {
  it("offers to start a draft gym's onboarding, saying what it covers", () => {
    render(<PartnerOnboardingTab partner={partner({ partnerType: "gym", status: "draft", hasOnboarding: true, name: "Iron Temple" })} />);
    expect(screen.getByTestId("card-partner-onboarding")).toHaveTextContent("terms, security deposit, machine model and value");
    expect(screen.getByTestId("onboarding-draft-note")).toBeInTheDocument();
    expect(screen.getByTestId("button-onboarding")).toHaveTextContent("Start onboarding");
  });

  it("points a live franchise at its onboarding record", () => {
    render(<PartnerOnboardingTab partner={partner({ partnerId: "f1", partnerType: "franchise", status: "active", hasOnboarding: true })} />);
    expect(screen.getByTestId("onboarding-record-note")).toBeInTheDocument();
    expect(screen.getByTestId("button-onboarding")).toHaveAttribute("href", "/admin/franchises/f1");
  });

  it("renders nothing for a partner with no onboarding", () => {
    const { container } = render(<PartnerOnboardingTab partner={partner({ partnerType: "mall" })} />);
    expect(container).toBeEmptyDOMElement();
  });
});
