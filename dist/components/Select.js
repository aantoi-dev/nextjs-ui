import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, View, } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { controlStyle, Field } from "./Field";
import { Glyph } from "./Icon";
import { Overlay } from "./Overlay";
import { Heading, Text } from "./Text";
const HEIGHT = { sm: 32, md: 40, lg: 44 };
/** Button that opens the options in a sheet at the bottom of the screen. */
export function Select({ options, value, onValueChange, label, hideLabel = false, placeholder = "", menuTitle, menuHint, mono = false, size = "md", error, disabled = false, testID, style, }) {
    const theme = useTheme();
    const { colors, shadow } = theme;
    const insets = useSafeAreaInsets();
    const [open, setOpen] = useState(false);
    const chosen = options.find((option) => option.value === value);
    const close = () => setOpen(false);
    return (_jsxs(Field, { label: hideLabel ? undefined : label, error: error, style: style, children: [_jsxs(Pressable, { role: "combobox", "aria-label": label, "aria-expanded": open, "aria-disabled": disabled || undefined, "aria-valuetext": chosen?.label ?? placeholder, disabled: disabled, testID: testID, onPress: () => setOpen(true), style: [
                    controlStyle(theme, { focused: open, invalid: Boolean(error), disabled }),
                    styles.trigger,
                    { minHeight: HEIGHT[size] },
                ], children: [_jsx(Text, { size: "sm", mono: mono, weight: mono ? "medium" : "regular", tone: chosen ? "default" : "subtle", numberOfLines: 1, maxFontSizeMultiplier: hideLabel ? 1.3 : undefined, style: styles.fill, children: chosen?.label ?? placeholder }), _jsx(Glyph, { name: "chevron", size: 14, color: colors.fgSubtle })] }), _jsx(Overlay, { open: open, onClose: close, style: styles.bottom, children: _jsxs(View, { role: "radiogroup", "aria-label": label, onAccessibilityEscape: close, style: [
                        styles.sheet,
                        {
                            paddingBottom: Math.max(tokens.space[4], insets.bottom),
                            backgroundColor: colors.bgElevated,
                            borderColor: colors.border,
                            boxShadow: shadow.lg,
                        },
                    ], children: [_jsxs(View, { style: styles.head, children: [_jsx(Heading, { level: 6, style: { color: colors.fgSubtle, fontSize: 11 }, children: menuTitle ?? label }), !!menuHint && (_jsx(Text, { size: "xs", tone: "subtle", children: menuHint }))] }), _jsx(ScrollView, { style: styles.list, children: options.map((option) => {
                                const selected = option.value === value;
                                return (_jsxs(Pressable, { role: "radio", "aria-checked": selected, "aria-label": option.description ? `${option.label}, ${option.description}` : option.label, "aria-disabled": option.disabled || undefined, disabled: option.disabled, onPress: () => {
                                        close();
                                        onValueChange(option.value);
                                    }, style: ({ pressed }) => [
                                        styles.option,
                                        pressed && { backgroundColor: colors.accentSubtle },
                                        option.disabled && { opacity: 0.45 },
                                    ], children: [_jsx(Text, { mono: mono, size: "sm", weight: "medium", tone: selected ? "accent" : "default", style: option.description ? styles.shortLabel : styles.fill, children: option.label }), !!option.description && (_jsx(Text, { size: "sm", tone: "muted", style: styles.fill, children: option.description })), selected && (_jsx(Glyph, { name: "check", size: 16, color: colors.accent, strokeWidth: 2 }))] }, option.value));
                            }) })] }) })] }));
}
const styles = StyleSheet.create({
    fill: { flex: 1 },
    trigger: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingLeft: 10,
        paddingRight: 8,
    },
    bottom: { justifyContent: "flex-end" },
    sheet: {
        maxHeight: "75%",
        paddingTop: tokens.space[4],
        paddingHorizontal: tokens.space[2],
        borderWidth: 1,
        borderBottomWidth: 0,
        borderTopLeftRadius: tokens.radius.xl,
        borderTopRightRadius: tokens.radius.xl,
    },
    list: { flexGrow: 0 },
    head: {
        flexDirection: "row",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: tokens.space[3],
        paddingHorizontal: tokens.space[2],
        paddingBottom: tokens.space[2],
    },
    option: {
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[3],
        minHeight: 48,
        paddingHorizontal: tokens.space[2],
        borderRadius: tokens.radius.md,
    },
    shortLabel: { minWidth: 34 },
});
