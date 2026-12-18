import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { IconButton } from "./IconButton";

describe("IconButton", () => {
  it("is a button named by its label, with a type and a variant class", async () => {
    const onClick = vi.fn();
    render(
      <IconButton label="Programme suivant" icon={<svg />} variant="overlay" onClick={onClick} />,
    );
    const button = screen.getByRole("button", { name: "Programme suivant" });
    expect(button).toHaveAttribute("type", "button");
    expect(button.className).toMatch(/overlay/);
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("can be disabled", () => {
    render(<IconButton label="Précédent" icon={<svg />} disabled />);
    expect(screen.getByRole("button", { name: "Précédent" })).toBeDisabled();
  });
});
