import { jsx as _jsx } from "react/jsx-runtime";
import { Pressable } from "react-native";
import { tokens, useTheme } from "../theme";
import { touchSlop } from "./Button";
const SIZES = { sm: [32, 18], md: [40, 20], lg: [48, 23] };
/** Button that shows only an icon. */
export function IconButton({ label, icon: Icon, variant = "ghost", size = "md", disabled, style, ...props }) {
    const { colors } = useTheme();
    const [box, icon] = SIZES[size];
    const look = {
        ghost: {
            fg: colors.fgMuted,
            bg: "transparent",
            pressed: colors.bgMuted,
            border: "transparent",
        },
        secondary: {
            fg: colors.fg,
            bg: colors.bgElevated,
            pressed: colors.bgMuted,
            border: colors.borderStrong,
        },
        // On a photo: the same look in both themes.
        overlay: {
            fg: "#ffffff",
            bg: "rgba(18, 16, 14, 0.45)",
            pressed: "rgba(18, 16, 14, 0.65)",
            border: "rgba(255, 255, 255, 0.35)",
        },
    }[variant];
    return (_jsx(Pressable, { role: "button", "aria-label": label, "aria-disabled": disabled || undefined, disabled: disabled, hitSlop: touchSlop(box), style: ({ pressed }) => [
            {
                width: box,
                height: box,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 1,
                borderRadius: variant === "overlay" ? tokens.radius.full : tokens.radius.md,
                borderColor: look.border,
                backgroundColor: pressed ? look.pressed : look.bg,
                opacity: disabled ? 0.4 : 1,
            },
            style,
        ], ...props, children: _jsx(Icon, { size: icon, color: look.fg }) }));
}
