import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import styles from "./Progress.module.css";

export type ProgressSize = "sm" | "md";

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "role"> {
  /** Current value, clamped between 0 and `max`. */
  value: number;
  /** @default 100 */
  max?: number;
  /** Accessible name, e.g. "Séances validées". */
  label: string;
  /** Text read by screen readers, e.g. "2 sur 5". Defaults to a percentage. */
  valueText?: string;
  /** sm 0.25rem, md 0.375rem tall. @default "md" */
  size?: ProgressSize;
  /** Turns green when `value` reaches `max`. @default true */
  successOnComplete?: boolean;
}

/** Thin progress bar. Server-compatible. */
export function Progress({
  value,
  max = 100,
  label,
  valueText,
  size = "md",
  successOnComplete = true,
  className,
  style,
  ...rest
}: ProgressProps) {
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const percent = (clamped / safeMax) * 100;
  const complete = clamped >= safeMax;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      aria-valuetext={valueText}
      data-complete={complete || undefined}
      className={cx(
        styles.track,
        styles[size],
        complete && successOnComplete && styles.success,
        className,
      )}
      style={style}
      {...rest}
    >
      <span className={styles.fill} style={{ width: `${percent}%` }} />
    </div>
  );
}
