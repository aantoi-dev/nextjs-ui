import { G, Line, Text } from "react-native-svg";
import { useTheme } from "../theme";
import type { Size } from "./ChartFrame";
import { labelEvery, labelIndexes, labelPosition, type BandScale } from "./scale.generated";

const LABEL_GAP = 64;

/** Horizontal lines with their value on the left, and the category names below. */
export function Axes({
  size: { width, height },
  left,
  right,
  ticks,
  y,
  formatTick,
  labels,
  xs,
}: {
  size: Size;
  left: number;
  right: number;
  ticks: number[];
  y: (value: number) => number;
  formatTick: (value: number) => string;
  /** Names under the plot; none when missing. */
  labels?: string[];
  xs: BandScale;
}) {
  const { colors, chart, fonts } = useTheme();
  const text = { fill: colors.fgSubtle, fontFamily: fonts.mono.regular, fontSize: 11 };
  const shown = labels
    ? labelIndexes(labels.length, labelEvery(labels.length, width - left - right, LABEL_GAP))
    : [];
  return (
    <>
      {ticks.map((tick, i) => (
        <G key={tick}>
          <Line
            x1={left}
            x2={width - right}
            y1={y(tick)}
            y2={y(tick)}
            stroke={i === 0 ? chart.axis : chart.grid}
            strokeWidth={1}
          />
          <Text x={left - 10} y={y(tick) + 4} textAnchor="end" {...text}>
            {formatTick(tick)}
          </Text>
        </G>
      ))}
      {shown.map((i) => (
        <Text key={`x-${i}`} {...labelPosition(xs.center(i), width)} y={height - 8} {...text}>
          {labels?.[i]}
        </Text>
      ))}
    </>
  );
}
