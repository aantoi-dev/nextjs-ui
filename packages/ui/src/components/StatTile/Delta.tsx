import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./StatTile.module.css";

export type DeltaTrend = "up" | "down" | "flat";
/** Whether the change is good news. Only `positive` and `negative` are coloured. */
export type DeltaSentiment = "positive" | "negative" | "neutral";

export interface DeltaProps extends HTMLAttributes<HTMLSpanElement> {
  /** The change, signed, e.g. "+15 kg". */
  value: ReactNode;
  /** Draws an arrow. @default "flat" (no arrow) */
  trend?: DeltaTrend;
  /** @default "neutral" */
  sentiment?: DeltaSentiment;
  /** What it is compared with, in grey, e.g. "vs 3 mois précédents". */
  note?: ReactNode;
}

const ARROWS: Record<Exclude<DeltaTrend, "flat">, string> = {
  up: "M8 13V3M4 7l4-4 4 4",
  down: "M8 3v10M4 9l4 4 4-4",
};

/** A change compared with a previous period. Server-compatible. */
export function Delta({
  value,
  trend = "flat",
  sentiment = "neutral",
  note,
  className,
  ...rest
}: DeltaProps) {
  return (
    <span className={cx(styles.delta, className)} {...rest}>
      <span className={cx(styles.deltaValue, styles[sentiment])}>
        {trend !== "flat" && (
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
            <path
              d={ARROWS[trend]}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {value}
      </span>
      {note && <span className={styles.deltaNote}>{note}</span>}
    </span>
  );
}
