import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DetailPanes } from ".";

const panes = [
  { value: "sets", label: "Séries", content: <input aria-label="Reps" />, grow: 1.35 },
  { value: "history", label: "Historique", content: <p>1RM estimé</p> },
  { value: "cues", label: "Consignes", content: <p>Dos plat</p> },
];

describe("DetailPanes", () => {
  it("switches panes with the tabs and keeps every pane mounted", async () => {
    render(<DetailPanes label="Détail du squat" panes={panes} />);
    expect(screen.getByRole("tablist", { name: "Détail du squat" })).toBeInTheDocument();
    const [sets, history] = screen.getAllByRole("tab");
    expect(sets).toHaveAttribute("aria-selected", "true");

    await userEvent.type(screen.getByLabelText("Reps"), "8");
    await userEvent.click(history!);
    expect(history).toHaveAttribute("aria-selected", "true");
    // The inactive pane is hidden with CSS, not unmounted: the typed value survives.
    expect(screen.getByLabelText("Reps")).toHaveValue("8");
    expect(screen.getByText("Dos plat").closest("[data-state]")).toHaveAttribute(
      "data-state",
      "inactive",
    );
  });

  it("titles each pane for the side-by-side layout", () => {
    render(<DetailPanes label="Détail" panes={panes} level={3} />);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Séries",
      "Historique",
      "Consignes",
    ]);
  });
});
