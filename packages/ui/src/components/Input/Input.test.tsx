import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Input } from "./Input";

describe("Input", () => {
  it("associates the label with the input", () => {
    render(<Input label="Email" />);
    expect(screen.getByLabelText("Email")).toBeInstanceOf(HTMLInputElement);
  });

  it("describes the input with the hint", () => {
    render(<Input label="Email" hint="Nous ne la partagerons pas." />);
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
      "Nous ne la partagerons pas.",
    );
  });

  it("shows the error instead of the hint and marks the field invalid", () => {
    render(<Input label="Email" hint="Indice" error="Adresse invalide" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Adresse invalide");
    expect(screen.queryByText("Indice")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Adresse invalide");
  });

  it("keeps a caller-provided id and accepts typing", async () => {
    render(<Input id="custom" label="Nom" />);
    const input = screen.getByLabelText("Nom");
    expect(input).toHaveAttribute("id", "custom");
    await userEvent.type(input, "Ada");
    expect(input).toHaveValue("Ada");
  });

  it("marks required fields", () => {
    render(<Input label="Nom" required />);
    expect(screen.getByLabelText(/Nom/)).toBeRequired();
  });
});
