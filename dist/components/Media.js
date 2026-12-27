import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Image, Pressable, SectionList, StyleSheet, View, } from "react-native";
import { tokens, useTheme, withAlpha } from "../theme";
import { Glyph } from "./Icon";
import { Text } from "./Text";
/** "0:05", "1:05", "1:02:03". */
export function formatDuration(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const ss = String(s % 60).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}
/**
 * A square thumbnail of a photo or a video, in a `MediaGrid`. It shows the video length,
 * an upload in progress, a failed upload or, in selection mode, a check.
 */
export function MediaTile({ label, source, kind = "photo", duration, onPress, onLongPress, longPressLabel = "Sélectionner", selectable = false, selected = false, progress, error, errorDetail, children, style, }) {
    const { colors, fonts } = useTheme();
    const uploading = progress !== undefined && !error;
    const pct = Math.round(Math.min(Math.max(progress ?? 0, 0), 100));
    const a11y = selectable
        ? { role: "checkbox", "aria-checked": selected }
        : { role: "button" };
    const status = error
        ? `, échec de l'envoi : ${error}`
        : uploading
            ? `, envoi en cours, ${pct} %`
            : "";
    return (_jsxs(Pressable, { ...a11y, "aria-label": `${label}${status}`, onPress: onPress, onLongPress: onLongPress, accessibilityActions: onLongPress && !selectable ? [{ name: "longpress", label: longPressLabel }] : undefined, onAccessibilityAction: (event) => {
            if (event.nativeEvent.actionName === "longpress")
                onLongPress?.();
        }, style: ({ pressed }) => [
            styles.tile,
            { backgroundColor: colors.bgMuted, opacity: pressed && !selectable ? 0.85 : 1 },
            style,
        ], children: [error ? (_jsxs(View, { style: [
                    styles.fill,
                    styles.error,
                    { borderColor: colors.danger, backgroundColor: withAlpha(colors.danger, 0.08) },
                ], children: [_jsx(Glyph, { name: "warning", size: 18, color: colors.danger }), _jsx(Text, { size: "xs", weight: "semibold", tone: "danger", numberOfLines: 2, style: styles.center, children: error }), !!errorDetail && (_jsx(Text, { size: "xs", tone: "muted", numberOfLines: 1, children: errorDetail }))] })) : (_jsxs(_Fragment, { children: [source ? (_jsx(Image, { source: source, resizeMode: "cover", style: styles.fill, "aria-hidden": true })) : (_jsx(View, { style: styles.fill, "aria-hidden": true, children: children })), kind === "video" && duration !== undefined && !uploading && (_jsxs(View, { style: styles.duration, children: [_jsx(Glyph, { name: "play", size: 9, color: "#ffffff", strokeWidth: 2 }), _jsx(Text, { style: [styles.durationText, { fontFamily: fonts.mono.medium }], children: formatDuration(duration) })] })), uploading && (_jsxs(View, { style: [styles.fill, styles.veil], children: [_jsxs(Text, { style: [styles.pct, { fontFamily: fonts.mono.medium }], children: [pct, " %"] }), _jsx(View, { style: styles.track, children: _jsx(View, { style: [styles.bar, { width: `${pct}%` }] }) })] }))] })), selectable && (_jsxs(_Fragment, { children: [selected && (_jsx(View, { style: [styles.fill, styles.selectedRing, { borderColor: colors.accent }], "aria-hidden": true })), _jsx(View, { "aria-hidden": true, style: [
                            styles.check,
                            selected
                                ? { backgroundColor: colors.accentSolid, borderColor: "#ffffff" }
                                : { backgroundColor: "rgba(0, 0, 0, 0.25)", borderColor: "#ffffff" },
                        ], children: selected && _jsx(Glyph, { name: "check", size: 14, color: colors.accentFg, strokeWidth: 2.4 }) })] }))] }));
}
/**
 * Photos and videos in a grid of square thumbnails, grouped under titles (usually by day).
 * A virtualised list: it scrolls, so give it the room it should take (`style={{ flex: 1 }}`).
 */
export function MediaGrid({ sections, renderItem, keyExtractor, columns = 3, gap = 2, ...props }) {
    // SectionList renders rows: cut each section into rows of `columns` items.
    const rows = sections.map(({ title, count, data }) => ({
        title,
        count,
        data: Array.from({ length: Math.ceil(data.length / columns) }, (_, r) => data.slice(r * columns, (r + 1) * columns)),
    }));
    return (_jsx(SectionList, { sections: rows, keyExtractor: (row) => row.map(keyExtractor).join("|"), stickySectionHeadersEnabled: false, renderSectionHeader: ({ section }) => (_jsx(MediaSectionHeader, { title: section.title, count: section.count })), SectionSeparatorComponent: SectionGap, renderItem: ({ item: row, index: r, section }) => (_jsx(View, { style: [styles.row, { gap, marginBottom: gap }], children: Array.from({ length: columns }, (_, c) => {
                const item = row[c];
                const index = r * columns + c;
                return (_jsx(View, { style: styles.cell, children: item !== undefined && renderItem(item, index) }, item ? keyExtractor(item) : `empty-${section.title}-${c}`));
            }) })), ...props }));
}
const SectionGap = () => _jsx(View, { style: { height: tokens.space[2] } });
function MediaSectionHeader({ title, count }) {
    return (_jsxs(View, { style: styles.header, children: [_jsx(Text, { role: "heading", size: "sm", weight: "semibold", numberOfLines: 1, style: styles.flex, children: title }), !!count && (_jsx(Text, { size: "sm", tone: "subtle", children: count }))] }));
}
const styles = StyleSheet.create({
    tile: { aspectRatio: 1, overflow: "hidden" },
    fill: { ...StyleSheet.absoluteFill },
    center: { textAlign: "center" },
    flex: { flex: 1 },
    error: {
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        padding: tokens.space[2],
        borderWidth: 1.5,
        borderStyle: "dashed",
    },
    duration: {
        position: "absolute",
        right: 5,
        bottom: 5,
        flexDirection: "row",
        alignItems: "center",
        gap: 3,
        height: 20,
        paddingHorizontal: 6,
        borderRadius: 5,
        backgroundColor: "rgba(12, 10, 9, 0.62)",
    },
    durationText: { color: "#ffffff", fontSize: 11, lineHeight: 14 },
    veil: {
        justifyContent: "flex-end",
        gap: 5,
        padding: tokens.space[2],
        backgroundColor: "rgba(12, 10, 9, 0.55)",
    },
    pct: { color: "#ffffff", fontSize: 11.5, lineHeight: 15 },
    track: {
        height: 4,
        borderRadius: tokens.radius.full,
        backgroundColor: "rgba(255, 255, 255, 0.3)",
    },
    bar: { height: "100%", borderRadius: tokens.radius.full, backgroundColor: "#ffffff" },
    selectedRing: { borderWidth: 3, backgroundColor: "rgba(255, 255, 255, 0.18)" },
    check: {
        position: "absolute",
        top: 6,
        right: 6,
        width: 24,
        height: 24,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderRadius: tokens.radius.full,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[3],
        paddingHorizontal: tokens.space[4],
        paddingTop: tokens.space[2],
        paddingBottom: tokens.space[2],
    },
    row: { flexDirection: "row" },
    cell: { flex: 1 },
});
