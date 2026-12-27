import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from "react";
import {
  Linking,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { Avatar } from "./Avatar";
import { Glyph } from "./Icon";
import { Text } from "./Text";
import { touchSlop } from "./Button";

/** Web addresses: with a scheme, or starting with "www.". */
const URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;
const TRAILING = /[.,;:!?)\]}'"»]+$/;

/** Splits a message into text and web addresses (`http`, `https`, `www.` only). */
export function splitLinks(text: string): { text: string; href?: string }[] {
  const out: { text: string; href?: string }[] = [];
  let last = 0;
  for (const match of text.matchAll(URL_RE)) {
    const start = match.index;
    const url = match[0].replace(TRAILING, "");
    if (start > last) out.push({ text: text.slice(last, start) });
    out.push({ text: url, href: url.startsWith("www.") ? `https://${url}` : url });
    last = start + url.length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? name;
const unreadText = (n: number) => `${n} non lu${n > 1 ? "s" : ""}`;

// ---------- Conversation list ----------

export interface ConversationListItemProps {
  /** The other person's name. */
  name: string;
  avatarSrc?: string;
  /** Start of the last message, e.g. "Toi : Pense à filmer ta dernière série.". */
  preview?: string;
  /** e.g. "18:24", "Hier", "12 déc.". */
  time?: string;
  /** Unread messages: bold name and a count. */
  unread?: number;
  /** Replaces the preview with "Hugo est en train d'écrire…". */
  typing?: boolean;
  /** The follow-up has ended: a "Suivi terminé" tag. */
  ended?: boolean;
  onPress: () => void;
  labels?: { typing?: (firstName: string) => string; ended?: string };
  testID?: string;
}

/** One conversation in the coach's list. Put them in a `FlatList`, newest first. */
export function ConversationListItem({
  name,
  avatarSrc,
  preview,
  time,
  unread = 0,
  typing = false,
  ended = false,
  onPress,
  labels,
  testID,
}: ConversationListItemProps) {
  const { colors } = useTheme();
  const first = firstName(name);
  const typingText = labels?.typing ? labels.typing(first) : `${first} est en train d'écrire…`;
  const endedText = labels?.ended ?? "Suivi terminé";
  const shown = typing ? typingText : (preview ?? "");
  const label = [name, time, shown, ended ? endedText : unread > 0 ? unreadText(unread) : null]
    .filter(Boolean)
    .join(", ");
  return (
    <Pressable
      role="button"
      aria-label={label}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [styles.item, pressed && { backgroundColor: colors.bgMuted }]}
    >
      <Avatar name={name} src={avatarSrc} size="xl" decorative />
      <View style={styles.itemText}>
        <View style={styles.row}>
          <Text weight={unread > 0 ? "semibold" : "medium"} numberOfLines={1} style={styles.flex}>
            {name}
          </Text>
          {!!time && (
            <Text
              size="xs"
              weight={unread > 0 ? "semibold" : "regular"}
              tone={unread > 0 ? "accent" : "muted"}
            >
              {time}
            </Text>
          )}
        </View>
        <View style={styles.row}>
          <Text
            size="sm"
            numberOfLines={1}
            tone={typing ? "accent" : unread > 0 ? "default" : "muted"}
            style={[styles.flex, typing && styles.italic]}
          >
            {shown}
          </Text>
          {ended ? (
            <View style={[styles.tag, { backgroundColor: colors.bgMuted }]}>
              <Glyph name="lock" size={11} color={colors.fgMuted} strokeWidth={1.8} />
              <Text size="xs" weight="semibold" tone="muted" style={styles.tagText}>
                {endedText}
              </Text>
            </View>
          ) : (
            unread > 0 && <Count value={unread} />
          )}
        </View>
      </View>
    </Pressable>
  );
}

function Count({ value }: { value: number }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.count, { backgroundColor: colors.accentSolid }]}>
      <Text size="xs" weight="semibold" style={[styles.countText, { color: colors.accentFg }]}>
        {value > 99 ? "99+" : value}
      </Text>
    </View>
  );
}

// ---------- Header and notices ----------

export interface ChatHeaderProps {
  name: string;
  avatarSrc?: string;
  /** Under the name, e.g. "Ta coach". */
  description?: string;
  /** Shows a back button (the coach, coming from the list). */
  onBack?: () => void;
  /** @default "Retour" */
  backLabel?: string;
  /** Right-hand area. */
  actions?: ReactNode;
  /** Adds the top safe-area inset, for a screen without a navigation header. @default true */
  safeArea?: boolean;
}

