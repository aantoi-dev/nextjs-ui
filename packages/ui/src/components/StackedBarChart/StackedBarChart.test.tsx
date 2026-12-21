import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { StackedBarChart } from "./StackedBarChart";

const props = {
  label: "Tonnage",
  unit: "t",
  categories: [{ label: "S1" }, { label: "S2", title: "Semaine 2" }],
  series: [
    { name: "Jambes", values: [5, 6.5] },
    { name: "Dos", values: [3, 0] },
  ],
};

describe("StackedBarChart", () => {
  it("draws one segment per non-zero value, in the palette order", () => {
    const { container } = render(<StackedBarChart {...props} />);
    const bars = container.querySelectorAll("[data-index]");
    expect(bars).toHaveLength(2);
    expect(bars[0]?.querySelectorAll("path")).toHaveLength(2);
    expect(bars[1]?.querySelectorAll("path")).toHaveLength(1);
    expect(bars[0]?.querySelector("path")).toHaveAttribute("fill", "var(--vulcan-chart-1)");
  });

  it("details a bar with its total, footer and screen reader text", async () => {
    render(<StackedBarChart {...props} tooltipFooter={(i) => `Pied ${i}`} />);
    await userEvent.tab();
    expect(screen.getByText("Semaine 2")).toBeInTheDocument();
    expect(screen.getByText("Pied 1")).toBeInTheDocument();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByText("S1 : Jambes 5 t, Dos 3 t, total 8 t")).toBeInTheDocument();
  });

  it("writes the last total and survives empty data", () => {
    const { rerender } = render(<StackedBarChart {...props} showLastTotal />);
    expect(screen.getByText("6,5 t")).toBeInTheDocument();
    rerender(<StackedBarChart {...props} categories={[]} series={[]} showLastTotal />);
    expect(screen.getByRole("group", { name: "Tonnage" })).toBeInTheDocument();
  });
});
