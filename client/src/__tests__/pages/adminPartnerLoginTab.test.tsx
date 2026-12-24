import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const api = vi.hoisted(() => ({ resendPartnerInvite: vi.fn(), setPartnerDisabled: vi.fn() }));
vi.mock("@/lib/partnersApi", () => api);

import { PartnerLoginTab } from "@/pages/admin/partners/PartnerLoginTab";
import { partner } from "@/test/partnerFixture";

describe("the partner's Login tab", () => {
  it("does not claim an invite was sent when the email failed", async () => {
    api.resendPartnerInvite.mockResolvedValue({ ok: true, data: { partner: partner({ status: "invited" }), inviteSent: false } });
    render(<PartnerLoginTab partner={partner({ status: "invited" })} onChanged={vi.fn()} />);
    await userEvent.setup().click(screen.getByTestId("button-resend-invite"));
    expect(await screen.findByTestId("partner-login-error")).toBeInTheDocument();
    expect(screen.queryByTestId("partner-login-notice")).not.toBeInTheDocument();
  });
});
