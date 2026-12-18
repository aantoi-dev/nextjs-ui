import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

function Example() {
  return (
    <Tabs defaultValue="2">
      <TabsList label="Semaines">
        <TabsTrigger value="1" icon={<svg />}>
          Semaine 1
        </TabsTrigger>
        <TabsTrigger value="2">Semaine 2</TabsTrigger>
        <TabsTrigger value="3">Semaine 3</TabsTrigger>
      </TabsList>
      <TabsContent value="1">Contenu 1</TabsContent>
      <TabsContent value="2">Contenu 2</TabsContent>
      <TabsContent value="3">Contenu 3</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("shows the selected panel and switches on click and arrow keys", async () => {
    render(<Example />);
    expect(screen.getByRole("tablist", { name: "Semaines" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Semaine 2" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Contenu 2");

    await userEvent.click(screen.getByRole("tab", { name: "Semaine 1" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Contenu 1");

    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Semaine 3" })).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Contenu 3");
  });
});
