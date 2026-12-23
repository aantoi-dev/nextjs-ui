import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ExpandableCard, ExpandableCardGroup } from ".";

const cards = ["Squat", "Rowing", "Tractions"];

function Grid({ onValueChange }: { onValueChange?: (value: string) => void }) {
  return (
    <ExpandableCardGroup defaultValue="Rowing" onValueChange={onValueChange}>
      {cards.map((name) => (
        <ExpandableCard
          key={name}
          value={name}
          title={name}
          description="4 × 8"
          summary={<span>Dernière fois {name}</span>}
        >
          <p>Détail {name}</p>
        </ExpandableCard>
      ))}
    </ExpandableCardGroup>
  );
}

describe("ExpandableCard", () => {
  it("opens one card at a time in a group, and can close it", async () => {
    const onValueChange = vi.fn();
    render(<Grid onValueChange={onValueChange} />);
    const squat = screen.getByRole("button", { name: /Squat/ });
    const rowing = screen.getByRole("button", { name: /Rowing/ });
    expect(rowing).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: /Rowing/ })).toHaveTextContent("Détail Rowing");
    expect(screen.queryByText("Détail Squat")).not.toBeInTheDocument();

    await userEvent.click(squat);
    expect(squat).toHaveAttribute("aria-expanded", "true");
    expect(rowing).toHaveAttribute("aria-expanded", "false");
    expect(onValueChange).toHaveBeenLastCalledWith("Squat");

    await userEvent.click(squat);
    expect(squat).toHaveAttribute("aria-expanded", "false");
    expect(onValueChange).toHaveBeenLastCalledWith("");
  });

  it("shows the summary only while closed", async () => {
    render(<Grid />);
    expect(screen.getByText("Dernière fois Squat")).toBeInTheDocument();
    expect(screen.queryByText("Dernière fois Rowing")).not.toBeInTheDocument();
  });

  it("wraps the button in a heading and links it to its panel", () => {
    render(<Grid />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    const rowing = screen.getByRole("button", { name: /Rowing/ });
    expect(rowing).toHaveAttribute("aria-controls", screen.getByRole("region").id);
  });

  it("works alone, controlled or not", async () => {
    const onOpenChange = vi.fn();
    render(
      <ExpandableCard title="Gainage" level={2} onOpenChange={onOpenChange}>
        Consignes
      </ExpandableCard>,
    );
    const button = screen.getByRole("button", { name: "Gainage" });
    expect(screen.getByRole("heading", { level: 2 })).toContainElement(button);
    await userEvent.click(button);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Consignes")).toBeInTheDocument();
  });
});
