import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProgressRing } from ".";

describe("ProgressRing", () => {
  it("shows the count and names itself with the label", () => {
    render(<ProgressRing value={2} max={4} label="2 séries sur 4" />);
    const ring = screen.getByRole("img", { name: "2 séries sur 4" });
    expect(ring).toHaveTextContent("2/4");
    expect(ring).toHaveAttribute("data-started");
    expect(ring).not.toHaveAttribute("data-complete");
  });

  it("turns into a check once complete, and clamps the value", () => {
    const { container } = render(<ProgressRing value={6} max={4} />);
    const ring = container.firstElementChild!;
    expect(ring).toHaveAttribute("data-complete");
    expect(ring).toHaveAttribute("aria-hidden", "true");
    expect(ring).not.toHaveTextContent("6/4");
  });

  it("draws no fill before the first step", () => {
    const { container } = render(<ProgressRing value={0} max={3} />);
    expect(container.querySelectorAll("circle")).toHaveLength(1);
    expect(container.firstElementChild).not.toHaveAttribute("data-started");
  });
});
