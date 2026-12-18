import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./Accordion";

function Example() {
  return (
    <Accordion defaultValue="b">
      {["a", "b", "c"].map((id) => (
        <AccordionItem key={id} value={id}>
          <AccordionTrigger start={<span>●</span>} end={<span>badge {id}</span>}>
            Séance {id.toUpperCase()}
          </AccordionTrigger>
          <AccordionContent>Exercices {id}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

describe("Accordion", () => {
  it("opens one item at a time and can close it", async () => {
    render(<Example />);
    const a = screen.getByRole("button", { name: /Séance A/ });
    const b = screen.getByRole("button", { name: /Séance B/ });
    expect(b).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Exercices b")).toBeVisible();
    expect(screen.queryByText("Exercices a")).not.toBeInTheDocument();

    await userEvent.click(a);
    expect(a).toHaveAttribute("aria-expanded", "true");
    expect(b).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(a);
    expect(a).toHaveAttribute("aria-expanded", "false");
  });

  it("wraps each trigger in a heading", () => {
    render(<Example />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  });
});
