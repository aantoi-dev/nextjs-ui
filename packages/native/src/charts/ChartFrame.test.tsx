import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LineChart, StackedBarChart } from "../index";
import { placeTooltip } from "./ChartFrame";

describe("charts", () => {
  const frame = { width: 300, height: 200 };
  const tip = { width: 100, height: 40 };

  it("puts the tooltip on the side with room, inside the frame", () => {
    expect(placeTooltip({ x: 50, y: 100 }, tip, frame)).toEqual({ left: 64, top: 80 });
    expect(placeTooltip({ x: 280, y: 100 }, tip, frame)).toEqual({ left: 166, top: 80 });
    expect(placeTooltip({ x: 50, y: 5 }, tip, frame).top).toBe(0);
    expect(placeTooltip({ x: 50, y: 199 }, tip, frame).top).toBe(160);
  });

  it("names each chart, even without data", () => {
    render(
      <>
        <LineChart label="1RM" data={[]} />
        <StackedBarChart label="Tonnage" categories={[]} series={[]} />
      </>,
    );
    expect(screen.getByLabelText("1RM")).toBeInTheDocument();
    expect(screen.getByLabelText("Tonnage")).toBeInTheDocument();
  });
});
