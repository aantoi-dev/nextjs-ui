import type { ComponentType } from "react";
/**
 * An icon passed to a component, e.g. one of lucide-react-native. A component and not an
 * element: React Native has no inherited colour, so each Vulcan component gives it its own.
 */
export type IconComponent = ComponentType<{
    size?: number;
    color?: string;
}>;
declare const PATHS: {
    readonly check: "M3.5 8.5l3 3 6-7";
    readonly chevron: "M4 6l4 4 4-4";
    readonly close: "M4 4l8 8M12 4l-8 8";
    readonly info: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 7.5v3M8 5.3v.2";
    readonly success: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM5.5 8.2l1.8 1.8 3.2-3.7";
    readonly warning: "M8 2.5l6 10.5H2zM8 6.5v3M8 11.3v.2";
    readonly danger: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 5v3.5M8 10.8v.2";
    readonly up: "M8 13V3M4 7l4-4 4 4";
    readonly down: "M8 3v10M4 9l4 4 4-4";
    readonly play: "M5.5 3.5v9l7-4.5z";
    readonly pause: "M5.5 3.5v9M10.5 3.5v9";
    readonly stepForward: "M5 4v8M8 4.5l5 3.5-5 3.5z";
    readonly stepBack: "M11 4v8M8 4.5L3 8l5 3.5z";
    readonly send: "M14 2L7 9M14 2l-4.5 12-2.5-5-5-2.5z";
    readonly back: "M10 3.5L5.5 8l4.5 4.5";
    readonly pen: "M10.5 2.5l3 3L6 13H3v-3z";
    readonly copy: "M5.5 5.5h7v8h-7zM3.5 10.5v-8h7";
    readonly trash: "M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5";
    readonly lock: "M4 7.5h8v6H4zM5.5 7.5V5.5a2.5 2.5 0 0 1 5 0v2";
    readonly clock: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 5v3l2 1.5";
    readonly offline: "M2 2l12 12M5.2 9.6a4 4 0 0 1 4.3-.9M2.5 6.6a8 8 0 0 1 3.8-2M9 4.5a8 8 0 0 1 4.5 2.1M8 12.5h.01";
    readonly chat: "M2.5 3h11v8h-6l-3 2.5V11h-2z";
};
/** The few signs Vulcan draws itself, the same as on the web. */
export declare function Glyph({ name, size, color, strokeWidth, }: {
    name: keyof typeof PATHS;
    size: number;
    color: string;
    strokeWidth?: number;
}): import("react").JSX.Element;
/** The close sign, in the form `IconButton` expects. */
export declare const CloseIcon: IconComponent;
export {};
