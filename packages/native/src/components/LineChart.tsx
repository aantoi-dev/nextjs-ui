import type { ReactNode } from "react";
import { Circle, G, Line, Polygon, Polyline, Rect, Text as SvgText } from "react-native-svg";
import { Axes } from "../charts/Axes";
import { ChartFrame, TooltipTitle, type ChartRender, type Size } from "../charts/ChartFrame";
import { bandScale, formatNumber, linearScale, niceTicks } from "../charts/scale.generated";
import { useTheme } from "../theme";
import { Text } from "./Text";

/**
 * How a point is marked. `highlight`: a diamond, e.g. a personal record.
 * `warning`: a larger dot in the warning colour, e.g. a value over a limit.
 */
export type LineChartTone = "default" | "highlight" | "warning";

export interface LineChartDatum {
  /** Short label on the x axis, e.g. "24 nov.". */
  label: string;
  value: number;
  /** Long label in the tooltip, e.g. "Semaine du 24 nov.". @default label */
  title?: string;
  tone?: LineChartTone;
}

export interface LineChartReference {
  value: number;
  /** Shown at the right end of the line. */
  label?: string;
}

export interface LineChartBand {
  from: number;
  to: number;
}

export interface LineChartInset {
  /** Room for the y axis labels. @default 44 */
  left?: number;
  /** Room after the last point. @default 14, or 96 with `endLabel` */
  right?: number;
}

export interface LineChartProps {
  data: LineChartDatum[];
  /** Accessible name, e.g. "1RM estimé du squat par semaine". */
  label: string;
  /** Height of the plot. @default 288 */
  height?: number;
  /** Value range. @default rounded around the data */
  domain?: [number, number];
  /** Y axis ticks. @default about 5 round values over the domain */
  ticks?: number[];
  /** Formats tick labels and tooltip values. @default French number, one decimal */
  formatValue?: (value: number) => string;
  /** Unit added after values in the tooltip and the end label, e.g. "kg". */
  unit?: string;
  /** Colour of the line and its dots. @default the chart line colour of the theme */
  color?: string;
  /** Light wash under the line. @default true */
  area?: boolean;
  /** Dot on every point, not only on highlighted ones. @default false */
  showPoints?: boolean;
  /** Shaded horizontal band, e.g. a target zone. */
  band?: LineChartBand;
  /** Dashed horizontal lines, e.g. a limit. */
  references?: LineChartReference[];
  /** Writes the last value after the line, with this caption below it (e.g. "Record"). */
  endLabel?: boolean | { caption?: string };
  /** X axis labels under the plot. @default true */
  showXAxis?: boolean;
  /** Margins of the plot, to line it up with another chart. */
  inset?: LineChartInset;
  /** Tooltip content of a point. @default its title and value */
  renderTooltip?: (datum: LineChartDatum, index: number) => ReactNode;
  /** Text read by screen readers for a point. @default "title : value unit" */
  describePoint?: (datum: LineChartDatum, index: number) => string;
  /** How to explore the chart with a screen reader. */
  accessibilityHint?: string;
}

const TOP = 16;
const AXIS = 28;

