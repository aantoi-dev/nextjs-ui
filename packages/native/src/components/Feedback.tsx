import { useEffect, useRef, type ReactNode } from "react";
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { Glyph, type IconComponent } from "./Icon";
import { Heading, Text } from "./Text";

export type ToastTone = "success" | "info" | "danger";

export interface ToastProps {
  open: boolean;
  /** Called when the toast goes away on its own, or when its action is pressed. */
  onOpenChange: (open: boolean) => void;
  message: string;
  /** @default "success" */
  tone?: ToastTone;
  /** One short action, e.g. "Annuler" to undo. */
  action?: { label: string; onPress: () => void };
  /** Milliseconds on screen. With an action, give people time to reach it. @default 4000 */
  duration?: number;
  /** Space kept under it, e.g. the height of a tab bar. @default 0 */
  bottomOffset?: number;
}

/**
 * Short confirmation at the bottom of the screen, e.g. "3 médias supprimés". It is
 * announced to screen readers and goes away on its own. Put it last in the screen.
 */
export function Toast({
  open,
  onOpenChange,
  message,
  tone = "success",
  action,
  duration = 4000,
  bottomOffset = 0,
}: ToastProps) {
  const { colors, scheme } = useTheme();
  const insets = useSafeAreaInsets();
  // The latest callback, so that a new function at each render does not restart the timer.
  const onChange = useRef(onOpenChange);
  useEffect(() => {
    onChange.current = onOpenChange;
  });
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => onChange.current(false), duration);
    return () => clearTimeout(timer);
  }, [open, duration, message]);
  if (!open) return null;

  // Inverted surface, the same contrast in both themes.
  const bg = scheme === "dark" ? colors.fg : colors.bgInverse;
  const fg = scheme === "dark" ? colors.bg : colors.fgInverse;
  const mark = { success: colors.success, info: fg, danger: colors.danger }[tone];
  const glyph = ({ success: "success", info: "info", danger: "danger" } as const)[tone];
  return (
    <View
      role="status"
      aria-live="polite"
      style={[
        styles.toast,
        { bottom: bottomOffset + Math.max(insets.bottom, tokens.space[4]), backgroundColor: bg },
      ]}
    >
      <Glyph name={glyph} size={18} color={mark} />
      <Text size="sm" style={[styles.flex, { color: fg }]}>
        {message}
      </Text>
      {action && (
        <Pressable
          role="button"
          onPress={() => {
            action.onPress();
            onOpenChange(false);
          }}
          style={styles.action}
        >
          <Text size="sm" weight="semibold" style={{ color: fg, textDecorationLine: "underline" }}>
            {action.label}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: IconComponent;
  /** Buttons, stacked at full width. */
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** What a screen shows when it has nothing yet, with the actions to start. */
export function EmptyState({ title, description, icon: Icon, children, style }: EmptyStateProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.empty, style]}>
      {Icon && (
        <View style={[styles.emptyIcon, { backgroundColor: colors.accentSubtle }]}>
          <Icon size={30} color={colors.accent} />
        </View>
      )}
      <Heading level={4} style={styles.centred}>
        {title}
      </Heading>
      {!!description && (
        <Text tone="muted" style={styles.centred}>
          {description}
        </Text>
      )}
      {children && <View style={styles.actions}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: tokens.space[4],
    right: tokens.space[4],
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space[3],
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: tokens.radius.lg,
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
  },
  flex: { flex: 1 },
  action: { minHeight: 44, justifyContent: "center", paddingHorizontal: tokens.space[2] },
  empty: {
    alignItems: "center",
    gap: tokens.space[3],
    paddingHorizontal: 28,
    paddingVertical: tokens.space[10],
  },
  emptyIcon: {
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: tokens.radius.full,
  },
  centred: { textAlign: "center" },
  actions: { alignSelf: "stretch", gap: 10, marginTop: tokens.space[2] },
});
