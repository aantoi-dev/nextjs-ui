import { jsx as _jsx } from "react/jsx-runtime";
import { Text as NativeText } from "react-native";
import { tokens, useTheme } from "../theme";
/** Text of the page: Inter, or JetBrains Mono for figures. */
export function Text({ size = "md", weight = "regular", tone = "default", mono = false, style, ...props }) {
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
    return (_jsx(NativeText, { style: [
            {
                color,
                fontSize,
                lineHeight: Math.round(fontSize * tokens.leading),
                fontFamily: mono
                    ? fonts.mono[weight === "regular" ? "regular" : "medium"]
                    : fonts.sans[weight],
            },
            style,
        ], ...props }));
}
const LINE_HEIGHT = { 1: 1.1, 2: 1.15, 3: 1.2, 4: 1.25, 5: 1.3, 6: 1.4 };
/** Titles, the equivalent of the bare <h1>…<h6> that @vulcan/ui styles on the web. */
export function Heading({ level = 1, style, ...props }) {
    const { colors, fonts } = useTheme();
    const fontSize = tokens.heading[level];
    const eyebrow = level === 6;
    return (_jsx(NativeText, { role: "heading", "aria-level": level, style: [
            {
                fontSize,
                lineHeight: Math.round(fontSize * LINE_HEIGHT[level]),
                color: eyebrow ? colors.accent : colors.fg,
                fontFamily: eyebrow ? fonts.mono.medium : fonts.heading,
                letterSpacing: fontSize * (eyebrow ? 0.12 : level > 3 ? -0.01 : -0.02),
                textTransform: eyebrow ? "uppercase" : "none",
            },
            style,
        ], ...props }));
}
