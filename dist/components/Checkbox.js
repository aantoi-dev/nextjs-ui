import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Pressable, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { Glyph } from "./Icon";
import { Text } from "./Text";
const BOX = { sm: 16, md: 22, lg: 26 };
export function Checkbox({ label, hideLabel = false, checked, onCheckedChange, shape = "square", size = "md", invalid = false, disabled = false, ...props }) {
    const { colors } = useTheme();
    const box = BOX[size];
    return (_jsxs(Pressable, { role: "checkbox", "aria-label": label, "aria-checked": checked, "aria-disabled": disabled || undefined, disabled: disabled, onPress: () => onCheckedChange(!checked), style: hideLabel
            ? { width: 44, height: 44, alignItems: "center", justifyContent: "center" }
            : { minHeight: 44, flexDirection: "row", alignItems: "center", gap: 10 }, ...props, children: [_jsx(View, { style: {
                    width: box,
                    height: box,
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 1.5,
                    borderRadius: shape === "round" ? tokens.radius.full : 6,
                    borderColor: checked ? colors.accentSolid : invalid ? colors.danger : colors.borderStrong,
                    backgroundColor: checked ? colors.accentSolid : colors.bg,
                    opacity: disabled ? 0.45 : 1,
                }, children: checked && (_jsx(Glyph, { name: "check", size: box * 0.65, color: colors.accentFg, strokeWidth: 2.2 })) }), !hideLabel && (_jsx(Text, { size: "sm", style: { flexShrink: 1 }, children: label }))] }));
}
