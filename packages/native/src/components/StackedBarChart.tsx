import { StyleSheet, View } from "react-native";
import { G, Path, Text as SvgText } from "react-native-svg";
import { Axes } from "../charts/Axes";
import { ChartFrame, TooltipTitle, type ChartRender, type Size } from "../charts/ChartFrame";
import { bandScale, formatNumber, linearScale, niceTicks } from "../charts/scale.generated";
import { useTheme } from "../theme";
import { Text } from "./Text";

export interface StackedBarCategory {
  /** Short label on the x axis, e.g. "24 nov.". */
  label: string;
  /** Long label in the tooltip, e.g. "Semaine du 24 nov.". @default label */
  title?: string;
}

export interface StackedBarSeries {
  /** Name in the legend and the tooltip. */
  name: string;
  /** One value per category, stacked from the baseline in series order. */
  values: number[];
  /** @default the next colour of `useTheme().chart.series` */
  color?: string;
}

export interface StackedBarChartProps {
  categories: StackedBarCategory[];
  series: StackedBarSeries[];
  /** Accessible name, e.g. "Tonnage par semaine et par groupe musculaire". */
  label: string;
  /** Height of the plot. @default 240 */
  height?: number;
  /** Top of the value axis. @default rounded above the highest total */
  max?: number;
  ticks?: number[];
  /** Formats tick labels and tooltip values. @default French number, one decimal */
  formatValue?: (value: number) => string;
  /** Unit added after values, e.g. "t". */
  unit?: string;
  /** Writes the total beside the last bar. @default false */
  showLastTotal?: boolean;
  /** Title of the total row in the tooltip. @default "Total" */
  totalLabel?: string;
  /** X axis labels under the plot. @default true */
  showXAxis?: boolean;
  /** Margins of the plot, to line it up with another chart. @default left 40, right 14 */
  inset?: { left?: number; right?: number };
  /** Extra line at the bottom of the tooltip, e.g. the mean RPE of that week. */
  tooltipFooter?: (index: number) => string | undefined;
  /** How to explore the chart with a screen reader. */
  accessibilityHint?: string;
}

const TOP = 14;
const AXIS = 28;
const GAP = 2;
const RADIUS = 4;

/** Bar path, rounded on top only. */
function barPath(x: number, top: number, width: number, height: number, round: boolean) {
  const bottom = top + height;
  if (!round) return `M${x},${bottom}V${top}H${x + width}V${bottom}Z`;
  const r = Math.min(RADIUS, height, width / 2);
  return `M${x},${bottom}V${top + r}Q${x},${top} ${x + r},${top}H${x + width - r}Q${x + width},${top} ${x + width},${top + r}V${bottom}Z`;
}

