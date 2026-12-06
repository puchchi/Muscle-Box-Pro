import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockPush, mockReplace, consoleSignIn, viewer, cache } = vi.hoisted(() => ({
  mockPush: vi.fn(),
  mockReplace: vi.fn(),
  consoleSignIn: {
    signInToMachineConsole: vi.fn(),
    signOutOfMachineConsole: vi.fn(),
    requestMachineConsolePasswordReset: vi.fn(),
    findSignedInRole: vi.fn(),
  },
  viewer: { resolveViewer: vi.fn(), forgetVerifiedViewer: vi.fn() },
  cache: { setQueryData: vi.fn() },
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mockPush, replace: mockReplace }) }));
vi.mock("@/lib/machineConsoleSignIn", () => consoleSignIn);
vi.mock("@/lib/queryClient", () => ({ queryClient: cache }));
vi.mock("@/pages/admin/machines/viewer", () => viewer);

import { ForgotPassword, SignIn } from "@/pages/auth/SignIn";
import { forgetPartner, partnerHint } from "@/lib/partnerHint";

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
  forgetPartner();
  consoleSignIn.findSignedInRole.mockResolvedValue(null);
});

async function signIn(login: string, password: string) {
  const user = userEvent.setup();
  await user.type(screen.getByTestId("input-login"), login);
  await user.type(screen.getByTestId("input-password"), password);
  await user.click(screen.getByTestId("button-login"));
}

const ok = (role: string, session: unknown = { email: "p@x.in" }) => ({ ok: true, role, session });

describe("One sign in", () => {
  it("opens a franchise on its dashboard and hands the session on", async () => {
    consoleSignIn.signInToMachineConsole.mockResolvedValue(ok("franchise"));
    render(<SignIn />);
    await signIn("p@x.in", "secret-phrase");
    expect(consoleSignIn.signInToMachineConsole).toHaveBeenCalledWith("p@x.in", "secret-phrase");
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/franchise/dashboard"));
    expect(cache.setQueryData).toHaveBeenCalledWith(["franchise-session"], { email: "p@x.in" });
  });

  it("opens a gym on its own dashboard, not on the machine console", async () => {
    consoleSignIn.signInToMachineConsole.mockResolvedValue(ok("gym"));
    render(<SignIn />);
    await signIn("g@x.in", "secret-phrase");
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/gym/dashboard"));
    expect(cache.setQueryData).toHaveBeenCalledWith(["gym-session"], { email: "p@x.in" });
    expect(consoleSignIn.signOutOfMachineConsole).not.toHaveBeenCalled();
  });

  it("remembers a gym or franchise owner for the nav, but not an admin or an operator", async () => {
    consoleSignIn.signInToMachineConsole.mockResolvedValue(ok("franchise"));
    const { unmount } = render(<SignIn />);
    await signIn("p@x.in", "secret-phrase");
    await waitFor(() => expect(partnerHint()).toBe("franchise"));
    unmount();
    forgetPartner();
    consoleSignIn.signInToMachineConsole.mockResolvedValue(ok("admin"));
    render(<SignIn />);
    await signIn("a@x.in", "secret-phrase");
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/admin"));
    expect(partnerHint()).toBeNull();
  });

  it("opens an admin on the admin home", async () => {
    consoleSignIn.signInToMachineConsole.mockResolvedValue(ok("admin"));
    render(<SignIn />);
    await signIn("a@x.in", "secret-phrase");
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/admin"));
  });

  it("takes an operator ID in the same box and opens the operator console", async () => {
    consoleSignIn.signInToMachineConsole.mockResolvedValue(ok("operator"));
    viewer.resolveViewer.mockResolvedValue({ role: "operator" });
    render(<SignIn />);
    await signIn("OP_MBP_01", "secret-phrase");
    expect(consoleSignIn.signInToMachineConsole).toHaveBeenCalledWith("OP_MBP_01", "secret-phrase");
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/operator/console"));
  });

  it("signs an operator back out and explains when the console cannot open for them yet", async () => {
    consoleSignIn.signInToMachineConsole.mockResolvedValue(ok("operator"));
    viewer.resolveViewer.mockResolvedValue(null);
    render(<SignIn />);
    await signIn("op_mbp_01", "secret-phrase");
    expect(await screen.findByTestId("login-notice")).toHaveTextContent("Machine access isn't on for this account yet");
    expect(consoleSignIn.signOutOfMachineConsole).toHaveBeenCalledWith("operator");
    expect(mockPush).not.toHaveBeenCalled();
  });

  it("shows the one message when no account takes the password", async () => {
    consoleSignIn.signInToMachineConsole.mockResolvedValue({ ok: false, error: { code: "wrong", message: "Incorrect email or password. Please try again." } });
    render(<SignIn />);
    await signIn("r@x.in", "nope");
    expect(await screen.findByTestId("login-notice")).toHaveTextContent("Incorrect email or password");
    expect(mockPush).not.toHaveBeenCalled();
  });

  it("asks again for something that is neither an email nor an operator ID", async () => {
    render(<SignIn />);
    await signIn("ab", "secret-phrase");
    expect(screen.getByRole("alert")).toHaveTextContent("operator ID like op_mbp_01");
    expect(consoleSignIn.signInToMachineConsole).not.toHaveBeenCalled();
  });

  it.each([
    ["franchise", "/franchise/dashboard"],
    ["gym", "/gym/dashboard"],
    ["operator", "/operator/console"],
  ])("sends someone already signed in as %s straight to their dashboard", async (role, home) => {
    consoleSignIn.findSignedInRole.mockResolvedValue({ role, session: { email: "p@x.in" } });
    render(<SignIn />);
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith(home));
  });

  it("stays on the form when nobody is signed in", async () => {
    render(<SignIn />);
    await waitFor(() => expect(consoleSignIn.findSignedInRole).toHaveBeenCalled());
    expect(mockReplace).not.toHaveBeenCalled();
  });
});

