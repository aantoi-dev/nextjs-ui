import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Pressable, StyleSheet, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { formatDuration } from "./Media";
import { Text } from "./Text";
const LABEL = {
    photo: "Prendre la photo",
    video: "Filmer",
    recording: "Arrêter l'enregistrement",
};
const RED = "#e03131";
/**
 * The camera's main button, 80 points wide, drawn the same on both systems. The camera
 * itself (expo-camera or another) stays in the app: this is only its control.
 */
export function ShutterButton({ mode, onPress, label, disabled, style }) {
    return (_jsx(Pressable, { role: "button", "aria-label": label ?? LABEL[mode], "aria-disabled": disabled || undefined, disabled: disabled, onPress: onPress, style: ({ pressed }) => [
            styles.shutter,
            { opacity: disabled ? 0.4 : 1, transform: [{ scale: pressed ? 0.94 : 1 }] },
            style,
        ], children: _jsx(View, { style: mode === "recording"
                ? styles.stop
                : [styles.disc, { backgroundColor: mode === "video" ? RED : "#ffffff" }] }) }));
}
/** Red pill with the time recorded, at the top of the camera while it films. */
export function RecordingTimer({ seconds, style }) {
    const { fonts } = useTheme();
    const time = formatDuration(seconds);
    return (_jsxs(View, { role: "timer", "aria-label": `Enregistrement, ${time}`, style: [styles.timer, style], children: [_jsx(View, { style: styles.dot }), _jsx(Text, { style: { color: "#ffffff", fontFamily: fonts.mono.medium, fontSize: 14, lineHeight: 18 }, children: time })] }));
}
const styles = StyleSheet.create({
    shutter: {
        width: 80,
        height: 80,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 4,
        borderColor: "#ffffff",
        borderRadius: tokens.radius.full,
    },
    disc: { width: 64, height: 64, borderRadius: tokens.radius.full },
    stop: { width: 30, height: 30, borderRadius: 6, backgroundColor: RED },
    timer: {
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[2],
        height: 36,
        paddingHorizontal: 14,
        borderRadius: tokens.radius.full,
        backgroundColor: RED,
    },
    dot: { width: 8, height: 8, borderRadius: tokens.radius.full, backgroundColor: "#ffffff" },
});
