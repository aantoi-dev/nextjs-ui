"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./ExpandableCard.module.css";

interface GroupContextValue {
  value: string;
  setOpen: (value: string, open: boolean) => void;
}

const GroupContext = createContext<GroupContextValue | null>(null);

export interface ExpandableCardGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> {
  /** `value` of the open card (controlled); `""` when all are closed. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Narrowest a column may get before the grid drops one. @default "18rem" */
  minColumnWidth?: string;
}

/**
 * Grid of `ExpandableCard`s, one open at a time. The open card takes the whole
 * row; the closed ones fill the rows around it. One column on narrow screens.
 */
export function ExpandableCardGroup({
  value: controlled,
  defaultValue = "",
  onValueChange,
  minColumnWidth = "18rem",
  className,
  style,
  ...rest
}: ExpandableCardGroupProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = controlled ?? uncontrolled;
  const context = useMemo<GroupContextValue>(
    () => ({
      value,
      setOpen: (card, open) => {
        const next = open ? card : value === card ? "" : value;
        if (next === value) return;
        if (controlled === undefined) setUncontrolled(next);
        onValueChange?.(next);
      },
    }),
    [value, controlled, onValueChange],
  );

  return (
    <GroupContext.Provider value={context}>
      <div
        className={cx(styles.group, className)}
        style={{ "--vulcan-card-min": minColumnWidth, ...style } as CSSProperties}
        {...rest}
      />
    </GroupContext.Provider>
  );
}

export interface ExpandableCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Identifies the card inside an `ExpandableCardGroup`. */
  value?: string;
  /** Open state outside a group (controlled). */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Name of the card, e.g. the exercise. */
  title: ReactNode;
  /** Line under the title, e.g. "4 × 8 · 60 kg". */
  description?: ReactNode;
  /** Element before the title, e.g. a `ProgressRing`. */
  start?: ReactNode;
  /** Element before the chevron, e.g. a `Badge`. */
  end?: ReactNode;
  /**
   * Shown under the header while the card is closed, e.g. the last result and
   * a `Sparkline`. It is part of the button: use inline content only.
   */
  summary?: ReactNode;
  /** Heading level wrapping the button. @default 3 */
  level?: 2 | 3 | 4;
  /** Detail shown when the card is open. */
  children?: ReactNode;
}

/**
 * Card whose header is a button that opens its detail below. Alone, or inside
 * an `ExpandableCardGroup` to get a grid with one card open at a time.
 * The detail is only rendered while open.
 */
export function ExpandableCard({
  value,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  title,
  description,
  start,
  end,
  summary,
  level = 3,
  className,
  children,
  ...rest
}: ExpandableCardProps) {
  const group = useContext(GroupContext);
  const inGroup = group !== null && value !== undefined;
  const [own, setOwn] = useState(defaultOpen);
  const open = inGroup ? group.value === value : (openProp ?? own);

  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;
  const cardRef = useRef<HTMLElement>(null);
  const openedByUser = useRef(false);

  const setOpen = (next: boolean) => {
    openedByUser.current = next;
    if (inGroup) group.setOpen(value, next);
    else if (openProp === undefined) setOwn(next);
    onOpenChange?.(next);
  };

  // In a grid the opened card moves to a row of its own: keep it in view.
  useEffect(() => {
    if (!open || !openedByUser.current) return;
    openedByUser.current = false;
    const card = cardRef.current;
    if (!card?.scrollIntoView) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [open]);

  const Heading = `h${level}` as "h3";
  return (
    <article
      ref={cardRef}
      className={cx(styles.card, className)}
      data-state={open ? "open" : "closed"}
      {...rest}
    >
      <Heading className={styles.heading}>
        <button
          type="button"
          id={triggerId}
          className={styles.trigger}
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          onClick={() => setOpen(!open)}
        >
          <span className={styles.head}>
            {start && <span className={styles.start}>{start}</span>}
            <span className={styles.titles}>
              <span className={styles.title}>{title}</span>
              {description && <span className={styles.description}>{description}</span>}
            </span>
            {end && <span className={styles.end}>{end}</span>}
            <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {summary && !open && <span className={styles.summary}>{summary}</span>}
        </button>
      </Heading>
      {open && (
        <div id={panelId} role="region" aria-labelledby={triggerId} className={styles.panel}>
          {children}
        </div>
      )}
    </article>
  );
}
