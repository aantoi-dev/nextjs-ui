import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("toggles by clicking the box or the label", async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Série 1 faite" onChange={onChange} />);
    const box = screen.getByRole("checkbox", { name: "Série 1 faite" });
    await userEvent.click(box);
    expect(box).toBeChecked();
    await userEvent.click(screen.getByText("Série 1 faite"));
    expect(box).not.toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("can hide its label and be round", () => {
    const { container } = render(<Checkbox label="Fait" hideLabel shape="round" defaultChecked />);
    expect(screen.getByRole("checkbox", { name: "Fait" })).toBeChecked();
    expect(container.firstElementChild?.className).toMatch(/round/);
    expect(container.firstElementChild?.className).toMatch(/iconOnly/);
  });
});
