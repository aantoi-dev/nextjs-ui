import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Select } from "./Select";

const options = [
  { value: "9", label: "9", description: "1 rep en réserve" },
  { value: "8", label: "8", description: "2 reps en réserve" },
  { value: "7", label: "7", description: "3 reps en réserve" },
];

function Controlled() {
  const [value, setValue] = useState("");
  return (
    <>
      <Select
        label="RPE"
        hideLabel
        options={options}
        value={value}
        onValueChange={setValue}
        placeholder="8"
        menuTitle="Effort perçu"
        menuHint="cible 8"
        mono
      />
      <output>{value || "aucun"}</output>
    </>
  );
}

describe("Select", () => {
  it("shows the placeholder, then the chosen option", async () => {
    render(<Controlled />);
    const trigger = screen.getByRole("combobox", { name: "RPE" });
    expect(trigger).toHaveTextContent("8");
    expect(trigger).toHaveAttribute("data-placeholder");

    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const listbox = await screen.findByRole("listbox");
    expect(listbox).toBeInTheDocument();
    expect(screen.getByText("Effort perçu")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /^7/ })).toHaveTextContent("3 reps en réserve");

    await userEvent.click(screen.getByRole("option", { name: /^7/ }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(trigger).toHaveTextContent("7");
    expect(trigger).not.toHaveAttribute("data-placeholder");
    expect(screen.getByRole("status", { hidden: true })).toHaveTextContent("7");
  });
});
