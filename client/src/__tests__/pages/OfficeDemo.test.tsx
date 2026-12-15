import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { officeEnquiryInput, officeEnquiryRecord } from "@/test/officeEnquiryFixture";

vi.mock("next/link", () => ({ default: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a> }));
vi.mock("@/components/layout/Navbar", () => ({ default: () => <nav aria-label="Main navigation" /> }));
vi.mock("@/components/footer/index", () => ({ default: () => <footer /> }));
vi.mock("@/lib/officeEnquiryApi", () => ({ submitOfficeEnquiry: vi.fn() }));
import OfficeDemo from "@/pages/OfficeDemo";
import { submitOfficeEnquiry } from "@/lib/officeEnquiryApi";
const submit = vi.mocked(submitOfficeEnquiry);

function fillForm() {
  for (const [label, value] of [
    ["Contact name", officeEnquiryInput.name], ["Organisation name", officeEnquiryInput.organisation],
    ["Work email", officeEnquiryInput.email], ["Phone number", officeEnquiryInput.phone],
    ["City or location", officeEnquiryInput.location], ["Approximate daily attendance", "250"],
  ]) fireEvent.change(screen.getByLabelText(label), { target: { value } });
  fireEvent.change(screen.getByLabelText("Workplace type"), { target: { value: "office" } });
  fireEvent.click(screen.getByRole("radio", { name: "Employer-subsidised" }));
}

function send() {
  fireEvent.submit(screen.getByRole("button", { name: "Request an office demo" }).closest("form")!);
}

beforeEach(() => submit.mockReset());