describe("Forgot password", () => {
  it("says the same thing whether or not the address has an account", async () => {
    consoleSignIn.requestMachineConsolePasswordReset.mockResolvedValue({ ok: true });
    const user = userEvent.setup();
    render(<ForgotPassword />);
    await user.type(screen.getByTestId("input-email"), "r@x.in");
    await user.click(screen.getByTestId("button-send-reset"));
    expect(consoleSignIn.requestMachineConsolePasswordReset).toHaveBeenCalledWith("r@x.in");
    expect(await screen.findByTestId("reset-requested")).toHaveTextContent("If that address has an account");
    expect(screen.getByTestId("reset-requested")).toHaveTextContent("expires in an hour");
    expect(screen.getByTestId("operator-reset-note")).toHaveTextContent("Ask the person who added you");
  });

  it("asks for an email in the right shape before sending anything", async () => {
    const user = userEvent.setup();
    render(<ForgotPassword />);
    await user.type(screen.getByTestId("input-email"), "not-an-email");
    await user.click(screen.getByTestId("button-send-reset"));
    expect(await screen.findByRole("alert")).toHaveTextContent("Enter the email you sign in with.");
    expect(consoleSignIn.requestMachineConsolePasswordReset).not.toHaveBeenCalled();
  });

  it("says so, and stays on the form, when the server cannot be reached", async () => {
    consoleSignIn.requestMachineConsolePasswordReset.mockResolvedValue({ ok: false });
    const user = userEvent.setup();
    render(<ForgotPassword />);
    await user.type(screen.getByTestId("input-email"), "r@x.in");
    await user.click(screen.getByTestId("button-send-reset"));
    expect(await screen.findByTestId("reset-notice")).toHaveTextContent("couldn't reach the server");
    expect(screen.queryByTestId("reset-requested")).not.toBeInTheDocument();
  });

  it("lets someone try a different address after sending", async () => {
    consoleSignIn.requestMachineConsolePasswordReset.mockResolvedValue({ ok: true });
    const user = userEvent.setup();
    render(<ForgotPassword />);
    await user.type(screen.getByTestId("input-email"), "r@x.in");
    await user.click(screen.getByTestId("button-send-reset"));
    await user.click(await screen.findByTestId("button-try-again"));
    expect(screen.getByTestId("input-email")).toBeInTheDocument();
  });

  it("links back to the one sign-in page", () => {
    render(<ForgotPassword />);
    expect(screen.getByRole("link", { name: /back to sign in/i })).toHaveAttribute("href", "/login");
  });
});
