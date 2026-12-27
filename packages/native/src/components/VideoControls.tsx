import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { tokens, useTheme } from "../theme";
import { Glyph } from "./Icon";
import { formatDuration } from "./Media";
import { SegmentedControl } from "./SegmentedControl";
import { Text } from "./Text";

export interface VideoControlsLabels {
  play: string;
  pause: string;
  previousFrame: string;
  nextFrame: string;
  position: string;
  rate: string;
}

export interface VideoControlsProps {
  /** Current time, in seconds. */
  position: number;
  /** Length, in seconds. */
  duration: number;
  playing: boolean;
  onPlayPause: () => void;
  /** Called while the bar is dragged, and by the screen readers' "adjustable" gestures. */
  onSeek: (seconds: number) => void;
  /** One frame back (-1) or forward (1). Without it, no frame buttons. */
  onStep?: (direction: -1 | 1) => void;
  /** Playback speed, e.g. 0.5. Without `onRateChange`, no speed choice. */
  rate?: number;
  /** @default [0.25, 0.5, 1] */
  rates?: number[];
  onRateChange?: (rate: number) => void;
  /** Seconds moved by one "adjustable" gesture. @default 1 */
  seekStep?: number;
  /** French by default. */
  labels?: Partial<VideoControlsLabels>;
  style?: StyleProp<ViewStyle>;
}

const LABELS: VideoControlsLabels = {
  play: "Lire",
  pause: "Mettre en pause",
  previousFrame: "Image précédente",
  nextFrame: "Image suivante",
  position: "Position dans la vidéo",
  rate: "Vitesse",
};

/** "0,25×" */
const rateLabel = (rate: number) => `${String(rate).replace(".", ",")}×`;

/**
 * Controls of a video, to read a movement: a seek bar, play, frame by frame and slow
 * motion. Drawn for a dark viewer: wrap the screen in `<ThemeProvider scheme="dark">`.
 * The player itself (expo-video or another) stays in the app.
 */
export function VideoControls({
  position,
  duration,
  playing,
  onPlayPause,
  onSeek,
  onStep,
  rate = 1,
  rates = [0.25, 0.5, 1],
  onRateChange,
  seekStep = 1,
  labels,
  style,
}: VideoControlsProps) {
  const { colors, fonts } = useTheme();
  const l = { ...LABELS, ...labels };
  const [width, setWidth] = useState(0);
  const length = duration > 0 ? duration : 1;
  const ratio = Math.min(Math.max(position / length, 0), 1);
  const clamp = (s: number) => Math.min(Math.max(s, 0), duration);
  const seekAt = (event: GestureResponderEvent) => {
    if (width > 0) onSeek(clamp((event.nativeEvent.locationX / width) * duration));
  };
  const mono = { fontFamily: fonts.mono.medium, fontSize: 12, lineHeight: 16 };
  const round = (size: number, light = false) => ({
    width: size,
    height: size,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    borderRadius: tokens.radius.full,
    backgroundColor: light ? "#ffffff" : "rgba(255, 255, 255, 0.12)",
  });

  return (
    <View style={[styles.root, style]}>
      <View style={styles.line}>
        <Text style={[mono, { color: "#ffffff" }]}>{formatDuration(position)}</Text>
        <View
          accessible
          accessibilityRole="adjustable"
          aria-label={l.position}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${formatDuration(position)} sur ${formatDuration(duration)}`}
          accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
          onAccessibilityAction={(event) => {
            const sign = event.nativeEvent.actionName === "increment" ? 1 : -1;
            onSeek(clamp(position + sign * seekStep));
          }}
          onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
          onStartShouldSetResponder={() => true}
          onMoveShouldSetResponder={() => true}
          onResponderGrant={seekAt}
          onResponderMove={seekAt}
          testID="vulcan-video-seek"
          style={styles.seek}
        >
          <View style={[styles.track, { pointerEvents: "none" }]}>
            <View
              style={[styles.played, { width: `${ratio * 100}%`, backgroundColor: colors.accent }]}
            />
          </View>
          <View style={[styles.thumb, { left: `${ratio * 100}%`, pointerEvents: "none" }]} />
        </View>
        <Text style={[mono, { color: colors.fgSubtle }]}>{formatDuration(duration)}</Text>
      </View>

      <View style={styles.line}>
        <View style={[styles.line, styles.flex]}>
          {onStep && (
            <Pressable
              role="button"
              aria-label={l.previousFrame}
              onPress={() => onStep(-1)}
              style={round(44)}
            >
              <Glyph name="stepBack" size={18} color="#ffffff" />
            </Pressable>
          )}
          <Pressable
            role="button"
            aria-label={playing ? l.pause : l.play}
            onPress={onPlayPause}
            style={round(52, true)}
          >
            <Glyph name={playing ? "pause" : "play"} size={22} color="#12100e" strokeWidth={2} />
          </Pressable>
          {onStep && (
            <Pressable
              role="button"
              aria-label={l.nextFrame}
              onPress={() => onStep(1)}
              style={round(44)}
            >
              <Glyph name="stepForward" size={18} color="#ffffff" />
            </Pressable>
          )}
        </View>
        {onRateChange && (
          <SegmentedControl
            label={l.rate}
            hideLabel
            size="lg"
            options={rates.map((r) => ({ value: String(r), label: rateLabel(r) }))}
            value={String(rate)}
            onValueChange={(value) => onRateChange(Number(value))}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: tokens.space[3] },
  line: { flexDirection: "row", alignItems: "center", gap: tokens.space[2] },
  flex: { flex: 1 },
  // 44 points tall for the finger, a 4-point track in the middle.
  seek: { flex: 1, height: 44, justifyContent: "center" },
  track: {
    height: 4,
    overflow: "hidden",
    borderRadius: tokens.radius.full,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  played: { height: "100%" },
  thumb: {
    position: "absolute",
    width: 20,
    height: 20,
    marginLeft: -10,
    borderRadius: tokens.radius.full,
    backgroundColor: "#ffffff",
  },
});
