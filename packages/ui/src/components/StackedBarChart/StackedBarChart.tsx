"use client";

import type { ReactNode } from "react";
import { ChartFrame, type ChartRender } from "../../charts/ChartFrame";
import { chartColor } from "../../charts/colors";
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
import { cx } from "../../utils/cx";
import styles from "./StackedBarChart.module.css";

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
  /** Any CSS colour. @default the next chart colour, var(--vulcan-chart-N) */
  color?: string;
}

export interface StackedBarChartProps {
  categories: StackedBarCategory[];
  series: StackedBarSeries[];
  /** Accessible name, e.g. "Tonnage par semaine et par groupe musculaire". */
  label: string;
  /** CSS height of the plot. @default "15rem" */
  height?: string;
  /** Top of the value axis. @default rounded above the highest total */
  max?: number;
  ticks?: number[];
  /** Formats tick labels and tooltip values. @default French number, one decimal */
  formatValue?: (value: number) => string;
  /** Unit added after values, e.g. "t". */
  unit?: string;
  /** Writes the total above the last bar. @default false */
  showLastTotal?: boolean;
  /** Title of the total row in the tooltip. @default "Total" */
  totalLabel?: string;
  /** X axis labels under the plot. @default true */
  showXAxis?: boolean;
  /** Margins of the plot, to line it up with another chart (px). @default left 40, right 14 */
  inset?: { left?: number; right?: number };
  /** Extra line at the bottom of the tooltip, e.g. the mean RPE of that week. */
  tooltipFooter?: (index: number) => ReactNode;
  keyboardHint?: string;
  className?: string;
}

const TOP = 14;
const AXIS = 28;
const GAP = 2;
const RADIUS = 4;
const LABEL_GAP = 64;

/** Bar path, rounded on top only. */
function barPath(x: number, top: number, width: number, height: number, round: boolean) {
  const bottom = top + height;
  if (!round) return `M${x},${bottom}V${top}H${x + width}V${bottom}Z`;
  const r = Math.min(RADIUS, height, width / 2);
  return `M${x},${bottom}V${top + r}Q${x},${top} ${x + r},${top}H${x + width - r}Q${x + width},${top} ${x + width},${top + r}V${bottom}Z`;
}

/** Stacked columns over categories, with tooltip and keyboard cursor. */
export function StackedBarChart({
  categories,
  series,
  label,
  height = "15rem",
  max,
  ticks: ticksProp,
  formatValue = formatNumber,
  unit,
  showLastTotal = false,
  totalLabel = "Total",
  showXAxis = true,
  inset,
  tooltipFooter,
  keyboardHint = "Flèches gauche et droite pour parcourir les barres.",
  className,
}: StackedBarChartProps) {
  const withUnit = (v: number) => (unit ? `${formatValue(v)} ${unit}` : formatValue(v));
  const left = inset?.left ?? 40;
  const right = inset?.right ?? 14;
  const totals = categories.map((_, i) => series.reduce((s, x) => s + (x.values[i] ?? 0), 0));
  const ticks = ticksProp ?? niceTicks(0, max ?? Math.max(...totals, 0), 4);
  const top = max ?? Math.max(ticks[ticks.length - 1] ?? 1, ...totals);
  const colors = series.map((s, k) => s.color ?? chartColor(k));

  const render = (size: { width: number; height: number }, active: number | null): ChartRender => {
    const bottom = size.height - (showXAxis ? AXIS : 6);
    const xs = bandScale(categories.length, left, size.width - right);
    const y = linearScale([0, top], [bottom, TOP]);
    const barWidth = Math.max(2, Math.min(24, xs.slot * 0.58));
    const every = labelEvery(categories.length, size.width - left - right, LABEL_GAP);
    const last = categories.length - 1;

    const bars = categories.map((_, i) => {
      const x = xs.center(i) - barWidth / 2;
      let base = 0;
      const nonZero = series.map((s, k) => ({ k, v: s.values[i] ?? 0 })).filter((p) => p.v > 0);
      return (
        <g
          key={i}
          className={cx(styles.bar, active !== null && active !== i && styles.dimmed)}
          data-index={i}
        >
          {nonZero.map(({ k, v }, n) => {
            const y0 = y(base);
            const y1 = y(base + v);
            base += v;
            const h = Math.max(0, y0 - y1 - (n > 0 ? GAP : 0));
            return (
              <path
                key={k}
                d={barPath(x, y1, barWidth, h, n === nonZero.length - 1)}
                fill={colors[k]}
              />
            );
          })}
        </g>
      );
    });

    const svg = (
      <>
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
              {t === 0 ? "0" : withUnit(t)}
            </text>
          </g>
        ))}
        {bars}
        {showLastTotal && last >= 0 && (
          <text
            className={styles.total}
            x={xs.center(last) + barWidth / 2 + 6}
            y={y(totals[last] ?? 0) + 4}
          >
            {withUnit(totals[last] ?? 0)}
          </text>
        )}
        {showXAxis &&
          labelIndexes(categories.length, every).map((i) => (
            <text
              key={`x-${i}`}
              className={chart.tick}
              {...labelPosition(xs.center(i), size.width)}
              y={size.height - 8}
            >
              {categories[i]?.label}
            </text>
          ))}
      </>
    );

    const category = active !== null ? categories[active] : undefined;
    let tooltip = null;
    if (active !== null && category) {
      const title = category.title ?? category.label;
      const total = totals[active] ?? 0;
      tooltip = {
        x: xs.center(active) + (active > categories.length * 0.6 ? -barWidth / 2 : barWidth / 2),
        y: Math.min(y(total) + 40, (TOP + bottom) / 2),
        content: (
          <>
            <span className={chart.tipTitle}>{title}</span>
            <span className={chart.tipRows}>
              {series
                .map((s, k) => ({ s, k }))
                .reverse()
                .map(({ s, k }) => (
                  <span key={s.name} style={{ display: "contents" }}>
                    <span className={chart.tipSwatch} style={{ background: colors[k] }} />
                    <span className={chart.tipName}>{s.name}</span>
                    <span className={chart.tipNumber}>{withUnit(s.values[active] ?? 0)}</span>
                  </span>
                ))}
            </span>
            <span className={chart.tipTotal}>
              <span>{totalLabel}</span>
              <span className={chart.tipNumber}>{withUnit(total)}</span>
            </span>
            {tooltipFooter && <span className={chart.tipFooter}>{tooltipFooter(active)}</span>}
          </>
        ),
        text: `${title} : ${series
          .map((s) => `${s.name} ${withUnit(s.values[active] ?? 0)}`)
          .join(", ")}, ${totalLabel.toLowerCase()} ${withUnit(total)}`,
      };
    }
    return { svg, tooltip };
  };

  return (
    <ChartFrame
      label={label}
      hint={keyboardHint}
      height={height}
      count={categories.length}
      indexAt={(x, width) => bandScale(categories.length, left, width - right).indexAt(x)}
      render={render}
      className={className}
    />
  );
}
