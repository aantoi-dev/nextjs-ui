import { jsx as _jsx } from "react/jsx-runtime";
import { View } from "react-native";
import { tokens, useTheme } from "../theme";
/** Thin progress bar. */
export function Progress({ value, max = 100, label, valueText, size = "md", successOnComplete = true, style, }) {
    const { colors } = useTheme();
    const safeMax = max > 0 ? max : 1;
    const clamped = Math.min(Math.max(value, 0), safeMax);
    const complete = clamped >= safeMax && successOnComplete;
    return (_jsx(View, { accessible: true, role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": safeMax, "aria-valuenow": clamped, "aria-valuetext": valueText, style: [
            {
                height: size === "sm" ? 4 : 6,
                overflow: "hidden",
                borderRadius: tokens.radius.full,
                backgroundColor: colors.bgMuted,
            },
            style,
        ], children: _jsx(View, { style: {
                width: `${(clamped / safeMax) * 100}%`,
                height: "100%",
                borderRadius: tokens.radius.full,
                backgroundColor: complete ? colors.success : colors.accent,
            } }) }));
}
