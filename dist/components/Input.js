import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { StyleSheet, TextInput, View, } from "react-native";
import { tokens, useTheme } from "../theme";
import { controlStyle, Field } from "./Field";
const SIZES = {
    sm: { minHeight: 32, paddingHorizontal: 8, fontSize: tokens.text.sm },
    // 44 points and not the web's 40: a field is tapped with a finger.
    md: { minHeight: 44, paddingHorizontal: 12, fontSize: tokens.text.sm },
    lg: { minHeight: 48, paddingHorizontal: 16, fontSize: tokens.text.md },
};
/** Text field with label, hint and error. */
export function Input({ label, hint, error, size = "md", startIcon: StartIcon, required, disabled = false, style, onFocus, onBlur, multiline, ...props }) {
    const theme = useTheme();
    const [focused, setFocused] = useState(false);
    return (_jsx(Field, { label: label, required: required, hint: hint, error: error, style: style, children: _jsxs(View, { children: [_jsx(TextInput, { "aria-label": label, accessibilityHint: error ?? hint, "aria-disabled": disabled || undefined, editable: !disabled, multiline: multiline, placeholderTextColor: theme.colors.fgSubtle, cursorColor: theme.colors.accent, selectionColor: theme.colors.accent, keyboardAppearance: theme.scheme, onFocus: (event) => {
                        setFocused(true);
                        onFocus?.(event);
                    }, onBlur: (event) => {
                        setFocused(false);
                        onBlur?.(event);
                    }, style: [
                        controlStyle(theme, { focused, invalid: Boolean(error), disabled }),
                        SIZES[size],
                        {
                            paddingLeft: StartIcon ? ICON_SPACE : SIZES[size].paddingHorizontal,
                            paddingVertical: multiline ? tokens.space[2] : 0,
                            color: theme.colors.fg,
                            fontFamily: theme.fonts.sans.regular,
                        },
                    ], ...props }), StartIcon && (_jsx(View, { "aria-hidden": true, style: styles.icon, children: _jsx(StartIcon, { size: 16, color: theme.colors.fgSubtle }) }))] }) }));
}
/** Before the text: the margin, the icon and a gap. */
const ICON_SPACE = 36;
const styles = StyleSheet.create({
    icon: {
        position: "absolute",
        left: 12,
        top: 0,
        bottom: 0,
        justifyContent: "center",
        pointerEvents: "none",
    },
});
