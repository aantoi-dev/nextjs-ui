import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { tokens, useTheme, withAlpha } from "../theme";
import { Text } from "./Text";

export type BadgeVariant = "neutral" | "accent" | "success" | "danger" | "outline";

export interface BadgeProps {
  /** Color of the badge. @default "neutral" */
  variant?: BadgeVariant;
  /** Shows a small colored dot before the label. @default false */
  dot?: boolean;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/** Small status pill, e.g. "En cours" or "Terminé". */
export function Badge({ variant = "neutral", dot = false, style, children }: BadgeProps) {
  const { colors } = useTheme();
  const look = {
    neutral: { fg: colors.fgMuted, bg: colors.bgMuted, border: "transparent" },
    accent: { fg: colors.accent, bg: colors.accentSubtle, border: "transparent" },
    success: { fg: colors.successFg, bg: colors.successSubtle, border: "transparent" },
    danger: { fg: colors.danger, bg: withAlpha(colors.danger, 0.14), border: "transparent" },
    outline: { fg: colors.fgMuted, bg: "transparent", border: colors.borderStrong },
  }[variant];
  return (
    <View style={[styles.badge, { backgroundColor: look.bg, borderColor: look.border }, style]}>
      {dot && <View style={[styles.dot, { backgroundColor: look.fg }]} />}
      <Text size="xs" weight="medium" style={{ color: look.fg }}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderWidth: 1,
    borderRadius: tokens.radius.full,
  },
  dot: { width: 6, height: 6, borderRadius: tokens.radius.full },
});
