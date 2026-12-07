import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { fetchGym, fetchFranchise, signOut } = vi.hoisted(() => ({
  fetchGym: vi.fn(),
  fetchFranchise: vi.fn(),
  signOut: vi.fn(),
}));
vi.mock("next/navigation", () => ({ usePathname: vi.fn(() => "/") }));
vi.mock("next/link", () => ({
  default: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a>,
}));
vi.mock("@/lib/gymSession", () => ({ fetchGymSession: fetchGym }));
vi.mock("@/lib/franchiseSession", () => ({ fetchFranchiseSession: fetchFranchise }));
vi.mock("@/lib/machineConsoleSignIn", () => ({ signOutOfMachineConsole: signOut }));

import Navbar from "@/components/layout/Navbar";
import { forgetPartner, partnerHint, PARTNER_HINT_DAYS, rememberPartner } from "@/lib/partnerHint";

beforeEach(() => {
  vi.clearAllMocks();
  forgetPartner();
  fetchGym.mockResolvedValue({ email: "g@x.in" });
  fetchFranchise.mockResolvedValue({ email: "f@x.in" });
});

describe("partner hint", () => {
  const now = Date.parse("2026-12-06T10:00:00Z");
  const days = (n: number) => now + n * 86_400_000;

  it("remembers a partner for 30 days", () => {
    rememberPartner("partner", null, now);
    expect(partnerHint(days(PARTNER_HINT_DAYS - 1))).toBe("partner");
    expect(partnerHint(days(PARTNER_HINT_DAYS + 1))).toBeNull();
  });

  it("never outlasts a session that ends sooner", () => {
    rememberPartner("franchise", new Date(days(0.5)).toISOString(), now);
    expect(partnerHint(days(0.25))).toBe("franchise");
    expect(partnerHint(days(1))).toBeNull();
  });

  it("is capped at 30 days when the session lasts longer", () => {
    rememberPartner("franchise", new Date(days(90)).toISOString(), now);
    expect(partnerHint(days(31))).toBeNull();
  });

  it("forgets a hint it cannot read", () => {
    localStorage.setItem("mbp:partner", "not json");
    expect(partnerHint()).toBeNull();
    expect(localStorage.getItem("mbp:partner")).toBeNull();
  });
});

describe("Navbar for a remembered partner", () => {
  it("says Login, and asks the server nothing, when nobody was remembered", () => {
    render(<Navbar />);
    expect(screen.getByTestId("button-login")).toHaveAttribute("href", "/login");
    expect(fetchGym).not.toHaveBeenCalled();
    expect(fetchFranchise).not.toHaveBeenCalled();
  });

  it.each(["partner", "franchise"] as const)("says what the %s owns, not Dashboard, and opens the menu", async (role) => {
    rememberPartner(role);
    const user = userEvent.setup();
    render(<Navbar />);
    const button = await screen.findByTestId("button-account-menu");
    expect(button).toHaveTextContent(role === "partner" ? "MY ACCOUNT" : "MY FRANCHISE");
    expect(screen.queryByTestId("button-login")).not.toBeInTheDocument();
    await user.click(button);
    expect(await screen.findByTestId("menu-dashboard")).toHaveAttribute("href", `/${role}/dashboard`);
  });

  it.each([
    ["office", "MY OFFICE"],
    ["mall", "MY MALL"],
    ["wellness_center", "MY WELLNESS CENTER"],
    ["gym", "MY GYM"],
  ] as const)("names a %s partner's dashboard by what it is", async (partnerType, label) => {
    rememberPartner("partner");
    fetchGym.mockResolvedValue({ email: "g@x.in", partnerType });
    render(<Navbar />);
    await waitFor(() => expect(screen.getByTestId("button-account-menu")).toHaveTextContent(label));
  });

  it("checks the session once, and goes back to Login when the server no longer knows it", async () => {
    rememberPartner("partner");
    fetchGym.mockResolvedValue(null);
    render(<Navbar />);
    await waitFor(() => expect(screen.getByTestId("button-login")).toBeInTheDocument());
    expect(fetchGym).toHaveBeenCalledTimes(1);
    expect(partnerHint()).toBeNull();
  });

  it("names the account in the menu, from the session it checked", async () => {
    rememberPartner("partner");
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(await screen.findByTestId("button-account-menu"));
    const identity = await screen.findByTestId("account-identity");
    expect(identity).toHaveTextContent("Partner");
    await waitFor(() => expect(identity).toHaveTextContent("g@x.in"));
  });

  it("calls a franchise owner a franchise", async () => {
    rememberPartner("franchise");
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(await screen.findByTestId("button-account-menu"));
    expect(await screen.findByTestId("account-identity")).toHaveTextContent("Franchise");
  });

  it("names the account in the phone menu too, and labels the button that opens it", async () => {
    rememberPartner("franchise");
    const user = userEvent.setup();
    render(<Navbar />);
    await screen.findByTestId("button-account-menu");
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const account = await screen.findByTestId("mobile-account");
    await waitFor(() => expect(account).toHaveTextContent("f@x.in"));
    expect(account).toHaveTextContent("Franchise");
  });

  it("shows a franchise its business name, and links to its machines and record", async () => {
    rememberPartner("franchise");
    fetchFranchise.mockResolvedValue({ email: "f@x.in", franchiseDisplayName: "Peak Nutrition Ventures" });
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(await screen.findByTestId("button-account-menu"));
    await waitFor(() => expect(screen.getByTestId("account-identity")).toHaveTextContent("Peak Nutrition Ventures"));
    expect(screen.getByTestId("menu-dashboard")).toHaveAttribute("href", "/franchise/dashboard");
    expect(screen.getByTestId("menu-machines")).toHaveAttribute("href", "/franchise/dashboard/console");
    expect(screen.getByTestId("menu-record")).toHaveAttribute("href", "/franchise/dashboard/record");
  });

  it("gives a gym its dashboard and nothing it cannot open", async () => {
    rememberPartner("partner");
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(await screen.findByTestId("button-account-menu"));
    expect(await screen.findByTestId("menu-dashboard")).toHaveAttribute("href", "/partner/dashboard");
    expect(screen.queryByTestId("menu-machines")).not.toBeInTheDocument();
    expect(screen.queryByTestId("menu-record")).not.toBeInTheDocument();
  });

  it("signs out from the dropdown and goes back to Login", async () => {
    rememberPartner("franchise");
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(await screen.findByTestId("button-account-menu"));
    await user.click(await screen.findByTestId("button-signout"));
    expect(signOut).toHaveBeenCalledWith("franchise");
    await waitFor(() => expect(screen.getByTestId("button-login")).toBeInTheDocument());
    expect(partnerHint()).toBeNull();
  });
});
