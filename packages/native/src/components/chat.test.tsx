import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type ReactNode } from "react";
import { Linking } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { describe, expect, it, vi } from "vitest";
import {
  ChatHeader,
  ChatNotice,
  ConversationListItem,
  DateSeparator,
  Message,
  MessageComposer,
  splitLinks,
  TabBar,
  TypingIndicator,
} from "../index";

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 24, right: 0, bottom: 16, left: 0 },
};
const show = (ui: ReactNode) =>
  render(<SafeAreaProvider initialMetrics={metrics}>{ui}</SafeAreaProvider>);
const Icon = () => null;

describe("splitLinks", () => {
  it("cuts out web addresses, without the closing punctuation", () => {
    expect(splitLinks("Vois https://vulcan.app/squat. Et www.a.fr")).toEqual([
      { text: "Vois " },
      { text: "https://vulcan.app/squat", href: "https://vulcan.app/squat" },
      { text: ". Et " },
      { text: "www.a.fr", href: "https://www.a.fr" },
    ]);
    expect(splitLinks("mailto:a@b.fr")).toEqual([{ text: "mailto:a@b.fr" }]);
  });
});

describe("Message", () => {
  it("reads the author, the text and its state, and opens links", async () => {
    const open = vi.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    show(
      <Message own author="Toi" time="18:20" edited seen>
        Regarde https://vulcan.app/squat
      </Message>,
    );
    expect(
      screen.getByLabelText("Toi, Regarde https://vulcan.app/squat, 18:20, modifié, Vu"),
    ).toBeInTheDocument();
    await userEvent.click(screen.getByText("https://vulcan.app/squat"));
    expect(open).toHaveBeenCalledWith("https://vulcan.app/squat");
  });

  it("shows a deleted message and a pending one", () => {
    show(
      <>
        <Message time="18:14" deleted>
          Texte
        </Message>
        <Message own pending time="18:26">
          Je filme jeudi.
        </Message>
      </>,
    );
    expect(screen.getByText("Message supprimé")).toBeInTheDocument();
    expect(screen.queryByText("Texte")).not.toBeInTheDocument();
    expect(screen.getByText("En attente")).toBeInTheDocument();
  });
});

describe("conversation pieces", () => {
  it("lists a conversation with its unread count or ended tag", async () => {
    const onPress = vi.fn();
    show(
      <>
        <ConversationListItem
          name="Inès Garnier"
          time="17:41"
          preview="J'ai décalé la séance."
          unread={2}
          onPress={onPress}
        />
        <ConversationListItem name="Hugo Lefèvre" typing onPress={() => {}} />
        <ConversationListItem name="Emma Durand" preview="Toi : Merci !" ended onPress={() => {}} />
      </>,
    );
    await userEvent.click(
      screen.getByRole("button", {
        name: "Inès Garnier, 17:41, J'ai décalé la séance., 2 non lus",
      }),
    );
    expect(onPress).toHaveBeenCalledOnce();
    expect(screen.getByText("Hugo est en train d'écrire…")).toBeInTheDocument();
    expect(screen.getByText("Suivi terminé")).toBeInTheDocument();
  });

  it("titles the conversation, goes back and shows notices", async () => {
    const onBack = vi.fn();
    show(
      <>
        <ChatHeader name="Hugo Lefèvre" description="Programme force" onBack={onBack} />
        <DateSeparator>Aujourd'hui</DateSeparator>
        <TypingIndicator name="Hugo" />
        <ChatNotice tone="offline">Hors ligne.</ChatNotice>
        <ChatNotice>Lecture seule.</ChatNotice>
      </>,
    );
    expect(screen.getByRole("heading", { name: "Hugo Lefèvre" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Retour" }));
    expect(onBack).toHaveBeenCalledOnce();
    expect(screen.getByLabelText("Hugo est en train d'écrire…")).toBeInTheDocument();
    expect(screen.getAllByRole("status").map((e) => e.textContent)).toContain("Hors ligne.");
    expect(screen.getByText("Lecture seule.")).toBeInTheDocument();
  });

  it("counts unread messages on a tab", () => {
    show(
      <TabBar
        label="Principal"
        items={[
          { key: "home", label: "Accueil", icon: Icon, active: false, onPress: () => {} },
          { key: "chat", label: "Messages", icon: Icon, active: true, onPress: () => {}, badge: 3 },
        ]}
      />,
    );
    expect(screen.getByRole("tab", { name: "Messages, 3 non lus" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Accueil" })).toBeInTheDocument();
  });
});

describe("MessageComposer", () => {
  function Box({
    onSubmit,
    editing = false,
  }: {
    onSubmit: (t: string) => void;
    editing?: boolean;
  }) {
    const [value, setValue] = useState(editing ? "On garde 110 kg" : "");
    return (
      <MessageComposer
        value={value}
        onChangeText={setValue}
        onSubmit={(t) => {
          onSubmit(t);
          setValue("");
        }}
        editing={editing}
        onCancelEdit={() => setValue("")}
      />
    );
  }

  it("sends trimmed text, never blank text", async () => {
    const onSubmit = vi.fn();
    show(<Box onSubmit={onSubmit} />);
    const send = screen.getByRole("button", { name: "Envoyer" });
    expect(send).toHaveAttribute("aria-disabled", "true");
    await userEvent.type(screen.getByRole("textbox", { name: "Message" }), "  Bien joué  ");
    await userEvent.click(send);
    expect(onSubmit).toHaveBeenCalledWith("Bien joué");
    expect(screen.getByRole("textbox")).toHaveValue("");
  });

  it("edits a message", async () => {
    const onSubmit = vi.fn();
    show(<Box onSubmit={onSubmit} editing />);
    expect(screen.getByText("Modification du message")).toBeInTheDocument();
    await userEvent.type(screen.getByRole("textbox"), " jeudi");
    await userEvent.click(screen.getByRole("button", { name: "Enregistrer la modification" }));
    expect(onSubmit).toHaveBeenCalledWith("On garde 110 kg jeudi");
  });
});
