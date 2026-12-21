import { type TextProps as NativeTextProps } from "react-native";
import { tokens } from "../theme";
export type TextTone = "default" | "muted" | "subtle" | "accent" | "success" | "warning" | "danger";
export type TextSize = keyof typeof tokens.text;
export type TextWeight = "regular" | "medium" | "semibold";
export interface TextProps extends NativeTextProps {
    /** @default "md" */
    size?: TextSize;
    /** @default "regular" */
    weight?: TextWeight;
    /** @default "default" */
    tone?: TextTone;
    /** Monospaced, for figures that line up. @default false */
    mono?: boolean;
}
/** Text of the page: Inter, or JetBrains Mono for figures. */
export declare function Text({ size, weight, tone, mono, style, ...props }: TextProps): import("react").JSX.Element;
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export interface HeadingProps extends NativeTextProps {
    /** Look and rank. 6 is an eyebrow: small mono capitals in the accent colour. @default 1 */
    level?: HeadingLevel;
}
/** Titles, the equivalent of the bare <h1>…<h6> that @vulcan/ui styles on the web. */
export declare function Heading({ level, style, ...props }: HeadingProps): import("react").JSX.Element;
