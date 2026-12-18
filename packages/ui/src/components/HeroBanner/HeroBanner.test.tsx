import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroBanner, HeroBannerChip } from "./HeroBanner";

describe("HeroBanner", () => {
  it("renders the title as a heading with its texts, photo, arrows and aside", () => {
    const { container } = render(
      <HeroBanner
        eyebrow="Programme force"
        title="Force fondamentale"
        description="Une base solide."
        meta={<HeroBannerChip>8 semaines</HeroBannerChip>}
        src="/photo.jpg"
        previous={<button type="button">Précédent</button>}
        next={<button type="button">Suivant</button>}
        aside={<button type="button">Reprendre</button>}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Force fondamentale" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Programme force")).toBeInTheDocument();
    expect(screen.getByText("8 semaines")).toBeInTheDocument();
    // Decorative photo: empty alt.
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
    for (const name of ["Précédent", "Suivant", "Reprendre"])
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    expect(container.querySelector("section")).toHaveAttribute("data-arrows", "true");
  });

  it("accepts a custom media element and heading level", () => {
    render(<HeroBanner title="Titre" titleAs="h2" media={<span data-testid="media" />} />);
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
    expect(screen.getByTestId("media")).toBeInTheDocument();
  });
});
