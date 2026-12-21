import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Delta, StatTile } from ".";

describe("StatTile", () => {
  it("shows the label, figure, unit and change", () => {
    render(
      <StatTile
        label="Tonnage"
        value="158"
        unit="t"
        delta={<Delta value="+14 %" trend="up" sentiment="positive" note="vs avant" />}
      />,
    );
    for (const text of ["Tonnage", "158", "t", "+14 %", "vs avant"]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(screen.getByText("+14 %").className).toMatch(/positive/);
  });

  it("draws no arrow for a flat change", () => {
    const { container } = render(<Delta value="0" />);
    expect(container.querySelector("svg")).toBeNull();
    expect(screen.getByText("0").className).toMatch(/neutral/);
  });
});
