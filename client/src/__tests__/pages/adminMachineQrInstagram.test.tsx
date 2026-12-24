import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockFetch, mockSet, viewOnly } = vi.hoisted(() => ({ mockFetch: vi.fn(), mockSet: vi.fn(), viewOnly: { current: false } }));
vi.mock("@/lib/adminMachineApi", () => ({ fetchQrSettings: mockFetch, setQrSettings: mockSet, uploadMachineFile: vi.fn() }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => {
  const { adminViewer } = await import("@shared/admin/viewerSchema");
  return {
    ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
    useMachineGuard: () => {
      const session = adminViewer("A", "a@x.in");
      if (viewOnly.current) session.can = new Set(["qr.view"]);
      return { state: "ready", session };
    },
  };
});
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import AdminMachineQr from "@/pages/admin/AdminMachineQr";

const settings = {
  logo: null,
  memberQr: null,
  memberTip: "",
  exchangeQr: null,
  exchangeTip: "",
  memberLink: "",
  exchangeLink: "",
  instagramLink: "https://www.instagram.com/mbp.andheri/",
  version: 4,
  updatedAt: null,
  updatedBy: null,
};

beforeEach(() => {
  vi.clearAllMocks();
  viewOnly.current = false;
  mockFetch.mockResolvedValue({ ok: true, data: { settings } });
  mockSet.mockResolvedValue({ ok: true, data: { settings: { ...settings, instagramLink: "" }, restartPending: 0 } });
});

describe("QR and logo: Instagram page", () => {
  it("refuses another host and http, then sends an empty field as cleared", async () => {
    render(<AdminMachineQr />);
    const field = await screen.findByTestId("input-instagramLink");
    expect(field).toHaveValue("https://www.instagram.com/mbp.andheri/");

    await userEvent.clear(field);
    await userEvent.type(field, "http://www.instagram.com/mbp/");
    await userEvent.click(screen.getByTestId("button-save-qr"));
    expect(await screen.findByTestId("error-instagramLink")).toHaveTextContent("Use the profile link, like https://www.instagram.com/muscleboxpro/");
    expect(mockSet).not.toHaveBeenCalled();

    await userEvent.clear(field);
    await userEvent.click(screen.getByTestId("button-save-qr"));
    await vi.waitFor(() => expect(mockSet).toHaveBeenCalled());
    expect(mockSet.mock.calls[0]![0]).toMatchObject({ instagramLink: "" });
    expect(mockSet.mock.calls[0]![1]).toBe(4);
  });
});

describe("QR and logo without qr.edit", () => {
  it("is read-only, with no Save", async () => {
    viewOnly.current = true;
    render(<AdminMachineQr />);
    expect(await screen.findByTestId("input-instagramLink")).toBeDisabled();
    expect(screen.queryByTestId("button-save-qr")).not.toBeInTheDocument();
  });
});
