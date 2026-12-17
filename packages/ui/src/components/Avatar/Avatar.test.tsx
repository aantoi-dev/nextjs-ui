import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar, getInitials } from "./Avatar";

describe("getInitials", () => {
  it.each([
    ["Ada Lovelace", "AL"],
    ["ada", "A"],
    ["  Grace  Brewster Hopper ", "GH"],
    ["", ""],
  ])("%s → %s", (name, expected) => expect(getInitials(name)).toBe(expected));
});

describe("Avatar", () => {
  it("shows the image and exposes the name", () => {
    const { container } = render(<Avatar name="Ada Lovelace" src="/ada.png" />);
    expect(screen.getByRole("img", { name: "Ada Lovelace" })).toBeInTheDocument();
    expect(container.querySelector("img")).toHaveAttribute("src", "/ada.png");
  });

  it("falls back to initials without an image", () => {
    render(<Avatar name="Ada Lovelace" />);
    expect(screen.getByText("AL")).toBeInTheDocument();
  });

  it("falls back to initials when the image fails", () => {
    const { container } = render(<Avatar name="Ada Lovelace" src="/broken.png" />);
    fireEvent.error(container.querySelector("img")!);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("AL")).toBeInTheDocument();
  });

  it("is hidden from assistive tech when decorative", () => {
    render(<Avatar name="Ada Lovelace" decorative />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
