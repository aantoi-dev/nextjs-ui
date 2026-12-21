import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Callout.module.css";

export type CalloutTone = "info" | "success" | "warning" | "danger";

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** @default "info" */
  tone?: CalloutTone;
  /** Bold lead-in, e.g. "Fatigue en hausse.". */
  title?: ReactNode;
  /** Replaces the tone's icon; `null` removes it. */
  icon?: ReactNode;
  children?: ReactNode;
}

const ICONS: Record<CalloutTone, string> = {
  info: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 7.5v3M8 5.3v.2",
  success: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM5.5 8.2l1.8 1.8 3.2-3.7",
  warning: "M8 2.5l6 10.5H2zM8 6.5v3M8 11.3v.2",
  danger: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 5v3.5M8 10.8v.2",
};

/**
 * Short message set apart from the content: an advice, a warning. The tone's
 * colour always comes with an icon, never alone. Server-compatible.
 * Give it `role="status"` when it appears after a user action.
 */
export function Callout({
  tone = "info",
  title,
  icon,
  children,
  className,
  role = "note",
  ...rest
}: CalloutProps) {
  const mark =
    icon === undefined ? (
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
        <path
          d={ICONS[tone]}
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ) : (
      icon
    );
  return (
    <div role={role} className={cx(styles.callout, styles[tone], className)} {...rest}>
      {mark !== null && (
        <span className={styles.icon} aria-hidden="true">
          {mark}
        </span>
      )}
      <span className={styles.text}>
        {title && <strong className={styles.title}>{title}</strong>} {children}
      </span>
    </div>
  );
}