/** Stacked columns over categories, explored with a finger. */
export function StackedBarChart({
  categories,
  series,
  label,
  height = 240,
  max,
  ticks: ticksProp,
  formatValue = formatNumber,
  unit,
  showLastTotal = false,
  totalLabel = "Total",
  showXAxis = true,
  inset,
  tooltipFooter,
  accessibilityHint = "Balayez vers le haut ou le bas pour parcourir les barres.",
}: StackedBarChartProps) {
  const { colors, chart, fonts } = useTheme();
  const withUnit = (v: number) => (unit ? `${formatValue(v)} ${unit}` : formatValue(v));
  const left = inset?.left ?? 40;
  const right = inset?.right ?? 14;
  const totals = categories.map((_, i) => series.reduce((s, x) => s + (x.values[i] ?? 0), 0));
  const ticks = ticksProp ?? niceTicks(0, max ?? Math.max(...totals, 0), 4);
  const top = max ?? Math.max(ticks[ticks.length - 1] ?? 1, ...totals);
  const fills = series.map((s, k) => s.color ?? chart.series[k % chart.series.length]);

  const render = (size: Size, active: number | null): ChartRender => {
    const bottom = size.height - (showXAxis ? AXIS : 6);
    const xs = bandScale(categories.length, left, size.width - right);
    const y = linearScale([0, top], [bottom, TOP]);
    const barWidth = Math.max(2, Math.min(24, xs.slot * 0.58));
    const last = categories.length - 1;

    const bars = categories.map((_, i) => {
      const x = xs.center(i) - barWidth / 2;
      const parts = series.map((s, k) => ({ k, v: s.values[i] ?? 0 })).filter((p) => p.v > 0);
      let base = 0;
      return (
        <G key={i} opacity={active !== null && active !== i ? 0.45 : 1}>
          {parts.map(({ k, v }, n) => {
            const y0 = y(base);
            base += v;
            const y1 = y(base);
            const h = Math.max(0, y0 - y1 - (n > 0 ? GAP : 0));
            return (
              <Path
                key={k}
                d={barPath(x, y1, barWidth, h, n === parts.length - 1)}
                fill={fills[k]}
              />
            );
          })}
        </G>
      );
    });

    const svg = (
      <>
        <Axes
          size={size}
          left={left}
          right={right}
          ticks={ticks}
          y={y}
          formatTick={(t) => (t === 0 ? "0" : withUnit(t))}
          labels={showXAxis ? categories.map((c) => c.label) : undefined}
          xs={xs}
        />
        {bars}
        {showLastTotal && last >= 0 && (
          <SvgText
            x={xs.center(last) + barWidth / 2 + 6}
            y={y(totals[last] ?? 0) + 4}
            fill={colors.fg}
            fontFamily={fonts.sans.semibold}
            fontSize={13}
          >
            {withUnit(totals[last] ?? 0)}
          </SvgText>
        )}
      </>
    );

    const category = active === null ? undefined : categories[active];
    if (active === null || !category) return { svg, tooltip: null };
    const title = category.title ?? category.label;
    const total = totals[active] ?? 0;
    const footer = tooltipFooter?.(active);
    return {
      svg,
      tooltip: {
        x: xs.center(active) + (active > categories.length * 0.6 ? -barWidth / 2 : barWidth / 2),
        y: Math.min(y(total) + 40, (TOP + bottom) / 2),
        content: (
          <>
            <TooltipTitle>{title}</TooltipTitle>
            <View style={styles.rows}>
              {series
                .map((s, k) => ({ s, k }))
                .reverse()
                .map(({ s, k }) => (
                  <View key={s.name} style={styles.row}>
                    <View style={[styles.swatch, { backgroundColor: fills[k] }]} />
                    <Text size="xs" tone="muted" style={styles.name}>
                      {s.name}
                    </Text>
                    <Text size="xs" mono>
                      {withUnit(s.values[active] ?? 0)}
                    </Text>
                  </View>
                ))}
            </View>
            <View style={[styles.total, { borderColor: colors.border }]}>
              <Text size="xs" weight="semibold">
                {totalLabel}
              </Text>
              <Text size="xs" mono weight="medium">
                {withUnit(total)}
              </Text>
            </View>
            {!!footer && <TooltipTitle>{footer}</TooltipTitle>}
          </>
        ),
        text: `${title} : ${series
          .map((s) => `${s.name} ${withUnit(s.values[active] ?? 0)}`)
          .join(", ")}, ${totalLabel.toLowerCase()} ${withUnit(total)}`,
      },
    };
  };

  return (
    <ChartFrame
      label={label}
      hint={accessibilityHint}
      height={height}
      count={categories.length}
      indexAt={(x, width) => bandScale(categories.length, left, width - right).indexAt(x)}
      render={render}
    />
  );
}

const styles = StyleSheet.create({
  rows: { gap: 3, marginVertical: 6 },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  swatch: { width: 10, height: 10, borderRadius: 3 },
  name: { flexGrow: 1, flexShrink: 1 },
  total: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
    paddingTop: 6,
    borderTopWidth: 1,
  },
});
