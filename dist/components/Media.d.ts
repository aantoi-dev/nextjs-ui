import type { ReactElement, ReactNode } from "react";
import { type ImageSourcePropType, type SectionListProps, type StyleProp, type ViewStyle } from "react-native";
/** "0:05", "1:05", "1:02:03". */
export declare function formatDuration(seconds: number): string;
export type MediaKind = "photo" | "video";
export interface MediaTileProps {
    /** Accessible name, e.g. "Vidéo du 16 décembre, 0:14". */
    label: string;
    /** The thumbnail. Without it, `children` or a plain muted square. */
    source?: ImageSourcePropType;
    /** @default "photo" */
    kind?: MediaKind;
    /** Length of a video, in seconds: shown at the bottom right. */
    duration?: number;
    onPress?: () => void;
    /** Usually enters the selection mode. Also offered to screen readers as an action. */
    onLongPress?: () => void;
    /** Name of the long-press action for screen readers. @default "Sélectionner" */
    longPressLabel?: string;
    /** Selection mode: a round check at the top right, and the tile becomes a checkbox. */
    selectable?: boolean;
    selected?: boolean;
    /** Upload in progress, from 0 to 100: a dark veil and a bar. */
    progress?: number;
    /** Upload failed: short reason, e.g. "Trop lourd". Replaces the picture. */
    error?: string;
    /** Second line under the error, e.g. "612 Mo". */
    errorDetail?: string;
    /** Drawn preview when there is no `source`. */
    children?: ReactNode;
    style?: StyleProp<ViewStyle>;
}
/**
 * A square thumbnail of a photo or a video, in a `MediaGrid`. It shows the video length,
 * an upload in progress, a failed upload or, in selection mode, a check.
 */
export declare function MediaTile({ label, source, kind, duration, onPress, onLongPress, longPressLabel, selectable, selected, progress, error, errorDetail, children, style, }: MediaTileProps): import("react").JSX.Element;
export interface MediaSection<T> {
    /** Usually a day, e.g. "Mardi 16 décembre". */
    title: string;
    /** Shown at the right of the title, e.g. "9". */
    count?: string;
    data: T[];
}
export interface MediaGridProps<T> extends Omit<SectionListProps<T[], {
    title: string;
    count?: string;
    data: T[][];
}>, "sections" | "renderItem" | "keyExtractor" | "renderSectionHeader"> {
    sections: MediaSection<T>[];
    /** Usually a `MediaTile`; it is given its cell's size. */
    renderItem: (item: T, index: number) => ReactElement;
    keyExtractor: (item: T) => string;
    /** @default 3 */
    columns?: number;
    /** Space between thumbnails. @default 2 */
    gap?: number;
}
/**
 * Photos and videos in a grid of square thumbnails, grouped under titles (usually by day).
 * A virtualised list: it scrolls, so give it the room it should take (`style={{ flex: 1 }}`).
 */
export declare function MediaGrid<T>({ sections, renderItem, keyExtractor, columns, gap, ...props }: MediaGridProps<T>): import("react").JSX.Element;
