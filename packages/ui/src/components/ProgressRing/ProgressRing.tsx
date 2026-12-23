import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import styles from "./ProgressRing.module.css";

export type ProgressRingSize = "sm" | "md";

export interface ProgressRingProps extends Omit<HTMLAttributes<HTMLSpanElement>, "role"> {
  /** Steps done, clamped between 0 and `max`. */
  value: number;
  /** Steps in all, e.g. the number of sets. */
  max: number;
  /**
   * Accessible name, e.g. "2 séries sur 4". Without it the ring is decorative
   * (hidden from screen readers): say the progress in nearby text instead.
   */
  label?: string;
  /** sm 2.25rem, md 2.5rem. @default "md" */
  size?: ProgressRingSize;
}

const R = 17;
const CIRCUMFERENCE = 2 * Math.PI * R;

/**
 * Round progress counter: "value/max" inside a ring that fills with the
 * accent, then a green disc with a check once `value` reaches `max`.
 * Server-compatible.
 */
export function ProgressRing({
  value,
  max,
  label,
  size = "md",
  className,
  ...rest
}: ProgressRingProps) {
  const safeMax = max > 0 ? max : 1;
  const done = Math.min(Math.max(value, 0), safeMax);
  const complete = done >= safeMax;
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  return (
    <span
      className={cx(styles.ring, styles[size], complete && styles.complete, className)}
      data-complete={complete || undefined}
      data-started={done > 0 || undefined}
      {...a11y}
      {...rest}
    >
      {complete ? (
        <svg className={styles.check} viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3.5 8.5l3 3 6-7"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <>
          <svg className={styles.track} viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r={R} className={styles.rail} />
            {done > 0 && (
              <circle
                cx="20"
                cy="20"
                r={R}
                className={styles.fill}
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - done / safeMax)}
              />
            )}
          </svg>
          <span className={styles.count} aria-hidden="true">
            {done}/{max}
          </span>
        </>
      )}
    </span>
  );
}
