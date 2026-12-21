"use client";

import type { ReactNode } from "react";
import { ChartFrame, type ChartRender } from "../../charts/ChartFrame";
import {
  bandScale,
  formatNumber,
  labelEvery,
  labelIndexes,
  labelPosition,
  linearScale,
  niceTicks,
} from "../../charts/scale";
import chart from "../../charts/Chart.module.css";
import styles from "./LineChart.module.css";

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
  /** Room for the y axis labels, in px. @default 44 */
  left?: number;
  /** Room after the last point, in px. @default 14, or 96 with `endLabel` */
  right?: number;
}

export interface LineChartProps {
  data: LineChartDatum[];
  /** Accessible name, e.g. "1RM estimé du squat par semaine". */
  label: string;
  /** CSS height of the plot. @default "18rem" */
  height?: string;
  /** Value range. @default rounded around the data */
  domain?: [number, number];
  /** Y axis ticks. @default about 5 round values over the domain */
  ticks?: number[];
  /** Formats tick labels and tooltip values. @default French number, one decimal */
  formatValue?: (value: number) => string;
  /** Unit added after values in the tooltip and the end label, e.g. "kg". */
  unit?: string;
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
  /** How to explore the chart with the keyboard. */
  keyboardHint?: string;
  className?: string;
}

const TOP = 16;
const AXIS = 28;
const LABEL_GAP = 64;

/** Line chart over categories (weeks, sessions…), with tooltip and keyboard cursor. */
export function LineChart({
  data,
  label,
  height = "18rem",
  domain,
  ticks: ticksProp,
  formatValue = formatNumber,
  unit,
  area = true,
  showPoints = false,
  band,
  references = [],
  endLabel = false,
  showXAxis = true,
  inset,
  renderTooltip,
  describePoint,
  keyboardHint = "Flèches gauche et droite pour parcourir les points.",
  className,
}: LineChartProps) {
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

  const render = (size: { width: number; height: number }, active: number | null): ChartRender => {
    const bottom = size.height - (showXAxis ? AXIS : 6);
    const xs = bandScale(data.length, left, size.width - right);
    const y = linearScale([lo, hi], [bottom, TOP]);
    const last = data.length - 1;
    const every = labelEvery(data.length, size.width - left - right, LABEL_GAP);
    const path = data
      .map((d, i) => `${xs.center(i).toFixed(1)},${y(d.value).toFixed(1)}`)
      .join(" ");
    const lastDatum = data[last];

    const svg = (
      <>
        {band && (
          <rect
            className={chart.band}
            x={left}
            y={y(band.to)}
            width={Math.max(0, size.width - left - right)}
            height={Math.max(0, y(band.from) - y(band.to))}
          />
        )}
        {ticks.map((t, i) => (
          <g key={t}>
            <line
              className={i === 0 ? chart.axis : chart.grid}
              x1={left}
              x2={size.width - right}
              y1={y(t)}
              y2={y(t)}
            />
            <text className={chart.tick} x={left - 10} y={y(t) + 4} textAnchor="end">
              {formatValue(t)}
            </text>
          </g>
        ))}
        {references.map((r) => (
          <g key={`ref-${r.value}`}>
            <line
              className={chart.reference}
              x1={left}
              x2={size.width - right}
              y1={y(r.value)}
              y2={y(r.value)}
            />
            {r.label && (
              <text className={chart.referenceLabel} x={size.width - right + 8} y={y(r.value) + 4}>
                {r.label}
              </text>
            )}
          </g>
        ))}
        {showXAxis &&
          labelIndexes(data.length, every).map((i) => (
            <text
              key={`x-${i}`}
              className={chart.tick}
              {...labelPosition(xs.center(i), size.width)}
              y={size.height - 8}
            >
              {data[i]?.label}
            </text>
          ))}
        {area && data.length > 1 && (
          <polygon
            className={styles.area}
            points={`${xs.center(0)},${bottom} ${path} ${xs.center(last)},${bottom}`}
          />
        )}
        {active !== null && (
          <line
            className={chart.crosshair}
            x1={xs.center(active)}
            x2={xs.center(active)}
            y1={TOP}
            y2={bottom}
          />
        )}
        <polyline className={styles.line} points={path} />
        {data.map((d, i) => {
          const cx = xs.center(i);
          const cy = y(d.value);
          if (d.tone === "highlight") {
            const s = (xs.slot < 16 ? 3.5 : 6) + (active === i ? 1 : 0);
            return (
              <rect
                key={i}
                className={styles.highlight}
                x={cx - s}
                y={cy - s}
                width={s * 2}
                height={s * 2}
                rx={2}
                transform={`rotate(45 ${cx} ${cy})`}
                data-tone="highlight"
              />
            );
          }
          if (d.tone === "warning" || showPoints || active === i || (endLabel && i === last)) {
            return (
              <circle
                key={i}
                className={d.tone === "warning" ? styles.warning : styles.point}
                cx={cx}
                cy={cy}
                r={d.tone === "warning" || active === i ? 5 : 4}
                data-tone={d.tone ?? "default"}
              />
            );
          }
          return null;
        })}
        {endLabel && lastDatum && (
          <>
            <text
              className={chart.endValue}
              x={xs.center(last) + 14}
              y={y(lastDatum.value) - (endCaption ? 2 : -5)}
            >
              {withUnit(lastDatum.value)}
            </text>
            {endCaption && (
              <text
                className={chart.endCaption}
                x={xs.center(last) + 14}
                y={y(lastDatum.value) + 15}
              >
                {endCaption}
              </text>
            )}
          </>
        )}
      </>
    );

    const datum = active !== null ? data[active] : undefined;
    const tooltip =
      active !== null && datum
        ? {
            x: xs.center(active),
            y: y(datum.value),
            content: renderTooltip ? (
              renderTooltip(datum, active)
            ) : (
              <>
                <span className={chart.tipTitle}>{datum.title ?? datum.label}</span>
                <span className={chart.tipValue}>{withUnit(datum.value)}</span>
              </>
            ),
            text: describePoint
              ? describePoint(datum, active)
              : `${datum.title ?? datum.label} : ${withUnit(datum.value)}`,
          }
        : null;
    return { svg, tooltip };
  };

  return (
    <ChartFrame
      label={label}
      hint={keyboardHint}
      height={height}
      count={data.length}
      indexAt={(x, width) => bandScale(data.length, left, width - right).indexAt(x)}
      render={render}
      className={className}
    />
  );
}