/** Line chart over categories (weeks, sessions…), explored with a finger. */
export function LineChart({
  data,
  label,
  height = 288,
  domain,
  ticks: ticksProp,
  formatValue = formatNumber,
  unit,
  color,
  area = true,
  showPoints = false,
  band,
  references = [],
  endLabel = false,
  showXAxis = true,
  inset,
  renderTooltip,
  describePoint,
  accessibilityHint = "Balayez vers le haut ou le bas pour parcourir les points.",
}: LineChartProps) {
  const { colors, chart, fonts } = useTheme();
  const lineColor = color ?? chart.line;
  const withUnit = (v: number) => (unit ? `${formatValue(v)} ${unit}` : formatValue(v));
  const left = inset?.left ?? 44;
  const right = inset?.right ?? (endLabel ? 96 : 14);
  const values = data.map((d) => d.value);
  const extent: [number, number] = domain ?? [
    Math.min(...values, ...(band ? [band.from] : [])),
    Math.max(...values, ...(band ? [band.to] : [])),
  ];
  // Some air around the data, so that the line does not touch the axis.
  const pad = domain ? 0 : (extent[1] - extent[0]) * 0.1;
  const ticks = ticksProp ?? niceTicks(extent[0] - pad, extent[1] + pad, 4);
  const lo = domain ? domain[0] : Math.min(ticks[0] ?? 0, extent[0]);
  const hi = domain ? domain[1] : Math.max(ticks[ticks.length - 1] ?? 1, extent[1]);
  const endCaption = typeof endLabel === "object" ? endLabel.caption : undefined;
  const outline = { stroke: colors.bgElevated, strokeWidth: 2 };

  const render = (size: Size, active: number | null): ChartRender => {
    if (data.length === 0) return { svg: null, tooltip: null };
    const bottom = size.height - (showXAxis ? AXIS : 6);
    const plotRight = size.width - right;
    const xs = bandScale(data.length, left, plotRight);
    const y = linearScale([lo, hi], [bottom, TOP]);
    const last = data.length - 1;
    const path = data
      .map((d, i) => `${xs.center(i).toFixed(1)},${y(d.value).toFixed(1)}`)
      .join(" ");
    const lastDatum = data[last];

    const svg = (
      <>
        {band && (
          <Rect
            x={left}
            y={y(band.to)}
            width={Math.max(0, plotRight - left)}
            height={Math.max(0, y(band.from) - y(band.to))}
            fill={chart.band}
          />
        )}
        <Axes
          size={size}
          left={left}
          right={right}
          ticks={ticks}
          y={y}
          formatTick={formatValue}
          labels={showXAxis ? data.map((d) => d.label) : undefined}
          xs={xs}
        />
        {references.map((r) => (
          <G key={`ref-${r.value}`}>
            <Line
              x1={left}
              x2={plotRight}
              y1={y(r.value)}
              y2={y(r.value)}
              stroke={colors.fgSubtle}
              strokeWidth={1.5}
              strokeDasharray="6 4"
            />
            {!!r.label && (
              <SvgText
                x={plotRight + 8}
                y={y(r.value) + 4}
                fill={colors.fgMuted}
                fontFamily={fonts.sans.regular}
                fontSize={11.5}
              >
                {r.label}
              </SvgText>
            )}
          </G>
        ))}
        {area && last > 0 && (
          <Polygon
            points={`${xs.center(0)},${bottom} ${path} ${xs.center(last)},${bottom}`}
            fill={lineColor}
            fillOpacity={0.1}
          />
        )}
        {active !== null && (
          <Line
            x1={xs.center(active)}
            x2={xs.center(active)}
            y1={TOP}
            y2={bottom}
            stroke={colors.fgSubtle}
            strokeWidth={1}
          />
        )}
        {last > 0 && (
          <Polyline
            points={path}
            fill="none"
            stroke={lineColor}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}
        {data.map((d, i) => {
          const cx = xs.center(i);
          const cy = y(d.value);
          if (d.tone === "highlight") {
            // Half a diagonal of the web's square, which is turned by 45°.
            const r = ((xs.slot < 16 ? 3.5 : 6) + (active === i ? 1 : 0)) * Math.SQRT2;
            return (
              <Polygon
                key={i}
                points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`}
                fill={colors.accent}
                strokeLinejoin="round"
                {...outline}
              />
            );
          }
          const warning = d.tone === "warning";
          // A single point has no line to show it.
          const shown = showPoints || active === i || last === 0 || (endLabel && i === last);
          if (!warning && !shown) return null;
          return (
            <Circle
              key={i}
              cx={cx}
              cy={cy}
              r={warning || active === i ? 5 : 4}
              fill={warning ? colors.warning : lineColor}
              {...outline}
            />
          );
        })}
        {!!endLabel && lastDatum && (
          <>
            <SvgText
              x={xs.center(last) + 14}
              y={y(lastDatum.value) - (endCaption ? 2 : -5)}
              fill={colors.fg}
              fontFamily={fonts.sans.semibold}
              fontSize={15}
            >
              {withUnit(lastDatum.value)}
            </SvgText>
            {!!endCaption && (
              <SvgText
                x={xs.center(last) + 14}
                y={y(lastDatum.value) + 15}
                fill={colors.fgMuted}
                fontFamily={fonts.sans.regular}
                fontSize={12}
              >
                {endCaption}
              </SvgText>
            )}
          </>
        )}
      </>
    );

    const datum = active === null ? undefined : data[active];
    if (active === null || !datum) return { svg, tooltip: null };
    const title = datum.title ?? datum.label;
    return {
      svg,
      tooltip: {
        x: xs.center(active),
        y: y(datum.value),
        content: renderTooltip ? (
          renderTooltip(datum, active)
        ) : (
          <>
            <TooltipTitle>{title}</TooltipTitle>
            <Text weight="semibold" style={{ fontSize: 15, lineHeight: 22 }}>
              {withUnit(datum.value)}
            </Text>
          </>
        ),
        text: describePoint ? describePoint(datum, active) : `${title} : ${withUnit(datum.value)}`,
      },
    };
  };

  return (
    <ChartFrame
      label={label}
      hint={accessibilityHint}
      height={height}
      count={data.length}
      indexAt={(x, width) => bandScale(data.length, left, width - right).indexAt(x)}
      render={render}
    />
  );
}
