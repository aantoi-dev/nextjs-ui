import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Callout } from "../Callout";
import { ChartLegend } from "../ChartLegend";
import { ChartCard } from "./ChartCard";

describe("ChartCard", () => {
  it("is a region named by its title, holding legend, chart and footer", () => {
    render(
      <ChartCard
        title="Tonnage"
        actions={<ChartLegend items={[{ label: "Jambes" }, { label: "Dos" }]} />}
        footer={<Callout tone="warning" title="Fatigue en hausse." />}
      >
        graphique
      </ChartCard>,
    );
    expect(screen.getByRole("region", { name: "Tonnage" })).toHaveTextContent("graphique");
    expect(screen.getByRole("heading", { level: 3, name: "Tonnage" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("note")).toHaveTextContent("Fatigue en hausse.");
  });
});
