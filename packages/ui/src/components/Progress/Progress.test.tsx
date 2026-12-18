import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress } from "./Progress";

describe("Progress", () => {
  it("exposes its value to assistive technologies", () => {
    render(<Progress label="Séries" value={2} max={5} valueText="2 sur 5" />);
    const bar = screen.getByRole("progressbar", { name: "Séries" });
    expect(bar).toHaveAttribute("aria-valuenow", "2");
    expect(bar).toHaveAttribute("aria-valuemax", "5");
    expect(bar).toHaveAttribute("aria-valuetext", "2 sur 5");
    expect(bar).not.toHaveAttribute("data-complete");
  });

  it("clamps the value and marks completion", () => {
    render(<Progress label="Séries" value={9} max={5} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "5");
    expect(bar).toHaveAttribute("data-complete", "true");
    expect(bar.className).toMatch(/success/);
  });

  it("survives a zero max", () => {
    render(<Progress label="Vide" value={0} max={0} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuemax", "1");
  });
});
