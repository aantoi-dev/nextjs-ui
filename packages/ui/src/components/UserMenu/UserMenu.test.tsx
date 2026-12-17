import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";
import { UserMenu } from "./UserMenu";

const user = { name: "Ada Lovelace", email: "ada@exemple.fr" };

describe("UserMenu", () => {
  it("has an accessible trigger and is closed by default", () => {
    render(<UserMenu user={user} />);
    expect(screen.getByRole("button", { name: "Menu du compte (Ada Lovelace)" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("opens with the keyboard and shows identity and entries", async () => {
    const onSignOut = vi.fn();
    render(
      <UserMenu
        user={user}
        items={[
          { label: "Profil", href: "/profil" },
          { label: "Déconnexion", onSelect: onSignOut, variant: "danger", separatorBefore: true },
        ]}
      />,
    );
    screen.getByRole("button").focus();
    await userEvent.keyboard("{Enter}");

    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByText("ada@exemple.fr")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Profil" })).toHaveAttribute("href", "/profil");

    await userEvent.click(screen.getByRole("menuitem", { name: "Déconnexion" }));
    expect(onSignOut).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("renders href entries with the provided link component", async () => {
    const CustomLink = (props: AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a data-router-link="" {...props} />
    );
    render(
      <UserMenu
        user={user}
        items={[{ label: "Paramètres", href: "/parametres" }]}
        linkComponent={CustomLink}
      />,
    );
    screen.getByRole("button").focus();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("menuitem", { name: "Paramètres" })).toHaveAttribute(
      "data-router-link",
    );
  });
});
