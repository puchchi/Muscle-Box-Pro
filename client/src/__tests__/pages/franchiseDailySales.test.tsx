import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { dailyTotals, DailySalesChart } from "@/pages/franchise/DailySalesChart";

const row = (period: string, amountInr: number, drinks: number, sn = "S1") => ({
  period,
  sn,
  deviceExtNo: "E1",
  machineName: "M",
  goodsId: "g",
  goodsName: "Shake",
  drinks,
  amountInr,
});

const sales = {
  from: "2026-12-01",
  to: "2026-12-04",
  rows: [row("2026-12-01", 100, 1), row("2026-12-01", 200, 2, "S2"), row("2026-12-03", 450, 3)],
};

describe("daily sales", () => {
  it("adds machines together per day and fills the days nothing sold", () => {
    expect(dailyTotals(sales)).toEqual([
      { date: "2026-12-01", amountInr: 300, drinks: 3 },
      { date: "2026-12-02", amountInr: 0, drinks: 0 },
      { date: "2026-12-03", amountInr: 450, drinks: 3 },
      { date: "2026-12-04", amountInr: 0, drinks: 0 },
    ]);
  });

  it("gives up on a range that is backwards, unreadable or longer than two months", () => {
    expect(dailyTotals({ ...sales, from: "2026-12-05" })).toEqual([]);
    expect(dailyTotals({ ...sales, from: "nope" })).toEqual([]);
    expect(dailyTotals({ ...sales, from: "2026-01-01" })).toEqual([]);
  });

  it("draws one bar a day, names the best day, and offers the figures as a table", () => {
    render(<DailySalesChart sales={sales} />);
    const bars = screen.getByTestId("daily-sales-bars");
    expect(bars.children).toHaveLength(4);
    expect(bars).toHaveAttribute("aria-label", expect.stringContaining("Best day 3 Dec"));
    expect(screen.getByTestId("daily-sales-best")).toHaveTextContent("3 Dec");
    const table = screen.getByRole("table");
    expect(within(table).getAllByRole("row")).toHaveLength(5);
    expect(within(table).getByText("3 Dec")).toBeInTheDocument();
  });

  it("says nothing sold rather than naming a best day when every day is empty", () => {
    render(<DailySalesChart sales={{ ...sales, rows: [] }} />);
    expect(screen.queryByTestId("daily-sales-best")).not.toBeInTheDocument();
    expect(screen.getByTestId("daily-sales-bars")).toHaveAttribute("aria-label", expect.stringContaining("Nothing sold yet"));
  });

  it("draws nothing for a single day", () => {
    const { container } = render(<DailySalesChart sales={{ ...sales, to: "2026-12-01" }} />);
    expect(container).toBeEmptyDOMElement();
  });
});
