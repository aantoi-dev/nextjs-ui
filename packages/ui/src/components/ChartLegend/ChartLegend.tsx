import type { HTMLAttributes } from "react";
import { chartColor } from "../../charts/colors";
import { cx } from "../../utils/cx";
import styles from "./ChartLegend.module.css";

export type ChartLegendShape = "square" | "diamond" | "dot" | "line" | "dashed";

export interface ChartLegendItem {
  label: string;
  /** Any CSS colour. @default the chart colour at the item's position */
  color?: string;
  /** @default "square" */
  shape?: ChartLegendShape;
}

export interface ChartLegendProps extends HTMLAttributes<HTMLUListElement> {
  items: ChartLegendItem[];
}

/** Keys of a chart: a coloured mark beside each name. Server-compatible. */
export function ChartLegend({ items, className, ...rest }: ChartLegendProps) {
  return (
    <ul className={cx(styles.legend, className)} {...rest}>
      {items.map((item, i) => (
        <li key={item.label} className={styles.item}>
          <span
            aria-hidden="true"
            className={cx(styles.mark, styles[item.shape ?? "square"])}
            style={{ color: item.color ?? chartColor(i) }}
          />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
