import type { ComponentType } from "react";
import Svg, { Path } from "react-native-svg";

/**
 * An icon passed to a component, e.g. one of lucide-react-native. A component and not an
 * element: React Native has no inherited colour, so each Vulcan component gives it its own.
 */
export type IconComponent = ComponentType<{ size?: number; color?: string }>;

const PATHS = {
  check: "M3.5 8.5l3 3 6-7",
  chevron: "M4 6l4 4 4-4",
  close: "M4 4l8 8M12 4l-8 8",
  info: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 7.5v3M8 5.3v.2",
  success: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM5.5 8.2l1.8 1.8 3.2-3.7",
  warning: "M8 2.5l6 10.5H2zM8 6.5v3M8 11.3v.2",
  danger: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 5v3.5M8 10.8v.2",
  up: "M8 13V3M4 7l4-4 4 4",
  down: "M8 3v10M4 9l4 4 4-4",
  play: "M5.5 3.5v9l7-4.5z",
  pause: "M5.5 3.5v9M10.5 3.5v9",
  stepForward: "M5 4v8M8 4.5l5 3.5-5 3.5z",
  stepBack: "M11 4v8M8 4.5L3 8l5 3.5z",
} as const;

/** The few signs Vulcan draws itself, the same as on the web. */
export function Glyph({
  name,
  size,
  color,
  strokeWidth = 1.6,
}: {
  name: keyof typeof PATHS;
  size: number;
  color: string;
  strokeWidth?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <Path
        d={PATHS[name]}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** The close sign, in the form `IconButton` expects. */
export const CloseIcon: IconComponent = ({ size = 20, color = "" }) => (
  <Glyph name="close" size={size} color={color} />
);
