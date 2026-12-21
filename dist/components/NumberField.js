import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { StyleSheet, TextInput, View, } from "react-native";
import { tokens, useTheme } from "../theme";
import { controlStyle, Field } from "./Field";
import { Text } from "./Text";
const HEIGHT = { sm: 32, md: 40, lg: 44 };
/** In a row of a table, larger text would push the last column out. */
const MAX_SCALE = 1.3;
/**
 * Compact numeric field: monospaced digits, a unit on the right and the expected value as
 * a grey placeholder. Opens the number pad; "8,5" is accepted: parse the value yourself.
 */
export function NumberField({ label, hideLabel = false, suffix, size = "md", invalid = false, disabled = false, inputMode = "decimal", onFocus, onBlur, style, ...props }) {
    const theme = useTheme();
    const [focused, setFocused] = useState(false);
    return (_jsx(Field, { label: hideLabel ? undefined : label, style: style, children: _jsxs(View, { children: [_jsx(TextInput, { "aria-label": suffix ? `${label} (${suffix})` : label, "aria-disabled": disabled || undefined, editable: !disabled, inputMode: inputMode, autoComplete: "off", selectTextOnFocus: true, maxFontSizeMultiplier: MAX_SCALE, placeholderTextColor: theme.colors.fgSubtle, cursorColor: theme.colors.accent, selectionColor: theme.colors.accent, keyboardAppearance: theme.scheme, onFocus: (event) => {
                        setFocused(true);
                        onFocus?.(event);
                    }, onBlur: (event) => {
                        setFocused(false);
                        onBlur?.(event);
                    }, style: [
                        controlStyle(theme, { focused, invalid, disabled }),
                        {
                            minHeight: HEIGHT[size],
                            paddingVertical: 0,
                            paddingLeft: 10,
                            paddingRight: suffix ? 32 : 10,
                            color: theme.colors.fg,
                            fontFamily: theme.fonts.mono.medium,
                            fontSize: tokens.text.sm,
                        },
                    ], ...props }), !!suffix && (_jsx(View, { style: styles.suffix, "aria-hidden": true, children: _jsx(Text, { size: "xs", tone: "subtle", mono: true, maxFontSizeMultiplier: MAX_SCALE, children: suffix }) }))] }) }));
}
const styles = StyleSheet.create({
    suffix: {
        position: "absolute",
        top: 0,
        right: 10,
        bottom: 0,
        justifyContent: "center",
        pointerEvents: "none",
    },
});
