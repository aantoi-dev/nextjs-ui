import {
  Button,
  ChatHeader,
  ChatNotice,
  Checkbox,
  ConversationListItem,
  DateSeparator,
  Message,
  MessageComposer,
  SegmentedControl,
  Sheet,
  SheetAction,
  Toast,
  TypingIndicator,
  tokens,
  type IconComponent,
} from "@vulcan/native";
import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from "react";
import { ScrollView, View } from "react-native";
import Svg, { Path } from "react-native-svg";

interface Msg {
  id: string;
  own: boolean;
  text: string;
  time: string;
  edited?: boolean;
  deleted?: boolean;
  pending?: boolean;
}

const glyph =
  (d: string): IconComponent =>
  ({ size = 20, color }) => (
    <Svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <Path d={d} stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
const Pen = glyph("M10.5 2.5l3 3L6 13H3v-3z");
const Copy = glyph("M5.5 5.5h7v8h-7zM3.5 10.5v-8h7");
const Trash = glyph("M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5");

const now = () => new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

/** Seen by the client (me = Hugo); the coach's view swaps the sides. */
const THREAD: Msg[] = [
  {
    id: "1",
    own: false,
    time: "18:10",
    text: "Bien joué pour la séance ! Douleur vive ou plutôt une tension ?",
  },
  { id: "2", own: true, time: "18:14", text: "", deleted: true },
  { id: "3", own: true, time: "18:15", text: "Plutôt une tension, ça passe en marchant." },
  {
    id: "4",
    own: false,
    time: "18:20",
    edited: true,
    text: "Ok. Regarde le placement des genoux ici : https://vulcan.app/exercices/squat",
  },
  {
    id: "5",
    own: false,
    time: "18:21",
    text: "On garde 110 kg jeudi. Dis-moi si la gêne revient.",
  },
];

/** The ended follow-up, seen by the coach. */
const ENDED: Msg[] = [
  {
    id: "e1",
    own: false,
    time: "10:12",
    text: "Dernière séance du cycle validée. Merci pour ces six mois !",
  },
  {
    id: "e2",
    own: true,
    time: "10:30",
    text: "Merci à toi Emma, quel chemin parcouru. Bonne continuation !",
  },
];

const CLIENTS = [
  {
    id: "hugo",
    name: "Hugo Lefèvre",
    time: "18:21",
    preview: "Toi : On garde 110 kg jeudi.",
    unread: 0,
  },
  {
    id: "ines",
    name: "Inès Garnier",
    time: "17:41",
    preview: "J'ai décalé la séance de demain à 7 h.",
    unread: 2,
  },
  {
    id: "theo",
    name: "Théo Morel",
    time: "15:08",
    preview: "Toi : Pense à filmer ta dernière série.",
    unread: 0,
  },
  {
    id: "emma",
    name: "Emma Durand",
    time: "12 déc.",
    preview: "Toi : Bonne continuation !",
    unread: 0,
    ended: true,
  },
];

/** The chat of the native app, without a server: everything stays in local state. */
export function ChatDemo() {
  const [role, setRole] = useState("client");
  const [openId, setOpenId] = useState<string | null>(null);
  if (role === "coach" && !openId)
    return (
      <View style={{ flex: 1 }}>
        <RolePicker role={role} onChange={setRole} />
        <ScrollView>
          {CLIENTS.map((c) => (
            <ConversationListItem
              key={c.id}
              name={c.name}
              time={c.time}
              preview={c.preview}
              unread={c.unread}
              ended={c.ended}
              typing={c.id === "hugo"}
              onPress={() => setOpenId(c.id)}
            />
          ))}
        </ScrollView>
      </View>
    );
  const ended = role === "coach" && openId === "emma";
  return (
    <Thread
      key={`${role}-${openId}`}
      coach={role === "coach"}
      ended={ended}
      onBack={role === "coach" ? () => setOpenId(null) : undefined}
      picker={role === "client" ? <RolePicker role={role} onChange={setRole} /> : null}
    />
  );
}

function RolePicker({ role, onChange }: { role: string; onChange: (r: string) => void }) {
  return (
    <View style={{ padding: tokens.space[3] }}>
      <SegmentedControl
        label="Point de vue"
        hideLabel
        fullWidth
        value={role}
        onValueChange={onChange}
        options={[
          { value: "client", label: "Client" },
          { value: "coach", label: "Coach" },
        ]}
      />
    </View>
  );
}

function Thread({
  coach,
  ended,
  onBack,
  picker,
}: {
  coach: boolean;
  ended: boolean;
  onBack?: () => void;
  picker: ReactNode;
}) {
  const [messages, setMessages] = useState(() =>
    ended ? ENDED : coach ? THREAD.map((m) => ({ ...m, own: !m.own })) : THREAD,
  );
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [actionsId, setActionsId] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);
  const [typing, setTyping] = useState(false);
  const [toast, setToast] = useState("");
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Back online: the waiting messages leave in order.
  useEffect(() => {
    if (!offline) setMessages((ms) => ms.map((m) => (m.pending ? { ...m, pending: false } : m)));
  }, [offline]);

  const other = ended ? "Emma" : coach ? "Hugo" : "Camille";
  const send = (text: string) => {
    if (editingId) {
      setMessages((ms) => ms.map((m) => (m.id === editingId ? { ...m, text, edited: true } : m)));
      setEditingId(null);
    } else {
      setMessages((ms) => [
        ...ms,
        { id: `${Date.now()}`, own: true, text, time: now(), pending: offline },
      ]);
      if (!offline) {
        timers.current.push(
          setTimeout(() => setTyping(true), 700),
          setTimeout(() => {
            setTyping(false);
            setMessages((ms) => [
              ...ms,
              { id: `${Date.now()}r`, own: false, text: "Bien reçu !", time: now() },
            ]);
          }, 2800),
        );
      }
    }
    setDraft("");
  };
  const selected = messages.find((m) => m.id === actionsId);
  const last = messages[messages.length - 1];

  return (
    <View style={{ flex: 1 }}>
      {picker}
      <ChatHeader
        name={coach ? (ended ? "Emma Durand" : "Hugo Lefèvre") : "Camille Roux"}
        description={ended ? "Suivi terminé" : coach ? "Programme force, semaine 6" : "Ta coach"}
        onBack={onBack}
        safeArea={false}
      />
      {offline && (
        <ChatNotice tone="offline">
          Hors ligne. Tes messages partiront dans l'ordre au retour du réseau.
        </ChatNotice>
      )}
      <ScrollView
        ref={scroll}
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, justifyContent: "flex-end", gap: 8, padding: 16 }}
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: false })}
      >
        <DateSeparator>{ended ? "12 décembre" : "Aujourd'hui"}</DateSeparator>
        {messages.map((m) => (
          <Message
            key={m.id}
            own={m.own}
            author={m.own ? "Toi" : other}
            time={m.time}
            edited={m.edited}
            deleted={m.deleted}
            pending={m.pending}
            seen={m.own && m === last && !m.pending && !typing}
            editing={m.id === editingId}
            onLongPress={m.own && !ended ? () => setActionsId(m.id) : undefined}
          >
            {m.text}
          </Message>
        ))}
        {typing && <TypingIndicator name={other} />}
      </ScrollView>
      {ended ? (
        <ChatNotice>
          Le suivi est terminé : la conversation est en lecture seule. Elle se rouvrira si le suivi
          reprend.
        </ChatNotice>
      ) : (
        <>
          <MessageComposer
            value={draft}
            onChangeText={setDraft}
            onSubmit={send}
            editing={editingId !== null}
            onCancelEdit={() => {
              setEditingId(null);
              setDraft("");
            }}
            labels={{ input: `Message à ${other}` }}
          />
          <View style={{ paddingHorizontal: tokens.space[3], paddingBottom: tokens.space[2] }}>
            <Checkbox
              label="Simuler le mode hors ligne"
              checked={offline}
              onCheckedChange={setOffline}
            />
          </View>
        </>
      )}
      <Sheet
        open={selected !== undefined}
        onOpenChange={(o) => !o && setActionsId(null)}
        title="Ton message"
        description={selected ? `Envoyé à ${selected.time}` : undefined}
        footer={
          <Button variant="secondary" fullWidth onPress={() => setActionsId(null)}>
            Annuler
          </Button>
        }
      >
        <SheetAction
          icon={Pen}
          label="Modifier"
          onPress={() => {
            setEditingId(actionsId);
            setDraft(selected?.text ?? "");
            setActionsId(null);
          }}
        />
        <SheetAction
          icon={Copy}
          label="Copier le texte"
          onPress={() => {
            setActionsId(null);
            setToast("Texte copié");
          }}
        />
        <SheetAction
          icon={Trash}
          tone="danger"
          label="Supprimer"
          description={`${other} verra « Message supprimé »`}
          onPress={() => {
            setMessages((ms) => ms.map((m) => (m.id === actionsId ? { ...m, deleted: true } : m)));
            setActionsId(null);
            setToast("Message supprimé");
          }}
        />
      </Sheet>
      <Toast open={toast !== ""} onOpenChange={(o) => !o && setToast("")} message={toast} />
    </View>
  );
}
