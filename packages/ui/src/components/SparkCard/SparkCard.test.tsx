import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Sparkline } from "../Sparkline";
import { SparkCard } from "./SparkCard";

describe("SparkCard", () => {
  it("is a toggle button that reports its state", async () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <SparkCard title="Squat" value="112,5" unit="kg" values={[1, 2, 3]} onClick={onClick} />,
    );
    const card = screen.getByRole("button", { name: /Squat/ });
    expect(card).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(card);
    expect(onClick).toHaveBeenCalledOnce();
    rerender(<SparkCard title="Squat" value="112,5" values={[1, 2, 3]} selected />);
    expect(card).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Affiché")).toBeInTheDocument();
  });
});

describe("Sparkline", () => {
  it("is decorative unless named, and survives short data", () => {
    const { container, rerender } = render(<Sparkline values={[]} />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
    rerender(<Sparkline values={[4]} label="Tendance" />);
    expect(screen.getByRole("img", { name: "Tendance" })).toBeInTheDocument();
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  });
});
