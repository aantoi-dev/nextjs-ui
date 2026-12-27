import { type StyleProp, type ViewStyle } from "react-native";
import { type IconComponent } from "./Icon";
export type UploadStatus = "waiting" | "uploading" | "done" | "error";
export interface UploadItem {
    key: string;
    /** File name, e.g. "squat-face.mp4". */
    name: string;
    /** Readable size, e.g. "42 Mo". */
    size?: string;
    status: UploadStatus;
    /** From 0 to 100, while uploading. */
    progress?: number;
    /** Why it failed, e.g. "Trop lourd : 500 Mo maximum." */
    error?: string;
    /** Icon of the kind of file (photo, video…), drawn in grey. */
    icon?: IconComponent;
}
export interface UploadListLabels {
    waiting: string;
    done: string;
    error: string;
    remove: string;
    retry: string;
}
export interface UploadListProps {
    items: UploadItem[];
    /** Takes a failed or finished item off the list. */
    onRemove?: (key: string) => void;
    /** Tries a failed item again. */
    onRetry?: (key: string) => void;
    /** French by default. */
    labels?: Partial<UploadListLabels>;
    style?: StyleProp<ViewStyle>;
}
/** Files being sent: a bar while uploading, the reason and actions when one fails. */
export declare function UploadList({ items, onRemove, onRetry, labels, style }: UploadListProps): import("react").JSX.Element;
