"use client";

import {
  ChatHeader,
  ChatLayout,
  ChatNotice,
  ConversationList,
  ConversationListItem,
  DateSeparator,
  Dialog,
  DialogContent,
  DialogFooter,
  Button,
  Input,
  Message,
  MessageComposer,
  MessageList,
  TypingIndicator,
} from "@vulcan/ui";
import { useEffect, useRef, useState } from "react";
import { CONVERSATIONS, type ChatMessage, type Conversation } from "./data";
import styles from "./messages.module.css";

const now = () => new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

const preview = (c: Conversation) => {
  const last = c.messages[c.messages.length - 1];
  if (!last) return "";
  if (last.deleted) return "Message supprimé";
  return last.own ? `Toi : ${last.text}` : last.text;
};

/**
 * The coach's messaging page, without a server: sending, editing and deleting
 * change local state, and the client "types" an answer a moment after each message.
 */
export function ChatScreen() {
  const [conversations, setConversations] = useState(CONVERSATIONS);
  const [openId, setOpenId] = useState("hugo");
  const [view, setView] = useState<"list" | "conversation">("conversation");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [typing, setTyping] = useState<string | null>(null);
  // Last own message each client has read.
  const [seen, setSeen] = useState<Record<string, string>>({ hugo: "h7", emma: "e2" });
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = conversations.find((c) => c.id === openId)!;
  const first = open.name.split(" ")[0]!;
  const update = (id: string, change: (c: Conversation) => Conversation) =>
    setConversations((all) => all.map((c) => (c.id === id ? change(c) : c)));
  const setMessages = (change: (messages: ChatMessage[]) => ChatMessage[]) =>
    update(openId, (c) => ({ ...c, messages: change(c.messages), time: now() }));

  const select = (id: string) => {
    setOpenId(id);
    setView("conversation");
    setEditingId(null);
    setDraft("");
    update(id, (c) => ({ ...c, unread: 0 }));
  };

  const send = (text: string) => {
    if (editingId) {
      setMessages((ms) => ms.map((m) => (m.id === editingId ? { ...m, text, edited: true } : m)));
      setEditingId(null);
      setDraft("");
      return;
    }
    const id = `m${Date.now()}`;
    setMessages((ms) => [...ms, { id, own: true, text, time: now() }]);
    setDraft("");
    const convId = openId;
    timers.current.push(
      window.setTimeout(() => {
        setSeen((all) => ({ ...all, [convId]: id }));
        setTyping(convId);
      }, 800),
      window.setTimeout(() => {
        setTyping(null);
        update(convId, (c) => ({
          ...c,
          time: now(),
          messages: [
            ...c.messages,
            { id: `${id}r`, own: false, text: "Bien reçu, merci !", time: now() },
          ],
        }));
      }, 3200),
    );
  };

  // "Vu" goes under the read message only while nothing came after it.
  const last = open.messages[open.messages.length - 1];
  const seenId = last?.own && seen[open.id] === last.id ? last.id : undefined;
  const visible = conversations.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <ChatLayout
        className={styles.layout}
        view={view}
        list={
          <>
            <div className={styles.listTop}>
              <h1 className={styles.title}>Messages</h1>
              <Input
                aria-label="Rechercher un client"
                type="search"
                placeholder="Rechercher un client"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <ConversationList>
              {visible.map((c) => (
                <ConversationListItem
                  key={c.id}
                  name={c.name}
                  time={c.time}
                  preview={preview(c)}
                  unread={c.unread}
                  ended={c.ended}
                  typing={typing === c.id}
                  selected={c.id === openId}
                  onSelect={() => select(c.id)}
                />
              ))}
            </ConversationList>
          </>
        }
      >
        <ChatHeader
          name={open.name}
          description={open.description}
          onBack={() => setView("list")}
          actions={
            <Button variant="secondary" size="sm">
              Voir la fiche
            </Button>
          }
        />
        <MessageList key={open.id}>
          <DateSeparator>{open.ended ? "12 décembre" : "Aujourd’hui"}</DateSeparator>
          {open.messages.map((m, i) => {
            const next = open.messages[i + 1];
            const grouped = next && next.own === m.own && next.time === m.time && !m.edited;
            return (
              <Message
                key={m.id}
                own={m.own}
                author={m.own ? "Toi" : first}
                time={m.time}
                showMeta={!grouped}
                edited={m.edited}
                deleted={m.deleted}
                seen={m.id === seenId}
                editing={m.id === editingId}
                actions={
                  m.own && !open.ended
                    ? [
                        {
                          label: "Modifier",
                          onSelect: () => {
                            setEditingId(m.id);
                            setDraft(m.text);
                          },
                        },
                        {
                          label: "Copier le texte",
                          onSelect: () => void navigator.clipboard?.writeText(m.text),
                        },
                        {
                          label: "Supprimer",
                          variant: "danger",
                          onSelect: () => setDeletingId(m.id),
                        },
                      ]
                    : undefined
                }
              >
                {m.text}
              </Message>
            );
          })}
          {typing === open.id && <TypingIndicator name={first} />}
        </MessageList>
        {open.ended ? (
          <ChatNotice>
            Le suivi avec {first} est terminé : la conversation est en lecture seule pour vous deux.
            Elle se rouvrira si le suivi reprend.
          </ChatNotice>
        ) : (
          <MessageComposer
            value={draft}
            onValueChange={setDraft}
            onSubmit={send}
            editing={editingId !== null}
            onCancelEdit={() => {
              setEditingId(null);
              setDraft("");
            }}
            labels={{ input: `Message à ${first}` }}
          />
        )}
      </ChatLayout>
      <Dialog open={deletingId !== null} onOpenChange={(o) => !o && setDeletingId(null)}>
        <DialogContent
          title="Supprimer ce message ?"
          description={`${first} verra « Message supprimé » à sa place.`}
          size="sm"
        >
          <DialogFooter>
            <Button variant="secondary" onClick={() => setDeletingId(null)}>
              Annuler
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setMessages((ms) =>
                  ms.map((m) => (m.id === deletingId ? { ...m, deleted: true } : m)),
                );
                setDeletingId(null);
              }}
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
