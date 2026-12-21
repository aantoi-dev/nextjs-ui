import { Text as NativeText, type TextProps as NativeTextProps } from "react-native";
import { tokens, useTheme } from "../theme";

export type TextTone = "default" | "muted" | "subtle" | "accent" | "success" | "warning" | "danger";
export type TextSize = keyof typeof tokens.text;
export type TextWeight = "regular" | "medium" | "semibold";

export interface TextProps extends NativeTextProps {
  /** @default "md" */
  size?: TextSize;
  /** @default "regular" */
  weight?: TextWeight;
  /** @default "default" */
  tone?: TextTone;
  /** Monospaced, for figures that line up. @default false */
  mono?: boolean;
}

/** Text of the page: Inter, or JetBrains Mono for figures. */
export function Text({
  size = "md",
  weight = "regular",
  tone = "default",
  mono = false,
  style,
  ...props
}: TextProps) {
  const { colors, fonts } = useTheme();
  const color = {
    default: colors.fg,
    muted: colors.fgMuted,
    subtle: colors.fgSubtle,
    accent: colors.accent,
    success: colors.successFg,
    warning: colors.warningFg,
    danger: colors.danger,
  }[tone];
  const fontSize = tokens.text[size];
  return (
    <NativeText
      style={[
        {
          color,
          fontSize,
          lineHeight: Math.round(fontSize * tokens.leading),
          fontFamily: mono
            ? fonts.mono[weight === "regular" ? "regular" : "medium"]
            : fonts.sans[weight],
        },
        style,
      ]}
      {...props}
    />
  );
}

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps extends NativeTextProps {
  /** Look and rank. 6 is an eyebrow: small mono capitals in the accent colour. @default 1 */
  level?: HeadingLevel;
}

const LINE_HEIGHT = { 1: 1.1, 2: 1.15, 3: 1.2, 4: 1.25, 5: 1.3, 6: 1.4 } as const;

/** Titles, the equivalent of the bare <h1>…<h6> that @vulcan/ui styles on the web. */
export function Heading({ level = 1, style, ...props }: HeadingProps) {
  const { colors, fonts } = useTheme();
  const fontSize = tokens.heading[level];
  const eyebrow = level === 6;
  return (
    <NativeText
      role="heading"
      aria-level={level}
      style={[
        {
          fontSize,
          lineHeight: Math.round(fontSize * LINE_HEIGHT[level]),
          color: eyebrow ? colors.accent : colors.fg,
          fontFamily: eyebrow ? fonts.mono.medium : fonts.heading,
          letterSpacing: fontSize * (eyebrow ? 0.12 : level > 3 ? -0.01 : -0.02),
          textTransform: eyebrow ? "uppercase" : "none",
        },
        style,
      ]}
      {...props}
    />
  );
}
