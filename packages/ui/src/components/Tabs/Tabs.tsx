"use client";

import * as RadixTabs from "@radix-ui/react-tabs";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Tabs.module.css";

export type TabsProps = ComponentPropsWithRef<typeof RadixTabs.Root>;

/** Tabs root (Radix): `value` / `defaultValue` / `onValueChange`. Arrow keys move between tabs. */
export function Tabs({ className, ...props }: TabsProps) {
  return <RadixTabs.Root className={cx(styles.root, className)} {...props} />;
}

export interface TabsListProps extends ComponentPropsWithRef<typeof RadixTabs.List> {
  /** Accessible name of the tab list, e.g. "Semaines". */
  label: string;
}

/** Row of underlined tabs; scrolls sideways when it does not fit (phones). */
export function TabsList({ label, className, ...props }: TabsListProps) {
  return <RadixTabs.List aria-label={label} className={cx(styles.list, className)} {...props} />;
}

export interface TabsTriggerProps extends ComponentPropsWithRef<typeof RadixTabs.Trigger> {
  /** Small icon before the label, e.g. a check for a finished step. */
  icon?: ReactNode;
}

export function TabsTrigger({ icon, className, children, ...props }: TabsTriggerProps) {
  return (
    <RadixTabs.Trigger
      className={cx(styles.trigger, className)}
      onFocus={(event) =>
        // Keep the focused tab visible when the row scrolls.
        event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })
      }
      {...props}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </RadixTabs.Trigger>
  );
}

export type TabsContentProps = ComponentPropsWithRef<typeof RadixTabs.Content>;

export function TabsContent({ className, ...props }: TabsContentProps) {
  return <RadixTabs.Content className={cx(styles.content, className)} {...props} />;
}
