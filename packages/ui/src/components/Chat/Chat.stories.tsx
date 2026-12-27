import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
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
} from ".";

const meta: Meta<typeof ChatLayout> = {
  title: "Components/Chat",
  component: ChatLayout,
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => <div style={{ height: "40rem" }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<typeof ChatLayout>;

const actions = [
  { label: "Modifier", onSelect: () => {} },
  { label: "Copier le texte", onSelect: () => {} },
  { label: "Supprimer", variant: "danger" as const, onSelect: () => {} },
];

function Thread({ typing = true }: { typing?: boolean }) {
  return (
    <MessageList>
      <DateSeparator>Aujourd’hui</DateSeparator>
      <Message author="Hugo" showMeta={false}>
        Séance terminée ! Squat à 110 kg, 5 séries de 5.
      </Message>
      <Message author="Hugo" time="18:02">
        Par contre j’ai senti une gêne au genou gauche sur la dernière série.
      </Message>
      <Message own author="Toi" time="18:10" actions={actions}>
        Bien joué pour la séance ! C’est une douleur vive ou plutôt une tension ?
      </Message>
      <Message author="Hugo" time="18:14" deleted />
      <Message own author="Toi" time="18:20" edited actions={actions}>
        Ok. Regarde le placement des genoux ici : https://vulcan.app/exercices/squat
      </Message>
      <Message own author="Toi" time="18:21" seen actions={actions}>
        On garde 110 kg jeudi. Dis-moi si la gêne revient.
      </Message>
      {typing && <TypingIndicator name="Hugo" />}
    </MessageList>
  );
}

function List({ selected = "Hugo Lefèvre" }: { selected?: string }) {
  return (
    <ConversationList>
      <ConversationListItem
        name="Hugo Lefèvre"
        time="18:24"
        typing
        selected={selected === "Hugo Lefèvre"}
        onSelect={() => {}}
      />
      <ConversationListItem
        name="Inès Garnier"
        time="17:41"
        preview="J’ai décalé la séance de demain à 7 h."
        unread={2}
        onSelect={() => {}}
      />
      <ConversationListItem
        name="Théo Morel"
        time="15:08"
        preview="Toi : Pense à filmer ta dernière série."
        onSelect={() => {}}
      />
      <ConversationListItem
        name="Emma Durand"
        time="12 déc."
        preview="Toi : Bonne continuation !"
        ended
        selected={selected === "Emma Durand"}
        onSelect={() => {}}
      />
    </ConversationList>
  );
}

/** The coach: conversations on the left, the open one on the right. Resize under 48rem for one pane. */
export const Coach: Story = {
  render: function Render() {
    const [view, setView] = useState<"list" | "conversation">("conversation");
    return (
      <ChatLayout view={view} list={<List />}>
        <ChatHeader
          name="Hugo Lefèvre"
          description="Programme force, semaine 6"
          onBack={() => setView("list")}
        />
        <Thread />
        <MessageComposer onSubmit={() => {}} />
      </ChatLayout>
    );
  },
};

/** The client has a single conversation, with their coach: no list. */
export const Client: Story = {
  render: () => (
    <ChatLayout>
      <ChatHeader name="Camille Roux" description="Ta coach" />
      <Thread typing={false} />
      <MessageComposer onSubmit={() => {}} />
    </ChatLayout>
  ),
};

/** Editing one's own message. */
export const Editing: Story = {
  render: () => (
    <ChatLayout>
      <ChatHeader name="Hugo Lefèvre" />
      <MessageList>
        <Message own time="18:21" editing seen>
          On garde 110 kg jeudi. Dis-moi si la gêne revient.
        </Message>
      </MessageList>
      <MessageComposer
        editing
        defaultValue="On garde 110 kg jeudi. Dis-moi si la gêne revient."
        onSubmit={() => {}}
        onCancelEdit={() => {}}
      />
    </ChatLayout>
  ),
};

/** The follow-up has ended: read only for both. */
export const ReadOnly: Story = {
  render: () => (
    <ChatLayout list={<List selected="Emma Durand" />}>
      <ChatHeader name="Emma Durand" description="Suivi terminé le 12 décembre" />
      <MessageList>
        <DateSeparator>12 décembre</DateSeparator>
        <Message time="10:12">Dernière séance du cycle validée. Merci pour ces six mois !</Message>
        <Message own time="10:30" seen>
          Merci à toi Emma, quel chemin parcouru. Bonne continuation !
        </Message>
      </MessageList>
      <ChatNotice>
        Le suivi avec Emma est terminé : la conversation est en lecture seule pour vous deux. Elle
        se rouvrira si le suivi reprend.
      </ChatNotice>
    </ChatLayout>
  ),
};