describe("OfficeDemo", () => {
  it("groups contact and workplace details under a single page heading", () => {
    const { container } = render(<OfficeDemo />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(container.querySelector(".lucide-arrow-right")).not.toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Contact details" })).toContainElement(screen.getByLabelText("Contact name"));
    expect(screen.getByRole("group", { name: "Workplace details" })).toContainElement(screen.getByLabelText("City or location"));
    expect(screen.getByLabelText("Workplace type")).toHaveClass("border");
    expect(screen.getByRole("radiogroup", { name: "How would you like to fund the drinks?" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Help us decide" })).toBeChecked();
  });

  it("supports choosing a funding preference by keyboard", async () => {
    const user = userEvent.setup();
    render(<OfficeDemo />);
    const undecided = screen.getByRole("radio", { name: "Help us decide" });
    await user.click(undecided);
    await user.keyboard("{ArrowLeft>}");
    await waitFor(() => expect(screen.getByRole("radio", { name: "Employer-subsidised" })).toBeChecked());
    await user.keyboard("{/ArrowLeft}");
    await user.keyboard("{ArrowLeft>}");
    await waitFor(() => expect(screen.getByRole("radio", { name: "Employer-sponsored" })).toBeChecked());
    await user.keyboard("{/ArrowLeft}");
  });

  it("keeps an optional note when its disclosure is closed and submits it unchanged", async () => {
    submit.mockResolvedValue({ ok: true, data: { reference: officeEnquiryRecord.reference } });
    render(<OfficeDemo />);
    fillForm();
    const note = screen.getByLabelText("Anything else? (optional)");
    const disclosure = note.closest("details")!;
    expect(disclosure).not.toHaveAttribute("open");
    fireEvent.click(screen.getByText("Add a note"));
    expect(disclosure).toHaveAttribute("open");
    fireEvent.change(note, { target: { value: "Two office locations." } });
    fireEvent.click(screen.getByText("Add a note"));
    expect(disclosure).not.toHaveAttribute("open");
    send();
    await screen.findByRole("status");
    expect(submit).toHaveBeenCalledWith({ ...officeEnquiryInput, message: "Two office locations." });
  });

  it("opens the optional note when the backend returns an error for it", async () => {
    submit.mockResolvedValue({ ok: false, error: { code: "validation", message: "Check your note.", fieldErrors: { message: "Please shorten your note." } } });
    render(<OfficeDemo />);
    fillForm();
    send();
    expect(await screen.findByText("Please shorten your note.")).toBeVisible();
    const note = screen.getByLabelText("Anything else? (optional)");
    expect(note.closest("details")).toHaveAttribute("open");
    fireEvent.change(note, { target: { value: "A short note." } });
    await waitFor(() => expect(note).toHaveAttribute("aria-invalid", "false"));
    expect(note.closest("details")).toHaveAttribute("open");
  });

  it("requires workplace details and makes no request for an invalid form", async () => {
    render(<OfficeDemo />);
    send();
    expect(await screen.findByText("Your name is required")).toBeInTheDocument();
    expect(screen.getByText("Choose your workplace type")).toBeInTheDocument();
    expect(screen.getByText("Enter the approximate daily attendance")).toBeInTheDocument();
    expect(submit).not.toHaveBeenCalled();
  });

  it("submits workplace details, not a gymName", async () => {
    submit.mockResolvedValue({ ok: true, data: { reference: officeEnquiryRecord.reference, emailed: true } });
    render(<OfficeDemo />);
    fillForm();
    send();
    expect(await screen.findByRole("status")).toHaveTextContent(officeEnquiryRecord.reference);
    expect(screen.getByRole("status")).toHaveFocus();
    expect(screen.getByRole("status").querySelector(".lucide-arrow-right")).not.toBeInTheDocument();
    expect(submit).toHaveBeenCalledWith({ ...officeEnquiryInput, message: "" });
    expect(screen.getByText(/sent an acknowledgement/)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Tell us about your workplace" })).not.toBeInTheDocument();
  });

  it("replaces the form with a single confirmation page, with its own heading and next steps", async () => {
    submit.mockResolvedValue({ ok: true, data: { reference: officeEnquiryRecord.reference, emailed: true } });
    render(<OfficeDemo />);
    fillForm();
    send();
    await screen.findByRole("status");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Your request is received");
    expect(screen.queryByLabelText("Contact name")).not.toBeInTheDocument();
    expect(screen.queryByText("Meet the machine")).not.toBeInTheDocument();
    expect(screen.getByText("Your reference")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "What happens next" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to office partnerships" })).toHaveAttribute("href", "/office-partnership");
    expect(screen.getByRole("link", { name: "Machine specifications" })).toHaveAttribute("href", "/specs");
  });

  it("shows a storage or backend error and keeps the entered details", async () => {
    submit.mockResolvedValue({ ok: false, error: { code: "network", message: "The service is temporarily unavailable." } });
    render(<OfficeDemo />);
    fillForm();
    send();
    expect(await screen.findByRole("alert")).toHaveTextContent("The service is temporarily unavailable.");
    expect(screen.getByRole("alert")).toHaveFocus();
    expect(screen.getByLabelText("Organisation name")).toHaveValue(officeEnquiryInput.organisation);
    expect(screen.queryByText("Your request is received")).not.toBeInTheDocument();
  });

  it("renders field errors returned by the backend", async () => {
    submit.mockResolvedValue({ ok: false, error: { code: "validation", message: "Check the highlighted details.", fieldErrors: { dailyAttendance: "Please check your attendance." } } });
    render(<OfficeDemo />);
    fillForm();
    send();
    expect(await screen.findByText("Please check your attendance.")).toBeInTheDocument();
    expect(screen.getByLabelText("Approximate daily attendance")).toHaveAttribute("aria-invalid", "true");
  });

  it("does not ask for a retry when the enquiry was stored but email failed", async () => {
    submit.mockResolvedValue({ ok: true, data: { reference: officeEnquiryRecord.reference, emailed: false } });
    render(<OfficeDemo />);
    fillForm();
    send();
    expect(await screen.findByRole("status")).toHaveTextContent("there is no need to submit again");
    expect(screen.queryByText(/also sent an acknowledgement/)).not.toBeInTheDocument();
  });

  it("does not claim email delivery for a duplicate receipt", async () => {
    submit.mockResolvedValue({ ok: true, data: { reference: officeEnquiryRecord.reference } });
    render(<OfficeDemo />);
    fillForm();
    send();
    expect(await screen.findByRole("status")).toHaveTextContent(officeEnquiryRecord.reference);
    expect(screen.queryByText(/acknowledgement/)).not.toBeInTheDocument();
  });

  it("disables submission and prevents concurrent requests", async () => {
    let finish!: (value: Awaited<ReturnType<typeof submitOfficeEnquiry>>) => void;
    submit.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
    render(<OfficeDemo />);
    fillForm();
    send();
    await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
    const button = screen.getByRole("button", { name: "Sending your request..." });
    expect(button).toBeDisabled();
    for (const radio of screen.getAllByRole("radio")) expect(radio).toBeDisabled();
    expect(button.closest("form")).toHaveAttribute("aria-busy", "true");
    fireEvent.submit(button.closest("form")!);
    await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
    finish({ ok: true, data: { reference: officeEnquiryRecord.reference } });
    expect(await screen.findByRole("status")).toBeInTheDocument();
  });
});
