import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LineChart, type LineChartDatum } from "./LineChart";

const data: LineChartDatum[] = [
  { label: "1", title: "Semaine 1", value: 100 },
  { label: "2", title: "Semaine 2", value: 105, tone: "highlight" },
  { label: "3", title: "Semaine 3", value: 103 },
];

describe("LineChart", () => {
  it("marks highlighted points only", () => {
    const { container } = render(<LineChart label="Squat" data={data} />);
    expect(container.querySelectorAll("[data-tone]")).toHaveLength(1);
    expect(container.querySelector('[data-tone="highlight"]')).toBeInTheDocument();
  });

  it("moves through the points with the keyboard and announces them", async () => {
    render(<LineChart label="Squat" unit="kg" data={data} />);
    const chart = screen.getByRole("group", { name: "Squat" });
    await userEvent.tab();
    expect(chart).toHaveFocus();
    expect(screen.getByText("Semaine 3 : 103 kg")).toBeInTheDocument();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByText("Semaine 2 : 105 kg")).toBeInTheDocument();
    await userEvent.keyboard("{Home}");
    expect(screen.getByText("Semaine 1 : 100 kg")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByText("Semaine 1 : 100 kg")).not.toBeInTheDocument();
  });

  it("follows the pointer and hides the tooltip when it leaves", () => {
    render(<LineChart label="Squat" unit="kg" data={data} />);
    const chart = screen.getByRole("group", { name: "Squat" });
    fireEvent.pointerMove(chart, { clientX: 60 });
    expect(screen.getByText("Semaine 1")).toBeInTheDocument();
    fireEvent.pointerLeave(chart);
    expect(screen.queryByText("Semaine 1")).not.toBeInTheDocument();
  });

  it("writes the last value and accepts custom tooltip content", async () => {
    render(
      <LineChart
        label="Squat"
        unit="kg"
        data={data}
        endLabel={{ caption: "Actuel" }}
        renderTooltip={(d) => <em>Détail {d.label}</em>}
      />,
    );
    expect(screen.getByText("103 kg")).toBeInTheDocument();
    expect(screen.getByText("Actuel")).toBeInTheDocument();
    await userEvent.tab();
    expect(screen.getByText("Détail 3")).toBeInTheDocument();
  });

  it("survives empty data", () => {
    render(<LineChart label="Vide" data={[]} endLabel />);
    expect(screen.getByRole("group", { name: "Vide" })).toBeInTheDocument();
  });
});
