import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes } from "react";
import { describe, expect, it } from "vitest";
import { Navbar, type NavbarItem } from "./Navbar";

const items: NavbarItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Projets", href: "/projets" },
  { label: "Équipe", href: "/equipe" },
];

const inlineNav = () => screen.getAllByRole("navigation", { name: "Navigation principale" })[0]!;

describe("Navbar", () => {
  it("renders the logo link, the section links and the profile slot", () => {
    render(
      <Navbar
        logo={<span>Vulcan</span>}
        logoLabel="Vulcan, accueil"
        items={items}
        profile={<button type="button">Profil</button>}
      />,
    );
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Vulcan, accueil" })).toHaveAttribute("href", "/");
    const links = within(inlineNav()).getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual(["Accueil", "Projets", "Équipe"]);
    expect(screen.getByRole("button", { name: "Profil" })).toBeInTheDocument();
  });

  it("marks the active entry, including nested routes", () => {
    render(<Navbar logo="Vulcan" items={items} activeHref="/projets/42" />);
    const nav = inlineNav();
    expect(within(nav).getByRole("link", { name: "Projets" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(nav).getByRole("link", { name: "Accueil" })).not.toHaveAttribute("aria-current");
  });

  it("lets an item force its active state", () => {
    render(
      <Navbar
        logo="Vulcan"
        items={[{ label: "Équipe", href: "/equipe", active: true }]}
        activeHref="/"
      />,
    );
    expect(within(inlineNav()).getByRole("link", { name: "Équipe" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("uses the provided link component", () => {
    const CustomLink = (props: AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a data-router-link="" {...props} />
    );
    render(<Navbar logo="Vulcan" items={items} linkComponent={CustomLink} />);
    for (const link of within(inlineNav()).getAllByRole("link")) {
      expect(link).toHaveAttribute("data-router-link");
    }
  });

  it("opens the drawer from the menu button and closes it on link click", async () => {
    render(<Navbar logo="Vulcan" items={items} activeHref="/equipe" />);
    const menuButton = screen.getByRole("button", { name: "Ouvrir le menu" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(menuButton);
    const drawer = screen.getByRole("dialog", { name: "Navigation principale" });
    expect(within(drawer).getByRole("link", { name: "Équipe" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await userEvent.click(within(drawer).getByRole("link", { name: "Projets" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes the drawer with the close button and with Escape", async () => {
    render(<Navbar logo="Vulcan" items={items} />);
    await userEvent.click(screen.getByRole("button", { name: "Ouvrir le menu" }));
    await userEvent.click(screen.getByRole("button", { name: "Fermer le menu" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Ouvrir le menu" }));
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes the drawer when the route changes", async () => {
    const { rerender } = render(<Navbar logo="Vulcan" items={items} activeHref="/" />);
    await userEvent.click(screen.getByRole("button", { name: "Ouvrir le menu" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    rerender(<Navbar logo="Vulcan" items={items} activeHref="/projets" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows an unread count on an entry and a dot on the menu button", () => {
    render(
      <Navbar
        logo="Vulcan"
        items={[
          ...items,
          { label: "Messages", href: "/messages", badge: 3 },
          { label: "Agenda", href: "/agenda", badge: 0 },
        ]}
      />,
    );
    const link = within(inlineNav()).getByRole("link", { name: "Messages, 3 non lus" });
    expect(link).toBeInTheDocument();
    expect(within(inlineNav()).getByRole("link", { name: "Agenda" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ouvrir le menu, 3 non lus" })).toBeInTheDocument();
  });
});
