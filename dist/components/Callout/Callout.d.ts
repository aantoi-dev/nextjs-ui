import type { HTMLAttributes, ReactNode } from "react";
export type CalloutTone = "info" | "success" | "warning" | "danger";
export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    /** @default "info" */
    tone?: CalloutTone;
    /** Bold lead-in, e.g. "Fatigue en hausse.". */
    title?: ReactNode;
    /** Replaces the tone's icon; `null` removes it. */
    icon?: ReactNode;
    children?: ReactNode;
}
/**
 * Short message set apart from the content: an advice, a warning. The tone's
 * colour always comes with an icon, never alone. Server-compatible.
 * Give it `role="status"` when it appears after a user action.
 */
export declare function Callout({ tone, title, icon, children, className, role, ...rest }: CalloutProps): import("react").JSX.Element;
