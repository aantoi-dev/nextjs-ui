import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { tokens, useTheme } from "../theme";
import { formatDuration } from "./Media";
import { Text } from "./Text";

export type ShutterMode = "photo" | "video" | "recording";

export interface ShutterButtonProps {
  /** photo: white disc; video: red disc; recording: red square to stop. */
  mode: ShutterMode;
  onPress: () => void;
  /** Accessible name. @default by mode: "Prendre la photo", "Filmer", "Arrêter l'enregistrement" */
  label?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const LABEL: Record<ShutterMode, string> = {
  photo: "Prendre la photo",
  video: "Filmer",
  recording: "Arrêter l'enregistrement",
};
const RED = "#e03131";

/**
 * The camera's main button, 80 points wide, drawn the same on both systems. The camera
 * itself (expo-camera or another) stays in the app: this is only its control.
 */
export function ShutterButton({ mode, onPress, label, disabled, style }: ShutterButtonProps) {
  return (
    <Pressable
      role="button"
      aria-label={label ?? LABEL[mode]}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.shutter,
        { opacity: disabled ? 0.4 : 1, transform: [{ scale: pressed ? 0.94 : 1 }] },
        style,
      ]}
    >
      <View
        style={
          mode === "recording"
            ? styles.stop
            : [styles.disc, { backgroundColor: mode === "video" ? RED : "#ffffff" }]
        }
      />
    </Pressable>
  );
}

export interface RecordingTimerProps {
  /** Seconds recorded so far. */
  seconds: number;
  style?: StyleProp<ViewStyle>;
}

/** Red pill with the time recorded, at the top of the camera while it films. */
export function RecordingTimer({ seconds, style }: RecordingTimerProps) {
  const { fonts } = useTheme();
  const time = formatDuration(seconds);
  return (
    <View role="timer" aria-label={`Enregistrement, ${time}`} style={[styles.timer, style]}>
      <View style={styles.dot} />
      <Text
        style={{ color: "#ffffff", fontFamily: fonts.mono.medium, fontSize: 14, lineHeight: 18 }}
      >
        {time}
      </Text>
    </View>
  );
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
