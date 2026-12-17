import { type ReactNode } from "react";
import type { LinkComponent } from "../../utils/link";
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
export declare function UserMenu({ user, items, linkComponent: Link, triggerLabel, header, className, }: UserMenuProps): import("react").JSX.Element;
