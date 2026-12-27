import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { Text } from "./Text";
const SIZES = { sm: [28, 11], md: [32, 12], lg: [40, 14], xl: [48, 17] };
/** Initials from a name: "Ada Lovelace" → "AL", "ada" → "A". */
export function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
    return (first + last).toUpperCase();
}
/** Round profile picture with an initials fallback. */
export function Avatar({ name, src, size = "md", decorative = false }) {
    const { colors } = useTheme();
    const [failedSrc, setFailedSrc] = useState(null);
    const [box, fontSize] = SIZES[size];
    return (_jsx(View, { ...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name }), style: [
            styles.avatar,
            {
                width: box,
                height: box,
                borderColor: colors.border,
                backgroundColor: colors.accentSubtle,
            },
        ], children: !!src && failedSrc !== src ? (_jsx(Image, { source: { uri: src }, style: styles.image, onError: () => setFailedSrc(src) })) : (_jsx(Text, { weight: "semibold", tone: "accent", allowFontScaling: false, style: { fontSize, lineHeight: fontSize + 2 }, children: getInitials(name) })) }));
}
const styles = StyleSheet.create({
    avatar: {
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        borderWidth: 1,
        borderRadius: tokens.radius.full,
    },
    image: { width: "100%", height: "100%" },
});
