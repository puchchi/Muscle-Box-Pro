import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const api = vi.hoisted(() => ({ fetchInbox: vi.fn(), fetchMailMessage: vi.fn(), previewReply: vi.fn(), sendReply: vi.fn() }));
vi.mock("@/lib/adminMailApi", () => api);
vi.mock("@/pages/admin/useAdminGuard", () => ({ useAdminGuard: () => ({ state: "ready", session: {} }) }));
vi.mock("@/pages/admin/AdminShell", () => ({
  AdminShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  AdminChecking: () => null,
}));

import AdminInbox from "@/pages/admin/AdminInbox";

const row = (uid: number) => ({
  uid,
  from: { name: "Asha", address: "asha@example.com" },
  to: [],
  subject: `Message ${uid}`,
  date: "2026-05-01T05:00:00.000Z",
  seen: true,
  answered: false,
  messageId: `<${uid}@x>`,
});

describe("a half-written reply", () => {
  it("is not thrown away by opening another message without a confirmation", async () => {
    api.fetchInbox.mockResolvedValue({ ok: true, data: { from: "contact@x.com", templates: [], messages: [row(1), row(2)] } });
    api.fetchMailMessage.mockImplementation((uid: number) =>
      Promise.resolve({
        ok: true,
        data: {
          message: { ...row(uid), cc: [], inReplyTo: null, references: [], text: "Hi", html: null },
          reply: { subject: "Re: Message", to: ["asha@example.com"], inReplyTo: null, references: [], defaults: {} },
        },
      }),
    );
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const user = userEvent.setup();
    render(<AdminInbox />);
    await user.click(await screen.findByTestId("inbox-row-1"));
    await user.click(await screen.findByTestId("button-open-reply"));
    await user.type(screen.getByTestId("input-reply-body"), "Thanks");
    await user.click(screen.getByTestId("inbox-row-2"));
    expect(confirm).toHaveBeenCalled();
    expect(screen.getByTestId("input-reply-body")).toHaveValue("Thanks");
    confirm.mockRestore();
  });
});
