import type { ComponentRef, ReactNode, Ref } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { tokens, useTheme } from "../theme";
import type { IconComponent } from "./Icon";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<PressableProps, "children" | "style"> {
  /** Visual style. @default "primary" */
  variant?: ButtonVariant;
  /** @default "md" */
  size?: ButtonSize;
  /** Shows a spinner, disables the button and tells it is busy. */
  loading?: boolean;
  /** Stretches the button to its container's width. */
  fullWidth?: boolean;
  startIcon?: IconComponent;
  endIcon?: IconComponent;
  /** Colour of the label, e.g. for a ghost button that destroys something. */
  tone?: "default" | "accent" | "danger";
  style?: StyleProp<ViewStyle>;
  ref?: Ref<ComponentRef<typeof Pressable>>;
  children: ReactNode;
}

const SIZES = {
  sm: { height: 32, padding: tokens.space[3], fontSize: tokens.text.sm },
  md: { height: 40, padding: tokens.space[4], fontSize: tokens.text.sm },
  lg: { height: 48, padding: tokens.space[6], fontSize: tokens.text.md },
} as const;

/** Touch areas are at least 44 points tall, whatever the button's height. */
export const touchSlop = (height: number) => Math.max(0, Math.ceil((44 - height) / 2));

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  startIcon: StartIcon,
  endIcon: EndIcon,
  tone = "default",
  disabled,
  style,
  children,
  ...props
}: ButtonProps) {
  const { colors, fonts, shadow } = useTheme();
  const { height, padding, fontSize } = SIZES[size];
  const look = {
    primary: { bg: colors.accentSolid, pressed: colors.accentSolidHover, fg: colors.accentFg },
    secondary: { bg: colors.bg, pressed: colors.bgMuted, fg: colors.fg },
    ghost: { bg: "transparent", pressed: colors.bgMuted, fg: colors.fg },
    danger: { bg: colors.danger, pressed: colors.dangerHover, fg: colors.dangerFg },
  }[variant];
  const fg = tone === "default" ? look.fg : colors[tone];
  const off = Boolean(disabled) || loading;

  return (
    <Pressable
      role="button"
      disabled={off}
      aria-busy={loading || undefined}
      aria-disabled={off || undefined}
      hitSlop={touchSlop(height)}
      style={({ pressed }) => [
        styles.button,
        {
          minHeight: height,
          paddingHorizontal: padding,
          backgroundColor: pressed ? look.pressed : look.bg,
          borderColor: variant === "secondary" ? colors.borderStrong : "transparent",
          boxShadow: variant === "ghost" ? undefined : shadow.sm,
          opacity: disabled ? 0.55 : 1,
        },
        fullWidth && styles.fullWidth,
        style,
      ]}
      {...props}
    >
      {/* Loading keeps the width: the label stays, hidden behind the spinner. */}
      <View style={[styles.content, loading && styles.hidden]}>
        {StartIcon && <StartIcon size={16} color={fg} />}
        <Text style={{ color: fg, fontSize, fontFamily: fonts.sans.medium }}>{children}</Text>
        {EndIcon && <EndIcon size={16} color={fg} />}
      </View>
      {loading && (
        <View style={styles.spinner}>
          <ActivityIndicator size="small" color={fg} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    borderWidth: 1,
    borderRadius: tokens.radius.md,
  },
  fullWidth: { alignSelf: "stretch" },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: tokens.space[2],
  },
  hidden: { opacity: 0 },
  spinner: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center" },
});
