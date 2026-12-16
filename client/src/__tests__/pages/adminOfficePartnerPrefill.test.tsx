import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { officeEnquiryRecord } from "@/test/officeEnquiryFixture";
import { partnerHrefForOfficeEnquiry } from "@/pages/admin/officePartnerLink";

const state = vi.hoisted(() => ({ search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(state.search),
}));
vi.mock("next/link", () => ({ default: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a> }));
vi.mock("@/pages/admin/useAdminGuard", () => ({ useAdminGuard: () => ({ state: "ready", session: {} }) }));
vi.mock("@/pages/admin/AdminShell", () => ({
  AdminShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  AdminChecking: () => <div>Checking</div>,
}));
vi.mock("@/lib/partnersApi", () => ({ createPartner: vi.fn() }));
import AdminPartnerNew from "@/pages/admin/AdminPartnerNew";
import { createPartner } from "@/lib/partnersApi";
const create = vi.mocked(createPartner);

beforeEach(() => {
  state.search = "";
  create.mockReset();
  create.mockResolvedValue({ ok: false, error: { code: "network", message: "Not saved" }, issues: [] });
});

describe("corporate lead partner prefill", () => {
  it("prefills an office account but does not invite until admin chooses to", async () => {
    const href = partnerHrefForOfficeEnquiry(officeEnquiryRecord);
    state.search = href.slice(href.indexOf("?") + 1);
    const user = userEvent.setup();
    render(<AdminPartnerNew />);
    expect(screen.getByDisplayValue(officeEnquiryRecord.organisation)).toBeInTheDocument();
    expect(screen.getByDisplayValue(officeEnquiryRecord.email)).toBeInTheDocument();
    expect(screen.getByDisplayValue(officeEnquiryRecord.phone)).toBeInTheDocument();
    expect(screen.getByTestId("type-office")).toBeChecked();
    expect(screen.getByRole("switch")).not.toBeChecked();
    expect(screen.queryByTestId("onboarding-note")).not.toBeInTheDocument();
    await user.click(screen.getByTestId("button-create-partner"));
    await waitFor(() => expect(create).toHaveBeenCalledWith({
      partnerType: "office",
      name: officeEnquiryRecord.organisation,
      email: officeEnquiryRecord.email,
      phone: officeEnquiryRecord.phone,
      sendInvite: false,
    }));
  });

  it("keeps normal new-partner defaults unchanged", () => {
    render(<AdminPartnerNew />);
    expect(screen.getByRole("switch")).toBeChecked();
    expect(screen.getByTestId("type-office")).toBeChecked();
  });
});