/** Top of a conversation: who it is with. */
export function ChatHeader({
  name,
  avatarSrc,
  description,
  onBack,
  backLabel = "Retour",
  actions,
  safeArea = true,
}: ChatHeaderProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.header,
        {
          paddingTop: (safeArea ? insets.top : 0) + 10,
          paddingLeft: onBack ? tokens.space[2] : tokens.space[4],
          backgroundColor: colors.bg,
          borderColor: colors.border,
        },
      ]}
    >
      {onBack && (
        <Pressable role="button" aria-label={backLabel} onPress={onBack} style={styles.back}>
          <Glyph name="back" size={22} color={colors.accent} strokeWidth={2} />
        </Pressable>
      )}
      <Avatar name={name} src={avatarSrc} size="lg" decorative />
      <View style={styles.flex}>
        <Text role="heading" weight="semibold" numberOfLines={1} style={styles.headerName}>
          {name}
        </Text>
        {!!description && (
          <Text size="sm" tone="muted" numberOfLines={1}>
            {description}
          </Text>
        )}
      </View>
      {actions}
    </View>
  );
}

export interface ChatNoticeProps {
  children: string;
  /** `locked`: read only (lock, muted). `offline`: no network (warning colours). @default "locked" */
  tone?: "locked" | "offline";
  style?: StyleProp<ViewStyle>;
}

/**
 * A line about the conversation: "lecture seule" in place of the composer, or
 * "Hors ligne" under the header while messages wait for the network.
 */
export function ChatNotice({ children, tone = "locked", style }: ChatNoticeProps) {
  const { colors } = useTheme();
  const offline = tone === "offline";
  const fg = offline ? colors.warningFg : colors.fgMuted;
  return (
    <View
      role={offline ? "status" : undefined}
      aria-live={offline ? "polite" : undefined}
      style={[
        styles.notice,
        offline
          ? { backgroundColor: colors.warningSubtle }
          : { backgroundColor: colors.bgSubtle, borderTopWidth: 1, borderColor: colors.border },
        style,
      ]}
    >
      <View style={styles.noticeIcon}>
        <Glyph name={offline ? "offline" : "lock"} size={16} color={fg} strokeWidth={1.7} />
      </View>
      <Text size="sm" style={[styles.flex, { color: fg }]}>
        {children}
      </Text>
    </View>
  );
}

// ---------- Messages ----------

export interface MessageLabels {
  /** @default "modifié" */
  edited: string;
  /** @default "Message supprimé" */
  deleted: string;
  /** @default "En attente" */
  pending: string;
  /** @default "Vu" */
  seen: string;
  /** Name of the long-press action for screen readers. @default "Actions sur le message" */
  actions: string;
}

const LABELS: MessageLabels = {
  edited: "modifié",
  deleted: "Message supprimé",
  pending: "En attente",
  seen: "Vu",
  actions: "Actions sur le message",
};

export interface MessageProps {
  /** Written by the current user: on the right, in the accent colour. */
  own?: boolean;
  /** Read before the text, e.g. "Camille" or "Toi". */
  author?: string;
  /** The text; its web addresses open in the browser. */
  children?: string;
  /** e.g. "18:21". */
  time?: string;
  /** Hides the time line, for the first messages of a group. @default true */
  showMeta?: boolean;
  edited?: boolean;
  deleted?: boolean;
  /** Written offline, not sent yet: faded, with "En attente". */
  pending?: boolean;
  /** "Vu" under the message: the last one the other person read. */
  seen?: boolean;
  /** Being edited in the composer: outlined. */
  editing?: boolean;
  /** Long press (or the screen reader's action): open a `Sheet` of actions. */
  onLongPress?: () => void;
  labels?: Partial<MessageLabels>;
  testID?: string;
}

