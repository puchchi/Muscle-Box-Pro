import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const mockPush = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mockPush }) }));
vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("framer-motion", () => import("@/test/framerMotion"));

const { mockSet } = vi.hoisted(() => ({ mockSet: vi.fn() }));
vi.mock("@/lib/franchiseSession", () => ({ setFranchisePortalPassword: mockSet }));

import FranchiseSetPassword from "@/pages/franchise/FranchiseSetPassword";

const HANDLE = "b7f3c1a29d5e4408a1c6f0e2d3b4a596";

async function submit(password: string, confirm = password) {
  const user = userEvent.setup();
  await user.type(screen.getByTestId("input-new-password"), password);
  await user.type(screen.getByTestId("input-confirm-password"), confirm);
  await user.click(screen.getByTestId("button-set-password"));
}

beforeEach(() => {
  vi.clearAllMocks();
  mockSet.mockResolvedValue({ ok: true, data: undefined });
});

describe("FranchiseSetPassword", () => {
  it("sends the handle with the password", async () => {
    render(<FranchiseSetPassword handle={HANDLE} />);
    await submit("a-good-long-password");
    await waitFor(() => expect(mockSet).toHaveBeenCalledWith(HANDLE, "a-good-long-password"));
  });

  it("will not send two different passwords, or one the schema rejects", async () => {
    const { unmount } = render(<FranchiseSetPassword handle={HANDLE} />);
    await submit("a-good-long-password", "a-good-long-passwerd");
    expect(await screen.findByTestId("password-error")).toHaveTextContent(/don't match/i);
    unmount();

    render(<FranchiseSetPassword handle={HANDLE} />);
    await submit("short");
    expect(await screen.findByTestId("password-error")).toHaveTextContent(/at least 8/i);
    expect(mockSet).not.toHaveBeenCalled();
  });

  it("says the franchise password is set, opens no session, and offers the one sign-in page", async () => {
    render(<FranchiseSetPassword handle={HANDLE} />);
    await submit("a-good-long-password");
    expect(await screen.findByTestId("set-password-done")).toHaveTextContent(/franchise portal/i);
    expect(mockPush).not.toHaveBeenCalled();
    await userEvent.setup().click(screen.getByTestId("button-go-to-login"));
    expect(mockPush).toHaveBeenCalledWith("/login");
  });

  it.each([
    ["expired_handle", /expired/i],
    ["revoked_handle", /already been used/i],
    ["invalid_handle", /don't recognise/i],
    ["already_signed", /no longer usable/i],
  ])("explains %s and offers a new link on the forgot-password page", async (code, expected) => {
    mockSet.mockResolvedValue({ ok: false, error: { code, message: "server copy" } });
    render(<FranchiseSetPassword handle={HANDLE} />);
    await submit("a-good-long-password");
    expect(await screen.findByTestId("set-password-problem")).toHaveTextContent(expected);
    expect(screen.getByTestId("link-ask-for-new")).toHaveAttribute("href", "/forgot-password");
  });

  it("does not offer a new link when the one in hand is still good", async () => {
    mockSet.mockResolvedValue({ ok: false, error: { code: "network", message: "offline" } });
    render(<FranchiseSetPassword handle={HANDLE} />);
    await submit("a-good-long-password");
    expect(await screen.findByTestId("set-password-problem")).toHaveTextContent(/still good/i);
    expect(screen.queryByTestId("link-ask-for-new")).toBeNull();
  });

  it("puts a rejected password on the input, not on the link", async () => {
    mockSet.mockResolvedValue({ ok: false, error: { code: "validation", message: "x", fieldErrors: { password: "Too common." } } });
    render(<FranchiseSetPassword handle={HANDLE} />);
    await submit("a-good-long-password");
    expect(await screen.findByTestId("password-error")).toHaveTextContent("Too common.");
    expect(screen.queryByTestId("set-password-problem")).toBeNull();
  });
});
