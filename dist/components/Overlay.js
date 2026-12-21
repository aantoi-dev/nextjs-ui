import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, View, } from "react-native";
import { useTheme } from "../theme";
import { useReducedMotion } from "../useReducedMotion";
/**
 * Dimmed layer over the app. Pressing it, or Android's back button, calls `onClose`.
 * Shared by the dialog, the sheet of `Select` and the account menu.
 */
export function Overlay({ open, onClose, dimmed = true, style, children, }) {
    const { colors } = useTheme();
    const reducedMotion = useReducedMotion();
    return (_jsx(Modal, { visible: open, transparent: true, statusBarTranslucent: true, navigationBarTranslucent: true, animationType: reducedMotion ? "none" : "fade", onRequestClose: onClose, children: _jsxs(KeyboardAvoidingView, { behavior: "padding", style: styles.fill, children: [_jsx(Pressable
                // Screen readers close with the button or the system gesture.
                , { "aria-hidden": true, tabIndex: -1, testID: "vulcan-overlay", onPress: onClose, style: [StyleSheet.absoluteFill, dimmed && { backgroundColor: colors.overlay }] }), _jsx(View, { style: [styles.fill, styles.content, style], children: children })] }) }));
}
const styles = StyleSheet.create({
    fill: { flex: 1 },
    content: { pointerEvents: "box-none" },
});
