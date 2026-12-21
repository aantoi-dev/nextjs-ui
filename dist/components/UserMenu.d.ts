import type { IconComponent } from "./Icon";
export interface UserMenuItem {
    label: string;
    onSelect: () => void;
    icon?: IconComponent;
    /** Red styling for destructive actions such as signing out. */
    variant?: "default" | "danger";
    /** Draws a separator above this entry. */
    separatorBefore?: boolean;
    testID?: string;
}
export interface UserMenuProps {
    user: {
        name: string;
        email?: string;
        image?: string;
    };
    items: UserMenuItem[];
    /** Accessible label of the avatar button. @default "Menu du compte" */
    triggerLabel?: string;
    testID?: string;
}
/** Avatar button that opens the account menu under the bar. */
export declare function UserMenu({ user, items, triggerLabel, testID }: UserMenuProps): import("react").JSX.Element;
