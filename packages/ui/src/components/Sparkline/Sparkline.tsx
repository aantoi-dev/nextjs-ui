import type { SVGAttributes } from "react";
import { cx } from "../../utils/cx";
import styles from "./Sparkline.module.css";

export interface SparklineProps extends Omit<SVGAttributes<SVGSVGElement>, "values"> {
  values: number[];
  /** Width in px. @default 110 */
  width?: number;
  /** Height in px. @default 44 */
  height?: number;
  /** Dot on the last value. @default true */
  markLast?: boolean;
  /** Accessible name. Without it the sparkline is decorative (hidden from screen readers). */
  label?: string;
}

/**
 * Small trend line without axes. Colour: `currentColor` for the line, the
 * accent for the last point. Server-compatible.
 */
export function Sparkline({
  values,
  width = 110,
  height = 44,
  markLast = true,
  label,
  className,
  ...rest
}: SparklineProps) {
  const pad = 6;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const x = (i: number) => pad + ((width - 2 * pad) * i) / Math.max(values.length - 1, 1);
  const y = (v: number) => pad + (height - 2 * pad) * (1 - (v - lo) / span);
  const last = values.length - 1;
  const lastValue = values[last];
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={cx(styles.sparkline, className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      {...rest}
    >
      {values.length > 1 && (
        <polyline
          className={styles.line}
          points={values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}
        />
      )}
      {markLast && lastValue !== undefined && (
        <circle className={styles.last} cx={x(last)} cy={y(lastValue)} r={4.5} />
      )}
    </svg>
  );
}
