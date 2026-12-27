"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type ReactNode,
  type UIEvent,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./Chat.module.css";

/** Distance from the bottom, in px, under which the list counts as "at the end". */
const NEAR_END = 80;

// useLayoutEffect warns during server rendering.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface MessageListProps extends ComponentPropsWithRef<"div"> {
  /** `Message`, `DateSeparator` and `TypingIndicator` elements, oldest first. */
  children?: ReactNode;
  /** Accessible name of the log. @default "Messages" */
  label?: string;
  /** Called when the reader scrolls up to the first message, to load older ones. */
  onReachStart?: () => void;
}

/**
 * Scrolling column of messages, oldest at the top. It opens at the end, and keeps
 * following new messages while the reader is at the end, but never pulls them
 * down while they read older ones. A `role="log"` announces what arrives.
 */
export function MessageList({
  children,
  label = "Messages",
  onReachStart,
  onScroll,
  className,
  ...props
}: MessageListProps) {
  const ref = useRef<HTMLDivElement>(null);
  const atEnd = useRef(true);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (el && atEnd.current) el.scrollTop = el.scrollHeight;
  });

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    atEnd.current = el.scrollHeight - el.scrollTop - el.clientHeight < NEAR_END;
    if (el.scrollTop === 0) onReachStart?.();
    onScroll?.(event);
  };

  return (
    <div
      ref={ref}
      role="log"
      aria-label={label}
      tabIndex={0}
      onScroll={handleScroll}
      className={cx(styles.list, className)}
      {...props}
    >
      <div className={styles.listInner}>{children}</div>
    </div>
  );
}
