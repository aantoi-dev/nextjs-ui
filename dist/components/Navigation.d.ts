import type { ReactNode } from "react";
import type { IconComponent } from "./Icon";
export interface NavbarProps {
    /** Logo, on the left. */
    logo: ReactNode;
    /** Right-hand area, typically a theme button and a `UserMenu`. */
    profile?: ReactNode;
}
/** Bar at the top of the app. Opaque: the web's blur would cost too much on a phone. */
export declare function Navbar({ logo, profile }: NavbarProps): import("react").JSX.Element;
export interface TabBarItem {
    key: string;
    label: string;
    icon: IconComponent;
    active: boolean;
    onPress: () => void;
    testID?: string;
    /** Count on the icon, e.g. unread messages. Hidden at 0; "99+" above 99. */
    badge?: number;
    /** Spoken text of the badge. @default (n) => `${n} non lu(s)` */
    badgeLabel?: (count: number) => string;
}
/** Main navigation, at the bottom of the screen. The same on both systems. */
export declare function TabBar({ items, label }: {
    items: TabBarItem[];
    label: string;
}): import("react").JSX.Element;
