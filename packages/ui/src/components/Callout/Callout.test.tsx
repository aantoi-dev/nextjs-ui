import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Callout } from "./Callout";

describe("Callout", () => {
  it("pairs its tone with an icon, which can be removed", () => {
    const { container, rerender } = render(<Callout tone="danger">Texte</Callout>);
    expect(screen.getByRole("note")).toHaveTextContent("Texte");
    expect(container.querySelector("svg")).toBeInTheDocument();
    rerender(
      <Callout icon={null} role="status">
        Texte
      </Callout>,
    );
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeNull();
  });
});
