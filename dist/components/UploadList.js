import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StyleSheet, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { Button } from "./Button";
import { Glyph } from "./Icon";
import { Progress } from "./Progress";
import { Text } from "./Text";
const LABELS = {
    waiting: "En attente",
    done: "Ajouté",
    error: "Échec",
    remove: "Retirer",
    retry: "Réessayer",
};
/** Files being sent: a bar while uploading, the reason and actions when one fails. */
export function UploadList({ items, onRemove, onRetry, labels, style }) {
    const { colors } = useTheme();
    const l = { ...LABELS, ...labels };
    return (_jsx(View, { role: "list", style: style, children: items.map((item) => {
            const failed = item.status === "error";
            const pct = Math.round(item.progress ?? 0);
            const status = item.status === "uploading"
                ? `${pct} %`
                : item.status === "done"
                    ? l.done
                    : item.status === "waiting"
                        ? l.waiting
                        : l.error;
            const Icon = item.icon;
            return (_jsxs(View, { role: "listitem", style: [styles.item, { borderColor: colors.border }], children: [_jsxs(View, { style: styles.line, children: [failed ? (_jsx(Glyph, { name: "warning", size: 17, color: colors.danger })) : (Icon && _jsx(Icon, { size: 17, color: colors.fgMuted })), _jsxs(Text, { size: "sm", numberOfLines: 1, style: styles.flex, children: [item.name, !!item.size && _jsx(Text, { size: "sm", tone: "subtle", children: `  ${item.size}` })] }), _jsx(Text, { size: "xs", mono: true, tone: failed ? "danger" : item.status === "done" ? "success" : "muted", children: status })] }), item.status === "uploading" && (_jsx(Progress, { size: "sm", value: pct, label: `Envoi de ${item.name}`, valueText: `${pct} %`, successOnComplete: false })), failed && (_jsxs(View, { style: styles.line, children: [_jsx(Text, { size: "xs", tone: "danger", style: styles.flex, children: item.error }), onRetry && (_jsx(Button, { size: "sm", variant: "ghost", onPress: () => onRetry(item.key), children: l.retry })), onRemove && (_jsx(Button, { size: "sm", variant: "secondary", "aria-label": `${l.remove} ${item.name}`, onPress: () => onRemove(item.key), children: l.remove }))] }))] }, item.key));
        }) }));
}
const styles = StyleSheet.create({
    item: { gap: 6, paddingVertical: 11, borderTopWidth: 1 },
    line: { flexDirection: "row", alignItems: "center", gap: tokens.space[2] },
    flex: { flex: 1 },
});
