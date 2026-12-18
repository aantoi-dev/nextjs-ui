"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Accordion.module.css";

export interface AccordionProps extends Omit<
  ComponentPropsWithRef<typeof RadixAccordion.Root>,
  "type" | "value" | "defaultValue" | "onValueChange" | "collapsible"
> {
  /** Open item (controlled); `""` when all are closed. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

/**
 * Stack of bordered cards that fold and unfold, one open at a time (Radix
 * Accordion, collapsible). Enter / Space toggle, arrow keys move between headers.
 */
export function Accordion({ className, ...props }: AccordionProps) {
  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      className={cx(styles.root, className)}
      {...props}
    />
  );
}

export type AccordionItemProps = ComponentPropsWithRef<typeof RadixAccordion.Item>;

export function AccordionItem({ className, ...props }: AccordionItemProps) {
  return <RadixAccordion.Item className={cx(styles.item, className)} {...props} />;
}

export interface AccordionTriggerProps extends ComponentPropsWithRef<
  typeof RadixAccordion.Trigger
> {
  /** Element at the start of the header, e.g. a status icon. */
  start?: ReactNode;
  /** Element before the chevron, e.g. a `Badge`. */
  end?: ReactNode;
  /** Heading level wrapping the button. @default 3 */
  level?: 2 | 3 | 4;
}

export function AccordionTrigger({
  start,
  end,
  level = 3,
  className,
  children,
  ...props
}: AccordionTriggerProps) {
  const Heading = `h${level}` as "h3";
  return (
    <RadixAccordion.Header asChild>
      <Heading className={styles.header}>
        <RadixAccordion.Trigger className={cx(styles.trigger, className)} {...props}>
          {start && <span className={styles.start}>{start}</span>}
          <span className={styles.label}>{children}</span>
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
        </RadixAccordion.Trigger>
      </Heading>
    </RadixAccordion.Header>
  );
}

export type AccordionContentProps = ComponentPropsWithRef<typeof RadixAccordion.Content>;

export function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  return (
    <RadixAccordion.Content className={cx(styles.content, className)} {...props}>
      <div className={styles.inner}>{children}</div>
    </RadixAccordion.Content>
  );
}
