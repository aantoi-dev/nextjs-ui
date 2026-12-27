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
