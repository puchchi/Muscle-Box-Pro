import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CalibrationTests } from "@/pages/admin/machines/CalibrationTest";

const rows = (...pairs: Array<[string, string]>) => pairs.map(([units, grams]) => ({ units, grams }));

describe("the calibration table", () => {
  it("labels every field by its test and shows each test's grams per unit", () => {
    render(<CalibrationTests rows={rows(["20", "8"], ["20", "8.4"], ["20", "8.2"])} onChange={() => {}} saved={null} />);
    expect(screen.getByLabelText("Test 2, grams weighed")).toHaveValue("8.4");
    expect(screen.getByText("0.42")).toBeInTheDocument();
    expect(screen.getByTestId("calibration-result")).toHaveTextContent("0.41 g per unit");
  });

  it("marks the test that is furthest from the others", () => {
    render(<CalibrationTests rows={rows(["20", "8"], ["20", "8.2"], ["20", "12"])} onChange={() => {}} saved={null} />);
    expect(screen.getByText("0.6")).toHaveClass("text-amber-200");
    expect(screen.getByTestId("calibration-spread")).toHaveTextContent("Test 3");
  });
});
