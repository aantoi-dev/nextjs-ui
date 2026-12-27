import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  ChatHeader,
  ChatLayout,
  ChatNotice,
  ConversationList,
  ConversationListItem,
  DateSeparator,
  Message,
  MessageComposer,
  MessageList,
  TypingIndicator,
  linkify,
} from ".";

describe("linkify", () => {
  it("turns web addresses into links, without the closing punctuation", () => {
    render(<p>{linkify("Regarde https://vulcan.app/squat. Et www.exemple.fr !")}</p>);
    const links = screen.getAllByRole("link");
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      "https://vulcan.app/squat",
      "https://www.exemple.fr",
    ]);
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[0]).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByText(/Regarde/).textContent).toBe(
      "Regarde https://vulcan.app/squat. Et www.exemple.fr !",
    );
  });

  it("leaves other schemes as text", () => {
    render(<p>{linkify("javascript:alert(1) et mailto:a@b.fr")}</p>);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});

describe("Message", () => {
  it("shows the text with its links, the time, edited and seen", () => {
    render(
      <Message own author="Toi" time="18:20" dateTime="2026-12-23T18:20" edited seen>
        Ok, regarde https://vulcan.app/squat
      </Message>,
    );
    expect(screen.getByRole("link", { name: "https://vulcan.app/squat" })).toBeInTheDocument();
    expect(screen.getByText("Toi :")).toBeInTheDocument();
    expect(screen.getByText("18:20")).toHaveAttribute("datetime", "2026-12-23T18:20");
    expect(screen.getByText("· modifié")).toBeInTheDocument();
    expect(screen.getByText("Vu")).toBeInTheDocument();
  });

  it("replaces a deleted message and offers no actions on it", () => {
    render(
      <Message deleted time="18:14" actions={[{ label: "Supprimer", onSelect: () => {} }]}>
        Texte d'origine
      </Message>,
    );
    expect(screen.getByText("Message supprimé")).toBeInTheDocument();
    expect(screen.queryByText("Texte d'origine")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("marks a message waiting for the network", () => {
    render(
      <Message own pending time="18:26">
        Je filme jeudi.
      </Message>,
    );
    expect(screen.getByText("En attente")).toBeInTheDocument();
  });

  it("opens its actions menu from the keyboard", async () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    render(
      <Message
        own
        time="18:21"
        actions={[
          { label: "Modifier", onSelect: onEdit },
          { label: "Supprimer", onSelect: onDelete, variant: "danger" },
        ]}
      >
        On garde 110 kg jeudi.
      </Message>,
    );
    screen.getByRole("button", { name: "Actions sur le message" }).focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.click(screen.getByRole("menuitem", { name: "Modifier" }));
    expect(onEdit).toHaveBeenCalledOnce();
    expect(onDelete).not.toHaveBeenCalled();
  });
});

describe("TypingIndicator and DateSeparator", () => {
  it("announces who is typing and labels the day", () => {
    render(
      <MessageList>
        <DateSeparator>Aujourd'hui</DateSeparator>
        <TypingIndicator name="Hugo" />
      </MessageList>,
    );
    expect(screen.getByRole("log", { name: "Messages" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Hugo est en train d'écrire…");
    expect(screen.getByText("Aujourd'hui")).toBeInTheDocument();
  });
});

describe("MessageComposer", () => {
  it("sends on Enter, breaks the line on Shift + Enter, and clears", async () => {
    const onSubmit = vi.fn();
    render(<MessageComposer onSubmit={onSubmit} />);
    const box = screen.getByRole("textbox", { name: "Message" });
    expect(screen.getByRole("button", { name: "Envoyer" })).toBeDisabled();
    await userEvent.type(box, "Bien joué{Shift>}{Enter}{/Shift}pour la séance{Enter}");
    expect(onSubmit).toHaveBeenCalledWith("Bien joué\npour la séance");
    expect(box).toHaveValue("");
  });

  it("ignores blank text", async () => {
    const onSubmit = vi.fn();
    render(<MessageComposer onSubmit={onSubmit} />);
    await userEvent.type(screen.getByRole("textbox"), "   {Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("edits a message, and cancels with Escape", async () => {
    const onSubmit = vi.fn();
    const onCancelEdit = vi.fn();
    function Edit() {
      const [value, setValue] = useState("On garde 110 kg");
      return (
        <MessageComposer
          editing
          value={value}
          onValueChange={setValue}
          onSubmit={onSubmit}
          onCancelEdit={onCancelEdit}
        />
      );
    }
    render(<Edit />);
    expect(screen.getByText("Modification du message")).toBeInTheDocument();
    const box = screen.getByRole("textbox");
    expect(box).toHaveFocus();
    await userEvent.type(box, " jeudi");
    await userEvent.click(screen.getByRole("button", { name: "Enregistrer la modification" }));
    expect(onSubmit).toHaveBeenCalledWith("On garde 110 kg jeudi");
    await userEvent.type(box, "{Escape}");
    expect(onCancelEdit).toHaveBeenCalledOnce();
  });
});

describe("ConversationList", () => {
  it("shows unread counts, typing, the ended tag and the open conversation", async () => {
    const onSelect = vi.fn();
    render(
      <ConversationList>
        <ConversationListItem
          name="Hugo Lefèvre"
          time="18:24"
          typing
          selected
          href="/messages/hugo"
        />
        <ConversationListItem
          name="Inès Garnier"
          time="17:41"
          preview="J'ai décalé la séance."
          unread={2}
          onSelect={onSelect}
        />
        <ConversationListItem name="Emma Durand" preview="Toi : Bonne continuation !" ended />
      </ConversationList>,
    );
    const list = screen.getByRole("list", { name: "Conversations" });
    const hugo = within(list).getByRole("link", { name: /Hugo Lefèvre/ });
    expect(hugo).toHaveAttribute("aria-current", "true");
    expect(hugo).toHaveTextContent("Hugo est en train d'écrire…");
    const ines = within(list).getByRole("button", { name: /Inès Garnier/ });
    expect(ines).toHaveTextContent("2, 2 non lus");
    await userEvent.click(ines);
    expect(onSelect).toHaveBeenCalledOnce();
    expect(screen.getByText("Suivi terminé")).toBeInTheDocument();
  });
});

describe("ChatLayout, ChatHeader and ChatNotice", () => {
  it("lays out the panes and goes back to the list", async () => {
    const onBack = vi.fn();
    render(
      <ChatLayout list={<p>Liste</p>} view="conversation">
        <ChatHeader name="Hugo Lefèvre" description="Programme force" onBack={onBack} />
        <ChatNotice>Le suivi est terminé : la conversation est en lecture seule.</ChatNotice>
      </ChatLayout>,
    );
    expect(screen.getByRole("region", { name: "Conversations" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Hugo Lefèvre" })).toBeInTheDocument();
    expect(screen.getByRole("note")).toHaveTextContent("lecture seule");
    await userEvent.click(screen.getByRole("button", { name: "Retour aux conversations" }));
    expect(onBack).toHaveBeenCalledOnce();
  });
});
