import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ScrollView, StyleSheet, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { CloseIcon } from "./Icon";
import { IconButton } from "./IconButton";
import { Overlay } from "./Overlay";
import { Text } from "./Text";
const MAX_WIDTH = { sm: 384, md: 512, lg: 768 };
/** Modal panel, centred, e.g. to confirm a destructive action. */
export function Dialog({ open, onOpenChange, title, description, size = "md", closeLabel = "Fermer", children, }) {
    const { colors, fonts, shadow } = useTheme();
    const close = () => onOpenChange(false);
    return (_jsx(Overlay, { open: open, onClose: close, style: styles.position, children: _jsxs(View, { role: "dialog", "aria-label": title, "aria-modal": true, onAccessibilityEscape: close, style: [
                styles.panel,
                {
                    maxWidth: MAX_WIDTH[size],
                    backgroundColor: colors.bg,
                    borderColor: colors.border,
                    boxShadow: shadow.lg,
                },
            ], children: [_jsxs(ScrollView, { style: styles.scroll, keyboardShouldPersistTaps: "handled", contentContainerStyle: styles.content, children: [_jsxs(View, { style: styles.header, children: [_jsx(Text, { role: "heading", style: { fontFamily: fonts.heading, fontSize: tokens.text.lg, lineHeight: 23 }, children: title }), !!description && (_jsx(Text, { size: "sm", tone: "muted", children: description }))] }), children] }), _jsx(IconButton, { label: closeLabel, icon: CloseIcon, size: "sm", onPress: close, style: styles.close })] }) }));
}
/** Right-aligned action row, at the bottom of a Dialog. */
export function DialogFooter({ children }) {
    return _jsx(View, { style: styles.footer, children: children });
}
const styles = StyleSheet.create({
    position: { alignItems: "center", justifyContent: "center", padding: tokens.space[4] },
    panel: { width: "100%", maxHeight: "100%", borderWidth: 1, borderRadius: tokens.radius.lg },
    scroll: { flexGrow: 0 },
    content: { gap: tokens.space[4], padding: tokens.space[6] },
    header: { gap: tokens.space[1], paddingRight: tokens.space[8] },
    footer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "flex-end",
        gap: tokens.space[2],
    },
    close: { position: "absolute", top: tokens.space[4], right: tokens.space[4] },
});
