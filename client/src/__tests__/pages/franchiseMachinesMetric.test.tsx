import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MachinesMetric } from "@/pages/franchise/FranchiseDashboard";

const fleet = { machines: 1, online: 0, offline: 1, faulty: 0, lowStock: 1, restartPending: 0 };

describe("franchise dashboard machines figure", () => {
  it("counts the machines the console counts, beside what the agreement has", () => {
    render(<MachinesMetric allocation={5} fleet={fleet} />);
    const card = screen.getByTestId("metric-machines");
    expect(card).toHaveTextContent("Your machines");
    expect(card).toHaveTextContent("1");
    expect(card).toHaveTextContent("1 offline · 1 low on stock · agreement has 5");
    expect(card).toHaveAttribute("href", "/franchise/dashboard/console");
  });

  it("says what needs attention rather than counting what is fine", () => {
    render(<MachinesMetric allocation={1} fleet={{ ...fleet, offline: 0, online: 1, lowStock: 0, faulty: 2 }} />);
    expect(screen.getByText("2 faulty")).toHaveClass("text-amber-200");
  });

  it("says all are online when nothing needs attention, without the warning colour", () => {
    render(<MachinesMetric allocation={3} fleet={{ machines: 3, online: 3, offline: 0, faulty: 0, lowStock: 0, restartPending: 0 }} />);
    expect(screen.getByText("All 3 online")).not.toHaveClass("text-amber-200");
  });

  it("says none are placed yet when the fleet is empty", () => {
    render(<MachinesMetric allocation={5} fleet={{ machines: 0, online: 0, offline: 0, faulty: 0, lowStock: 0, restartPending: 0 }} />);
    expect(screen.getByTestId("metric-machines")).toHaveTextContent("None placed yet · agreement has 5");
  });

  it("falls back to the agreement when the console can't be read", () => {
    render(<MachinesMetric allocation={5} fleet={null} />);
    const card = screen.getByTestId("metric-machines");
    expect(card).toHaveTextContent("Machines allocated");
    expect(card).not.toHaveAttribute("href");
  });
});
