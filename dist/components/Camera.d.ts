import { type StyleProp, type ViewStyle } from "react-native";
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
/**
 * The camera's main button, 80 points wide, drawn the same on both systems. The camera
 * itself (expo-camera or another) stays in the app: this is only its control.
 */
export declare function ShutterButton({ mode, onPress, label, disabled, style }: ShutterButtonProps): import("react").JSX.Element;
export interface RecordingTimerProps {
    /** Seconds recorded so far. */
    seconds: number;
    style?: StyleProp<ViewStyle>;
}
/** Red pill with the time recorded, at the top of the camera while it films. */
export declare function RecordingTimer({ seconds, style }: RecordingTimerProps): import("react").JSX.Element;
