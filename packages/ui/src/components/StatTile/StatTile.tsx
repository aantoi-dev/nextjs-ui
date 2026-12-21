import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./StatTile.module.css";

export type StatTileSize = "sm" | "md";

export interface StatTileProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** What is measured, e.g. "Tonnage soulevé". */
  label: ReactNode;
  /** The figure, already formatted, e.g. "158". */
  value: ReactNode;
  /** Unit after the figure, e.g. "t" or "/ 10". */
  unit?: ReactNode;
  /** Small icon before the label. */
  icon?: ReactNode;
  /** A `Delta`, or any line under the figure. */
  delta?: ReactNode;
  /** sm on phones (2 per row), md elsewhere. @default "md" */
  size?: StatTileSize;
}

/** Key figure with its label and change. Server-compatible. */
export function StatTile({
  label,
  value,
  unit,
  icon,
  delta,
  size = "md",
  className,
  ...rest
}: StatTileProps) {
  return (
    <div className={cx(styles.tile, styles[size], className)} {...rest}>
      <span className={styles.label}>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        {label}
      </span>
      <span className={styles.value}>
        {value}
        {unit && <span className={styles.unit}>{unit}</span>}
      </span>
      {delta}
    </div>
  );
}
