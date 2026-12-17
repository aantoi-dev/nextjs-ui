"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Fragment, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import type { LinkComponent } from "../../utils/link";
import { Avatar } from "../Avatar";
import styles from "./UserMenu.module.css";

export interface UserMenuUser {
  name: string;
  email?: string;
  /** Profile picture URL (initials are shown when missing). */
  image?: string;
}

export interface UserMenuItem {
  label: ReactNode;
  /** Renders the entry as a link. */
  href?: string;
  /** Called when the entry is chosen (click, Enter or Space). */
  onSelect?: () => void;
  /** Leading icon. */
  icon?: ReactNode;
  /** Red styling for destructive actions such as signing out. */
  variant?: "default" | "danger";
  /** Draws a separator above this entry. */
  separatorBefore?: boolean;
  disabled?: boolean;
}

export interface UserMenuProps {
  user: UserMenuUser;
  items?: UserMenuItem[];
  /** Link component used for entries with an `href` (e.g. next/link). @default "a" */
  linkComponent?: LinkComponent;
  /** Accessible label of the avatar button. @default "Menu du compte" */
  triggerLabel?: string;
  /** Extra content under the name/email header. */
  header?: ReactNode;
  className?: string;
}

/** Avatar button that opens an account menu (keyboard accessible, built on Radix). */
export function UserMenu({
  user,
  items = [],
  linkComponent: Link = "a",
  triggerLabel = "Menu du compte",
  header,
  className,
}: UserMenuProps) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        className={cx(styles.trigger, className)}
        aria-label={`${triggerLabel} (${user.name})`}
      >
        <Avatar name={user.name} src={user.image} decorative />
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className={styles.content}
          align="end"
          sideOffset={8}
          collisionPadding={8}
        >
          <div className={styles.header}>
            <Avatar name={user.name} src={user.image} size="lg" decorative />
            <div className={styles.identity}>
              <span className={styles.name}>{user.name}</span>
              {user.email && <span className={styles.email}>{user.email}</span>}
            </div>
          </div>
          {header}

          {items.length > 0 && <DropdownMenu.Separator className={styles.separator} />}

          {items.map((item, index) => {
            const content = (
              <>
                {item.icon && (
                  <span className={styles.icon} aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                {item.label}
              </>
            );
            const itemClass = cx(styles.item, item.variant === "danger" && styles.danger);

            return (
              <Fragment key={index}>
                {item.separatorBefore && index > 0 && (
                  <DropdownMenu.Separator className={styles.separator} />
                )}
                {item.href ? (
                  <DropdownMenu.Item
                    asChild
                    className={itemClass}
                    disabled={item.disabled}
                    onSelect={item.onSelect}
                  >
                    <Link href={item.href}>{content}</Link>
                  </DropdownMenu.Item>
                ) : (
                  <DropdownMenu.Item
                    className={itemClass}
                    disabled={item.disabled}
                    onSelect={item.onSelect}
                  >
                    {content}
                  </DropdownMenu.Item>
                )}
              </Fragment>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
