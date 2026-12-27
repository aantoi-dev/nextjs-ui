import { type ComponentPropsWithRef, type ReactNode } from "react";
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
export declare function MessageList({ children, label, onReachStart, onScroll, className, ...props }: MessageListProps): import("react").JSX.Element;