/** One chat message as a bubble, with its time, "modifié", "En attente" or "Vu". */
export function Message({
  own = false,
  author,
  children = "",
  time,
  showMeta = true,
  edited = false,
  deleted = false,
  pending = false,
  seen = false,
  editing = false,
  onLongPress,
  labels,
  testID,
}: MessageProps) {
  const { colors, scheme } = useTheme();
  const l = { ...LABELS, ...labels };
  const fg = deleted ? colors.fgMuted : own && !editing ? colors.accentFg : colors.fg;
  const bubble: ViewStyle = deleted
    ? { borderWidth: 1, borderStyle: "dashed", borderColor: colors.borderStrong }
    : own
      ? editing
        ? { backgroundColor: colors.accentSubtle, borderWidth: 2, borderColor: colors.accent }
        : { backgroundColor: colors.accentSolid }
      : scheme === "dark"
        ? { backgroundColor: colors.bgMuted }
        : { backgroundColor: colors.bgElevated, borderWidth: 1, borderColor: colors.border };
  const meta = [
    time,
    edited && !deleted ? l.edited : null,
    pending ? l.pending : null,
    seen ? l.seen : null,
  ];
  const spoken = [author, deleted ? l.deleted : children, ...meta].filter(Boolean).join(", ");
  const actions = onLongPress && !deleted;

  return (
    <View testID={testID} style={[styles.message, own && styles.own]}>
      <Pressable
        aria-label={spoken}
        accessibilityActions={actions ? [{ name: "longpress", label: l.actions }] : undefined}
        onAccessibilityAction={actions ? onLongPress : undefined}
        onLongPress={actions ? onLongPress : undefined}
        delayLongPress={350}
        style={[
          styles.bubble,
          own ? styles.ownTail : styles.otherTail,
          bubble,
          pending && styles.pending,
        ]}
      >
        <Text style={[styles.bubbleText, { color: fg }, deleted && styles.italic]}>
          {deleted
            ? l.deleted
            : splitLinks(children).map((part, i) =>
                part.href ? (
                  <Text
                    key={i}
                    role="link"
                    onPress={() => void Linking.openURL(part.href!)}
                    style={[styles.link, { color: fg }]}
                  >
                    {part.text}
                  </Text>
                ) : (
                  part.text
                ),
              )}
        </Text>
      </Pressable>
      {showMeta && (time || edited || pending) && (
        <View aria-hidden style={styles.meta}>
          {!!time && (
            <Text size="xs" tone="muted">
              {time}
            </Text>
          )}
          {edited && !deleted && (
            <Text size="xs" tone="muted">
              · {l.edited}
            </Text>
          )}
          {pending && (
            <View style={styles.pendingTag}>
              <Glyph name="clock" size={12} color={colors.warningFg} strokeWidth={1.8} />
              <Text size="xs" style={{ color: colors.warningFg }}>
                {l.pending}
              </Text>
            </View>
          )}
        </View>
      )}
      {seen && (
        <Text aria-hidden size="xs" weight="semibold" tone="muted" style={styles.seen}>
          {l.seen}
        </Text>
      )}
    </View>
  );
}

/** Three dots in a bubble and "Camille est en train d'écrire…". */
export function TypingIndicator({
  name,
  label,
}: {
  /** First name of the person typing. */
  name: string;
  label?: (name: string) => string;
}) {
  const { colors, scheme } = useTheme();
  const text = label ? label(name) : `${name} est en train d'écrire…`;
  return (
    <View role="status" aria-live="polite" aria-label={text} style={styles.message}>
      <View
        aria-hidden
        style={[
          styles.dots,
          scheme === "dark"
            ? { backgroundColor: colors.bgMuted }
            : { backgroundColor: colors.bgElevated, borderWidth: 1, borderColor: colors.border },
        ]}
      >
        {[1, 0.75, 0.5].map((opacity) => (
          <View key={opacity} style={[styles.dot, { backgroundColor: colors.fgSubtle, opacity }]} />
        ))}
      </View>
      <Text aria-hidden size="xs" tone="muted" style={styles.metaText}>
        {text}
      </Text>
    </View>
  );
}

/** A day's label between two hairlines. */
export function DateSeparator({ children }: { children: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.separator}>
      <View style={[styles.rule, { backgroundColor: colors.border }]} />
      <Text size="xs" weight="medium" tone="muted">
        {children}
      </Text>
      <View style={[styles.rule, { backgroundColor: colors.border }]} />
    </View>
  );
}

// ---------- Composer ----------

export interface MessageComposerLabels {
  /** @default "Message" */
  input: string;
  /** @default "Écrire un message…" */
  placeholder: string;
  /** @default "Envoyer" */
  send: string;
  /** @default "Enregistrer la modification" */
  save: string;
  /** @default "Modification du message" */
  editing: string;
  /** @default "Annuler" */
  cancel: string;
}

export interface MessageComposerProps {
  value: string;
  onChangeText: (text: string) => void;
  /** Called with the trimmed text; empty text is ignored. */
  onSubmit: (text: string) => void;
  /** Editing an existing message: a banner with "Annuler", and a save button. */
  editing?: boolean;
  onCancelEdit?: () => void;
  disabled?: boolean;
  /** Adds the bottom safe-area inset, when no tab bar sits under it. @default false */
  safeArea?: boolean;
  labels?: Partial<MessageComposerLabels>;
  /** Passed to the `TextInput`. */
  inputProps?: Omit<TextInputProps, "value" | "onChangeText" | "multiline" | "editable">;
}

const COMPOSER: MessageComposerLabels = {
  input: "Message",
  placeholder: "Écrire un message…",
  send: "Envoyer",
  save: "Enregistrer la modification",
  editing: "Modification du message",
  cancel: "Annuler",
};

/**
 * Text box and send button. The box grows with the text up to five lines. Put it
 * in a `KeyboardAvoidingView` with the list, so it stays above the keyboard.
 */
