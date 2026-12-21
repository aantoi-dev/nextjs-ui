import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { tokens, useTheme, withAlpha } from "../theme";
import { Glyph } from "./Icon";
import { Text } from "./Text";

export type CalloutTone = "info" | "success" | "warning" | "danger";

export interface CalloutProps {
  /** @default "info" */
  tone?: CalloutTone;
  /** Bold lead-in, e.g. "Fatigue en hausse.". */
  title?: string;
  /** `status` announces it when it appears after an action. @default "note" */
  role?: "note" | "status" | "alert";
  /** Under the text, e.g. a button. */
  action?: ReactNode;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}

/** Short message set apart from the content. The colour always comes with an icon. */
export function Callout({
  tone = "info",
  title,
  role = "note",
  action,
  style,
  children,
}: CalloutProps) {
  const { colors } = useTheme();
  const look = {
    info: { bg: colors.bgSubtle, fg: colors.fgMuted },
    success: { bg: colors.successSubtle, fg: colors.successFg },
    warning: { bg: colors.warningSubtle, fg: colors.warningFg },
    danger: { bg: withAlpha(colors.danger, 0.12), fg: colors.danger },
  }[tone];
  return (
    <View
      role={role}
      aria-live={role === "status" ? "polite" : role === "alert" ? "assertive" : undefined}
      style={[styles.callout, { backgroundColor: look.bg }, style]}
    >
      <View style={styles.icon}>
        <Glyph name={tone} size={16} color={look.fg} strokeWidth={1.7} />
      </View>
      <View style={styles.body}>
        <Text tone="muted" style={styles.text}>
          {!!title && (
            <Text weight="semibold" style={styles.text}>
              {title}{" "}
            </Text>
          )}
          {children}
        </Text>
        {action}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  callout: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: tokens.radius.lg,
  },
  icon: { paddingTop: 2 },
  body: { flex: 1, gap: tokens.space[2] },
  text: { fontSize: 13, lineHeight: 20 },
});
