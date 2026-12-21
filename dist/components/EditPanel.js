import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { KeyboardAvoidingView, Modal, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { useReducedMotion } from "../useReducedMotion";
import { Button } from "./Button";
import { CloseIcon, Glyph } from "./Icon";
import { IconButton } from "./IconButton";
import { Heading, Text } from "./Text";
const defaultLabels = {
    close: "Fermer",
    unsavedTitle: "Modifications non enregistrées",
    unsavedDescription: "Si vous fermez maintenant, vos changements seront perdus.",
    discard: "Quitter sans enregistrer",
    keepEditing: "Continuer l'édition",
};
/** Full-screen panel that slides up to hold a form, as @vulcan/ui does on phones. */
export function EditPanel({ open, onOpenChange, title, eyebrow, description, dirty = false, onDiscard, submitting = false, footer, children, labels: labelsProp, }) {
    const labels = { ...defaultLabels, ...labelsProp };
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();
    const reducedMotion = useReducedMotion();
    const [confirming, setConfirming] = useState(false);
    // The confirmation goes away with the panel, or once the form is clean again.
    if (confirming && (!open || !dirty))
        setConfirming(false);
    const requestClose = () => {
        if (submitting)
            return;
        // The back button on the banner means "keep editing".
        if (dirty)
            setConfirming(!confirming);
        else
            onOpenChange(false);
    };
    const discard = () => {
        setConfirming(false);
        onDiscard?.();
        onOpenChange(false);
    };
    const bottom = { paddingBottom: Math.max(tokens.space[5], insets.bottom) };
    return (_jsx(Modal, { visible: open, statusBarTranslucent: true, navigationBarTranslucent: true, animationType: reducedMotion ? "none" : "slide", onRequestClose: requestClose, children: _jsxs(KeyboardAvoidingView, { behavior: "padding", role: "dialog", "aria-label": title, "aria-modal": true, "aria-busy": submitting || undefined, style: [styles.fill, { paddingTop: insets.top, backgroundColor: colors.bgElevated }], children: [_jsxs(View, { style: [styles.header, { borderColor: colors.border }], children: [_jsxs(View, { style: styles.titles, children: [!!eyebrow && _jsx(Heading, { level: 6, children: eyebrow }), _jsx(Heading, { level: 4, style: styles.title, children: title }), !!description && (_jsx(Text, { size: "sm", tone: "muted", children: description }))] }), _jsx(IconButton, { label: labels.close, icon: CloseIcon, disabled: submitting, onPress: requestClose })] }), _jsx(ScrollView, { style: [styles.fill, submitting && styles.inert], contentContainerStyle: styles.body, keyboardShouldPersistTaps: "handled", children: children }), confirming ? (_jsxs(View, { role: "alert", "aria-live": "assertive", style: [
                        styles.confirm,
                        bottom,
                        { backgroundColor: colors.accentSubtle, borderColor: colors.accent },
                    ], children: [_jsxs(View, { style: styles.confirmText, children: [_jsx(Glyph, { name: "warning", size: 18, color: colors.accent }), _jsxs(View, { style: styles.fill, children: [_jsx(Text, { size: "sm", weight: "semibold", children: labels.unsavedTitle }), _jsx(Text, { size: "sm", tone: "muted", children: labels.unsavedDescription })] })] }), _jsx(Button, { fullWidth: true, style: styles.touch, onPress: () => setConfirming(false), children: labels.keepEditing }), _jsx(Button, { fullWidth: true, variant: "ghost", tone: "danger", style: styles.touch, onPress: discard, children: labels.discard })] })) : (footer && (_jsx(View, { style: [styles.footer, bottom, { borderColor: colors.border }], children: footer(requestClose) })))] }) }));
}
const styles = StyleSheet.create({
    fill: { flex: 1 },
    header: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: tokens.space[3],
        paddingTop: tokens.space[3],
        paddingRight: tokens.space[2],
        paddingBottom: 14,
        paddingLeft: tokens.space[4],
        borderBottomWidth: 1,
    },
    titles: { flex: 1, gap: tokens.space[1] },
    title: { fontSize: 20, lineHeight: 25, paddingTop: 6 },
    body: { gap: tokens.space[4], paddingHorizontal: tokens.space[4], paddingVertical: 20 },
    inert: { opacity: 0.55, pointerEvents: "none" },
    touch: { minHeight: 44 },
    footer: {
        flexDirection: "row",
        gap: tokens.space[2],
        paddingHorizontal: tokens.space[4],
        paddingTop: tokens.space[4],
        borderTopWidth: 1,
    },
    confirm: {
        gap: tokens.space[3],
        paddingHorizontal: tokens.space[4],
        paddingTop: tokens.space[4],
        borderTopWidth: 1,
    },
    confirmText: { flexDirection: "row", gap: 10 },
});
