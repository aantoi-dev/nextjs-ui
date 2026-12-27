import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import type { LinkComponent } from "../../utils/link";
import { Avatar } from "../Avatar";
import styles from "./Chat.module.css";

export interface ConversationListProps extends ComponentPropsWithRef<"ul"> {
  /** Accessible name, e.g. "Conversations". */
  label?: string;
  children?: ReactNode;
}

/** The coach's conversations, newest first: a list of `ConversationListItem`. */
export function ConversationList({
  label = "Conversations",
  className,
  children,
  ...props
}: ConversationListProps) {
  return (
    <ul aria-label={label} className={cx(styles.conversations, className)} {...props}>
      {children}
    </ul>
  );
}

export interface ConversationListItemProps {
  /** The other person's name. */
  name: string;
  avatarSrc?: string;
  /** Start of the last message, e.g. "Toi : Pense à filmer ta dernière série.". */
  preview?: ReactNode;
  /** e.g. "18:24", "Hier", "12 déc.". */
  time?: string;
  /** Unread messages: bold name and a count. */
  unread?: number;
  /** Replaces the preview with "Hugo est en train d'écrire…". */
  typing?: boolean;
  /** The follow-up has ended: shows a "Suivi terminé" tag. */
  ended?: boolean;
  /** The conversation open on the right: highlighted, with `aria-current`. */
  selected?: boolean;
  /** Renders the entry as a link. */
  href?: string;
  /** Renders the entry as a button. */
  onSelect?: () => void;
  linkComponent?: LinkComponent;
  labels?: {
    /** @default (first) => `${first} est en train d'écrire…` */
    typing?: (firstName: string) => string;
    /** @default "Suivi terminé" */
    ended?: string;
    /** @default (n) => `${n} non lu(s)` */
    unread?: (count: number) => string;
  };
  className?: string;
}

/** One conversation: avatar, name, time, last message and unread count. */
export function ConversationListItem({
  name,
  avatarSrc,
  preview,
  time,
  unread = 0,
  typing = false,
  ended = false,
  selected = false,
  href,
  onSelect,
  linkComponent: Link = "a",
  labels,
  className,
}: ConversationListItemProps) {
  const first = name.split(/\s+/)[0] ?? name;
  const typingText = labels?.typing ? labels.typing(first) : `${first} est en train d'écrire…`;
  const unreadText = labels?.unread
    ? labels.unread(unread)
    : `${unread} non lu${unread > 1 ? "s" : ""}`;
  const body = (
    <>
      <Avatar name={name} src={avatarSrc} decorative className={styles.itemAvatar} />
      <span className={styles.itemText}>
        <span className={styles.itemTop}>
          <span className={styles.itemName}>{name}</span>
          {time && <span className={styles.itemTime}>{time}</span>}
        </span>
        <span className={styles.itemBottom}>
          <span className={cx(styles.itemPreview, typing && styles.itemTyping)}>
            {typing ? typingText : preview}
          </span>
          {ended ? (
            <span className={styles.endedTag}>
              <LockIcon />
              {labels?.ended ?? "Suivi terminé"}
            </span>
          ) : (
            unread > 0 && (
              <span className={styles.count}>
                <span aria-hidden="true">{unread > 99 ? "99+" : unread}</span>
                <span className={styles.srOnly}>{`, ${unreadText}`}</span>
              </span>
            )
          )}
        </span>
      </span>
    </>
  );
  const common = {
    "data-unread": unread > 0 || undefined,
    "aria-current": selected ? ("true" as const) : undefined,
    className: styles.item,
  };
  return (
    <li className={className}>
      {href ? (
        <Link href={href} {...common}>
          {body}
        </Link>
      ) : (
        <button type="button" onClick={onSelect} {...common}>
          {body}
        </button>
      )}
    </li>
  );
}

export interface ChatHeaderProps extends Omit<ComponentPropsWithRef<"div">, "title"> {
  /** The other person's name. */
  name: string;
  avatarSrc?: string;
  /** Under the name, e.g. "Ta coach" or "Suivi terminé le 12 décembre". */
  description?: ReactNode;
  /** Right-hand area, e.g. a "Voir la fiche" link. */
  actions?: ReactNode;
  /** Shows a back button on the left (small screens), which calls this. */
  onBack?: () => void;
  /** @default "Retour aux conversations" */
  backLabel?: string;
  /** Heading level of the name. @default 2 */
  level?: 1 | 2 | 3;
}

/** Top of a conversation: who it is with, and what can be done. */
export function ChatHeader({
  name,
  avatarSrc,
  description,
  actions,
  onBack,
  backLabel = "Retour aux conversations",
  level = 2,
  className,
  ...props
}: ChatHeaderProps) {
  const Heading = `h${level}` as "h2";
  return (
    <div className={cx(styles.header, className)} {...props}>
      {onBack && (
        <button
          type="button"
          aria-label={backLabel}
          title={backLabel}
          onClick={onBack}
          className={styles.back}
        >
          <BackIcon />
        </button>
      )}
      <Avatar name={name} src={avatarSrc} decorative />
      <div className={styles.headerText}>
        <Heading className={styles.headerName}>{name}</Heading>
        {description && <span className={styles.headerDescription}>{description}</span>}
      </div>
      {actions && <div className={styles.headerActions}>{actions}</div>}
    </div>
  );
}

export interface ChatNoticeProps extends ComponentPropsWithRef<"div"> {
  /** Replaces the lock icon; `null` removes it. */
  icon?: ReactNode;
  children: ReactNode;
}

/**
 * Takes the composer's place when nobody can write, e.g. "Le suivi est terminé :
 * la conversation est en lecture seule."
 */
export function ChatNotice({
  icon,
  children,
  className,
  role = "note",
  ...props
}: ChatNoticeProps) {
  return (
    <div role={role} className={cx(styles.notice, className)} {...props}>
      {icon === undefined ? <LockIcon /> : icon}
      <span>{children}</span>
    </div>
  );
}

export interface ChatLayoutProps extends ComponentPropsWithRef<"div"> {
  /** Left pane, usually a title, a search and a `ConversationList`. */
  list?: ReactNode;
  /** Right pane: `ChatHeader`, `MessageList` and `MessageComposer`, in that order. */
  children?: ReactNode;
  /**
   * Under 48rem only one pane fits: which one to show. A coach reaches the
   * conversation from the list and goes back with `ChatHeader`'s `onBack`.
   * @default "conversation"
   */
  view?: "list" | "conversation";
  /** Accessible names of the two panes. */
  labels?: { list?: string; conversation?: string };
}

/**
 * The messaging page: the conversations on the left and the open one on the
 * right; on small screens, one pane at a time. It fills its parent's height.
 * Without `list` (the client's single conversation), only the right pane shows.
 */
export function ChatLayout({
  list,
  children,
  view = "conversation",
  labels,
  className,
  ...props
}: ChatLayoutProps) {
  return (
    <div
      data-view={view}
      data-single={!list || undefined}
      className={cx(styles.layout, className)}
      {...props}
    >
      {list && (
        <section aria-label={labels?.list ?? "Conversations"} className={styles.listPane}>
          {list}
        </section>
      )}
      <section
        aria-label={labels?.conversation ?? "Conversation"}
        className={styles.conversationPane}
      >
        {children}
      </section>
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="0.875rem" height="0.875rem" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 7.5h8v6H4zM5.5 7.5V5.5a2.5 2.5 0 0 1 5 0v2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg width="1.25rem" height="1.25rem" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 3.5L5.5 8l4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
