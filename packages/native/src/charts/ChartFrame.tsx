import { useState, type ReactNode } from "react";
import {
  StyleSheet,
  View,
  type AccessibilityActionEvent,
  type GestureResponderEvent,
} from "react-native";
import Svg from "react-native-svg";
import { Text } from "../components/Text";
import { tokens, useTheme } from "../theme";

export interface ChartTooltip {
  /** Anchor point, inside the frame. */
  x: number;
  y: number;
  content: ReactNode;
  /** What screen readers say when the point becomes active. */
  text: string;
}

export interface ChartRender {
  svg: ReactNode;
  tooltip: ChartTooltip | null;
}

export interface ChartFrameProps {
  /** Accessible name of the chart. */
  label: string;
  /** Hint read after the name, e.g. how to move between points. */
  hint: string;
  height: number;
  /** Number of categories the cursor moves through. */
  count: number;
  /** Category under an x coordinate, for a plot of this width. */
  indexAt: (x: number, width: number) => number;
  render: (size: Size, active: number | null) => ChartRender;
}

export interface Size {
  width: number;
  height: number;
}

/** Beside the point, on the side with room; kept inside the frame either way. */
export function placeTooltip(anchor: { x: number; y: number }, tip: Size, frame: Size) {
  const gap = 14;
  const fitsRight = anchor.x + gap + tip.width <= frame.width;
  const left = fitsRight ? anchor.x + gap : anchor.x - gap - tip.width;
  const clamp = (v: number, room: number) => Math.max(0, Math.min(v, room));
  return {
    left: clamp(left, frame.width - tip.width),
    top: clamp(anchor.y - tip.height / 2, frame.height - tip.height),
  };
}

/**
 * Shared shell of the charts: measures itself, draws at its real size, follows the finger
 * and shows the tooltip. The tooltip stays after the finger leaves; a tap on the same point
 * closes it. For screen readers it is one adjustable element: swiping up or down moves from
 * point to point and reads each one.
 */
export function ChartFrame({ label, hint, height, count, indexAt, render }: ChartFrameProps) {
  const { colors, shadow } = useTheme();
  const [width, setWidth] = useState(0);
  const [tip, setTip] = useState<Size | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const size = { width, height };
  const current = active !== null && active < count ? active : null;
  const { svg, tooltip } = width > 0 ? render(size, current) : { svg: null, tooltip: null };

  const under = (event: GestureResponderEvent) =>
    count === 0 ? null : indexAt(event.nativeEvent.locationX, width);

  const onAction = ({ nativeEvent: { actionName } }: AccessibilityActionEvent) => {
    if (count === 0) return;
    const step = actionName === "increment" ? 1 : -1;
    // The first swipe reads the latest point.
    setActive(current === null ? count - 1 : Math.min(count - 1, Math.max(0, current + step)));
  };

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityValue={{ text: tooltip?.text ?? "" }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={onAction}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => true}
      onResponderGrant={(event) => {
        const index = under(event);
        setActive(index === current ? null : index);
      }}
      // A vertical drag goes to the page, which scrolls: the frame gives it up.
      onResponderMove={(event) => {
        const index = under(event);
        // A still finger also sends moves: they must not reopen what the tap closed.
        if (current !== null) setActive(index);
      }}
      style={{ height }}
    >
      <View style={styles.inert}>
        {svg && (
          <Svg width={width} height={height}>
            {svg}
          </Svg>
        )}
        {tooltip && (
          <View
            onLayout={({ nativeEvent: { layout } }) =>
              setTip({ width: layout.width, height: layout.height })
            }
            style={[
              styles.tooltip,
              {
                backgroundColor: colors.bgElevated,
                borderColor: colors.border,
                boxShadow: shadow.lg,
              },
              // Hidden for the frame it takes to know its size.
              tip ? placeTooltip(tooltip, tip, size) : { opacity: 0 },
            ]}
          >
            {tooltip.content}
          </View>
        )}
      </View>
    </View>
  );
}

/** First line of a tooltip. */
export function TooltipTitle({ children }: { children: ReactNode }) {
  return (
    <Text size="xs" tone="muted">
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  // Touches are read on the frame, so that their coordinates are the frame's.
  inert: { ...StyleSheet.absoluteFill, pointerEvents: "none" },
  tooltip: {
    position: "absolute",
    maxWidth: 240,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: tokens.radius.lg,
  },
});
