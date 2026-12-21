import { useId, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./ChartCard.module.css";

export interface ChartCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  /** @default "h3" */
  titleAs?: "h2" | "h3" | "h4";
  /** Line under the title, e.g. what is measured. */
  description?: ReactNode;
  /** Top right: legend, buttons (e.g. chart / table toggle). Wraps under the title on phones. */
  actions?: ReactNode;
  /** Bottom of the card, e.g. a Callout. */
  footer?: ReactNode;
  children: ReactNode;
}

/** Card holding a chart, with its title, actions and footer. Server-compatible. */
export function ChartCard({
  title,
  titleAs: Heading = "h3",
  description,
  actions,
  footer,
  children,
  className,
  ...rest
}: ChartCardProps) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={cx(styles.card, className)} {...rest}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <Heading id={titleId} className={styles.title}>
            {title}
          </Heading>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </section>
  );
}
