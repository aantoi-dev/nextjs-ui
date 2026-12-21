import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SegmentedControl } from "./SegmentedControl";

const options = [
  { value: "4w", label: "4 sem." },
  { value: "3m", label: "3 mois" },
  { value: "all", label: "Tout", disabled: true },
];

describe("SegmentedControl", () => {
  it("is a named group of radios starting on the first option", () => {
    render(<SegmentedControl label="Période" options={options} />);
    expect(screen.getByRole("group", { name: "Période" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "4 sem." })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Tout" })).toBeDisabled();
  });

  it("changes on click", async () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl label="Période" options={options} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "3 mois" }));
    expect(onValueChange).toHaveBeenCalledWith("3m");
    expect(screen.getByRole("radio", { name: "3 mois" })).toBeChecked();
  });

  it("stays on the controlled value", async () => {
    render(<SegmentedControl label="Période" options={options} value="4w" />);
    await userEvent.click(screen.getByRole("radio", { name: "3 mois" }));
    expect(screen.getByRole("radio", { name: "4 sem." })).toBeChecked();
  });
});
