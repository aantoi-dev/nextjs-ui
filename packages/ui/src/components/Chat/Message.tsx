"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Chat.module.css";
import { linkify } from "./linkify";

export interface MessageAction {
  label: ReactNode;
  onSelect: () => void;
  icon?: ReactNode;
  /** Red styling, e.g. for "Supprimer". */
  variant?: "default" | "danger";
}

export interface MessageLabels {
  /** @default "modifié" */
  edited: string;
  /** @default "Message supprimé" */
  deleted: string;
  /** @default "En attente" */
  pending: string;
  /** @default "Vu" */
  seen: string;
  /** Name of the "…" button. @default "Actions sur le message" */
  actions: string;
}

export interface MessageProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Written by the current user: on the right, in the accent colour. */
  own?: boolean;
  /** Read before the text by screen readers, e.g. "Hugo" or "Toi". */
  author?: string;
  /** The text. A string has its web addresses turned into links. */
  children?: ReactNode;
  /** Shown under the bubble, e.g. "18:21". */
  time?: string;
  /** Machine-readable time of the `<time>` element, e.g. an ISO date. */
  dateTime?: string;
  /** Hides the time line, for the first messages of a group sent the same minute. @default true */
  showMeta?: boolean;
  edited?: boolean;
  /** Replaces the text with "Message supprimé". */
  deleted?: boolean;
  /** Written offline, not sent yet: faded, with "En attente". */
  pending?: boolean;
  /** Shows "Vu" under the message: give it to the last message the other person read. */
  seen?: boolean;
  /** Being edited in the composer: outlined. */
  editing?: boolean;
  /** Entries of the "…" menu shown when the message is hovered or focused (own messages). */
  actions?: MessageAction[];
  labels?: Partial<MessageLabels>;
}

const LABELS: MessageLabels = {
  edited: "modifié",
  deleted: "Message supprimé",
  pending: "En attente",
  seen: "Vu",
  actions: "Actions sur le message",
};

/** One chat message as a bubble, with its time, "modifié", "En attente" or "Vu". */
export function Message({
  own = false,
  author,
  children,
  time,
  dateTime,
  showMeta = true,
  edited = false,
  deleted = false,
  pending = false,
  seen = false,
  editing = false,
  actions,
  labels,
  className,
  ...props
}: MessageProps) {
  const l = { ...LABELS, ...labels };
  const content = deleted
    ? l.deleted
    : typeof children === "string"
      ? linkify(children, styles.link)
      : children;
  const menu = !deleted && actions && actions.length > 0 && (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className={styles.actionsTrigger} aria-label={l.actions}>
        <MoreIcon />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className={styles.menu}
          side="top"
          align={own ? "end" : "start"}
          sideOffset={6}
        >
          {actions.map((action, i) => (
            <DropdownMenu.Item
              key={i}
              className={cx(styles.menuItem, action.variant === "danger" && styles.danger)}
              onSelect={action.onSelect}
            >
              {action.icon && (
                <span className={styles.menuIcon} aria-hidden="true">
                  {action.icon}
                </span>
              )}
              {action.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );

  return (
    <div
      data-own={own || undefined}
      data-pending={pending || undefined}
      className={cx(styles.message, className)}
      {...props}
    >
      <div className={styles.line}>
        <div className={cx(styles.bubble, deleted && styles.deleted, editing && styles.editing)}>
          {author && <span className={styles.srOnly}>{`${author} : `}</span>}
          {content}
        </div>
        {menu && <span className={styles.actions}>{menu}</span>}
      </div>
      {showMeta && (time || edited || pending) && (
        <span className={styles.meta}>
          {time && <time dateTime={dateTime}>{time}</time>}
          {edited && !deleted && <span>· {l.edited}</span>}
          {pending && (
            <span className={styles.pending}>
              <ClockIcon />
              {l.pending}
            </span>
          )}
        </span>
      )}
      {seen && <span className={styles.seen}>{l.seen}</span>}
    </div>
  );
}

export interface TypingIndicatorProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** First name of the person typing. */
  name: string;
  /** @default (name) => `${name} est en train d'écrire…` */
  label?: (name: string) => string;
}

/** Three dots in a bubble and "Hugo est en train d'écrire…", announced politely. */
export function TypingIndicator({ name, label, className, ...props }: TypingIndicatorProps) {
  const text = label ? label(name) : `${name} est en train d'écrire…`;
  return (
    <div role="status" className={cx(styles.message, styles.typing, className)} {...props}>
      <span className={styles.dotsBubble} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </span>
      <span className={styles.meta}>{text}</span>
    </div>
  );
}

export interface DateSeparatorProps extends ComponentPropsWithRef<"div"> {
  /** e.g. "Aujourd'hui" or "12 décembre". */
  children: ReactNode;
}

/** A day's label between two hairlines. */
export function DateSeparator({ children, className, ...props }: DateSeparatorProps) {
  return (
    <div className={cx(styles.separator, className)} {...props}>
      <span aria-hidden="true" className={styles.rule} />
      {children}
      <span aria-hidden="true" className={styles.rule} />
    </div>
  );
}

function MoreIcon() {
  return (
    <svg width="1.125rem" height="1.125rem" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8h.01M8 8h.01M12.5 8h.01"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="0.75rem" height="0.75rem" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 5v3l2 1.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
