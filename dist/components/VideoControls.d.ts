import { type StyleProp, type ViewStyle } from "react-native";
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
/**
 * Controls of a video, to read a movement: a seek bar, play, frame by frame and slow
 * motion. Drawn for a dark viewer: wrap the screen in `<ThemeProvider scheme="dark">`.
 * The player itself (expo-video or another) stays in the app.
 */
export declare function VideoControls({ position, duration, playing, onPlayPause, onSeek, onStep, rate, rates, onRateChange, seekStep, labels, style, }: VideoControlsProps): import("react").JSX.Element;
