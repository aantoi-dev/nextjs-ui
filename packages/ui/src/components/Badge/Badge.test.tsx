import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders its label with the variant and an optional decorative dot", () => {
    const { container } = render(
      <Badge variant="success" dot data-testid="badge">
        Terminé
      </Badge>,
    );
    const badge = screen.getByTestId("badge");
    expect(badge).toHaveTextContent("Terminé");
    expect(badge.className).toContain("success");
    expect(container.querySelector("[aria-hidden='true']")).not.toBeNull();
  });

  it("has no dot by default", () => {
    const { container } = render(<Badge>En pause</Badge>);
    expect(container.querySelector("[aria-hidden='true']")).toBeNull();
  });
});
