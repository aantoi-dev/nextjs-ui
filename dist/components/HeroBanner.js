import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StyleSheet, View } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { tokens, useTheme } from "../theme";
import { Heading, Text } from "./Text";
const DARK = "rgb(12, 10, 9)";
/** Banner with a photo, a dark gradient for legibility and the text at the bottom. */
export function HeroBanner({ title, eyebrow, description, meta, media, aside, previous, next, }) {
    const { colors } = useTheme();
    return (_jsxs(View, { children: [_jsxs(View, { style: styles.media, children: [_jsx(View, { style: StyleSheet.absoluteFill, "aria-hidden": true, children: media ?? _jsx(Gradient, {}) }), _jsx(View, { style: StyleSheet.absoluteFill, "aria-hidden": true, children: _jsx(Scrim, {}) }), _jsxs(View, { style: styles.content, children: [!!eyebrow && (_jsx(Text, { size: "xs", mono: true, weight: "medium", style: styles.eyebrow, children: eyebrow })), _jsx(Heading, { level: 1, style: styles.title, children: title }), !!description && (_jsx(Text, { size: "sm", style: styles.description, children: description })), !!meta && _jsx(View, { style: styles.meta, children: meta })] }), !!previous && _jsx(View, { style: [styles.arrow, { left: tokens.space[3] }], children: previous }), !!next && _jsx(View, { style: [styles.arrow, { right: tokens.space[3] }], children: next })] }), !!aside && (_jsx(View, { style: [styles.aside, { backgroundColor: colors.bgElevated, borderColor: colors.border }], children: aside }))] }));
}
function Gradient() {
    return (_jsxs(Svg, { width: "100%", height: "100%", children: [_jsx(Defs, { children: _jsxs(LinearGradient, { id: "vulcan-hero", x1: "0", y1: "0", x2: "1", y2: "1", children: [_jsx(Stop, { offset: "0", stopColor: "#1f140f" }), _jsx(Stop, { offset: "0.45", stopColor: "#4a1d0c" }), _jsx(Stop, { offset: "0.8", stopColor: "#a8400f" }), _jsx(Stop, { offset: "1", stopColor: "#e8790f" })] }) }), _jsx(Rect, { width: "100%", height: "100%", fill: "url(#vulcan-hero)" })] }));
}
function Scrim() {
    return (_jsxs(Svg, { width: "100%", height: "100%", children: [_jsx(Defs, { children: _jsxs(LinearGradient, { id: "vulcan-scrim", x1: "0", y1: "1", x2: "0", y2: "0", children: [_jsx(Stop, { offset: "0", stopColor: DARK, stopOpacity: "0.88" }), _jsx(Stop, { offset: "0.45", stopColor: DARK, stopOpacity: "0.45" }), _jsx(Stop, { offset: "1", stopColor: DARK, stopOpacity: "0.05" })] }) }), _jsx(Rect, { width: "100%", height: "100%", fill: "url(#vulcan-scrim)" })] }));
}
/** Translucent pill for the `meta` row of a `HeroBanner`. */
export function HeroBannerChip({ icon: Icon, children, }) {
    return (_jsxs(View, { style: styles.chip, children: [Icon && _jsx(Icon, { size: 13, color: "#ffffff" }), _jsx(Text, { weight: "medium", style: styles.chipText, children: children })] }));
}
const styles = StyleSheet.create({
    media: { minHeight: 360, justifyContent: "flex-end", overflow: "hidden" },
    arrow: { position: "absolute", top: tokens.space[3] },
    content: {
        gap: tokens.space[2],
        paddingTop: 72,
        paddingHorizontal: tokens.space[4],
        paddingBottom: 20,
    },
    eyebrow: {
        fontSize: 11,
        letterSpacing: 1.3,
        textTransform: "uppercase",
        color: tokens.onPhoto.eyebrow,
    },
    title: { fontSize: 34, lineHeight: 36, color: "#ffffff" },
    description: { color: "rgba(255, 255, 255, 0.82)" },
    meta: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 2 },
    chip: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        minHeight: 28,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderRadius: tokens.radius.full,
        borderColor: "rgba(255, 255, 255, 0.3)",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
    },
    chipText: { fontSize: 13, lineHeight: 18, color: "#ffffff" },
    aside: { gap: tokens.space[3], padding: tokens.space[4], borderBottomWidth: 1 },
});
