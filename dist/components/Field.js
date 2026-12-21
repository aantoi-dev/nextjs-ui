import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StyleSheet, View } from "react-native";
import { tokens } from "../theme";
import { Text } from "./Text";
/** Label above a field, hint or error below. Shared by the form components. */
export function Field({ label, required = false, hint, error, style, children, }) {
    return (_jsxs(View, { style: [styles.field, style], children: [!!label && (_jsxs(Text, { size: "sm", weight: "medium", "aria-hidden": true, children: [label, required && _jsx(Text, { tone: "danger", children: " *" })] })), children, error ? (_jsx(Text, { size: "xs", tone: "danger", role: "alert", "aria-live": "polite", children: error })) : (!!hint && (_jsx(Text, { size: "xs", tone: "muted", children: hint })))] }));
}
/** Frame of a control: same border, focus halo and error colour everywhere. */
export const controlStyle = ({ colors }, state) => ({
    borderWidth: 1,
    borderRadius: tokens.radius.md,
    borderColor: state.invalid
        ? colors.danger
        : state.focused
            ? colors.focusRing
            : colors.borderStrong,
    backgroundColor: state.disabled ? colors.bgSubtle : colors.bg,
    boxShadow: state.focused ? `0px 0px 0px 3px ${colors.accentSubtle}` : undefined,
    opacity: state.disabled ? 0.6 : 1,
});
const styles = StyleSheet.create({
    field: { gap: tokens.space[1], minWidth: 0 },
});
