import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { NumberField } from "./NumberField";

describe("NumberField", () => {
  it("is a labelled decimal text field with a placeholder and a unit", async () => {
    const onChange = vi.fn();
    render(
      <NumberField
        label="Poids série 1"
        hideLabel
        suffix="kg"
        placeholder="60"
        onChange={onChange}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Poids série 1" });
    expect(input).toHaveAttribute("inputmode", "decimal");
    expect(input).toHaveAttribute("placeholder", "60");
    expect(screen.getByText("kg")).toHaveAttribute("aria-hidden", "true");
    await userEvent.type(input, "62,5");
    expect(input).toHaveValue("62,5");
    expect(onChange).toHaveBeenCalledTimes(4);
  });

  it("shows a visible label by default", () => {
    render(<NumberField label="Reps" />);
    expect(screen.getByText("Reps").className).not.toMatch(/srOnly/);
  });
});