export function MessageComposer({
  value,
  onChangeText,
  onSubmit,
  editing = false,
  onCancelEdit,
  disabled = false,
  safeArea = false,
  labels,
  inputProps,
}: MessageComposerProps) {
  const { colors, fonts } = useTheme();
  const insets = useSafeAreaInsets();
  const l = { ...COMPOSER, ...labels };
  const ref = useRef<ComponentRef<typeof TextInput>>(null);
  const [focused, setFocused] = useState(false);
  const empty = value.trim() === "";

  useEffect(() => {
    if (editing) ref.current?.focus();
  }, [editing]);

  const submit = () => {
    if (disabled || empty) return;
    onSubmit(value.trim());
  };

  return (
    <View
      style={[
        styles.composer,
        {
          paddingBottom: 10 + (safeArea ? insets.bottom : 0),
          backgroundColor: colors.bg,
          borderColor: colors.border,
        },
      ]}
    >
      {editing && (
        <View style={[styles.editBanner, { backgroundColor: colors.accentSubtle }]}>
          <Glyph name="pen" size={15} color={colors.fg} />
          <Text size="sm" style={styles.flex}>
            {l.editing}
          </Text>
          <Pressable
            role="button"
            onPress={onCancelEdit}
            hitSlop={touchSlop(36)}
            style={styles.cancel}
          >
            <Text size="sm" weight="semibold" tone="accent">
              {l.cancel}
            </Text>
          </Pressable>
        </View>
      )}
      <View style={styles.composerRow}>
        <TextInput
          ref={ref}
          multiline
          value={value}
          onChangeText={onChangeText}
          editable={!disabled}
          placeholder={l.placeholder}
          placeholderTextColor={colors.fgSubtle}
          aria-label={l.input}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...inputProps}
          style={[
            styles.input,
            {
              color: colors.fg,
              fontFamily: fonts.sans.regular,
              backgroundColor: colors.bgElevated,
              borderColor: focused ? colors.accent : colors.borderStrong,
            },
          ]}
        />
        <Pressable
          role="button"
          aria-label={editing ? l.save : l.send}
          aria-disabled={disabled || empty}
          disabled={disabled || empty}
          onPress={submit}
          style={[
            styles.send,
            { backgroundColor: disabled || empty ? colors.bgMuted : colors.accentSolid },
          ]}
        >
          <Glyph
            name={editing ? "check" : "send"}
            size={20}
            color={disabled || empty ? colors.fgSubtle : colors.accentFg}
            strokeWidth={editing ? 2.2 : 1.7}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  italic: { fontStyle: "italic" },
  row: { flexDirection: "row", alignItems: "center", gap: tokens.space[2] },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space[3],
    minHeight: 68,
    paddingHorizontal: tokens.space[4],
    paddingVertical: 10,
  },
  itemText: { flex: 1, gap: 2 },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    height: 20,
    paddingHorizontal: 7,
    borderRadius: tokens.radius.sm,
  },
  tagText: { fontSize: 11.5, lineHeight: 14 },
  count: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: tokens.radius.full,
  },
  countText: { lineHeight: 14, fontVariant: ["tabular-nums"] },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space[3],
    paddingRight: tokens.space[4],
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  headerName: { fontSize: 17, lineHeight: 22 },
  back: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  notice: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: tokens.space[4],
    paddingVertical: 12,
  },
  noticeIcon: { marginTop: 2 },
  message: { alignItems: "flex-start", gap: 4 },
  own: { alignItems: "flex-end" },
  bubble: { maxWidth: "80%", paddingHorizontal: 13, paddingVertical: 9, borderRadius: 18 },
  ownTail: { borderBottomRightRadius: 6 },
  otherTail: { borderBottomLeftRadius: 6 },
  pending: { opacity: 0.6 },
  bubbleText: { fontSize: tokens.text.md, lineHeight: 21 },
  link: { textDecorationLine: "underline" },
  meta: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 4 },
  metaText: { paddingHorizontal: 4 },
  pendingTag: { flexDirection: "row", alignItems: "center", gap: 4 },
  seen: { paddingHorizontal: 4 },
  dots: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderBottomLeftRadius: 6,
  },
  dot: { width: 6, height: 6, borderRadius: tokens.radius.full },
  separator: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space[3],
    marginVertical: tokens.space[2],
  },
  rule: { flex: 1, height: 1 },
  composer: { gap: 6, paddingHorizontal: tokens.space[3], paddingTop: 10, borderTopWidth: 1 },
  editBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 40,
    paddingLeft: 10,
    paddingRight: 4,
    borderRadius: tokens.radius.md,
  },
  cancel: { minHeight: 36, justifyContent: "center", paddingHorizontal: tokens.space[2] },
  composerRow: { flexDirection: "row", alignItems: "flex-end", gap: 10 },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 132,
    paddingHorizontal: 14,
    paddingTop: 11,
    paddingBottom: 11,
    fontSize: tokens.text.md,
    lineHeight: 21,
    borderWidth: 1,
    borderRadius: 22,
  },
  send: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: tokens.radius.full,
  },
});
